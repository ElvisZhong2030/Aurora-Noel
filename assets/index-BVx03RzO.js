function tb(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Hh={exports:{}},xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wx;function eb(){if(wx)return xe;wx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function v(U){return U===null||typeof U!="object"?null:(U=x&&U[x]||U["@@iterator"],typeof U=="function"?U:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function b(U,W,pt){this.props=U,this.context=W,this.refs=S,this.updater=pt||y}b.prototype.isReactComponent={},b.prototype.setState=function(U,W){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,W,"setState")},b.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function _(){}_.prototype=b.prototype;function w(U,W,pt){this.props=U,this.context=W,this.refs=S,this.updater=pt||y}var A=w.prototype=new _;A.constructor=w,M(A,b.prototype),A.isPureReactComponent=!0;var N=Array.isArray,O={H:null,A:null,T:null,S:null,V:null},L=Object.prototype.hasOwnProperty;function F(U,W,pt,dt,Mt,Rt){return pt=Rt.ref,{$$typeof:r,type:U,key:W,ref:pt!==void 0?pt:null,props:Rt}}function V(U,W){return F(U.type,W,void 0,void 0,void 0,U.props)}function C(U){return typeof U=="object"&&U!==null&&U.$$typeof===r}function T(U){var W={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pt){return W[pt]})}var H=/\/+/g;function Y(U,W){return typeof U=="object"&&U!==null&&U.key!=null?T(""+U.key):W.toString(36)}function K(){}function Q(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(K,K):(U.status="pending",U.then(function(W){U.status==="pending"&&(U.status="fulfilled",U.value=W)},function(W){U.status==="pending"&&(U.status="rejected",U.reason=W)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function at(U,W,pt,dt,Mt){var Rt=typeof U;(Rt==="undefined"||Rt==="boolean")&&(U=null);var tt=!1;if(U===null)tt=!0;else switch(Rt){case"bigint":case"string":case"number":tt=!0;break;case"object":switch(U.$$typeof){case r:case t:tt=!0;break;case g:return tt=U._init,at(tt(U._payload),W,pt,dt,Mt)}}if(tt)return Mt=Mt(U),tt=dt===""?"."+Y(U,0):dt,N(Mt)?(pt="",tt!=null&&(pt=tt.replace(H,"$&/")+"/"),at(Mt,W,pt,"",function(Xt){return Xt})):Mt!=null&&(C(Mt)&&(Mt=V(Mt,pt+(Mt.key==null||U&&U.key===Mt.key?"":(""+Mt.key).replace(H,"$&/")+"/")+tt)),W.push(Mt)),1;tt=0;var vt=dt===""?".":dt+":";if(N(U))for(var yt=0;yt<U.length;yt++)dt=U[yt],Rt=vt+Y(dt,yt),tt+=at(dt,W,pt,Rt,Mt);else if(yt=v(U),typeof yt=="function")for(U=yt.call(U),yt=0;!(dt=U.next()).done;)dt=dt.value,Rt=vt+Y(dt,yt++),tt+=at(dt,W,pt,Rt,Mt);else if(Rt==="object"){if(typeof U.then=="function")return at(Q(U),W,pt,dt,Mt);throw W=String(U),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return tt}function I(U,W,pt){if(U==null)return U;var dt=[],Mt=0;return at(U,dt,"","",function(Rt){return W.call(pt,Rt,Mt++)}),dt}function et(U){if(U._status===-1){var W=U._result;W=W(),W.then(function(pt){(U._status===0||U._status===-1)&&(U._status=1,U._result=pt)},function(pt){(U._status===0||U._status===-1)&&(U._status=2,U._result=pt)}),U._status===-1&&(U._status=0,U._result=W)}if(U._status===1)return U._result.default;throw U._result}var Z=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function st(){}return xe.Children={map:I,forEach:function(U,W,pt){I(U,function(){W.apply(this,arguments)},pt)},count:function(U){var W=0;return I(U,function(){W++}),W},toArray:function(U){return I(U,function(W){return W})||[]},only:function(U){if(!C(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},xe.Component=b,xe.Fragment=n,xe.Profiler=o,xe.PureComponent=w,xe.StrictMode=a,xe.Suspense=d,xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,xe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return O.H.useMemoCache(U)}},xe.cache=function(U){return function(){return U.apply(null,arguments)}},xe.cloneElement=function(U,W,pt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var dt=M({},U.props),Mt=U.key,Rt=void 0;if(W!=null)for(tt in W.ref!==void 0&&(Rt=void 0),W.key!==void 0&&(Mt=""+W.key),W)!L.call(W,tt)||tt==="key"||tt==="__self"||tt==="__source"||tt==="ref"&&W.ref===void 0||(dt[tt]=W[tt]);var tt=arguments.length-2;if(tt===1)dt.children=pt;else if(1<tt){for(var vt=Array(tt),yt=0;yt<tt;yt++)vt[yt]=arguments[yt+2];dt.children=vt}return F(U.type,Mt,void 0,void 0,Rt,dt)},xe.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},xe.createElement=function(U,W,pt){var dt,Mt={},Rt=null;if(W!=null)for(dt in W.key!==void 0&&(Rt=""+W.key),W)L.call(W,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Mt[dt]=W[dt]);var tt=arguments.length-2;if(tt===1)Mt.children=pt;else if(1<tt){for(var vt=Array(tt),yt=0;yt<tt;yt++)vt[yt]=arguments[yt+2];Mt.children=vt}if(U&&U.defaultProps)for(dt in tt=U.defaultProps,tt)Mt[dt]===void 0&&(Mt[dt]=tt[dt]);return F(U,Rt,void 0,void 0,null,Mt)},xe.createRef=function(){return{current:null}},xe.forwardRef=function(U){return{$$typeof:f,render:U}},xe.isValidElement=C,xe.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:et}},xe.memo=function(U,W){return{$$typeof:p,type:U,compare:W===void 0?null:W}},xe.startTransition=function(U){var W=O.T,pt={};O.T=pt;try{var dt=U(),Mt=O.S;Mt!==null&&Mt(pt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(st,Z)}catch(Rt){Z(Rt)}finally{O.T=W}},xe.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},xe.use=function(U){return O.H.use(U)},xe.useActionState=function(U,W,pt){return O.H.useActionState(U,W,pt)},xe.useCallback=function(U,W){return O.H.useCallback(U,W)},xe.useContext=function(U){return O.H.useContext(U)},xe.useDebugValue=function(){},xe.useDeferredValue=function(U,W){return O.H.useDeferredValue(U,W)},xe.useEffect=function(U,W,pt){var dt=O.H;if(typeof pt=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return dt.useEffect(U,W)},xe.useId=function(){return O.H.useId()},xe.useImperativeHandle=function(U,W,pt){return O.H.useImperativeHandle(U,W,pt)},xe.useInsertionEffect=function(U,W){return O.H.useInsertionEffect(U,W)},xe.useLayoutEffect=function(U,W){return O.H.useLayoutEffect(U,W)},xe.useMemo=function(U,W){return O.H.useMemo(U,W)},xe.useOptimistic=function(U,W){return O.H.useOptimistic(U,W)},xe.useReducer=function(U,W,pt){return O.H.useReducer(U,W,pt)},xe.useRef=function(U){return O.H.useRef(U)},xe.useState=function(U){return O.H.useState(U)},xe.useSyncExternalStore=function(U,W,pt){return O.H.useSyncExternalStore(U,W,pt)},xe.useTransition=function(){return O.H.useTransition()},xe.version="19.1.1",xe}var Rx;function Ap(){return Rx||(Rx=1,Hh.exports=eb()),Hh.exports}var de=Ap();const z=tb(de);var Gh={exports:{}},il={},Vh={exports:{}},kh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cx;function nb(){return Cx||(Cx=1,(function(r){function t(I,et){var Z=I.length;I.push(et);t:for(;0<Z;){var st=Z-1>>>1,U=I[st];if(0<o(U,et))I[st]=et,I[Z]=U,Z=st;else break t}}function n(I){return I.length===0?null:I[0]}function a(I){if(I.length===0)return null;var et=I[0],Z=I.pop();if(Z!==et){I[0]=Z;t:for(var st=0,U=I.length,W=U>>>1;st<W;){var pt=2*(st+1)-1,dt=I[pt],Mt=pt+1,Rt=I[Mt];if(0>o(dt,Z))Mt<U&&0>o(Rt,dt)?(I[st]=Rt,I[Mt]=Z,st=Mt):(I[st]=dt,I[pt]=Z,st=pt);else if(Mt<U&&0>o(Rt,Z))I[st]=Rt,I[Mt]=Z,st=Mt;else break t}}return et}function o(I,et){var Z=I.sortIndex-et.sortIndex;return Z!==0?Z:I.id-et.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var u=Date,f=u.now();r.unstable_now=function(){return u.now()-f}}var d=[],p=[],g=1,x=null,v=3,y=!1,M=!1,S=!1,b=!1,_=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function N(I){for(var et=n(p);et!==null;){if(et.callback===null)a(p);else if(et.startTime<=I)a(p),et.sortIndex=et.expirationTime,t(d,et);else break;et=n(p)}}function O(I){if(S=!1,N(I),!M)if(n(d)!==null)M=!0,L||(L=!0,Y());else{var et=n(p);et!==null&&at(O,et.startTime-I)}}var L=!1,F=-1,V=5,C=-1;function T(){return b?!0:!(r.unstable_now()-C<V)}function H(){if(b=!1,L){var I=r.unstable_now();C=I;var et=!0;try{t:{M=!1,S&&(S=!1,w(F),F=-1),y=!0;var Z=v;try{e:{for(N(I),x=n(d);x!==null&&!(x.expirationTime>I&&T());){var st=x.callback;if(typeof st=="function"){x.callback=null,v=x.priorityLevel;var U=st(x.expirationTime<=I);if(I=r.unstable_now(),typeof U=="function"){x.callback=U,N(I),et=!0;break e}x===n(d)&&a(d),N(I)}else a(d);x=n(d)}if(x!==null)et=!0;else{var W=n(p);W!==null&&at(O,W.startTime-I),et=!1}}break t}finally{x=null,v=Z,y=!1}et=void 0}}finally{et?Y():L=!1}}}var Y;if(typeof A=="function")Y=function(){A(H)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,Q=K.port2;K.port1.onmessage=H,Y=function(){Q.postMessage(null)}}else Y=function(){_(H,0)};function at(I,et){F=_(function(){I(r.unstable_now())},et)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(I){I.callback=null},r.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<I?Math.floor(1e3/I):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_next=function(I){switch(v){case 1:case 2:case 3:var et=3;break;default:et=v}var Z=v;v=et;try{return I()}finally{v=Z}},r.unstable_requestPaint=function(){b=!0},r.unstable_runWithPriority=function(I,et){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var Z=v;v=I;try{return et()}finally{v=Z}},r.unstable_scheduleCallback=function(I,et,Z){var st=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?st+Z:st):Z=st,I){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=Z+U,I={id:g++,callback:et,priorityLevel:I,startTime:Z,expirationTime:U,sortIndex:-1},Z>st?(I.sortIndex=Z,t(p,I),n(d)===null&&I===n(p)&&(S?(w(F),F=-1):S=!0,at(O,Z-st))):(I.sortIndex=U,t(d,I),M||y||(M=!0,L||(L=!0,Y()))),I},r.unstable_shouldYield=T,r.unstable_wrapCallback=function(I){var et=v;return function(){var Z=v;v=et;try{return I.apply(this,arguments)}finally{v=Z}}}})(kh)),kh}var Dx;function ib(){return Dx||(Dx=1,Vh.exports=nb()),Vh.exports}var Xh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ux;function ab(){if(Ux)return Bn;Ux=1;var r=Ap();function t(d){var p="https://react.dev/errors/"+d;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+d+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(d,p,g){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:x==null?null:""+x,children:d,containerInfo:p,implementation:g}}var u=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(d,p){if(d==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Bn.createPortal=function(d,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(d,p,null,g)},Bn.flushSync=function(d){var p=u.T,g=a.p;try{if(u.T=null,a.p=2,d)return d()}finally{u.T=p,a.p=g,a.d.f()}},Bn.preconnect=function(d,p){typeof d=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(d,p))},Bn.prefetchDNS=function(d){typeof d=="string"&&a.d.D(d)},Bn.preinit=function(d,p){if(typeof d=="string"&&p&&typeof p.as=="string"){var g=p.as,x=f(g,p.crossOrigin),v=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(d,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:v,fetchPriority:y}):g==="script"&&a.d.X(d,{crossOrigin:x,integrity:v,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(d,p){if(typeof d=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=f(p.as,p.crossOrigin);a.d.M(d,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(d)},Bn.preload=function(d,p){if(typeof d=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,x=f(g,p.crossOrigin);a.d.L(d,g,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(d,p){if(typeof d=="string")if(p){var g=f(p.as,p.crossOrigin);a.d.m(d,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(d)},Bn.requestFormReset=function(d){a.d.r(d)},Bn.unstable_batchedUpdates=function(d,p){return d(p)},Bn.useFormState=function(d,p,g){return u.H.useFormState(d,p,g)},Bn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Bn.version="19.1.1",Bn}var Lx;function sb(){if(Lx)return Xh.exports;Lx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Xh.exports=ab(),Xh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx;function rb(){if(Nx)return il;Nx=1;var r=ib(),t=Ap(),n=sb();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function f(e){if(c(e)!==e)throw Error(a(188))}function d(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var h=s.return;if(h===null)break;var m=h.alternate;if(m===null){if(l=h.return,l!==null){s=l;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===s)return f(h),e;if(m===l)return f(h),i;m=m.sibling}throw Error(a(188))}if(s.return!==l.return)s=h,l=m;else{for(var E=!1,D=h.child;D;){if(D===s){E=!0,s=h,l=m;break}if(D===l){E=!0,l=h,s=m;break}D=D.sibling}if(!E){for(D=m.child;D;){if(D===s){E=!0,s=m,l=h;break}if(D===l){E=!0,l=m,s=h;break}D=D.sibling}if(!E)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function p(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=p(e),i!==null)return i;e=e.sibling}return null}var g=Object.assign,x=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),w=Symbol.for("react.consumer"),A=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),T=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var K=Symbol.for("react.client.reference");function Q(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case M:return"Fragment";case b:return"Profiler";case S:return"StrictMode";case O:return"Suspense";case L:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case y:return"Portal";case A:return(e.displayName||"Context")+".Provider";case w:return(e._context.displayName||"Context")+".Consumer";case N:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case F:return i=e.displayName||null,i!==null?i:Q(e.type)||"Memo";case V:i=e._payload,e=e._init;try{return Q(e(i))}catch{}}return null}var at=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,et=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},st=[],U=-1;function W(e){return{current:e}}function pt(e){0>U||(e.current=st[U],st[U]=null,U--)}function dt(e,i){U++,st[U]=e.current,e.current=i}var Mt=W(null),Rt=W(null),tt=W(null),vt=W(null);function yt(e,i){switch(dt(tt,i),dt(Rt,e),dt(Mt,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?ex(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=ex(i),e=nx(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pt(Mt),dt(Mt,e)}function Xt(){pt(Mt),pt(Rt),pt(tt)}function Et(e){e.memoizedState!==null&&dt(vt,e);var i=Mt.current,s=nx(i,e.type);i!==s&&(dt(Rt,e),dt(Mt,s))}function Ut(e){Rt.current===e&&(pt(Mt),pt(Rt)),vt.current===e&&(pt(vt),Jo._currentValue=Z)}var me=Object.prototype.hasOwnProperty,Kt=r.unstable_scheduleCallback,le=r.unstable_cancelCallback,X=r.unstable_shouldYield,re=r.unstable_requestPaint,Qt=r.unstable_now,ce=r.unstable_getCurrentPriorityLevel,Ht=r.unstable_ImmediatePriority,Se=r.unstable_UserBlockingPriority,Wt=r.unstable_NormalPriority,te=r.unstable_LowPriority,B=r.unstable_IdlePriority,R=r.log,lt=r.unstable_setDisableYieldValue,$=null,ut=null;function ft(e){if(typeof R=="function"&&lt(e),ut&&typeof ut.setStrictMode=="function")try{ut.setStrictMode($,e)}catch{}}var Pt=Math.clz32?Math.clz32:Ot,J=Math.log,wt=Math.LN2;function Ot(e){return e>>>=0,e===0?32:31-(J(e)/wt|0)|0}var Tt=256,Ct=4194304;function qt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ie(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var h=0,m=e.suspendedLanes,E=e.pingedLanes;e=e.warmLanes;var D=l&134217727;return D!==0?(l=D&~m,l!==0?h=qt(l):(E&=D,E!==0?h=qt(E):s||(s=D&~e,s!==0&&(h=qt(s))))):(D=l&~m,D!==0?h=qt(D):E!==0?h=qt(E):s||(s=l&~e,s!==0&&(h=qt(s)))),h===0?0:i!==0&&i!==h&&(i&m)===0&&(m=h&-h,s=i&-i,m>=s||m===32&&(s&4194048)!==0)?i:h}function Vt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function ue(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function q(){var e=Tt;return Tt<<=1,(Tt&4194048)===0&&(Tt=256),e}function Ft(){var e=Ct;return Ct<<=1,(Ct&62914560)===0&&(Ct=4194304),e}function zt(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function Nt(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Dt(e,i,s,l,h,m){var E=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var D=e.entanglements,G=e.expirationTimes,ct=e.hiddenUpdates;for(s=E&~s;0<s;){var _t=31-Pt(s),St=1<<_t;D[_t]=0,G[_t]=-1;var ht=ct[_t];if(ht!==null)for(ct[_t]=null,_t=0;_t<ht.length;_t++){var mt=ht[_t];mt!==null&&(mt.lane&=-536870913)}s&=~St}l!==0&&At(e,l,0),m!==0&&h===0&&e.tag!==0&&(e.suspendedLanes|=m&~(E&~i))}function At(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Pt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&4194090}function jt(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-Pt(s),h=1<<l;h&i|e[l]&i&&(e[l]|=i),s&=~h}}function fe(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Be(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ne(){var e=et.p;return e!==0?e:(e=window.event,e===void 0?32:bx(e.type))}function gi(e,i){var s=et.p;try{return et.p=e,i()}finally{et.p=s}}var pn=Math.random().toString(36).slice(2),Tn="__reactFiber$"+pn,Un="__reactProps$"+pn,ia="__reactContainer$"+pn,Ci="__reactEvents$"+pn,oo="__reactListeners$"+pn,Ll="__reactHandles$"+pn,lo="__reactResources$"+pn,Gi="__reactMarker$"+pn;function Zs(e){delete e[Tn],delete e[Un],delete e[Ci],delete e[oo],delete e[Ll]}function Di(e){var i=e[Tn];if(i)return i;for(var s=e.parentNode;s;){if(i=s[ia]||s[Tn]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=rx(e);e!==null;){if(s=e[Tn])return s;e=rx(e)}return i}e=s,s=e.parentNode}return null}function aa(e){if(e=e[Tn]||e[ia]){var i=e.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return e}return null}function Ua(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function La(e){var i=e[lo];return i||(i=e[lo]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function mn(e){e[Gi]=!0}var Nl=new Set,Pl={};function sa(e,i){Na(e,i),Na(e+"Capture",i)}function Na(e,i){for(Pl[e]=i,e=0;e<i.length;e++)Nl.add(i[e])}var P=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),it={},gt={};function xt(e){return me.call(gt,e)?!0:me.call(it,e)?!1:P.test(e)?gt[e]=!0:(it[e]=!0,!1)}function rt(e,i,s){if(xt(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function Lt(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function It(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}var Yt,kt;function ee(e){if(Yt===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);Yt=i&&i[1]||"",kt=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+e+kt}var ae=!1;function Jt(e,i){if(!e||ae)return"";ae=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(mt){var ht=mt}Reflect.construct(e,[],St)}else{try{St.call()}catch(mt){ht=mt}e.call(St.prototype)}}else{try{throw Error()}catch(mt){ht=mt}(St=e())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(mt){if(mt&&ht&&typeof mt.stack=="string")return[mt.stack,ht.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var h=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");h&&h.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),E=m[0],D=m[1];if(E&&D){var G=E.split(`
`),ct=D.split(`
`);for(h=l=0;l<G.length&&!G[l].includes("DetermineComponentFrameRoot");)l++;for(;h<ct.length&&!ct[h].includes("DetermineComponentFrameRoot");)h++;if(l===G.length||h===ct.length)for(l=G.length-1,h=ct.length-1;1<=l&&0<=h&&G[l]!==ct[h];)h--;for(;1<=l&&0<=h;l--,h--)if(G[l]!==ct[h]){if(l!==1||h!==1)do if(l--,h--,0>h||G[l]!==ct[h]){var _t=`
`+G[l].replace(" at new "," at ");return e.displayName&&_t.includes("<anonymous>")&&(_t=_t.replace("<anonymous>",e.displayName)),_t}while(1<=l&&0<=h);break}}}finally{ae=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?ee(s):""}function Ee(e){switch(e.tag){case 26:case 27:case 5:return ee(e.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 15:return Jt(e.type,!1);case 11:return Jt(e.type.render,!1);case 1:return Jt(e.type,!0);case 31:return ee("Activity");default:return""}}function Pe(e){try{var i="";do i+=Ee(e),e=e.return;while(e);return i}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}function Ce(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Je(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Fe(e){var i=Je(e)?"checked":"value",s=Object.getOwnPropertyDescriptor(e.constructor.prototype,i),l=""+e[i];if(!e.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var h=s.get,m=s.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return h.call(this)},set:function(E){l=""+E,m.call(this,E)}}),Object.defineProperty(e,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function ne(e){e._valueTracker||(e._valueTracker=Fe(e))}function Ke(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=Je(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function Ae(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Gn=/[\n"\\]/g;function _n(e){return e.replace(Gn,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Ln(e,i,s,l,h,m,E,D){e.name="",E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.type=E:e.removeAttribute("type"),i!=null?E==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+Ce(i)):e.value!==""+Ce(i)&&(e.value=""+Ce(i)):E!=="submit"&&E!=="reset"||e.removeAttribute("value"),i!=null?je(e,E,Ce(i)):s!=null?je(e,E,Ce(s)):l!=null&&e.removeAttribute("value"),h==null&&m!=null&&(e.defaultChecked=!!m),h!=null&&(e.checked=h&&typeof h!="function"&&typeof h!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?e.name=""+Ce(D):e.removeAttribute("name")}function Pa(e,i,s,l,h,m,E,D){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),i!=null||s!=null){if(!(m!=="submit"&&m!=="reset"||i!=null))return;s=s!=null?""+Ce(s):"",i=i!=null?""+Ce(i):s,D||i===e.value||(e.value=i),e.defaultValue=i}l=l??h,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=D?e.checked:!!l,e.defaultChecked=!!l,E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"&&(e.name=E)}function je(e,i,s){i==="number"&&Ae(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function rn(e,i,s,l){if(e=e.options,i){i={};for(var h=0;h<s.length;h++)i["$"+s[h]]=!0;for(s=0;s<e.length;s++)h=i.hasOwnProperty("$"+e[s].value),e[s].selected!==h&&(e[s].selected=h),h&&l&&(e[s].defaultSelected=!0)}else{for(s=""+Ce(s),i=null,h=0;h<e.length;h++){if(e[h].value===s){e[h].selected=!0,l&&(e[h].defaultSelected=!0);return}i!==null||e[h].disabled||(i=e[h])}i!==null&&(i.selected=!0)}}function Vn(e,i,s){if(i!=null&&(i=""+Ce(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+Ce(s):""}function An(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(at(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=Ce(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l)}function on(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var co=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vi(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||co.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function nm(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var h in i)l=i[h],i.hasOwnProperty(h)&&s[h]!==l&&Vi(e,h,l)}else for(var m in i)i.hasOwnProperty(m)&&Vi(e,m,i[m])}function Bu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var J_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(e){return $_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Fu=null;function Hu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ks=null,Qs=null;function im(e){var i=aa(e);if(i&&(e=i.stateNode)){var s=e[Un]||null;t:switch(e=i.stateNode,i.type){case"input":if(Ln(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+_n(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var h=l[Un]||null;if(!h)throw Error(a(90));Ln(l,h.value,h.defaultValue,h.defaultValue,h.checked,h.defaultChecked,h.type,h.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&Ke(l)}break t;case"textarea":Vn(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&rn(e,!!s.multiple,i,!1)}}}var Gu=!1;function am(e,i,s){if(Gu)return e(i,s);Gu=!0;try{var l=e(i);return l}finally{if(Gu=!1,(Ks!==null||Qs!==null)&&(yc(),Ks&&(i=Ks,e=Qs,Qs=Ks=null,im(i),e)))for(i=0;i<e.length;i++)im(e[i])}}function uo(e,i){var s=e.stateNode;if(s===null)return null;var l=s[Un]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vu=!1;if(ra)try{var fo={};Object.defineProperty(fo,"passive",{get:function(){Vu=!0}}),window.addEventListener("test",fo,fo),window.removeEventListener("test",fo,fo)}catch{Vu=!1}var Oa=null,ku=null,zl=null;function sm(){if(zl)return zl;var e,i=ku,s=i.length,l,h="value"in Oa?Oa.value:Oa.textContent,m=h.length;for(e=0;e<s&&i[e]===h[e];e++);var E=s-e;for(l=1;l<=E&&i[s-l]===h[m-l];l++);return zl=h.slice(e,1<l?1-l:void 0)}function Il(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Bl(){return!0}function rm(){return!1}function Kn(e){function i(s,l,h,m,E){this._reactName=s,this._targetInst=h,this.type=l,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var D in e)e.hasOwnProperty(D)&&(s=e[D],this[D]=s?s(m):m[D]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Bl:rm,this.isPropagationStopped=rm,this}return g(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),i}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=Kn(ms),ho=g({},ms,{view:0,detail:0}),t1=Kn(ho),Xu,Wu,po,Hl=g({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==po&&(po&&e.type==="mousemove"?(Xu=e.screenX-po.screenX,Wu=e.screenY-po.screenY):Wu=Xu=0,po=e),Xu)},movementY:function(e){return"movementY"in e?e.movementY:Wu}}),om=Kn(Hl),e1=g({},Hl,{dataTransfer:0}),n1=Kn(e1),i1=g({},ho,{relatedTarget:0}),qu=Kn(i1),a1=g({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),s1=Kn(a1),r1=g({},ms,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),o1=Kn(r1),l1=g({},ms,{data:0}),lm=Kn(l1),c1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},u1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function h1(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=f1[e])?!!i[e]:!1}function Yu(){return h1}var d1=g({},ho,{key:function(e){if(e.key){var i=c1[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Il(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?u1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yu,charCode:function(e){return e.type==="keypress"?Il(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Il(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),p1=Kn(d1),m1=g({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=Kn(m1),g1=g({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yu}),x1=Kn(g1),v1=g({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),_1=Kn(v1),y1=g({},Hl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),b1=Kn(y1),M1=g({},ms,{newState:0,oldState:0}),S1=Kn(M1),E1=[9,13,27,32],ju=ra&&"CompositionEvent"in window,mo=null;ra&&"documentMode"in document&&(mo=document.documentMode);var T1=ra&&"TextEvent"in window&&!mo,um=ra&&(!ju||mo&&8<mo&&11>=mo),fm=" ",hm=!1;function dm(e,i){switch(e){case"keyup":return E1.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Js=!1;function A1(e,i){switch(e){case"compositionend":return pm(i);case"keypress":return i.which!==32?null:(hm=!0,fm);case"textInput":return e=i.data,e===fm&&hm?null:e;default:return null}}function w1(e,i){if(Js)return e==="compositionend"||!ju&&dm(e,i)?(e=sm(),zl=ku=Oa=null,Js=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return um&&i.locale!=="ko"?null:i.data;default:return null}}var R1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!R1[e.type]:i==="textarea"}function gm(e,i,s,l){Ks?Qs?Qs.push(l):Qs=[l]:Ks=l,i=Ac(i,"onChange"),0<i.length&&(s=new Fl("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var go=null,xo=null;function C1(e){Kg(e,0)}function Gl(e){var i=Ua(e);if(Ke(i))return e}function xm(e,i){if(e==="change")return i}var vm=!1;if(ra){var Zu;if(ra){var Ku="oninput"in document;if(!Ku){var _m=document.createElement("div");_m.setAttribute("oninput","return;"),Ku=typeof _m.oninput=="function"}Zu=Ku}else Zu=!1;vm=Zu&&(!document.documentMode||9<document.documentMode)}function ym(){go&&(go.detachEvent("onpropertychange",bm),xo=go=null)}function bm(e){if(e.propertyName==="value"&&Gl(xo)){var i=[];gm(i,xo,e,Hu(e)),am(C1,i)}}function D1(e,i,s){e==="focusin"?(ym(),go=i,xo=s,go.attachEvent("onpropertychange",bm)):e==="focusout"&&ym()}function U1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gl(xo)}function L1(e,i){if(e==="click")return Gl(i)}function N1(e,i){if(e==="input"||e==="change")return Gl(i)}function P1(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var ai=typeof Object.is=="function"?Object.is:P1;function vo(e,i){if(ai(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var h=s[l];if(!me.call(i,h)||!ai(e[h],i[h]))return!1}return!0}function Mm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sm(e,i){var s=Mm(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=Mm(s)}}function Em(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Em(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Tm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Ae(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=Ae(e.document)}return i}function Qu(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var O1=ra&&"documentMode"in document&&11>=document.documentMode,$s=null,Ju=null,_o=null,$u=!1;function Am(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;$u||$s==null||$s!==Ae(l)||(l=$s,"selectionStart"in l&&Qu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_o&&vo(_o,l)||(_o=l,l=Ac(Ju,"onSelect"),0<l.length&&(i=new Fl("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=$s)))}function gs(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var tr={animationend:gs("Animation","AnimationEnd"),animationiteration:gs("Animation","AnimationIteration"),animationstart:gs("Animation","AnimationStart"),transitionrun:gs("Transition","TransitionRun"),transitionstart:gs("Transition","TransitionStart"),transitioncancel:gs("Transition","TransitionCancel"),transitionend:gs("Transition","TransitionEnd")},tf={},wm={};ra&&(wm=document.createElement("div").style,"AnimationEvent"in window||(delete tr.animationend.animation,delete tr.animationiteration.animation,delete tr.animationstart.animation),"TransitionEvent"in window||delete tr.transitionend.transition);function xs(e){if(tf[e])return tf[e];if(!tr[e])return e;var i=tr[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in wm)return tf[e]=i[s];return e}var Rm=xs("animationend"),Cm=xs("animationiteration"),Dm=xs("animationstart"),z1=xs("transitionrun"),I1=xs("transitionstart"),B1=xs("transitioncancel"),Um=xs("transitionend"),Lm=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function Ui(e,i){Lm.set(e,i),sa(i,[e])}var Nm=new WeakMap;function xi(e,i){if(typeof e=="object"&&e!==null){var s=Nm.get(e);return s!==void 0?s:(i={value:e,source:i,stack:Pe(i)},Nm.set(e,i),i)}return{value:e,source:i,stack:Pe(i)}}var vi=[],er=0,nf=0;function Vl(){for(var e=er,i=nf=er=0;i<e;){var s=vi[i];vi[i++]=null;var l=vi[i];vi[i++]=null;var h=vi[i];vi[i++]=null;var m=vi[i];if(vi[i++]=null,l!==null&&h!==null){var E=l.pending;E===null?h.next=h:(h.next=E.next,E.next=h),l.pending=h}m!==0&&Pm(s,h,m)}}function kl(e,i,s,l){vi[er++]=e,vi[er++]=i,vi[er++]=s,vi[er++]=l,nf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function af(e,i,s,l){return kl(e,i,s,l),Xl(e)}function nr(e,i){return kl(e,null,null,i),Xl(e)}function Pm(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var h=!1,m=e.return;m!==null;)m.childLanes|=s,l=m.alternate,l!==null&&(l.childLanes|=s),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(h=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,h&&i!==null&&(h=31-Pt(s),e=m.hiddenUpdates,l=e[h],l===null?e[h]=[i]:l.push(i),i.lane=s|536870912),m):null}function Xl(e){if(50<Xo)throw Xo=0,uh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var ir={};function F1(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,i,s,l){return new F1(e,i,s,l)}function sf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oa(e,i){var s=e.alternate;return s===null?(s=si(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Om(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Wl(e,i,s,l,h,m){var E=0;if(l=e,typeof e=="function")sf(e)&&(E=1);else if(typeof e=="string")E=Gy(e,s,Mt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case C:return e=si(31,s,i,h),e.elementType=C,e.lanes=m,e;case M:return vs(s.children,h,m,i);case S:E=8,h|=24;break;case b:return e=si(12,s,i,h|2),e.elementType=b,e.lanes=m,e;case O:return e=si(13,s,i,h),e.elementType=O,e.lanes=m,e;case L:return e=si(19,s,i,h),e.elementType=L,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _:case A:E=10;break t;case w:E=9;break t;case N:E=11;break t;case F:E=14;break t;case V:E=16,l=null;break t}E=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=si(E,s,i,h),i.elementType=e,i.type=l,i.lanes=m,i}function vs(e,i,s,l){return e=si(7,e,l,i),e.lanes=s,e}function rf(e,i,s){return e=si(6,e,null,i),e.lanes=s,e}function of(e,i,s){return i=si(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var ar=[],sr=0,ql=null,Yl=0,_i=[],yi=0,_s=null,la=1,ca="";function ys(e,i){ar[sr++]=Yl,ar[sr++]=ql,ql=e,Yl=i}function zm(e,i,s){_i[yi++]=la,_i[yi++]=ca,_i[yi++]=_s,_s=e;var l=la;e=ca;var h=32-Pt(l)-1;l&=~(1<<h),s+=1;var m=32-Pt(i)+h;if(30<m){var E=h-h%5;m=(l&(1<<E)-1).toString(32),l>>=E,h-=E,la=1<<32-Pt(i)+h|s<<h|l,ca=m+e}else la=1<<m|s<<h|l,ca=e}function lf(e){e.return!==null&&(ys(e,1),zm(e,1,0))}function cf(e){for(;e===ql;)ql=ar[--sr],ar[sr]=null,Yl=ar[--sr],ar[sr]=null;for(;e===_s;)_s=_i[--yi],_i[yi]=null,ca=_i[--yi],_i[yi]=null,la=_i[--yi],_i[yi]=null}var kn=null,nn=null,Oe=!1,bs=null,ki=!1,uf=Error(a(519));function Ms(e){var i=Error(a(418,""));throw Mo(xi(i,e)),uf}function Im(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[Tn]=e,i[Un]=l,s){case"dialog":Re("cancel",i),Re("close",i);break;case"iframe":case"object":case"embed":Re("load",i);break;case"video":case"audio":for(s=0;s<qo.length;s++)Re(qo[s],i);break;case"source":Re("error",i);break;case"img":case"image":case"link":Re("error",i),Re("load",i);break;case"details":Re("toggle",i);break;case"input":Re("invalid",i),Pa(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),ne(i);break;case"select":Re("invalid",i);break;case"textarea":Re("invalid",i),An(i,l.value,l.defaultValue,l.children),ne(i)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||tx(i.textContent,s)?(l.popover!=null&&(Re("beforetoggle",i),Re("toggle",i)),l.onScroll!=null&&Re("scroll",i),l.onScrollEnd!=null&&Re("scrollend",i),l.onClick!=null&&(i.onclick=wc),i=!0):i=!1,i||Ms(e)}function Bm(e){for(kn=e.return;kn;)switch(kn.tag){case 5:case 13:ki=!1;return;case 27:case 3:ki=!0;return;default:kn=kn.return}}function yo(e){if(e!==kn)return!1;if(!Oe)return Bm(e),Oe=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Ah(e.type,e.memoizedProps)),s=!s),s&&nn&&Ms(e),Bm(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));t:{for(e=e.nextSibling,i=0;e;){if(e.nodeType===8)if(s=e.data,s==="/$"){if(i===0){nn=Ni(e.nextSibling);break t}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++;e=e.nextSibling}nn=null}}else i===27?(i=nn,Qa(e.type)?(e=Dh,Dh=null,nn=e):nn=i):nn=kn?Ni(e.stateNode.nextSibling):null;return!0}function bo(){nn=kn=null,Oe=!1}function Fm(){var e=bs;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),bs=null),e}function Mo(e){bs===null?bs=[e]:bs.push(e)}var ff=W(null),Ss=null,ua=null;function za(e,i,s){dt(ff,i._currentValue),i._currentValue=s}function fa(e){e._currentValue=ff.current,pt(ff)}function hf(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function df(e,i,s,l){var h=e.child;for(h!==null&&(h.return=e);h!==null;){var m=h.dependencies;if(m!==null){var E=h.child;m=m.firstContext;t:for(;m!==null;){var D=m;m=h;for(var G=0;G<i.length;G++)if(D.context===i[G]){m.lanes|=s,D=m.alternate,D!==null&&(D.lanes|=s),hf(m.return,s,e),l||(E=null);break t}m=D.next}}else if(h.tag===18){if(E=h.return,E===null)throw Error(a(341));E.lanes|=s,m=E.alternate,m!==null&&(m.lanes|=s),hf(E,s,e),E=null}else E=h.child;if(E!==null)E.return=h;else for(E=h;E!==null;){if(E===e){E=null;break}if(h=E.sibling,h!==null){h.return=E.return,E=h;break}E=E.return}h=E}}function So(e,i,s,l){e=null;for(var h=i,m=!1;h!==null;){if(!m){if((h.flags&524288)!==0)m=!0;else if((h.flags&262144)!==0)break}if(h.tag===10){var E=h.alternate;if(E===null)throw Error(a(387));if(E=E.memoizedProps,E!==null){var D=h.type;ai(h.pendingProps.value,E.value)||(e!==null?e.push(D):e=[D])}}else if(h===vt.current){if(E=h.alternate,E===null)throw Error(a(387));E.memoizedState.memoizedState!==h.memoizedState.memoizedState&&(e!==null?e.push(Jo):e=[Jo])}h=h.return}e!==null&&df(i,e,s,l),i.flags|=262144}function jl(e){for(e=e.firstContext;e!==null;){if(!ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Es(e){Ss=e,ua=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function In(e){return Hm(Ss,e)}function Zl(e,i){return Ss===null&&Es(e),Hm(e,i)}function Hm(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},ua===null){if(e===null)throw Error(a(308));ua=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else ua=ua.next=i;return s}var H1=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},G1=r.unstable_scheduleCallback,V1=r.unstable_NormalPriority,yn={$$typeof:A,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new H1,data:new Map,refCount:0}}function Eo(e){e.refCount--,e.refCount===0&&G1(V1,function(){e.controller.abort()})}var To=null,mf=0,rr=0,or=null;function k1(e,i){if(To===null){var s=To=[];mf=0,rr=xh(),or={status:"pending",value:void 0,then:function(l){s.push(l)}}}return mf++,i.then(Gm,Gm),i}function Gm(){if(--mf===0&&To!==null){or!==null&&(or.status="fulfilled");var e=To;To=null,rr=0,or=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function X1(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(h){s.push(h)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var h=0;h<s.length;h++)(0,s[h])(i)},function(h){for(l.status="rejected",l.reason=h,h=0;h<s.length;h++)(0,s[h])(void 0)}),l}var Vm=I.S;I.S=function(e,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&k1(e,i),Vm!==null&&Vm(e,i)};var Ts=W(null);function gf(){var e=Ts.current;return e!==null?e:Qe.pooledCache}function Kl(e,i){i===null?dt(Ts,Ts.current):dt(Ts,i.pool)}function km(){var e=gf();return e===null?null:{parent:yn._currentValue,pool:e}}var Ao=Error(a(460)),Xm=Error(a(474)),Ql=Error(a(542)),xf={then:function(){}};function Wm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jl(){}function qm(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(Jl,Jl),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,jm(e),e;default:if(typeof i.status=="string")i.then(Jl,Jl);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var h=i;h.status="fulfilled",h.value=l}},function(l){if(i.status==="pending"){var h=i;h.status="rejected",h.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,jm(e),e}throw wo=i,Ao}}var wo=null;function Ym(){if(wo===null)throw Error(a(459));var e=wo;return wo=null,e}function jm(e){if(e===Ao||e===Ql)throw Error(a(483))}var Ia=!1;function vf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _f(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(He&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,i=Xl(e),Pm(e,null,s),i}return kl(e,l,i,s),Xl(e)}function Ro(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,jt(e,s)}}function yf(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var h=null,m=null;if(s=s.firstBaseUpdate,s!==null){do{var E={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};m===null?h=m=E:m=m.next=E,s=s.next}while(s!==null);m===null?h=m=i:m=m.next=i}else h=m=i;s={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var bf=!1;function Co(){if(bf){var e=or;if(e!==null)throw e}}function Do(e,i,s,l){bf=!1;var h=e.updateQueue;Ia=!1;var m=h.firstBaseUpdate,E=h.lastBaseUpdate,D=h.shared.pending;if(D!==null){h.shared.pending=null;var G=D,ct=G.next;G.next=null,E===null?m=ct:E.next=ct,E=G;var _t=e.alternate;_t!==null&&(_t=_t.updateQueue,D=_t.lastBaseUpdate,D!==E&&(D===null?_t.firstBaseUpdate=ct:D.next=ct,_t.lastBaseUpdate=G))}if(m!==null){var St=h.baseState;E=0,_t=ct=G=null,D=m;do{var ht=D.lane&-536870913,mt=ht!==D.lane;if(mt?(De&ht)===ht:(l&ht)===ht){ht!==0&&ht===rr&&(bf=!0),_t!==null&&(_t=_t.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});t:{var he=e,se=D;ht=i;var We=s;switch(se.tag){case 1:if(he=se.payload,typeof he=="function"){St=he.call(We,St,ht);break t}St=he;break t;case 3:he.flags=he.flags&-65537|128;case 0:if(he=se.payload,ht=typeof he=="function"?he.call(We,St,ht):he,ht==null)break t;St=g({},St,ht);break t;case 2:Ia=!0}}ht=D.callback,ht!==null&&(e.flags|=64,mt&&(e.flags|=8192),mt=h.callbacks,mt===null?h.callbacks=[ht]:mt.push(ht))}else mt={lane:ht,tag:D.tag,payload:D.payload,callback:D.callback,next:null},_t===null?(ct=_t=mt,G=St):_t=_t.next=mt,E|=ht;if(D=D.next,D===null){if(D=h.shared.pending,D===null)break;mt=D,D=mt.next,mt.next=null,h.lastBaseUpdate=mt,h.shared.pending=null}}while(!0);_t===null&&(G=St),h.baseState=G,h.firstBaseUpdate=ct,h.lastBaseUpdate=_t,m===null&&(h.shared.lanes=0),Ya|=E,e.lanes=E,e.memoizedState=St}}function Zm(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function Km(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)Zm(s[e],i)}var lr=W(null),$l=W(0);function Qm(e,i){e=va,dt($l,e),dt(lr,i),va=e|i.baseLanes}function Mf(){dt($l,va),dt(lr,lr.current)}function Sf(){va=$l.current,pt(lr),pt($l)}var Ha=0,Me=null,ke=null,gn=null,tc=!1,cr=!1,As=!1,ec=0,Uo=0,ur=null,W1=0;function ln(){throw Error(a(321))}function Ef(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!ai(e[s],i[s]))return!1;return!0}function Tf(e,i,s,l,h,m){return Ha=m,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,I.H=e===null||e.memoizedState===null?P0:O0,As=!1,m=s(l,h),As=!1,cr&&(m=$m(i,s,l,h)),Jm(e),m}function Jm(e){I.H=oc;var i=ke!==null&&ke.next!==null;if(Ha=0,gn=ke=Me=null,tc=!1,Uo=0,ur=null,i)throw Error(a(300));e===null||wn||(e=e.dependencies,e!==null&&jl(e)&&(wn=!0))}function $m(e,i,s,l){Me=e;var h=0;do{if(cr&&(ur=null),Uo=0,cr=!1,25<=h)throw Error(a(301));if(h+=1,gn=ke=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}I.H=J1,m=i(s,l)}while(cr);return m}function q1(){var e=I.H,i=e.useState()[0];return i=typeof i.then=="function"?Lo(i):i,e=e.useState()[0],(ke!==null?ke.memoizedState:null)!==e&&(Me.flags|=1024),i}function Af(){var e=ec!==0;return ec=0,e}function wf(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function Rf(e){if(tc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}tc=!1}Ha=0,gn=ke=Me=null,cr=!1,Uo=ec=0,ur=null}function Qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Me.memoizedState=gn=e:gn=gn.next=e,gn}function xn(){if(ke===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var i=gn===null?Me.memoizedState:gn.next;if(i!==null)gn=i,ke=e;else{if(e===null)throw Me.alternate===null?Error(a(467)):Error(a(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},gn===null?Me.memoizedState=gn=e:gn=gn.next=e}return gn}function Cf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lo(e){var i=Uo;return Uo+=1,ur===null&&(ur=[]),e=qm(ur,e,i),i=Me,(gn===null?i.memoizedState:gn.next)===null&&(i=i.alternate,I.H=i===null||i.memoizedState===null?P0:O0),e}function nc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Lo(e);if(e.$$typeof===A)return In(e)}throw Error(a(438,String(e)))}function Df(e){var i=null,s=Me.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=Me.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(h){return h.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=Cf(),Me.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=T;return i.index++,s}function ha(e,i){return typeof i=="function"?i(e):i}function ic(e){var i=xn();return Uf(i,ke,e)}function Uf(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var h=e.baseQueue,m=l.pending;if(m!==null){if(h!==null){var E=h.next;h.next=m.next,m.next=E}i.baseQueue=h=m,l.pending=null}if(m=e.baseState,h===null)e.memoizedState=m;else{i=h.next;var D=E=null,G=null,ct=i,_t=!1;do{var St=ct.lane&-536870913;if(St!==ct.lane?(De&St)===St:(Ha&St)===St){var ht=ct.revertLane;if(ht===0)G!==null&&(G=G.next={lane:0,revertLane:0,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null}),St===rr&&(_t=!0);else if((Ha&ht)===ht){ct=ct.next,ht===rr&&(_t=!0);continue}else St={lane:0,revertLane:ct.revertLane,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null},G===null?(D=G=St,E=m):G=G.next=St,Me.lanes|=ht,Ya|=ht;St=ct.action,As&&s(m,St),m=ct.hasEagerState?ct.eagerState:s(m,St)}else ht={lane:St,revertLane:ct.revertLane,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null},G===null?(D=G=ht,E=m):G=G.next=ht,Me.lanes|=St,Ya|=St;ct=ct.next}while(ct!==null&&ct!==i);if(G===null?E=m:G.next=D,!ai(m,e.memoizedState)&&(wn=!0,_t&&(s=or,s!==null)))throw s;e.memoizedState=m,e.baseState=E,e.baseQueue=G,l.lastRenderedState=m}return h===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Lf(e){var i=xn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,h=s.pending,m=i.memoizedState;if(h!==null){s.pending=null;var E=h=h.next;do m=e(m,E.action),E=E.next;while(E!==h);ai(m,i.memoizedState)||(wn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),s.lastRenderedState=m}return[m,l]}function t0(e,i,s){var l=Me,h=xn(),m=Oe;if(m){if(s===void 0)throw Error(a(407));s=s()}else s=i();var E=!ai((ke||h).memoizedState,s);E&&(h.memoizedState=s,wn=!0),h=h.queue;var D=i0.bind(null,l,h,e);if(No(2048,8,D,[e]),h.getSnapshot!==i||E||gn!==null&&gn.memoizedState.tag&1){if(l.flags|=2048,fr(9,ac(),n0.bind(null,l,h,s,i),null),Qe===null)throw Error(a(349));m||(Ha&124)!==0||e0(l,i,s)}return s}function e0(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=Me.updateQueue,i===null?(i=Cf(),Me.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function n0(e,i,s,l){i.value=s,i.getSnapshot=l,a0(i)&&s0(e)}function i0(e,i,s){return s(function(){a0(i)&&s0(e)})}function a0(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!ai(e,s)}catch{return!0}}function s0(e){var i=nr(e,2);i!==null&&ui(i,e,2)}function Nf(e){var i=Qn();if(typeof e=="function"){var s=e;if(e=s(),As){ft(!0);try{s()}finally{ft(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:e},i}function r0(e,i,s,l){return e.baseState=s,Uf(e,ke,typeof l=="function"?l:ha)}function Y1(e,i,s,l,h){if(rc(e))throw Error(a(485));if(e=i.action,e!==null){var m={payload:h,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(E){m.listeners.push(E)}};I.T!==null?s(!0):m.isTransition=!1,l(m),s=i.pending,s===null?(m.next=i.pending=m,o0(i,m)):(m.next=s.next,i.pending=s.next=m)}}function o0(e,i){var s=i.action,l=i.payload,h=e.state;if(i.isTransition){var m=I.T,E={};I.T=E;try{var D=s(h,l),G=I.S;G!==null&&G(E,D),l0(e,i,D)}catch(ct){Pf(e,i,ct)}finally{I.T=m}}else try{m=s(h,l),l0(e,i,m)}catch(ct){Pf(e,i,ct)}}function l0(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){c0(e,i,l)},function(l){return Pf(e,i,l)}):c0(e,i,s)}function c0(e,i,s){i.status="fulfilled",i.value=s,u0(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,o0(e,s)))}function Pf(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,u0(i),i=i.next;while(i!==l)}e.action=null}function u0(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function f0(e,i){return i}function h0(e,i){if(Oe){var s=Qe.formState;if(s!==null){t:{var l=Me;if(Oe){if(nn){e:{for(var h=nn,m=ki;h.nodeType!==8;){if(!m){h=null;break e}if(h=Ni(h.nextSibling),h===null){h=null;break e}}m=h.data,h=m==="F!"||m==="F"?h:null}if(h){nn=Ni(h.nextSibling),l=h.data==="F!";break t}}Ms(l)}l=!1}l&&(i=s[0])}}return s=Qn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:f0,lastRenderedState:i},s.queue=l,s=U0.bind(null,Me,l),l.dispatch=s,l=Nf(!1),m=Ff.bind(null,Me,!1,l.queue),l=Qn(),h={state:i,dispatch:null,action:e,pending:null},l.queue=h,s=Y1.bind(null,Me,h,m,s),h.dispatch=s,l.memoizedState=e,[i,s,!1]}function d0(e){var i=xn();return p0(i,ke,e)}function p0(e,i,s){if(i=Uf(e,i,f0)[0],e=ic(ha)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Lo(i)}catch(E){throw E===Ao?Ql:E}else l=i;i=xn();var h=i.queue,m=h.dispatch;return s!==i.memoizedState&&(Me.flags|=2048,fr(9,ac(),j1.bind(null,h,s),null)),[l,m,e]}function j1(e,i){e.action=i}function m0(e){var i=xn(),s=ke;if(s!==null)return p0(i,s,e);xn(),i=i.memoizedState,s=xn();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function fr(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=Me.updateQueue,i===null&&(i=Cf(),Me.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function ac(){return{destroy:void 0,resource:void 0}}function g0(){return xn().memoizedState}function sc(e,i,s,l){var h=Qn();l=l===void 0?null:l,Me.flags|=e,h.memoizedState=fr(1|i,ac(),s,l)}function No(e,i,s,l){var h=xn();l=l===void 0?null:l;var m=h.memoizedState.inst;ke!==null&&l!==null&&Ef(l,ke.memoizedState.deps)?h.memoizedState=fr(i,m,s,l):(Me.flags|=e,h.memoizedState=fr(1|i,m,s,l))}function x0(e,i){sc(8390656,8,e,i)}function v0(e,i){No(2048,8,e,i)}function _0(e,i){return No(4,2,e,i)}function y0(e,i){return No(4,4,e,i)}function b0(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function M0(e,i,s){s=s!=null?s.concat([e]):null,No(4,4,b0.bind(null,i,e),s)}function Of(){}function S0(e,i){var s=xn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Ef(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function E0(e,i){var s=xn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Ef(i,l[1]))return l[0];if(l=e(),As){ft(!0);try{e()}finally{ft(!1)}}return s.memoizedState=[l,i],l}function zf(e,i,s){return s===void 0||(Ha&1073741824)!==0?e.memoizedState=i:(e.memoizedState=s,e=wg(),Me.lanes|=e,Ya|=e,s)}function T0(e,i,s,l){return ai(s,i)?s:lr.current!==null?(e=zf(e,s,l),ai(e,i)||(wn=!0),e):(Ha&42)===0?(wn=!0,e.memoizedState=s):(e=wg(),Me.lanes|=e,Ya|=e,i)}function A0(e,i,s,l,h){var m=et.p;et.p=m!==0&&8>m?m:8;var E=I.T,D={};I.T=D,Ff(e,!1,i,s);try{var G=h(),ct=I.S;if(ct!==null&&ct(D,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var _t=X1(G,l);Po(e,i,_t,ci(e))}else Po(e,i,l,ci(e))}catch(St){Po(e,i,{then:function(){},status:"rejected",reason:St},ci())}finally{et.p=m,I.T=E}}function Z1(){}function If(e,i,s,l){if(e.tag!==5)throw Error(a(476));var h=w0(e).queue;A0(e,h,i,Z,s===null?Z1:function(){return R0(e),s(l)})}function w0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:Z},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function R0(e){var i=w0(e).next.queue;Po(e,i,{},ci())}function Bf(){return In(Jo)}function C0(){return xn().memoizedState}function D0(){return xn().memoizedState}function K1(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=ci();e=Ba(s);var l=Fa(i,e,s);l!==null&&(ui(l,i,s),Ro(l,i,s)),i={cache:pf()},e.payload=i;return}i=i.return}}function Q1(e,i,s){var l=ci();s={lane:l,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null},rc(e)?L0(i,s):(s=af(e,i,s,l),s!==null&&(ui(s,e,l),N0(s,i,l)))}function U0(e,i,s){var l=ci();Po(e,i,s,l)}function Po(e,i,s,l){var h={lane:l,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null};if(rc(e))L0(i,h);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,D=m(E,s);if(h.hasEagerState=!0,h.eagerState=D,ai(D,E))return kl(e,i,h,0),Qe===null&&Vl(),!1}catch{}finally{}if(s=af(e,i,h,l),s!==null)return ui(s,e,l),N0(s,i,l),!0}return!1}function Ff(e,i,s,l){if(l={lane:2,revertLane:xh(),action:l,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(i)throw Error(a(479))}else i=af(e,s,l,2),i!==null&&ui(i,e,2)}function rc(e){var i=e.alternate;return e===Me||i!==null&&i===Me}function L0(e,i){cr=tc=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function N0(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,jt(e,s)}}var oc={readContext:In,use:nc,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln},P0={readContext:In,use:nc,useCallback:function(e,i){return Qn().memoizedState=[e,i===void 0?null:i],e},useContext:In,useEffect:x0,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,sc(4194308,4,b0.bind(null,i,e),s)},useLayoutEffect:function(e,i){return sc(4194308,4,e,i)},useInsertionEffect:function(e,i){sc(4,2,e,i)},useMemo:function(e,i){var s=Qn();i=i===void 0?null:i;var l=e();if(As){ft(!0);try{e()}finally{ft(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=Qn();if(s!==void 0){var h=s(i);if(As){ft(!0);try{s(i)}finally{ft(!1)}}}else h=i;return l.memoizedState=l.baseState=h,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:h},l.queue=e,e=e.dispatch=Q1.bind(null,Me,e),[l.memoizedState,e]},useRef:function(e){var i=Qn();return e={current:e},i.memoizedState=e},useState:function(e){e=Nf(e);var i=e.queue,s=U0.bind(null,Me,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:Of,useDeferredValue:function(e,i){var s=Qn();return zf(s,e,i)},useTransition:function(){var e=Nf(!1);return e=A0.bind(null,Me,e.queue,!0,!1),Qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=Me,h=Qn();if(Oe){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),Qe===null)throw Error(a(349));(De&124)!==0||e0(l,i,s)}h.memoizedState=s;var m={value:s,getSnapshot:i};return h.queue=m,x0(i0.bind(null,l,m,e),[e]),l.flags|=2048,fr(9,ac(),n0.bind(null,l,m,s,i),null),s},useId:function(){var e=Qn(),i=Qe.identifierPrefix;if(Oe){var s=ca,l=la;s=(l&~(1<<32-Pt(l)-1)).toString(32)+s,i="«"+i+"R"+s,s=ec++,0<s&&(i+="H"+s.toString(32)),i+="»"}else s=W1++,i="«"+i+"r"+s.toString(32)+"»";return e.memoizedState=i},useHostTransitionStatus:Bf,useFormState:h0,useActionState:h0,useOptimistic:function(e){var i=Qn();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Ff.bind(null,Me,!0,s),s.dispatch=i,[e,i]},useMemoCache:Df,useCacheRefresh:function(){return Qn().memoizedState=K1.bind(null,Me)}},O0={readContext:In,use:nc,useCallback:S0,useContext:In,useEffect:v0,useImperativeHandle:M0,useInsertionEffect:_0,useLayoutEffect:y0,useMemo:E0,useReducer:ic,useRef:g0,useState:function(){return ic(ha)},useDebugValue:Of,useDeferredValue:function(e,i){var s=xn();return T0(s,ke.memoizedState,e,i)},useTransition:function(){var e=ic(ha)[0],i=xn().memoizedState;return[typeof e=="boolean"?e:Lo(e),i]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Bf,useFormState:d0,useActionState:d0,useOptimistic:function(e,i){var s=xn();return r0(s,ke,e,i)},useMemoCache:Df,useCacheRefresh:D0},J1={readContext:In,use:nc,useCallback:S0,useContext:In,useEffect:v0,useImperativeHandle:M0,useInsertionEffect:_0,useLayoutEffect:y0,useMemo:E0,useReducer:Lf,useRef:g0,useState:function(){return Lf(ha)},useDebugValue:Of,useDeferredValue:function(e,i){var s=xn();return ke===null?zf(s,e,i):T0(s,ke.memoizedState,e,i)},useTransition:function(){var e=Lf(ha)[0],i=xn().memoizedState;return[typeof e=="boolean"?e:Lo(e),i]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Bf,useFormState:m0,useActionState:m0,useOptimistic:function(e,i){var s=xn();return ke!==null?r0(s,ke,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:Df,useCacheRefresh:D0},hr=null,Oo=0;function lc(e){var i=Oo;return Oo+=1,hr===null&&(hr=[]),qm(hr,e,i)}function zo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function cc(e,i){throw i.$$typeof===x?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function z0(e){var i=e._init;return i(e._payload)}function I0(e){function i(nt,j){if(e){var ot=nt.deletions;ot===null?(nt.deletions=[j],nt.flags|=16):ot.push(j)}}function s(nt,j){if(!e)return null;for(;j!==null;)i(nt,j),j=j.sibling;return null}function l(nt){for(var j=new Map;nt!==null;)nt.key!==null?j.set(nt.key,nt):j.set(nt.index,nt),nt=nt.sibling;return j}function h(nt,j){return nt=oa(nt,j),nt.index=0,nt.sibling=null,nt}function m(nt,j,ot){return nt.index=ot,e?(ot=nt.alternate,ot!==null?(ot=ot.index,ot<j?(nt.flags|=67108866,j):ot):(nt.flags|=67108866,j)):(nt.flags|=1048576,j)}function E(nt){return e&&nt.alternate===null&&(nt.flags|=67108866),nt}function D(nt,j,ot,bt){return j===null||j.tag!==6?(j=rf(ot,nt.mode,bt),j.return=nt,j):(j=h(j,ot),j.return=nt,j)}function G(nt,j,ot,bt){var Zt=ot.type;return Zt===M?_t(nt,j,ot.props.children,bt,ot.key):j!==null&&(j.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===V&&z0(Zt)===j.type)?(j=h(j,ot.props),zo(j,ot),j.return=nt,j):(j=Wl(ot.type,ot.key,ot.props,null,nt.mode,bt),zo(j,ot),j.return=nt,j)}function ct(nt,j,ot,bt){return j===null||j.tag!==4||j.stateNode.containerInfo!==ot.containerInfo||j.stateNode.implementation!==ot.implementation?(j=of(ot,nt.mode,bt),j.return=nt,j):(j=h(j,ot.children||[]),j.return=nt,j)}function _t(nt,j,ot,bt,Zt){return j===null||j.tag!==7?(j=vs(ot,nt.mode,bt,Zt),j.return=nt,j):(j=h(j,ot),j.return=nt,j)}function St(nt,j,ot){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=rf(""+j,nt.mode,ot),j.return=nt,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case v:return ot=Wl(j.type,j.key,j.props,null,nt.mode,ot),zo(ot,j),ot.return=nt,ot;case y:return j=of(j,nt.mode,ot),j.return=nt,j;case V:var bt=j._init;return j=bt(j._payload),St(nt,j,ot)}if(at(j)||Y(j))return j=vs(j,nt.mode,ot,null),j.return=nt,j;if(typeof j.then=="function")return St(nt,lc(j),ot);if(j.$$typeof===A)return St(nt,Zl(nt,j),ot);cc(nt,j)}return null}function ht(nt,j,ot,bt){var Zt=j!==null?j.key:null;if(typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint")return Zt!==null?null:D(nt,j,""+ot,bt);if(typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case v:return ot.key===Zt?G(nt,j,ot,bt):null;case y:return ot.key===Zt?ct(nt,j,ot,bt):null;case V:return Zt=ot._init,ot=Zt(ot._payload),ht(nt,j,ot,bt)}if(at(ot)||Y(ot))return Zt!==null?null:_t(nt,j,ot,bt,null);if(typeof ot.then=="function")return ht(nt,j,lc(ot),bt);if(ot.$$typeof===A)return ht(nt,j,Zl(nt,ot),bt);cc(nt,ot)}return null}function mt(nt,j,ot,bt,Zt){if(typeof bt=="string"&&bt!==""||typeof bt=="number"||typeof bt=="bigint")return nt=nt.get(ot)||null,D(j,nt,""+bt,Zt);if(typeof bt=="object"&&bt!==null){switch(bt.$$typeof){case v:return nt=nt.get(bt.key===null?ot:bt.key)||null,G(j,nt,bt,Zt);case y:return nt=nt.get(bt.key===null?ot:bt.key)||null,ct(j,nt,bt,Zt);case V:var Te=bt._init;return bt=Te(bt._payload),mt(nt,j,ot,bt,Zt)}if(at(bt)||Y(bt))return nt=nt.get(ot)||null,_t(j,nt,bt,Zt,null);if(typeof bt.then=="function")return mt(nt,j,ot,lc(bt),Zt);if(bt.$$typeof===A)return mt(nt,j,ot,Zl(j,bt),Zt);cc(j,bt)}return null}function he(nt,j,ot,bt){for(var Zt=null,Te=null,$t=j,oe=j=0,Cn=null;$t!==null&&oe<ot.length;oe++){$t.index>oe?(Cn=$t,$t=null):Cn=$t.sibling;var Le=ht(nt,$t,ot[oe],bt);if(Le===null){$t===null&&($t=Cn);break}e&&$t&&Le.alternate===null&&i(nt,$t),j=m(Le,j,oe),Te===null?Zt=Le:Te.sibling=Le,Te=Le,$t=Cn}if(oe===ot.length)return s(nt,$t),Oe&&ys(nt,oe),Zt;if($t===null){for(;oe<ot.length;oe++)$t=St(nt,ot[oe],bt),$t!==null&&(j=m($t,j,oe),Te===null?Zt=$t:Te.sibling=$t,Te=$t);return Oe&&ys(nt,oe),Zt}for($t=l($t);oe<ot.length;oe++)Cn=mt($t,nt,oe,ot[oe],bt),Cn!==null&&(e&&Cn.alternate!==null&&$t.delete(Cn.key===null?oe:Cn.key),j=m(Cn,j,oe),Te===null?Zt=Cn:Te.sibling=Cn,Te=Cn);return e&&$t.forEach(function(ns){return i(nt,ns)}),Oe&&ys(nt,oe),Zt}function se(nt,j,ot,bt){if(ot==null)throw Error(a(151));for(var Zt=null,Te=null,$t=j,oe=j=0,Cn=null,Le=ot.next();$t!==null&&!Le.done;oe++,Le=ot.next()){$t.index>oe?(Cn=$t,$t=null):Cn=$t.sibling;var ns=ht(nt,$t,Le.value,bt);if(ns===null){$t===null&&($t=Cn);break}e&&$t&&ns.alternate===null&&i(nt,$t),j=m(ns,j,oe),Te===null?Zt=ns:Te.sibling=ns,Te=ns,$t=Cn}if(Le.done)return s(nt,$t),Oe&&ys(nt,oe),Zt;if($t===null){for(;!Le.done;oe++,Le=ot.next())Le=St(nt,Le.value,bt),Le!==null&&(j=m(Le,j,oe),Te===null?Zt=Le:Te.sibling=Le,Te=Le);return Oe&&ys(nt,oe),Zt}for($t=l($t);!Le.done;oe++,Le=ot.next())Le=mt($t,nt,oe,Le.value,bt),Le!==null&&(e&&Le.alternate!==null&&$t.delete(Le.key===null?oe:Le.key),j=m(Le,j,oe),Te===null?Zt=Le:Te.sibling=Le,Te=Le);return e&&$t.forEach(function($y){return i(nt,$y)}),Oe&&ys(nt,oe),Zt}function We(nt,j,ot,bt){if(typeof ot=="object"&&ot!==null&&ot.type===M&&ot.key===null&&(ot=ot.props.children),typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case v:t:{for(var Zt=ot.key;j!==null;){if(j.key===Zt){if(Zt=ot.type,Zt===M){if(j.tag===7){s(nt,j.sibling),bt=h(j,ot.props.children),bt.return=nt,nt=bt;break t}}else if(j.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===V&&z0(Zt)===j.type){s(nt,j.sibling),bt=h(j,ot.props),zo(bt,ot),bt.return=nt,nt=bt;break t}s(nt,j);break}else i(nt,j);j=j.sibling}ot.type===M?(bt=vs(ot.props.children,nt.mode,bt,ot.key),bt.return=nt,nt=bt):(bt=Wl(ot.type,ot.key,ot.props,null,nt.mode,bt),zo(bt,ot),bt.return=nt,nt=bt)}return E(nt);case y:t:{for(Zt=ot.key;j!==null;){if(j.key===Zt)if(j.tag===4&&j.stateNode.containerInfo===ot.containerInfo&&j.stateNode.implementation===ot.implementation){s(nt,j.sibling),bt=h(j,ot.children||[]),bt.return=nt,nt=bt;break t}else{s(nt,j);break}else i(nt,j);j=j.sibling}bt=of(ot,nt.mode,bt),bt.return=nt,nt=bt}return E(nt);case V:return Zt=ot._init,ot=Zt(ot._payload),We(nt,j,ot,bt)}if(at(ot))return he(nt,j,ot,bt);if(Y(ot)){if(Zt=Y(ot),typeof Zt!="function")throw Error(a(150));return ot=Zt.call(ot),se(nt,j,ot,bt)}if(typeof ot.then=="function")return We(nt,j,lc(ot),bt);if(ot.$$typeof===A)return We(nt,j,Zl(nt,ot),bt);cc(nt,ot)}return typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint"?(ot=""+ot,j!==null&&j.tag===6?(s(nt,j.sibling),bt=h(j,ot),bt.return=nt,nt=bt):(s(nt,j),bt=rf(ot,nt.mode,bt),bt.return=nt,nt=bt),E(nt)):s(nt,j)}return function(nt,j,ot,bt){try{Oo=0;var Zt=We(nt,j,ot,bt);return hr=null,Zt}catch($t){if($t===Ao||$t===Ql)throw $t;var Te=si(29,$t,null,nt.mode);return Te.lanes=bt,Te.return=nt,Te}finally{}}}var dr=I0(!0),B0=I0(!1),bi=W(null),Xi=null;function Ga(e){var i=e.alternate;dt(bn,bn.current&1),dt(bi,e),Xi===null&&(i===null||lr.current!==null||i.memoizedState!==null)&&(Xi=e)}function F0(e){if(e.tag===22){if(dt(bn,bn.current),dt(bi,e),Xi===null){var i=e.alternate;i!==null&&i.memoizedState!==null&&(Xi=e)}}else Va()}function Va(){dt(bn,bn.current),dt(bi,bi.current)}function da(e){pt(bi),Xi===e&&(Xi=null),pt(bn)}var bn=W(0);function uc(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||Ch(s)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Hf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:g({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var Gf={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=ci(),h=Ba(l);h.payload=i,s!=null&&(h.callback=s),i=Fa(e,h,l),i!==null&&(ui(i,e,l),Ro(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=ci(),h=Ba(l);h.tag=1,h.payload=i,s!=null&&(h.callback=s),i=Fa(e,h,l),i!==null&&(ui(i,e,l),Ro(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=ci(),l=Ba(s);l.tag=2,i!=null&&(l.callback=i),i=Fa(e,l,s),i!==null&&(ui(i,e,s),Ro(i,e,s))}};function H0(e,i,s,l,h,m,E){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,m,E):i.prototype&&i.prototype.isPureReactComponent?!vo(s,l)||!vo(h,m):!0}function G0(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&Gf.enqueueReplaceState(i,i.state,null)}function ws(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=g({},s));for(var h in e)s[h]===void 0&&(s[h]=e[h])}return s}var fc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function V0(e){fc(e)}function k0(e){console.error(e)}function X0(e){fc(e)}function hc(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function W0(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(h){setTimeout(function(){throw h})}}function Vf(e,i,s){return s=Ba(s),s.tag=3,s.payload={element:null},s.callback=function(){hc(e,i)},s}function q0(e){return e=Ba(e),e.tag=3,e}function Y0(e,i,s,l){var h=s.type.getDerivedStateFromError;if(typeof h=="function"){var m=l.value;e.payload=function(){return h(m)},e.callback=function(){W0(i,s,l)}}var E=s.stateNode;E!==null&&typeof E.componentDidCatch=="function"&&(e.callback=function(){W0(i,s,l),typeof h!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var D=l.stack;this.componentDidCatch(l.value,{componentStack:D!==null?D:""})})}function $1(e,i,s,l,h){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&So(i,s,h,!0),s=bi.current,s!==null){switch(s.tag){case 13:return Xi===null?hh():s.alternate===null&&an===0&&(an=3),s.flags&=-257,s.flags|=65536,s.lanes=h,l===xf?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),ph(e,l,h)),!1;case 22:return s.flags|=65536,l===xf?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),ph(e,l,h)),!1}throw Error(a(435,s.tag))}return ph(e,l,h),hh(),!1}if(Oe)return i=bi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=h,l!==uf&&(e=Error(a(422),{cause:l}),Mo(xi(e,s)))):(l!==uf&&(i=Error(a(423),{cause:l}),Mo(xi(i,s))),e=e.current.alternate,e.flags|=65536,h&=-h,e.lanes|=h,l=xi(l,s),h=Vf(e.stateNode,l,h),yf(e,h),an!==4&&(an=2)),!1;var m=Error(a(520),{cause:l});if(m=xi(m,s),ko===null?ko=[m]:ko.push(m),an!==4&&(an=2),i===null)return!0;l=xi(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=h&-h,s.lanes|=e,e=Vf(s.stateNode,l,e),yf(s,e),!1;case 1:if(i=s.type,m=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(ja===null||!ja.has(m))))return s.flags|=65536,h&=-h,s.lanes|=h,h=q0(h),Y0(h,e,s,l),yf(s,h),!1}s=s.return}while(s!==null);return!1}var j0=Error(a(461)),wn=!1;function Nn(e,i,s,l){i.child=e===null?B0(i,null,s,l):dr(i,e.child,s,l)}function Z0(e,i,s,l,h){s=s.render;var m=i.ref;if("ref"in l){var E={};for(var D in l)D!=="ref"&&(E[D]=l[D])}else E=l;return Es(i),l=Tf(e,i,s,E,m,h),D=Af(),e!==null&&!wn?(wf(e,i,h),pa(e,i,h)):(Oe&&D&&lf(i),i.flags|=1,Nn(e,i,l,h),i.child)}function K0(e,i,s,l,h){if(e===null){var m=s.type;return typeof m=="function"&&!sf(m)&&m.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=m,Q0(e,i,m,l,h)):(e=Wl(s.type,null,l,i,i.mode,h),e.ref=i.ref,e.return=i,i.child=e)}if(m=e.child,!Kf(e,h)){var E=m.memoizedProps;if(s=s.compare,s=s!==null?s:vo,s(E,l)&&e.ref===i.ref)return pa(e,i,h)}return i.flags|=1,e=oa(m,l),e.ref=i.ref,e.return=i,i.child=e}function Q0(e,i,s,l,h){if(e!==null){var m=e.memoizedProps;if(vo(m,l)&&e.ref===i.ref)if(wn=!1,i.pendingProps=l=m,Kf(e,h))(e.flags&131072)!==0&&(wn=!0);else return i.lanes=e.lanes,pa(e,i,h)}return kf(e,i,s,l,h)}function J0(e,i,s){var l=i.pendingProps,h=l.children,m=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((i.flags&128)!==0){if(l=m!==null?m.baseLanes|s:s,e!==null){for(h=i.child=e.child,m=0;h!==null;)m=m|h.lanes|h.childLanes,h=h.sibling;i.childLanes=m&~l}else i.childLanes=0,i.child=null;return $0(e,i,l,s)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Kl(i,m!==null?m.cachePool:null),m!==null?Qm(i,m):Mf(),F0(i);else return i.lanes=i.childLanes=536870912,$0(e,i,m!==null?m.baseLanes|s:s,s)}else m!==null?(Kl(i,m.cachePool),Qm(i,m),Va(),i.memoizedState=null):(e!==null&&Kl(i,null),Mf(),Va());return Nn(e,i,h,s),i.child}function $0(e,i,s,l){var h=gf();return h=h===null?null:{parent:yn._currentValue,pool:h},i.memoizedState={baseLanes:s,cachePool:h},e!==null&&Kl(i,null),Mf(),F0(i),e!==null&&So(e,i,l,!0),null}function dc(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function kf(e,i,s,l,h){return Es(i),s=Tf(e,i,s,l,void 0,h),l=Af(),e!==null&&!wn?(wf(e,i,h),pa(e,i,h)):(Oe&&l&&lf(i),i.flags|=1,Nn(e,i,s,h),i.child)}function tg(e,i,s,l,h,m){return Es(i),i.updateQueue=null,s=$m(i,l,s,h),Jm(e),l=Af(),e!==null&&!wn?(wf(e,i,m),pa(e,i,m)):(Oe&&l&&lf(i),i.flags|=1,Nn(e,i,s,m),i.child)}function eg(e,i,s,l,h){if(Es(i),i.stateNode===null){var m=ir,E=s.contextType;typeof E=="object"&&E!==null&&(m=In(E)),m=new s(l,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Gf,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=l,m.state=i.memoizedState,m.refs={},vf(i),E=s.contextType,m.context=typeof E=="object"&&E!==null?In(E):ir,m.state=i.memoizedState,E=s.getDerivedStateFromProps,typeof E=="function"&&(Hf(i,s,E,l),m.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(E=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),E!==m.state&&Gf.enqueueReplaceState(m,m.state,null),Do(i,l,m,h),Co(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){m=i.stateNode;var D=i.memoizedProps,G=ws(s,D);m.props=G;var ct=m.context,_t=s.contextType;E=ir,typeof _t=="object"&&_t!==null&&(E=In(_t));var St=s.getDerivedStateFromProps;_t=typeof St=="function"||typeof m.getSnapshotBeforeUpdate=="function",D=i.pendingProps!==D,_t||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(D||ct!==E)&&G0(i,m,l,E),Ia=!1;var ht=i.memoizedState;m.state=ht,Do(i,l,m,h),Co(),ct=i.memoizedState,D||ht!==ct||Ia?(typeof St=="function"&&(Hf(i,s,St,l),ct=i.memoizedState),(G=Ia||H0(i,s,G,l,ht,ct,E))?(_t||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=ct),m.props=l,m.state=ct,m.context=E,l=G):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{m=i.stateNode,_f(e,i),E=i.memoizedProps,_t=ws(s,E),m.props=_t,St=i.pendingProps,ht=m.context,ct=s.contextType,G=ir,typeof ct=="object"&&ct!==null&&(G=In(ct)),D=s.getDerivedStateFromProps,(ct=typeof D=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(E!==St||ht!==G)&&G0(i,m,l,G),Ia=!1,ht=i.memoizedState,m.state=ht,Do(i,l,m,h),Co();var mt=i.memoizedState;E!==St||ht!==mt||Ia||e!==null&&e.dependencies!==null&&jl(e.dependencies)?(typeof D=="function"&&(Hf(i,s,D,l),mt=i.memoizedState),(_t=Ia||H0(i,s,_t,l,ht,mt,G)||e!==null&&e.dependencies!==null&&jl(e.dependencies))?(ct||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,mt,G),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,mt,G)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=mt),m.props=l,m.state=mt,m.context=G,l=_t):(typeof m.componentDidUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=1024),l=!1)}return m=l,dc(e,i),l=(i.flags&128)!==0,m||l?(m=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,e!==null&&l?(i.child=dr(i,e.child,null,h),i.child=dr(i,null,s,h)):Nn(e,i,s,h),i.memoizedState=m.state,e=i.child):e=pa(e,i,h),e}function ng(e,i,s,l){return bo(),i.flags|=256,Nn(e,i,s,l),i.child}var Xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wf(e){return{baseLanes:e,cachePool:km()}}function qf(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=Mi),e}function ig(e,i,s){var l=i.pendingProps,h=!1,m=(i.flags&128)!==0,E;if((E=m)||(E=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),E&&(h=!0,i.flags&=-129),E=(i.flags&32)!==0,i.flags&=-33,e===null){if(Oe){if(h?Ga(i):Va(),Oe){var D=nn,G;if(G=D){t:{for(G=D,D=ki;G.nodeType!==8;){if(!D){D=null;break t}if(G=Ni(G.nextSibling),G===null){D=null;break t}}D=G}D!==null?(i.memoizedState={dehydrated:D,treeContext:_s!==null?{id:la,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},G=si(18,null,null,0),G.stateNode=D,G.return=i,i.child=G,kn=i,nn=null,G=!0):G=!1}G||Ms(i)}if(D=i.memoizedState,D!==null&&(D=D.dehydrated,D!==null))return Ch(D)?i.lanes=32:i.lanes=536870912,null;da(i)}return D=l.children,l=l.fallback,h?(Va(),h=i.mode,D=pc({mode:"hidden",children:D},h),l=vs(l,h,s,null),D.return=i,l.return=i,D.sibling=l,i.child=D,h=i.child,h.memoizedState=Wf(s),h.childLanes=qf(e,E,s),i.memoizedState=Xf,l):(Ga(i),Yf(i,D))}if(G=e.memoizedState,G!==null&&(D=G.dehydrated,D!==null)){if(m)i.flags&256?(Ga(i),i.flags&=-257,i=jf(e,i,s)):i.memoizedState!==null?(Va(),i.child=e.child,i.flags|=128,i=null):(Va(),h=l.fallback,D=i.mode,l=pc({mode:"visible",children:l.children},D),h=vs(h,D,s,null),h.flags|=2,l.return=i,h.return=i,l.sibling=h,i.child=l,dr(i,e.child,null,s),l=i.child,l.memoizedState=Wf(s),l.childLanes=qf(e,E,s),i.memoizedState=Xf,i=h);else if(Ga(i),Ch(D)){if(E=D.nextSibling&&D.nextSibling.dataset,E)var ct=E.dgst;E=ct,l=Error(a(419)),l.stack="",l.digest=E,Mo({value:l,source:null,stack:null}),i=jf(e,i,s)}else if(wn||So(e,i,s,!1),E=(s&e.childLanes)!==0,wn||E){if(E=Qe,E!==null&&(l=s&-s,l=(l&42)!==0?1:fe(l),l=(l&(E.suspendedLanes|s))!==0?0:l,l!==0&&l!==G.retryLane))throw G.retryLane=l,nr(e,l),ui(E,e,l),j0;D.data==="$?"||hh(),i=jf(e,i,s)}else D.data==="$?"?(i.flags|=192,i.child=e.child,i=null):(e=G.treeContext,nn=Ni(D.nextSibling),kn=i,Oe=!0,bs=null,ki=!1,e!==null&&(_i[yi++]=la,_i[yi++]=ca,_i[yi++]=_s,la=e.id,ca=e.overflow,_s=i),i=Yf(i,l.children),i.flags|=4096);return i}return h?(Va(),h=l.fallback,D=i.mode,G=e.child,ct=G.sibling,l=oa(G,{mode:"hidden",children:l.children}),l.subtreeFlags=G.subtreeFlags&65011712,ct!==null?h=oa(ct,h):(h=vs(h,D,s,null),h.flags|=2),h.return=i,l.return=i,l.sibling=h,i.child=l,l=h,h=i.child,D=e.child.memoizedState,D===null?D=Wf(s):(G=D.cachePool,G!==null?(ct=yn._currentValue,G=G.parent!==ct?{parent:ct,pool:ct}:G):G=km(),D={baseLanes:D.baseLanes|s,cachePool:G}),h.memoizedState=D,h.childLanes=qf(e,E,s),i.memoizedState=Xf,l):(Ga(i),s=e.child,e=s.sibling,s=oa(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(E=i.deletions,E===null?(i.deletions=[e],i.flags|=16):E.push(e)),i.child=s,i.memoizedState=null,s)}function Yf(e,i){return i=pc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function pc(e,i){return e=si(22,e,null,i),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function jf(e,i,s){return dr(i,e.child,null,s),e=Yf(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function ag(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),hf(e.return,i,s)}function Zf(e,i,s,l,h){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:h}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=s,m.tailMode=h)}function sg(e,i,s){var l=i.pendingProps,h=l.revealOrder,m=l.tail;if(Nn(e,i,l.children,s),l=bn.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ag(e,s,i);else if(e.tag===19)ag(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(dt(bn,l),h){case"forwards":for(s=i.child,h=null;s!==null;)e=s.alternate,e!==null&&uc(e)===null&&(h=s),s=s.sibling;s=h,s===null?(h=i.child,i.child=null):(h=s.sibling,s.sibling=null),Zf(i,!1,h,s,m);break;case"backwards":for(s=null,h=i.child,i.child=null;h!==null;){if(e=h.alternate,e!==null&&uc(e)===null){i.child=h;break}e=h.sibling,h.sibling=s,s=h,h=e}Zf(i,!0,s,null,m);break;case"together":Zf(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function pa(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Ya|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(So(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=oa(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=oa(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function Kf(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&jl(e)))}function ty(e,i,s){switch(i.tag){case 3:yt(i,i.stateNode.containerInfo),za(i,yn,e.memoizedState.cache),bo();break;case 27:case 5:Et(i);break;case 4:yt(i,i.stateNode.containerInfo);break;case 10:za(i,i.type,i.memoizedProps.value);break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ga(i),i.flags|=128,null):(s&i.child.childLanes)!==0?ig(e,i,s):(Ga(i),e=pa(e,i,s),e!==null?e.sibling:null);Ga(i);break;case 19:var h=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(So(e,i,s,!1),l=(s&i.childLanes)!==0),h){if(l)return sg(e,i,s);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),dt(bn,bn.current),l)break;return null;case 22:case 23:return i.lanes=0,J0(e,i,s);case 24:za(i,yn,e.memoizedState.cache)}return pa(e,i,s)}function rg(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)wn=!0;else{if(!Kf(e,s)&&(i.flags&128)===0)return wn=!1,ty(e,i,s);wn=(e.flags&131072)!==0}else wn=!1,Oe&&(i.flags&1048576)!==0&&zm(i,Yl,i.index);switch(i.lanes=0,i.tag){case 16:t:{e=i.pendingProps;var l=i.elementType,h=l._init;if(l=h(l._payload),i.type=l,typeof l=="function")sf(l)?(e=ws(l,e),i.tag=1,i=eg(null,i,l,e,s)):(i.tag=0,i=kf(null,i,l,e,s));else{if(l!=null){if(h=l.$$typeof,h===N){i.tag=11,i=Z0(null,i,l,e,s);break t}else if(h===F){i.tag=14,i=K0(null,i,l,e,s);break t}}throw i=Q(l)||l,Error(a(306,i,""))}}return i;case 0:return kf(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,h=ws(l,i.pendingProps),eg(e,i,l,h,s);case 3:t:{if(yt(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var m=i.memoizedState;h=m.element,_f(e,i),Do(i,l,null,s);var E=i.memoizedState;if(l=E.cache,za(i,yn,l),l!==m.cache&&df(i,[yn],s,!0),Co(),l=E.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:E.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=ng(e,i,l,s);break t}else if(l!==h){h=xi(Error(a(424)),i),Mo(h),i=ng(e,i,l,s);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(nn=Ni(e.firstChild),kn=i,Oe=!0,bs=null,ki=!0,s=B0(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(bo(),l===h){i=pa(e,i,s);break t}Nn(e,i,l,s)}i=i.child}return i;case 26:return dc(e,i),e===null?(s=ux(i.type,null,i.pendingProps,null))?i.memoizedState=s:Oe||(s=i.type,e=i.pendingProps,l=Rc(tt.current).createElement(s),l[Tn]=i,l[Un]=e,On(l,s,e),mn(l),i.stateNode=l):i.memoizedState=ux(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return Et(i),e===null&&Oe&&(l=i.stateNode=ox(i.type,i.pendingProps,tt.current),kn=i,ki=!0,h=nn,Qa(i.type)?(Dh=h,nn=Ni(l.firstChild)):nn=h),Nn(e,i,i.pendingProps.children,s),dc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Oe&&((h=l=nn)&&(l=Ry(l,i.type,i.pendingProps,ki),l!==null?(i.stateNode=l,kn=i,nn=Ni(l.firstChild),ki=!1,h=!0):h=!1),h||Ms(i)),Et(i),h=i.type,m=i.pendingProps,E=e!==null?e.memoizedProps:null,l=m.children,Ah(h,m)?l=null:E!==null&&Ah(h,E)&&(i.flags|=32),i.memoizedState!==null&&(h=Tf(e,i,q1,null,null,s),Jo._currentValue=h),dc(e,i),Nn(e,i,l,s),i.child;case 6:return e===null&&Oe&&((e=s=nn)&&(s=Cy(s,i.pendingProps,ki),s!==null?(i.stateNode=s,kn=i,nn=null,e=!0):e=!1),e||Ms(i)),null;case 13:return ig(e,i,s);case 4:return yt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=dr(i,null,l,s):Nn(e,i,l,s),i.child;case 11:return Z0(e,i,i.type,i.pendingProps,s);case 7:return Nn(e,i,i.pendingProps,s),i.child;case 8:return Nn(e,i,i.pendingProps.children,s),i.child;case 12:return Nn(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,za(i,i.type,l.value),Nn(e,i,l.children,s),i.child;case 9:return h=i.type._context,l=i.pendingProps.children,Es(i),h=In(h),l=l(h),i.flags|=1,Nn(e,i,l,s),i.child;case 14:return K0(e,i,i.type,i.pendingProps,s);case 15:return Q0(e,i,i.type,i.pendingProps,s);case 19:return sg(e,i,s);case 31:return l=i.pendingProps,s=i.mode,l={mode:l.mode,children:l.children},e===null?(s=pc(l,s),s.ref=i.ref,i.child=s,s.return=i,i=s):(s=oa(e.child,l),s.ref=i.ref,i.child=s,s.return=i,i=s),i;case 22:return J0(e,i,s);case 24:return Es(i),l=In(yn),e===null?(h=gf(),h===null&&(h=Qe,m=pf(),h.pooledCache=m,m.refCount++,m!==null&&(h.pooledCacheLanes|=s),h=m),i.memoizedState={parent:l,cache:h},vf(i),za(i,yn,h)):((e.lanes&s)!==0&&(_f(e,i),Do(i,null,null,s),Co()),h=e.memoizedState,m=i.memoizedState,h.parent!==l?(h={parent:l,cache:l},i.memoizedState=h,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=h),za(i,yn,l)):(l=m.cache,za(i,yn,l),l!==h.cache&&df(i,[yn],s,!0))),Nn(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ma(e){e.flags|=4}function og(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!mx(i)){if(i=bi.current,i!==null&&((De&4194048)===De?Xi!==null:(De&62914560)!==De&&(De&536870912)===0||i!==Xi))throw wo=xf,Xm;e.flags|=8192}}function mc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Ft():536870912,e.lanes|=i,xr|=i)}function Io(e,i){if(!Oe)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function en(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var h=e.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags&65011712,l|=h.flags&65011712,h.return=e,h=h.sibling;else for(h=e.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=e,h=h.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function ey(e,i,s){var l=i.pendingProps;switch(cf(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(i),null;case 1:return en(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),fa(yn),Xt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(yo(i)?ma(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Fm())),en(i),null;case 26:return s=i.memoizedState,e===null?(ma(i),s!==null?(en(i),og(i,s)):(en(i),i.flags&=-16777217)):s?s!==e.memoizedState?(ma(i),en(i),og(i,s)):(en(i),i.flags&=-16777217):(e.memoizedProps!==l&&ma(i),en(i),i.flags&=-16777217),null;case 27:Ut(i),s=tt.current;var h=i.type;if(e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ma(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}e=Mt.current,yo(i)?Im(i):(e=ox(h,l,s),i.stateNode=e,ma(i))}return en(i),null;case 5:if(Ut(i),s=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ma(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}if(e=Mt.current,yo(i))Im(i);else{switch(h=Rc(tt.current),e){case 1:e=h.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:e=h.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":e=h.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":e=h.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":e=h.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?h.createElement("select",{is:l.is}):h.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?h.createElement(s,{is:l.is}):h.createElement(s)}}e[Tn]=i,e[Un]=l;t:for(h=i.child;h!==null;){if(h.tag===5||h.tag===6)e.appendChild(h.stateNode);else if(h.tag!==4&&h.tag!==27&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===i)break t;for(;h.sibling===null;){if(h.return===null||h.return===i)break t;h=h.return}h.sibling.return=h.return,h=h.sibling}i.stateNode=e;t:switch(On(e,s,l),s){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&ma(i)}}return en(i),i.flags&=-16777217,null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ma(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=tt.current,yo(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,h=kn,h!==null)switch(h.tag){case 27:case 5:l=h.memoizedProps}e[Tn]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||tx(e.nodeValue,s)),e||Ms(i)}else e=Rc(e).createTextNode(l),e[Tn]=i,i.stateNode=e}return en(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(h=yo(i),l!==null&&l.dehydrated!==null){if(e===null){if(!h)throw Error(a(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(a(317));h[Tn]=i}else bo(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),h=!1}else h=Fm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=h),h=!0;if(!h)return i.flags&256?(da(i),i):(da(i),null)}if(da(i),(i.flags&128)!==0)return i.lanes=s,i;if(s=l!==null,e=e!==null&&e.memoizedState!==null,s){l=i.child,h=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(h=l.alternate.memoizedState.cachePool.pool);var m=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==h&&(l.flags|=2048)}return s!==e&&s&&(i.child.flags|=8192),mc(i,i.updateQueue),en(i),null;case 4:return Xt(),e===null&&bh(i.stateNode.containerInfo),en(i),null;case 10:return fa(i.type),en(i),null;case 19:if(pt(bn),h=i.memoizedState,h===null)return en(i),null;if(l=(i.flags&128)!==0,m=h.rendering,m===null)if(l)Io(h,!1);else{if(an!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(m=uc(e),m!==null){for(i.flags|=128,Io(h,!1),e=m.updateQueue,i.updateQueue=e,mc(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)Om(s,e),s=s.sibling;return dt(bn,bn.current&1|2),i.child}e=e.sibling}h.tail!==null&&Qt()>vc&&(i.flags|=128,l=!0,Io(h,!1),i.lanes=4194304)}else{if(!l)if(e=uc(m),e!==null){if(i.flags|=128,l=!0,e=e.updateQueue,i.updateQueue=e,mc(i,e),Io(h,!0),h.tail===null&&h.tailMode==="hidden"&&!m.alternate&&!Oe)return en(i),null}else 2*Qt()-h.renderingStartTime>vc&&s!==536870912&&(i.flags|=128,l=!0,Io(h,!1),i.lanes=4194304);h.isBackwards?(m.sibling=i.child,i.child=m):(e=h.last,e!==null?e.sibling=m:i.child=m,h.last=m)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=Qt(),i.sibling=null,e=bn.current,dt(bn,l?e&1|2:e&1),i):(en(i),null);case 22:case 23:return da(i),Sf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(en(i),i.subtreeFlags&6&&(i.flags|=8192)):en(i),s=i.updateQueue,s!==null&&mc(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&pt(Ts),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),fa(yn),en(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function ny(e,i){switch(cf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return fa(yn),Xt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Ut(i),null;case 13:if(da(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));bo()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return pt(bn),null;case 4:return Xt(),null;case 10:return fa(i.type),null;case 22:case 23:return da(i),Sf(),e!==null&&pt(Ts),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return fa(yn),null;case 25:return null;default:return null}}function lg(e,i){switch(cf(i),i.tag){case 3:fa(yn),Xt();break;case 26:case 27:case 5:Ut(i);break;case 4:Xt();break;case 13:da(i);break;case 19:pt(bn);break;case 10:fa(i.type);break;case 22:case 23:da(i),Sf(),e!==null&&pt(Ts);break;case 24:fa(yn)}}function Bo(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var h=l.next;s=h;do{if((s.tag&e)===e){l=void 0;var m=s.create,E=s.inst;l=m(),E.destroy=l}s=s.next}while(s!==h)}}catch(D){Ze(i,i.return,D)}}function ka(e,i,s){try{var l=i.updateQueue,h=l!==null?l.lastEffect:null;if(h!==null){var m=h.next;l=m;do{if((l.tag&e)===e){var E=l.inst,D=E.destroy;if(D!==void 0){E.destroy=void 0,h=i;var G=s,ct=D;try{ct()}catch(_t){Ze(h,G,_t)}}}l=l.next}while(l!==m)}}catch(_t){Ze(i,i.return,_t)}}function cg(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{Km(i,s)}catch(l){Ze(e,e.return,l)}}}function ug(e,i,s){s.props=ws(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){Ze(e,i,l)}}function Fo(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(h){Ze(e,i,h)}}function Wi(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(h){Ze(e,i,h)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(h){Ze(e,i,h)}else s.current=null}function fg(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(h){Ze(e,e.return,h)}}function Qf(e,i,s){try{var l=e.stateNode;Sy(l,e.type,s,i),l[Un]=i}catch(h){Ze(e,e.return,h)}}function hg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Qa(e.type)||e.tag===4}function Jf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||hg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Qa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $f(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=wc));else if(l!==4&&(l===27&&Qa(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for($f(e,i,s),e=e.sibling;e!==null;)$f(e,i,s),e=e.sibling}function gc(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&Qa(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(gc(e,i,s),e=e.sibling;e!==null;)gc(e,i,s),e=e.sibling}function dg(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,h=i.attributes;h.length;)i.removeAttributeNode(h[0]);On(i,l,s),i[Tn]=e,i[Un]=s}catch(m){Ze(e,e.return,m)}}var ga=!1,cn=!1,th=!1,pg=typeof WeakSet=="function"?WeakSet:Set,Rn=null;function iy(e,i){if(e=e.containerInfo,Eh=Pc,e=Tm(e),Qu(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var h=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var E=0,D=-1,G=-1,ct=0,_t=0,St=e,ht=null;e:for(;;){for(var mt;St!==s||h!==0&&St.nodeType!==3||(D=E+h),St!==m||l!==0&&St.nodeType!==3||(G=E+l),St.nodeType===3&&(E+=St.nodeValue.length),(mt=St.firstChild)!==null;)ht=St,St=mt;for(;;){if(St===e)break e;if(ht===s&&++ct===h&&(D=E),ht===m&&++_t===l&&(G=E),(mt=St.nextSibling)!==null)break;St=ht,ht=St.parentNode}St=mt}s=D===-1||G===-1?null:{start:D,end:G}}else s=null}s=s||{start:0,end:0}}else s=null;for(Th={focusedElem:e,selectionRange:s},Pc=!1,Rn=i;Rn!==null;)if(i=Rn,e=i.child,(i.subtreeFlags&1024)!==0&&e!==null)e.return=i,Rn=e;else for(;Rn!==null;){switch(i=Rn,m=i.alternate,e=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,s=i,h=m.memoizedProps,m=m.memoizedState,l=s.stateNode;try{var he=ws(s.type,h,s.elementType===s.type);e=l.getSnapshotBeforeUpdate(he,m),l.__reactInternalSnapshotBeforeUpdate=e}catch(se){Ze(s,s.return,se)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)Rh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Rh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Rn=e;break}Rn=i.return}}function mg(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:Xa(e,s),l&4&&Bo(5,s);break;case 1:if(Xa(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(E){Ze(s,s.return,E)}else{var h=ws(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(h,i,e.__reactInternalSnapshotBeforeUpdate)}catch(E){Ze(s,s.return,E)}}l&64&&cg(s),l&512&&Fo(s,s.return);break;case 3:if(Xa(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Km(e,i)}catch(E){Ze(s,s.return,E)}}break;case 27:i===null&&l&4&&dg(s);case 26:case 5:Xa(e,s),i===null&&l&4&&fg(s),l&512&&Fo(s,s.return);break;case 12:Xa(e,s);break;case 13:Xa(e,s),l&4&&vg(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=hy.bind(null,s),Dy(e,s))));break;case 22:if(l=s.memoizedState!==null||ga,!l){i=i!==null&&i.memoizedState!==null||cn,h=ga;var m=cn;ga=l,(cn=i)&&!m?Wa(e,s,(s.subtreeFlags&8772)!==0):Xa(e,s),ga=h,cn=m}break;case 30:break;default:Xa(e,s)}}function gg(e){var i=e.alternate;i!==null&&(e.alternate=null,gg(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Zs(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Jn=!1;function xa(e,i,s){for(s=s.child;s!==null;)xg(e,i,s),s=s.sibling}function xg(e,i,s){if(ut&&typeof ut.onCommitFiberUnmount=="function")try{ut.onCommitFiberUnmount($,s)}catch{}switch(s.tag){case 26:cn||Wi(s,i),xa(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:cn||Wi(s,i);var l=$e,h=Jn;Qa(s.type)&&($e=s.stateNode,Jn=!1),xa(e,i,s),jo(s.stateNode),$e=l,Jn=h;break;case 5:cn||Wi(s,i);case 6:if(l=$e,h=Jn,$e=null,xa(e,i,s),$e=l,Jn=h,$e!==null)if(Jn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(s.stateNode)}catch(m){Ze(s,i,m)}else try{$e.removeChild(s.stateNode)}catch(m){Ze(s,i,m)}break;case 18:$e!==null&&(Jn?(e=$e,sx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),nl(e)):sx($e,s.stateNode));break;case 4:l=$e,h=Jn,$e=s.stateNode.containerInfo,Jn=!0,xa(e,i,s),$e=l,Jn=h;break;case 0:case 11:case 14:case 15:cn||ka(2,s,i),cn||ka(4,s,i),xa(e,i,s);break;case 1:cn||(Wi(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&ug(s,i,l)),xa(e,i,s);break;case 21:xa(e,i,s);break;case 22:cn=(l=cn)||s.memoizedState!==null,xa(e,i,s),cn=l;break;default:xa(e,i,s)}}function vg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{nl(e)}catch(s){Ze(i,i.return,s)}}function ay(e){switch(e.tag){case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new pg),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new pg),i;default:throw Error(a(435,e.tag))}}function eh(e,i){var s=ay(e);i.forEach(function(l){var h=dy.bind(null,e,l);s.has(l)||(s.add(l),l.then(h,h))})}function ri(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var h=s[l],m=e,E=i,D=E;t:for(;D!==null;){switch(D.tag){case 27:if(Qa(D.type)){$e=D.stateNode,Jn=!1;break t}break;case 5:$e=D.stateNode,Jn=!1;break t;case 3:case 4:$e=D.stateNode.containerInfo,Jn=!0;break t}D=D.return}if($e===null)throw Error(a(160));xg(m,E,h),$e=null,Jn=!1,m=h.alternate,m!==null&&(m.return=null),h.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)_g(i,e),i=i.sibling}var Li=null;function _g(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ri(i,e),oi(e),l&4&&(ka(3,e,e.return),Bo(3,e),ka(5,e,e.return));break;case 1:ri(i,e),oi(e),l&512&&(cn||s===null||Wi(s,s.return)),l&64&&ga&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var h=Li;if(ri(i,e),oi(e),l&512&&(cn||s===null||Wi(s,s.return)),l&4){var m=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,h=h.ownerDocument||h;e:switch(l){case"title":m=h.getElementsByTagName("title")[0],(!m||m[Gi]||m[Tn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=h.createElement(l),h.head.insertBefore(m,h.querySelector("head > title"))),On(m,l,s),m[Tn]=e,mn(m),l=m;break t;case"link":var E=dx("link","href",h).get(l+(s.href||""));if(E){for(var D=0;D<E.length;D++)if(m=E[D],m.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&m.getAttribute("rel")===(s.rel==null?null:s.rel)&&m.getAttribute("title")===(s.title==null?null:s.title)&&m.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){E.splice(D,1);break e}}m=h.createElement(l),On(m,l,s),h.head.appendChild(m);break;case"meta":if(E=dx("meta","content",h).get(l+(s.content||""))){for(D=0;D<E.length;D++)if(m=E[D],m.getAttribute("content")===(s.content==null?null:""+s.content)&&m.getAttribute("name")===(s.name==null?null:s.name)&&m.getAttribute("property")===(s.property==null?null:s.property)&&m.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&m.getAttribute("charset")===(s.charSet==null?null:s.charSet)){E.splice(D,1);break e}}m=h.createElement(l),On(m,l,s),h.head.appendChild(m);break;default:throw Error(a(468,l))}m[Tn]=e,mn(m),l=m}e.stateNode=l}else px(h,e.type,e.stateNode);else e.stateNode=hx(h,l,e.memoizedProps);else m!==l?(m===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):m.count--,l===null?px(h,e.type,e.stateNode):hx(h,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Qf(e,e.memoizedProps,s.memoizedProps)}break;case 27:ri(i,e),oi(e),l&512&&(cn||s===null||Wi(s,s.return)),s!==null&&l&4&&Qf(e,e.memoizedProps,s.memoizedProps);break;case 5:if(ri(i,e),oi(e),l&512&&(cn||s===null||Wi(s,s.return)),e.flags&32){h=e.stateNode;try{on(h,"")}catch(mt){Ze(e,e.return,mt)}}l&4&&e.stateNode!=null&&(h=e.memoizedProps,Qf(e,h,s!==null?s.memoizedProps:h)),l&1024&&(th=!0);break;case 6:if(ri(i,e),oi(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(mt){Ze(e,e.return,mt)}}break;case 3:if(Uc=null,h=Li,Li=Cc(i.containerInfo),ri(i,e),Li=h,oi(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{nl(i.containerInfo)}catch(mt){Ze(e,e.return,mt)}th&&(th=!1,yg(e));break;case 4:l=Li,Li=Cc(e.stateNode.containerInfo),ri(i,e),oi(e),Li=l;break;case 12:ri(i,e),oi(e);break;case 13:ri(i,e),oi(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(oh=Qt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,eh(e,l)));break;case 22:h=e.memoizedState!==null;var G=s!==null&&s.memoizedState!==null,ct=ga,_t=cn;if(ga=ct||h,cn=_t||G,ri(i,e),cn=_t,ga=ct,oi(e),l&8192)t:for(i=e.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,h&&(s===null||G||ga||cn||Rs(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){G=s=i;try{if(m=G.stateNode,h)E=m.style,typeof E.setProperty=="function"?E.setProperty("display","none","important"):E.display="none";else{D=G.stateNode;var St=G.memoizedProps.style,ht=St!=null&&St.hasOwnProperty("display")?St.display:null;D.style.display=ht==null||typeof ht=="boolean"?"":(""+ht).trim()}}catch(mt){Ze(G,G.return,mt)}}}else if(i.tag===6){if(s===null){G=i;try{G.stateNode.nodeValue=h?"":G.memoizedProps}catch(mt){Ze(G,G.return,mt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,eh(e,s))));break;case 19:ri(i,e),oi(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,eh(e,l)));break;case 30:break;case 21:break;default:ri(i,e),oi(e)}}function oi(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(hg(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var h=s.stateNode,m=Jf(e);gc(e,m,h);break;case 5:var E=s.stateNode;s.flags&32&&(on(E,""),s.flags&=-33);var D=Jf(e);gc(e,D,E);break;case 3:case 4:var G=s.stateNode.containerInfo,ct=Jf(e);$f(e,ct,G);break;default:throw Error(a(161))}}catch(_t){Ze(e,e.return,_t)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function yg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;yg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Xa(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)mg(e,i.alternate,i),i=i.sibling}function Rs(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:ka(4,i,i.return),Rs(i);break;case 1:Wi(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&ug(i,i.return,s),Rs(i);break;case 27:jo(i.stateNode);case 26:case 5:Wi(i,i.return),Rs(i);break;case 22:i.memoizedState===null&&Rs(i);break;case 30:Rs(i);break;default:Rs(i)}e=e.sibling}}function Wa(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,h=e,m=i,E=m.flags;switch(m.tag){case 0:case 11:case 15:Wa(h,m,s),Bo(4,m);break;case 1:if(Wa(h,m,s),l=m,h=l.stateNode,typeof h.componentDidMount=="function")try{h.componentDidMount()}catch(ct){Ze(l,l.return,ct)}if(l=m,h=l.updateQueue,h!==null){var D=l.stateNode;try{var G=h.shared.hiddenCallbacks;if(G!==null)for(h.shared.hiddenCallbacks=null,h=0;h<G.length;h++)Zm(G[h],D)}catch(ct){Ze(l,l.return,ct)}}s&&E&64&&cg(m),Fo(m,m.return);break;case 27:dg(m);case 26:case 5:Wa(h,m,s),s&&l===null&&E&4&&fg(m),Fo(m,m.return);break;case 12:Wa(h,m,s);break;case 13:Wa(h,m,s),s&&E&4&&vg(h,m);break;case 22:m.memoizedState===null&&Wa(h,m,s),Fo(m,m.return);break;case 30:break;default:Wa(h,m,s)}i=i.sibling}}function nh(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&Eo(s))}function ih(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Eo(e))}function qi(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)bg(e,i,s,l),i=i.sibling}function bg(e,i,s,l){var h=i.flags;switch(i.tag){case 0:case 11:case 15:qi(e,i,s,l),h&2048&&Bo(9,i);break;case 1:qi(e,i,s,l);break;case 3:qi(e,i,s,l),h&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Eo(e)));break;case 12:if(h&2048){qi(e,i,s,l),e=i.stateNode;try{var m=i.memoizedProps,E=m.id,D=m.onPostCommit;typeof D=="function"&&D(E,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(G){Ze(i,i.return,G)}}else qi(e,i,s,l);break;case 13:qi(e,i,s,l);break;case 23:break;case 22:m=i.stateNode,E=i.alternate,i.memoizedState!==null?m._visibility&2?qi(e,i,s,l):Ho(e,i):m._visibility&2?qi(e,i,s,l):(m._visibility|=2,pr(e,i,s,l,(i.subtreeFlags&10256)!==0)),h&2048&&nh(E,i);break;case 24:qi(e,i,s,l),h&2048&&ih(i.alternate,i);break;default:qi(e,i,s,l)}}function pr(e,i,s,l,h){for(h=h&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var m=e,E=i,D=s,G=l,ct=E.flags;switch(E.tag){case 0:case 11:case 15:pr(m,E,D,G,h),Bo(8,E);break;case 23:break;case 22:var _t=E.stateNode;E.memoizedState!==null?_t._visibility&2?pr(m,E,D,G,h):Ho(m,E):(_t._visibility|=2,pr(m,E,D,G,h)),h&&ct&2048&&nh(E.alternate,E);break;case 24:pr(m,E,D,G,h),h&&ct&2048&&ih(E.alternate,E);break;default:pr(m,E,D,G,h)}i=i.sibling}}function Ho(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,h=l.flags;switch(l.tag){case 22:Ho(s,l),h&2048&&nh(l.alternate,l);break;case 24:Ho(s,l),h&2048&&ih(l.alternate,l);break;default:Ho(s,l)}i=i.sibling}}var Go=8192;function mr(e){if(e.subtreeFlags&Go)for(e=e.child;e!==null;)Mg(e),e=e.sibling}function Mg(e){switch(e.tag){case 26:mr(e),e.flags&Go&&e.memoizedState!==null&&ky(Li,e.memoizedState,e.memoizedProps);break;case 5:mr(e);break;case 3:case 4:var i=Li;Li=Cc(e.stateNode.containerInfo),mr(e),Li=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Go,Go=16777216,mr(e),Go=i):mr(e));break;default:mr(e)}}function Sg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Vo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Rn=l,Tg(l,e)}Sg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Eg(e),e=e.sibling}function Eg(e){switch(e.tag){case 0:case 11:case 15:Vo(e),e.flags&2048&&ka(9,e,e.return);break;case 3:Vo(e);break;case 12:Vo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,xc(e)):Vo(e);break;default:Vo(e)}}function xc(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Rn=l,Tg(l,e)}Sg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:ka(8,i,i.return),xc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,xc(i));break;default:xc(i)}e=e.sibling}}function Tg(e,i){for(;Rn!==null;){var s=Rn;switch(s.tag){case 0:case 11:case 15:ka(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Eo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Rn=l;else t:for(s=e;Rn!==null;){l=Rn;var h=l.sibling,m=l.return;if(gg(l),l===s){Rn=null;break t}if(h!==null){h.return=m,Rn=h;break t}Rn=m}}}var sy={getCacheForType:function(e){var i=In(yn),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s}},ry=typeof WeakMap=="function"?WeakMap:Map,He=0,Qe=null,we=null,De=0,Ge=0,li=null,qa=!1,gr=!1,ah=!1,va=0,an=0,Ya=0,Cs=0,sh=0,Mi=0,xr=0,ko=null,$n=null,rh=!1,oh=0,vc=1/0,_c=null,ja=null,Pn=0,Za=null,vr=null,_r=0,lh=0,ch=null,Ag=null,Xo=0,uh=null;function ci(){if((He&2)!==0&&De!==0)return De&-De;if(I.T!==null){var e=rr;return e!==0?e:xh()}return Ne()}function wg(){Mi===0&&(Mi=(De&536870912)===0||Oe?q():536870912);var e=bi.current;return e!==null&&(e.flags|=32),Mi}function ui(e,i,s){(e===Qe&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(yr(e,0),Ka(e,De,Mi,!1)),Nt(e,s),((He&2)===0||e!==Qe)&&(e===Qe&&((He&2)===0&&(Cs|=s),an===4&&Ka(e,De,Mi,!1)),Yi(e))}function Rg(e,i,s){if((He&6)!==0)throw Error(a(327));var l=!s&&(i&124)===0&&(i&e.expiredLanes)===0||Vt(e,i),h=l?cy(e,i):dh(e,i,!0),m=l;do{if(h===0){gr&&!l&&Ka(e,i,0,!1);break}else{if(s=e.current.alternate,m&&!oy(s)){h=dh(e,i,!1),m=!1;continue}if(h===2){if(m=i,e.errorRecoveryDisabledLanes&m)var E=0;else E=e.pendingLanes&-536870913,E=E!==0?E:E&536870912?536870912:0;if(E!==0){i=E;t:{var D=e;h=ko;var G=D.current.memoizedState.isDehydrated;if(G&&(yr(D,E).flags|=256),E=dh(D,E,!1),E!==2){if(ah&&!G){D.errorRecoveryDisabledLanes|=m,Cs|=m,h=4;break t}m=$n,$n=h,m!==null&&($n===null?$n=m:$n.push.apply($n,m))}h=E}if(m=!1,h!==2)continue}}if(h===1){yr(e,0),Ka(e,i,0,!0);break}t:{switch(l=e,m=h,m){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ka(l,i,Mi,!qa);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(h=oh+300-Qt(),10<h)){if(Ka(l,i,Mi,!qa),ie(l,0,!0)!==0)break t;l.timeoutHandle=ix(Cg.bind(null,l,s,$n,_c,rh,i,Mi,Cs,xr,qa,m,2,-0,0),h);break t}Cg(l,s,$n,_c,rh,i,Mi,Cs,xr,qa,m,0,-0,0)}}break}while(!0);Yi(e)}function Cg(e,i,s,l,h,m,E,D,G,ct,_t,St,ht,mt){if(e.timeoutHandle=-1,St=i.subtreeFlags,(St&8192||(St&16785408)===16785408)&&(Qo={stylesheets:null,count:0,unsuspend:Vy},Mg(i),St=Xy(),St!==null)){e.cancelPendingCommit=St(zg.bind(null,e,i,m,s,l,h,E,D,G,_t,1,ht,mt)),Ka(e,m,E,!ct);return}zg(e,i,m,s,l,h,E,D,G)}function oy(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var h=s[l],m=h.getSnapshot;h=h.value;try{if(!ai(m(),h))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ka(e,i,s,l){i&=~sh,i&=~Cs,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var h=i;0<h;){var m=31-Pt(h),E=1<<m;l[m]=-1,h&=~E}s!==0&&At(e,s,i)}function yc(){return(He&6)===0?(Wo(0),!1):!0}function fh(){if(we!==null){if(Ge===0)var e=we.return;else e=we,ua=Ss=null,Rf(e),hr=null,Oo=0,e=we;for(;e!==null;)lg(e.alternate,e),e=e.return;we=null}}function yr(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,Ty(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),fh(),Qe=e,we=s=oa(e.current,null),De=i,Ge=0,li=null,qa=!1,gr=Vt(e,i),ah=!1,xr=Mi=sh=Cs=Ya=an=0,$n=ko=null,rh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var h=31-Pt(l),m=1<<h;i|=e[h],l&=~m}return va=i,Vl(),s}function Dg(e,i){Me=null,I.H=oc,i===Ao||i===Ql?(i=Ym(),Ge=3):i===Xm?(i=Ym(),Ge=4):Ge=i===j0?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,li=i,we===null&&(an=1,hc(e,xi(i,e.current)))}function Ug(){var e=I.H;return I.H=oc,e===null?oc:e}function Lg(){var e=I.A;return I.A=sy,e}function hh(){an=4,qa||(De&4194048)!==De&&bi.current!==null||(gr=!0),(Ya&134217727)===0&&(Cs&134217727)===0||Qe===null||Ka(Qe,De,Mi,!1)}function dh(e,i,s){var l=He;He|=2;var h=Ug(),m=Lg();(Qe!==e||De!==i)&&(_c=null,yr(e,i)),i=!1;var E=an;t:do try{if(Ge!==0&&we!==null){var D=we,G=li;switch(Ge){case 8:fh(),E=6;break t;case 3:case 2:case 9:case 6:bi.current===null&&(i=!0);var ct=Ge;if(Ge=0,li=null,br(e,D,G,ct),s&&gr){E=0;break t}break;default:ct=Ge,Ge=0,li=null,br(e,D,G,ct)}}ly(),E=an;break}catch(_t){Dg(e,_t)}while(!0);return i&&e.shellSuspendCounter++,ua=Ss=null,He=l,I.H=h,I.A=m,we===null&&(Qe=null,De=0,Vl()),E}function ly(){for(;we!==null;)Ng(we)}function cy(e,i){var s=He;He|=2;var l=Ug(),h=Lg();Qe!==e||De!==i?(_c=null,vc=Qt()+500,yr(e,i)):gr=Vt(e,i);t:do try{if(Ge!==0&&we!==null){i=we;var m=li;e:switch(Ge){case 1:Ge=0,li=null,br(e,i,m,1);break;case 2:case 9:if(Wm(m)){Ge=0,li=null,Pg(i);break}i=function(){Ge!==2&&Ge!==9||Qe!==e||(Ge=7),Yi(e)},m.then(i,i);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:Wm(m)?(Ge=0,li=null,Pg(i)):(Ge=0,li=null,br(e,i,m,7));break;case 5:var E=null;switch(we.tag){case 26:E=we.memoizedState;case 5:case 27:var D=we;if(!E||mx(E)){Ge=0,li=null;var G=D.sibling;if(G!==null)we=G;else{var ct=D.return;ct!==null?(we=ct,bc(ct)):we=null}break e}}Ge=0,li=null,br(e,i,m,5);break;case 6:Ge=0,li=null,br(e,i,m,6);break;case 8:fh(),an=6;break t;default:throw Error(a(462))}}uy();break}catch(_t){Dg(e,_t)}while(!0);return ua=Ss=null,I.H=l,I.A=h,He=s,we!==null?0:(Qe=null,De=0,Vl(),an)}function uy(){for(;we!==null&&!X();)Ng(we)}function Ng(e){var i=rg(e.alternate,e,va);e.memoizedProps=e.pendingProps,i===null?bc(e):we=i}function Pg(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=tg(s,i,i.pendingProps,i.type,void 0,De);break;case 11:i=tg(s,i,i.pendingProps,i.type.render,i.ref,De);break;case 5:Rf(i);default:lg(s,i),i=we=Om(i,va),i=rg(s,i,va)}e.memoizedProps=e.pendingProps,i===null?bc(e):we=i}function br(e,i,s,l){ua=Ss=null,Rf(i),hr=null,Oo=0;var h=i.return;try{if($1(e,h,i,s,De)){an=1,hc(e,xi(s,e.current)),we=null;return}}catch(m){if(h!==null)throw we=h,m;an=1,hc(e,xi(s,e.current)),we=null;return}i.flags&32768?(Oe||l===1?e=!0:gr||(De&536870912)!==0?e=!1:(qa=e=!0,(l===2||l===9||l===3||l===6)&&(l=bi.current,l!==null&&l.tag===13&&(l.flags|=16384))),Og(i,e)):bc(i)}function bc(e){var i=e;do{if((i.flags&32768)!==0){Og(i,qa);return}e=i.return;var s=ey(i.alternate,i,va);if(s!==null){we=s;return}if(i=i.sibling,i!==null){we=i;return}we=i=e}while(i!==null);an===0&&(an=5)}function Og(e,i){do{var s=ny(e.alternate,e);if(s!==null){s.flags&=32767,we=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){we=e;return}we=e=s}while(e!==null);an=6,we=null}function zg(e,i,s,l,h,m,E,D,G){e.cancelPendingCommit=null;do Mc();while(Pn!==0);if((He&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(m=i.lanes|i.childLanes,m|=nf,Dt(e,s,m,E,D,G),e===Qe&&(we=Qe=null,De=0),vr=i,Za=e,_r=s,lh=m,ch=h,Ag=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,py(Wt,function(){return Gg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=I.T,I.T=null,h=et.p,et.p=2,E=He,He|=4;try{iy(e,i,s)}finally{He=E,et.p=h,I.T=l}}Pn=1,Ig(),Bg(),Fg()}}function Ig(){if(Pn===1){Pn=0;var e=Za,i=vr,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=I.T,I.T=null;var l=et.p;et.p=2;var h=He;He|=4;try{_g(i,e);var m=Th,E=Tm(e.containerInfo),D=m.focusedElem,G=m.selectionRange;if(E!==D&&D&&D.ownerDocument&&Em(D.ownerDocument.documentElement,D)){if(G!==null&&Qu(D)){var ct=G.start,_t=G.end;if(_t===void 0&&(_t=ct),"selectionStart"in D)D.selectionStart=ct,D.selectionEnd=Math.min(_t,D.value.length);else{var St=D.ownerDocument||document,ht=St&&St.defaultView||window;if(ht.getSelection){var mt=ht.getSelection(),he=D.textContent.length,se=Math.min(G.start,he),We=G.end===void 0?se:Math.min(G.end,he);!mt.extend&&se>We&&(E=We,We=se,se=E);var nt=Sm(D,se),j=Sm(D,We);if(nt&&j&&(mt.rangeCount!==1||mt.anchorNode!==nt.node||mt.anchorOffset!==nt.offset||mt.focusNode!==j.node||mt.focusOffset!==j.offset)){var ot=St.createRange();ot.setStart(nt.node,nt.offset),mt.removeAllRanges(),se>We?(mt.addRange(ot),mt.extend(j.node,j.offset)):(ot.setEnd(j.node,j.offset),mt.addRange(ot))}}}}for(St=[],mt=D;mt=mt.parentNode;)mt.nodeType===1&&St.push({element:mt,left:mt.scrollLeft,top:mt.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<St.length;D++){var bt=St[D];bt.element.scrollLeft=bt.left,bt.element.scrollTop=bt.top}}Pc=!!Eh,Th=Eh=null}finally{He=h,et.p=l,I.T=s}}e.current=i,Pn=2}}function Bg(){if(Pn===2){Pn=0;var e=Za,i=vr,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=I.T,I.T=null;var l=et.p;et.p=2;var h=He;He|=4;try{mg(e,i.alternate,i)}finally{He=h,et.p=l,I.T=s}}Pn=3}}function Fg(){if(Pn===4||Pn===3){Pn=0,re();var e=Za,i=vr,s=_r,l=Ag;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Pn=5:(Pn=0,vr=Za=null,Hg(e,e.pendingLanes));var h=e.pendingLanes;if(h===0&&(ja=null),Be(s),i=i.stateNode,ut&&typeof ut.onCommitFiberRoot=="function")try{ut.onCommitFiberRoot($,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=I.T,h=et.p,et.p=2,I.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var D=l[E];m(D.value,{componentStack:D.stack})}}finally{I.T=i,et.p=h}}(_r&3)!==0&&Mc(),Yi(e),h=e.pendingLanes,(s&4194090)!==0&&(h&42)!==0?e===uh?Xo++:(Xo=0,uh=e):Xo=0,Wo(0)}}function Hg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,Eo(i)))}function Mc(e){return Ig(),Bg(),Fg(),Gg()}function Gg(){if(Pn!==5)return!1;var e=Za,i=lh;lh=0;var s=Be(_r),l=I.T,h=et.p;try{et.p=32>s?32:s,I.T=null,s=ch,ch=null;var m=Za,E=_r;if(Pn=0,vr=Za=null,_r=0,(He&6)!==0)throw Error(a(331));var D=He;if(He|=4,Eg(m.current),bg(m,m.current,E,s),He=D,Wo(0,!1),ut&&typeof ut.onPostCommitFiberRoot=="function")try{ut.onPostCommitFiberRoot($,m)}catch{}return!0}finally{et.p=h,I.T=l,Hg(e,i)}}function Vg(e,i,s){i=xi(s,i),i=Vf(e.stateNode,i,2),e=Fa(e,i,2),e!==null&&(Nt(e,2),Yi(e))}function Ze(e,i,s){if(e.tag===3)Vg(e,e,s);else for(;i!==null;){if(i.tag===3){Vg(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ja===null||!ja.has(l))){e=xi(s,e),s=q0(2),l=Fa(i,s,2),l!==null&&(Y0(s,l,i,e),Nt(l,2),Yi(l));break}}i=i.return}}function ph(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new ry;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(s)||(ah=!0,h.add(s),e=fy.bind(null,e,i,s),i.then(e,e))}function fy(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,Qe===e&&(De&s)===s&&(an===4||an===3&&(De&62914560)===De&&300>Qt()-oh?(He&2)===0&&yr(e,0):sh|=s,xr===De&&(xr=0)),Yi(e)}function kg(e,i){i===0&&(i=Ft()),e=nr(e,i),e!==null&&(Nt(e,i),Yi(e))}function hy(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),kg(e,s)}function dy(e,i){var s=0;switch(e.tag){case 13:var l=e.stateNode,h=e.memoizedState;h!==null&&(s=h.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),kg(e,s)}function py(e,i){return Kt(e,i)}var Sc=null,Mr=null,mh=!1,Ec=!1,gh=!1,Ds=0;function Yi(e){e!==Mr&&e.next===null&&(Mr===null?Sc=Mr=e:Mr=Mr.next=e),Ec=!0,mh||(mh=!0,gy())}function Wo(e,i){if(!gh&&Ec){gh=!0;do for(var s=!1,l=Sc;l!==null;){if(e!==0){var h=l.pendingLanes;if(h===0)var m=0;else{var E=l.suspendedLanes,D=l.pingedLanes;m=(1<<31-Pt(42|e)+1)-1,m&=h&~(E&~D),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(s=!0,Yg(l,m))}else m=De,m=ie(l,l===Qe?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||Vt(l,m)||(s=!0,Yg(l,m));l=l.next}while(s);gh=!1}}function my(){Xg()}function Xg(){Ec=mh=!1;var e=0;Ds!==0&&(Ey()&&(e=Ds),Ds=0);for(var i=Qt(),s=null,l=Sc;l!==null;){var h=l.next,m=Wg(l,i);m===0?(l.next=null,s===null?Sc=h:s.next=h,h===null&&(Mr=s)):(s=l,(e!==0||(m&3)!==0)&&(Ec=!0)),l=h}Wo(e)}function Wg(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,h=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var E=31-Pt(m),D=1<<E,G=h[E];G===-1?((D&s)===0||(D&l)!==0)&&(h[E]=ue(D,i)):G<=i&&(e.expiredLanes|=D),m&=~D}if(i=Qe,s=De,s=ie(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&le(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||Vt(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&le(l),Be(s)){case 2:case 8:s=Se;break;case 32:s=Wt;break;case 268435456:s=B;break;default:s=Wt}return l=qg.bind(null,e),s=Kt(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&le(l),e.callbackPriority=2,e.callbackNode=null,2}function qg(e,i){if(Pn!==0&&Pn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(Mc()&&e.callbackNode!==s)return null;var l=De;return l=ie(e,e===Qe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Rg(e,l,i),Wg(e,Qt()),e.callbackNode!=null&&e.callbackNode===s?qg.bind(null,e):null)}function Yg(e,i){if(Mc())return null;Rg(e,i,!0)}function gy(){Ay(function(){(He&6)!==0?Kt(Ht,my):Xg()})}function xh(){return Ds===0&&(Ds=q()),Ds}function jg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ol(""+e)}function Zg(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function xy(e,i,s,l,h){if(i==="submit"&&s&&s.stateNode===h){var m=jg((h[Un]||null).action),E=l.submitter;E&&(i=(i=E[Un]||null)?jg(i.formAction):E.getAttribute("formAction"),i!==null&&(m=i,E=null));var D=new Fl("action","action",null,l,h);e.push({event:D,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ds!==0){var G=E?Zg(h,E):new FormData(h);If(s,{pending:!0,data:G,method:h.method,action:m},null,G)}}else typeof m=="function"&&(D.preventDefault(),G=E?Zg(h,E):new FormData(h),If(s,{pending:!0,data:G,method:h.method,action:m},m,G))},currentTarget:h}]})}}for(var vh=0;vh<ef.length;vh++){var _h=ef[vh],vy=_h.toLowerCase(),_y=_h[0].toUpperCase()+_h.slice(1);Ui(vy,"on"+_y)}Ui(Rm,"onAnimationEnd"),Ui(Cm,"onAnimationIteration"),Ui(Dm,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(z1,"onTransitionRun"),Ui(I1,"onTransitionStart"),Ui(B1,"onTransitionCancel"),Ui(Um,"onTransitionEnd"),Na("onMouseEnter",["mouseout","mouseover"]),Na("onMouseLeave",["mouseout","mouseover"]),Na("onPointerEnter",["pointerout","pointerover"]),Na("onPointerLeave",["pointerout","pointerover"]),sa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sa("onBeforeInput",["compositionend","keypress","textInput","paste"]),sa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function Kg(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],h=l.event;l=l.listeners;t:{var m=void 0;if(i)for(var E=l.length-1;0<=E;E--){var D=l[E],G=D.instance,ct=D.currentTarget;if(D=D.listener,G!==m&&h.isPropagationStopped())break t;m=D,h.currentTarget=ct;try{m(h)}catch(_t){fc(_t)}h.currentTarget=null,m=G}else for(E=0;E<l.length;E++){if(D=l[E],G=D.instance,ct=D.currentTarget,D=D.listener,G!==m&&h.isPropagationStopped())break t;m=D,h.currentTarget=ct;try{m(h)}catch(_t){fc(_t)}h.currentTarget=null,m=G}}}}function Re(e,i){var s=i[Ci];s===void 0&&(s=i[Ci]=new Set);var l=e+"__bubble";s.has(l)||(Qg(i,e,2,!1),s.add(l))}function yh(e,i,s){var l=0;i&&(l|=4),Qg(s,e,l,i)}var Tc="_reactListening"+Math.random().toString(36).slice(2);function bh(e){if(!e[Tc]){e[Tc]=!0,Nl.forEach(function(s){s!=="selectionchange"&&(yy.has(s)||yh(s,!1,e),yh(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Tc]||(i[Tc]=!0,yh("selectionchange",!1,i))}}function Qg(e,i,s,l){switch(bx(i)){case 2:var h=Yy;break;case 8:h=jy;break;default:h=Oh}s=h.bind(null,i,s,e),h=void 0,!Vu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?e.addEventListener(i,s,{capture:!0,passive:h}):e.addEventListener(i,s,!0):h!==void 0?e.addEventListener(i,s,{passive:h}):e.addEventListener(i,s,!1)}function Mh(e,i,s,l,h){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var D=l.stateNode.containerInfo;if(D===h)break;if(E===4)for(E=l.return;E!==null;){var G=E.tag;if((G===3||G===4)&&E.stateNode.containerInfo===h)return;E=E.return}for(;D!==null;){if(E=Di(D),E===null)return;if(G=E.tag,G===5||G===6||G===26||G===27){l=m=E;continue t}D=D.parentNode}}l=l.return}am(function(){var ct=m,_t=Hu(s),St=[];t:{var ht=Lm.get(e);if(ht!==void 0){var mt=Fl,he=e;switch(e){case"keypress":if(Il(s)===0)break t;case"keydown":case"keyup":mt=p1;break;case"focusin":he="focus",mt=qu;break;case"focusout":he="blur",mt=qu;break;case"beforeblur":case"afterblur":mt=qu;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":mt=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":mt=n1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":mt=x1;break;case Rm:case Cm:case Dm:mt=s1;break;case Um:mt=_1;break;case"scroll":case"scrollend":mt=t1;break;case"wheel":mt=b1;break;case"copy":case"cut":case"paste":mt=o1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":mt=cm;break;case"toggle":case"beforetoggle":mt=S1}var se=(i&4)!==0,We=!se&&(e==="scroll"||e==="scrollend"),nt=se?ht!==null?ht+"Capture":null:ht;se=[];for(var j=ct,ot;j!==null;){var bt=j;if(ot=bt.stateNode,bt=bt.tag,bt!==5&&bt!==26&&bt!==27||ot===null||nt===null||(bt=uo(j,nt),bt!=null&&se.push(Yo(j,bt,ot))),We)break;j=j.return}0<se.length&&(ht=new mt(ht,he,null,s,_t),St.push({event:ht,listeners:se}))}}if((i&7)===0){t:{if(ht=e==="mouseover"||e==="pointerover",mt=e==="mouseout"||e==="pointerout",ht&&s!==Fu&&(he=s.relatedTarget||s.fromElement)&&(Di(he)||he[ia]))break t;if((mt||ht)&&(ht=_t.window===_t?_t:(ht=_t.ownerDocument)?ht.defaultView||ht.parentWindow:window,mt?(he=s.relatedTarget||s.toElement,mt=ct,he=he?Di(he):null,he!==null&&(We=c(he),se=he.tag,he!==We||se!==5&&se!==27&&se!==6)&&(he=null)):(mt=null,he=ct),mt!==he)){if(se=om,bt="onMouseLeave",nt="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(se=cm,bt="onPointerLeave",nt="onPointerEnter",j="pointer"),We=mt==null?ht:Ua(mt),ot=he==null?ht:Ua(he),ht=new se(bt,j+"leave",mt,s,_t),ht.target=We,ht.relatedTarget=ot,bt=null,Di(_t)===ct&&(se=new se(nt,j+"enter",he,s,_t),se.target=ot,se.relatedTarget=We,bt=se),We=bt,mt&&he)e:{for(se=mt,nt=he,j=0,ot=se;ot;ot=Sr(ot))j++;for(ot=0,bt=nt;bt;bt=Sr(bt))ot++;for(;0<j-ot;)se=Sr(se),j--;for(;0<ot-j;)nt=Sr(nt),ot--;for(;j--;){if(se===nt||nt!==null&&se===nt.alternate)break e;se=Sr(se),nt=Sr(nt)}se=null}else se=null;mt!==null&&Jg(St,ht,mt,se,!1),he!==null&&We!==null&&Jg(St,We,he,se,!0)}}t:{if(ht=ct?Ua(ct):window,mt=ht.nodeName&&ht.nodeName.toLowerCase(),mt==="select"||mt==="input"&&ht.type==="file")var Zt=xm;else if(mm(ht))if(vm)Zt=N1;else{Zt=U1;var Te=D1}else mt=ht.nodeName,!mt||mt.toLowerCase()!=="input"||ht.type!=="checkbox"&&ht.type!=="radio"?ct&&Bu(ct.elementType)&&(Zt=xm):Zt=L1;if(Zt&&(Zt=Zt(e,ct))){gm(St,Zt,s,_t);break t}Te&&Te(e,ht,ct),e==="focusout"&&ct&&ht.type==="number"&&ct.memoizedProps.value!=null&&je(ht,"number",ht.value)}switch(Te=ct?Ua(ct):window,e){case"focusin":(mm(Te)||Te.contentEditable==="true")&&($s=Te,Ju=ct,_o=null);break;case"focusout":_o=Ju=$s=null;break;case"mousedown":$u=!0;break;case"contextmenu":case"mouseup":case"dragend":$u=!1,Am(St,s,_t);break;case"selectionchange":if(O1)break;case"keydown":case"keyup":Am(St,s,_t)}var $t;if(ju)t:{switch(e){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else Js?dm(e,s)&&(oe="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(oe="onCompositionStart");oe&&(um&&s.locale!=="ko"&&(Js||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Js&&($t=sm()):(Oa=_t,ku="value"in Oa?Oa.value:Oa.textContent,Js=!0)),Te=Ac(ct,oe),0<Te.length&&(oe=new lm(oe,e,null,s,_t),St.push({event:oe,listeners:Te}),$t?oe.data=$t:($t=pm(s),$t!==null&&(oe.data=$t)))),($t=T1?A1(e,s):w1(e,s))&&(oe=Ac(ct,"onBeforeInput"),0<oe.length&&(Te=new lm("onBeforeInput","beforeinput",null,s,_t),St.push({event:Te,listeners:oe}),Te.data=$t)),xy(St,e,ct,s,_t)}Kg(St,i)})}function Yo(e,i,s){return{instance:e,listener:i,currentTarget:s}}function Ac(e,i){for(var s=i+"Capture",l=[];e!==null;){var h=e,m=h.stateNode;if(h=h.tag,h!==5&&h!==26&&h!==27||m===null||(h=uo(e,s),h!=null&&l.unshift(Yo(e,h,m)),h=uo(e,i),h!=null&&l.push(Yo(e,h,m))),e.tag===3)return l;e=e.return}return[]}function Sr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Jg(e,i,s,l,h){for(var m=i._reactName,E=[];s!==null&&s!==l;){var D=s,G=D.alternate,ct=D.stateNode;if(D=D.tag,G!==null&&G===l)break;D!==5&&D!==26&&D!==27||ct===null||(G=ct,h?(ct=uo(s,m),ct!=null&&E.unshift(Yo(s,ct,G))):h||(ct=uo(s,m),ct!=null&&E.push(Yo(s,ct,G)))),s=s.return}E.length!==0&&e.push({event:i,listeners:E})}var by=/\r\n?/g,My=/\u0000|\uFFFD/g;function $g(e){return(typeof e=="string"?e:""+e).replace(by,`
`).replace(My,"")}function tx(e,i){return i=$g(i),$g(e)===i}function wc(){}function Xe(e,i,s,l,h,m){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||on(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&on(e,""+l);break;case"className":Lt(e,"class",l);break;case"tabIndex":Lt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Lt(e,s,l);break;case"style":nm(e,l,m);break;case"data":if(i!=="object"){Lt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ol(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(s==="formAction"?(i!=="input"&&Xe(e,i,"name",h.name,h,null),Xe(e,i,"formEncType",h.formEncType,h,null),Xe(e,i,"formMethod",h.formMethod,h,null),Xe(e,i,"formTarget",h.formTarget,h,null)):(Xe(e,i,"encType",h.encType,h,null),Xe(e,i,"method",h.method,h,null),Xe(e,i,"target",h.target,h,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ol(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=wc);break;case"onScroll":l!=null&&Re("scroll",e);break;case"onScrollEnd":l!=null&&Re("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(h.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=Ol(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":Re("beforetoggle",e),Re("toggle",e),rt(e,"popover",l);break;case"xlinkActuate":It(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":It(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":It(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":It(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":It(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":It(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":It(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":It(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":It(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":rt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=J_.get(s)||s,rt(e,s,l))}}function Sh(e,i,s,l,h,m){switch(s){case"style":nm(e,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(h.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?on(e,l):(typeof l=="number"||typeof l=="bigint")&&on(e,""+l);break;case"onScroll":l!=null&&Re("scroll",e);break;case"onScrollEnd":l!=null&&Re("scrollend",e);break;case"onClick":l!=null&&(e.onclick=wc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Pl.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(h=s.endsWith("Capture"),i=s.slice(2,h?s.length-7:void 0),m=e[Un]||null,m=m!=null?m[s]:null,typeof m=="function"&&e.removeEventListener(i,m,h),typeof l=="function")){typeof m!="function"&&m!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,h);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):rt(e,s,l)}}}function On(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var l=!1,h=!1,m;for(m in s)if(s.hasOwnProperty(m)){var E=s[m];if(E!=null)switch(m){case"src":l=!0;break;case"srcSet":h=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Xe(e,i,m,E,s,null)}}h&&Xe(e,i,"srcSet",s.srcSet,s,null),l&&Xe(e,i,"src",s.src,s,null);return;case"input":Re("invalid",e);var D=m=E=h=null,G=null,ct=null;for(l in s)if(s.hasOwnProperty(l)){var _t=s[l];if(_t!=null)switch(l){case"name":h=_t;break;case"type":E=_t;break;case"checked":G=_t;break;case"defaultChecked":ct=_t;break;case"value":m=_t;break;case"defaultValue":D=_t;break;case"children":case"dangerouslySetInnerHTML":if(_t!=null)throw Error(a(137,i));break;default:Xe(e,i,l,_t,s,null)}}Pa(e,m,D,G,ct,E,h,!1),ne(e);return;case"select":Re("invalid",e),l=E=m=null;for(h in s)if(s.hasOwnProperty(h)&&(D=s[h],D!=null))switch(h){case"value":m=D;break;case"defaultValue":E=D;break;case"multiple":l=D;default:Xe(e,i,h,D,s,null)}i=m,s=E,e.multiple=!!l,i!=null?rn(e,!!l,i,!1):s!=null&&rn(e,!!l,s,!0);return;case"textarea":Re("invalid",e),m=h=l=null;for(E in s)if(s.hasOwnProperty(E)&&(D=s[E],D!=null))switch(E){case"value":l=D;break;case"defaultValue":h=D;break;case"children":m=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(a(91));break;default:Xe(e,i,E,D,s,null)}An(e,l,h,m),ne(e);return;case"option":for(G in s)if(s.hasOwnProperty(G)&&(l=s[G],l!=null))switch(G){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Xe(e,i,G,l,s,null)}return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(l=0;l<qo.length;l++)Re(qo[l],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ct in s)if(s.hasOwnProperty(ct)&&(l=s[ct],l!=null))switch(ct){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Xe(e,i,ct,l,s,null)}return;default:if(Bu(i)){for(_t in s)s.hasOwnProperty(_t)&&(l=s[_t],l!==void 0&&Sh(e,i,_t,l,s,void 0));return}}for(D in s)s.hasOwnProperty(D)&&(l=s[D],l!=null&&Xe(e,i,D,l,s,null))}function Sy(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var h=null,m=null,E=null,D=null,G=null,ct=null,_t=null;for(mt in s){var St=s[mt];if(s.hasOwnProperty(mt)&&St!=null)switch(mt){case"checked":break;case"value":break;case"defaultValue":G=St;default:l.hasOwnProperty(mt)||Xe(e,i,mt,null,l,St)}}for(var ht in l){var mt=l[ht];if(St=s[ht],l.hasOwnProperty(ht)&&(mt!=null||St!=null))switch(ht){case"type":m=mt;break;case"name":h=mt;break;case"checked":ct=mt;break;case"defaultChecked":_t=mt;break;case"value":E=mt;break;case"defaultValue":D=mt;break;case"children":case"dangerouslySetInnerHTML":if(mt!=null)throw Error(a(137,i));break;default:mt!==St&&Xe(e,i,ht,mt,l,St)}}Ln(e,E,D,G,ct,_t,m,h);return;case"select":mt=E=D=ht=null;for(m in s)if(G=s[m],s.hasOwnProperty(m)&&G!=null)switch(m){case"value":break;case"multiple":mt=G;default:l.hasOwnProperty(m)||Xe(e,i,m,null,l,G)}for(h in l)if(m=l[h],G=s[h],l.hasOwnProperty(h)&&(m!=null||G!=null))switch(h){case"value":ht=m;break;case"defaultValue":D=m;break;case"multiple":E=m;default:m!==G&&Xe(e,i,h,m,l,G)}i=D,s=E,l=mt,ht!=null?rn(e,!!s,ht,!1):!!l!=!!s&&(i!=null?rn(e,!!s,i,!0):rn(e,!!s,s?[]:"",!1));return;case"textarea":mt=ht=null;for(D in s)if(h=s[D],s.hasOwnProperty(D)&&h!=null&&!l.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:Xe(e,i,D,null,l,h)}for(E in l)if(h=l[E],m=s[E],l.hasOwnProperty(E)&&(h!=null||m!=null))switch(E){case"value":ht=h;break;case"defaultValue":mt=h;break;case"children":break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(a(91));break;default:h!==m&&Xe(e,i,E,h,l,m)}Vn(e,ht,mt);return;case"option":for(var he in s)if(ht=s[he],s.hasOwnProperty(he)&&ht!=null&&!l.hasOwnProperty(he))switch(he){case"selected":e.selected=!1;break;default:Xe(e,i,he,null,l,ht)}for(G in l)if(ht=l[G],mt=s[G],l.hasOwnProperty(G)&&ht!==mt&&(ht!=null||mt!=null))switch(G){case"selected":e.selected=ht&&typeof ht!="function"&&typeof ht!="symbol";break;default:Xe(e,i,G,ht,l,mt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var se in s)ht=s[se],s.hasOwnProperty(se)&&ht!=null&&!l.hasOwnProperty(se)&&Xe(e,i,se,null,l,ht);for(ct in l)if(ht=l[ct],mt=s[ct],l.hasOwnProperty(ct)&&ht!==mt&&(ht!=null||mt!=null))switch(ct){case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(a(137,i));break;default:Xe(e,i,ct,ht,l,mt)}return;default:if(Bu(i)){for(var We in s)ht=s[We],s.hasOwnProperty(We)&&ht!==void 0&&!l.hasOwnProperty(We)&&Sh(e,i,We,void 0,l,ht);for(_t in l)ht=l[_t],mt=s[_t],!l.hasOwnProperty(_t)||ht===mt||ht===void 0&&mt===void 0||Sh(e,i,_t,ht,l,mt);return}}for(var nt in s)ht=s[nt],s.hasOwnProperty(nt)&&ht!=null&&!l.hasOwnProperty(nt)&&Xe(e,i,nt,null,l,ht);for(St in l)ht=l[St],mt=s[St],!l.hasOwnProperty(St)||ht===mt||ht==null&&mt==null||Xe(e,i,St,ht,l,mt)}var Eh=null,Th=null;function Rc(e){return e.nodeType===9?e:e.ownerDocument}function ex(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nx(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Ah(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wh=null;function Ey(){var e=window.event;return e&&e.type==="popstate"?e===wh?!1:(wh=e,!0):(wh=null,!1)}var ix=typeof setTimeout=="function"?setTimeout:void 0,Ty=typeof clearTimeout=="function"?clearTimeout:void 0,ax=typeof Promise=="function"?Promise:void 0,Ay=typeof queueMicrotask=="function"?queueMicrotask:typeof ax<"u"?function(e){return ax.resolve(null).then(e).catch(wy)}:ix;function wy(e){setTimeout(function(){throw e})}function Qa(e){return e==="head"}function sx(e,i){var s=i,l=0,h=0;do{var m=s.nextSibling;if(e.removeChild(s),m&&m.nodeType===8)if(s=m.data,s==="/$"){if(0<l&&8>l){s=l;var E=e.ownerDocument;if(s&1&&jo(E.documentElement),s&2&&jo(E.body),s&4)for(s=E.head,jo(s),E=s.firstChild;E;){var D=E.nextSibling,G=E.nodeName;E[Gi]||G==="SCRIPT"||G==="STYLE"||G==="LINK"&&E.rel.toLowerCase()==="stylesheet"||s.removeChild(E),E=D}}if(h===0){e.removeChild(m),nl(i);return}h--}else s==="$"||s==="$?"||s==="$!"?h++:l=s.charCodeAt(0)-48;else l=0;s=m}while(s);nl(i)}function Rh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Rh(s),Zs(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function Ry(e,i,s,l){for(;e.nodeType===1;){var h=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Gi])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==h.rel||e.getAttribute("href")!==(h.href==null||h.href===""?null:h.href)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin)||e.getAttribute("title")!==(h.title==null?null:h.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(h.src==null?null:h.src)||e.getAttribute("type")!==(h.type==null?null:h.type)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var m=h.name==null?null:""+h.name;if(h.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function Cy(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=Ni(e.nextSibling),e===null))return null;return e}function Ch(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Dy(e,i){var s=e.ownerDocument;if(e.data!=="$?"||s.readyState==="complete")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ni(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return e}var Dh=null;function rx(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return e;i--}else s==="/$"&&i++}e=e.previousSibling}return null}function ox(e,i,s){switch(i=Rc(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function jo(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Zs(e)}var Si=new Map,lx=new Set;function Cc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _a=et.d;et.d={f:Uy,r:Ly,D:Ny,C:Py,L:Oy,m:zy,X:By,S:Iy,M:Fy};function Uy(){var e=_a.f(),i=yc();return e||i}function Ly(e){var i=aa(e);i!==null&&i.tag===5&&i.type==="form"?R0(i):_a.r(e)}var Er=typeof document>"u"?null:document;function cx(e,i,s){var l=Er;if(l&&typeof i=="string"&&i){var h=_n(i);h='link[rel="'+e+'"][href="'+h+'"]',typeof s=="string"&&(h+='[crossorigin="'+s+'"]'),lx.has(h)||(lx.add(h),e={rel:e,crossOrigin:s,href:i},l.querySelector(h)===null&&(i=l.createElement("link"),On(i,"link",e),mn(i),l.head.appendChild(i)))}}function Ny(e){_a.D(e),cx("dns-prefetch",e,null)}function Py(e,i){_a.C(e,i),cx("preconnect",e,i)}function Oy(e,i,s){_a.L(e,i,s);var l=Er;if(l&&e&&i){var h='link[rel="preload"][as="'+_n(i)+'"]';i==="image"&&s&&s.imageSrcSet?(h+='[imagesrcset="'+_n(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(h+='[imagesizes="'+_n(s.imageSizes)+'"]')):h+='[href="'+_n(e)+'"]';var m=h;switch(i){case"style":m=Tr(e);break;case"script":m=Ar(e)}Si.has(m)||(e=g({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),Si.set(m,e),l.querySelector(h)!==null||i==="style"&&l.querySelector(Zo(m))||i==="script"&&l.querySelector(Ko(m))||(i=l.createElement("link"),On(i,"link",e),mn(i),l.head.appendChild(i)))}}function zy(e,i){_a.m(e,i);var s=Er;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",h='link[rel="modulepreload"][as="'+_n(l)+'"][href="'+_n(e)+'"]',m=h;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=Ar(e)}if(!Si.has(m)&&(e=g({rel:"modulepreload",href:e},i),Si.set(m,e),s.querySelector(h)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Ko(m)))return}l=s.createElement("link"),On(l,"link",e),mn(l),s.head.appendChild(l)}}}function Iy(e,i,s){_a.S(e,i,s);var l=Er;if(l&&e){var h=La(l).hoistableStyles,m=Tr(e);i=i||"default";var E=h.get(m);if(!E){var D={loading:0,preload:null};if(E=l.querySelector(Zo(m)))D.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":i},s),(s=Si.get(m))&&Uh(e,s);var G=E=l.createElement("link");mn(G),On(G,"link",e),G._p=new Promise(function(ct,_t){G.onload=ct,G.onerror=_t}),G.addEventListener("load",function(){D.loading|=1}),G.addEventListener("error",function(){D.loading|=2}),D.loading|=4,Dc(E,i,l)}E={type:"stylesheet",instance:E,count:1,state:D},h.set(m,E)}}}function By(e,i){_a.X(e,i);var s=Er;if(s&&e){var l=La(s).hoistableScripts,h=Ar(e),m=l.get(h);m||(m=s.querySelector(Ko(h)),m||(e=g({src:e,async:!0},i),(i=Si.get(h))&&Lh(e,i),m=s.createElement("script"),mn(m),On(m,"link",e),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function Fy(e,i){_a.M(e,i);var s=Er;if(s&&e){var l=La(s).hoistableScripts,h=Ar(e),m=l.get(h);m||(m=s.querySelector(Ko(h)),m||(e=g({src:e,async:!0,type:"module"},i),(i=Si.get(h))&&Lh(e,i),m=s.createElement("script"),mn(m),On(m,"link",e),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function ux(e,i,s,l){var h=(h=tt.current)?Cc(h):null;if(!h)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Tr(s.href),s=La(h).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=Tr(s.href);var m=La(h).hoistableStyles,E=m.get(e);if(E||(h=h.ownerDocument||h,E={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,E),(m=h.querySelector(Zo(e)))&&!m._p&&(E.instance=m,E.state.loading=5),Si.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Si.set(e,s),m||Hy(h,e,s,E.state))),i&&l===null)throw Error(a(528,""));return E}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Ar(s),s=La(h).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Tr(e){return'href="'+_n(e)+'"'}function Zo(e){return'link[rel="stylesheet"]['+e+"]"}function fx(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function Hy(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),On(i,"link",s),mn(i),e.head.appendChild(i))}function Ar(e){return'[src="'+_n(e)+'"]'}function Ko(e){return"script[async]"+e}function hx(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+_n(s.href)+'"]');if(l)return i.instance=l,mn(l),l;var h=g({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),mn(l),On(l,"style",h),Dc(l,s.precedence,e),i.instance=l;case"stylesheet":h=Tr(s.href);var m=e.querySelector(Zo(h));if(m)return i.state.loading|=4,i.instance=m,mn(m),m;l=fx(s),(h=Si.get(h))&&Uh(l,h),m=(e.ownerDocument||e).createElement("link"),mn(m);var E=m;return E._p=new Promise(function(D,G){E.onload=D,E.onerror=G}),On(m,"link",l),i.state.loading|=4,Dc(m,s.precedence,e),i.instance=m;case"script":return m=Ar(s.src),(h=e.querySelector(Ko(m)))?(i.instance=h,mn(h),h):(l=s,(h=Si.get(m))&&(l=g({},s),Lh(l,h)),e=e.ownerDocument||e,h=e.createElement("script"),mn(h),On(h,"link",l),e.head.appendChild(h),i.instance=h);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Dc(l,s.precedence,e));return i.instance}function Dc(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),h=l.length?l[l.length-1]:null,m=h,E=0;E<l.length;E++){var D=l[E];if(D.dataset.precedence===i)m=D;else if(m!==h)break}m?m.parentNode.insertBefore(e,m.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function Uh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Lh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Uc=null;function dx(e,i,s){if(Uc===null){var l=new Map,h=Uc=new Map;h.set(s,l)}else h=Uc,l=h.get(s),l||(l=new Map,h.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),h=0;h<s.length;h++){var m=s[h];if(!(m[Gi]||m[Tn]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var E=m.getAttribute(i)||"";E=e+E;var D=l.get(E);D?D.push(m):l.set(E,[m])}}return l}function px(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function Gy(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function mx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Qo=null;function Vy(){}function ky(e,i,s){if(Qo===null)throw Error(a(475));var l=Qo;if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var h=Tr(s.href),m=e.querySelector(Zo(h));if(m){e=m._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=Lc.bind(l),e.then(l,l)),i.state.loading|=4,i.instance=m,mn(m);return}m=e.ownerDocument||e,s=fx(s),(h=Si.get(h))&&Uh(s,h),m=m.createElement("link"),mn(m);var E=m;E._p=new Promise(function(D,G){E.onload=D,E.onerror=G}),On(m,"link",s),i.instance=m}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(l.count++,i=Lc.bind(l),e.addEventListener("load",i),e.addEventListener("error",i))}}function Xy(){if(Qo===null)throw Error(a(475));var e=Qo;return e.stylesheets&&e.count===0&&Nh(e,e.stylesheets),0<e.count?function(i){var s=setTimeout(function(){if(e.stylesheets&&Nh(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(s)}}:null}function Lc(){if(this.count--,this.count===0){if(this.stylesheets)Nh(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Nc=null;function Nh(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Nc=new Map,i.forEach(Wy,e),Nc=null,Lc.call(e))}function Wy(e,i){if(!(i.state.loading&4)){var s=Nc.get(e);if(s)var l=s.get(null);else{s=new Map,Nc.set(e,s);for(var h=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<h.length;m++){var E=h[m];(E.nodeName==="LINK"||E.getAttribute("media")!=="not all")&&(s.set(E.dataset.precedence,E),l=E)}l&&s.set(null,l)}h=i.instance,E=h.getAttribute("data-precedence"),m=s.get(E)||l,m===l&&s.set(null,h),s.set(E,h),this.count++,l=Lc.bind(this),h.addEventListener("load",l),h.addEventListener("error",l),m?m.parentNode.insertBefore(h,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(h,e.firstChild)),i.state.loading|=4}}var Jo={$$typeof:A,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function qy(e,i,s,l,h,m,E,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zt(0),this.hiddenUpdates=zt(null),this.identifierPrefix=l,this.onUncaughtError=h,this.onCaughtError=m,this.onRecoverableError=E,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function gx(e,i,s,l,h,m,E,D,G,ct,_t,St){return e=new qy(e,i,s,E,D,G,ct,St),i=1,m===!0&&(i|=24),m=si(3,null,null,i),e.current=m,m.stateNode=e,i=pf(),i.refCount++,e.pooledCache=i,i.refCount++,m.memoizedState={element:l,isDehydrated:s,cache:i},vf(m),e}function xx(e){return e?(e=ir,e):ir}function vx(e,i,s,l,h,m){h=xx(h),l.context===null?l.context=h:l.pendingContext=h,l=Ba(i),l.payload={element:s},m=m===void 0?null:m,m!==null&&(l.callback=m),s=Fa(e,l,i),s!==null&&(ui(s,e,i),Ro(s,e,i))}function _x(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function Ph(e,i){_x(e,i),(e=e.alternate)&&_x(e,i)}function yx(e){if(e.tag===13){var i=nr(e,67108864);i!==null&&ui(i,e,67108864),Ph(e,67108864)}}var Pc=!0;function Yy(e,i,s,l){var h=I.T;I.T=null;var m=et.p;try{et.p=2,Oh(e,i,s,l)}finally{et.p=m,I.T=h}}function jy(e,i,s,l){var h=I.T;I.T=null;var m=et.p;try{et.p=8,Oh(e,i,s,l)}finally{et.p=m,I.T=h}}function Oh(e,i,s,l){if(Pc){var h=zh(l);if(h===null)Mh(e,i,l,Oc,s),Mx(e,l);else if(Ky(h,e,i,s,l))l.stopPropagation();else if(Mx(e,l),i&4&&-1<Zy.indexOf(e)){for(;h!==null;){var m=aa(h);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var E=qt(m.pendingLanes);if(E!==0){var D=m;for(D.pendingLanes|=2,D.entangledLanes|=2;E;){var G=1<<31-Pt(E);D.entanglements[1]|=G,E&=~G}Yi(m),(He&6)===0&&(vc=Qt()+500,Wo(0))}}break;case 13:D=nr(m,2),D!==null&&ui(D,m,2),yc(),Ph(m,2)}if(m=zh(l),m===null&&Mh(e,i,l,Oc,s),m===h)break;h=m}h!==null&&l.stopPropagation()}else Mh(e,i,l,null,s)}}function zh(e){return e=Hu(e),Ih(e)}var Oc=null;function Ih(e){if(Oc=null,e=Di(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=u(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Oc=e,null}function bx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ce()){case Ht:return 2;case Se:return 8;case Wt:case te:return 32;case B:return 268435456;default:return 32}default:return 32}}var Bh=!1,Ja=null,$a=null,ts=null,$o=new Map,tl=new Map,es=[],Zy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mx(e,i){switch(e){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":$o.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(i.pointerId)}}function el(e,i,s,l,h,m){return e===null||e.nativeEvent!==m?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:m,targetContainers:[h]},i!==null&&(i=aa(i),i!==null&&yx(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),e)}function Ky(e,i,s,l,h){switch(i){case"focusin":return Ja=el(Ja,e,i,s,l,h),!0;case"dragenter":return $a=el($a,e,i,s,l,h),!0;case"mouseover":return ts=el(ts,e,i,s,l,h),!0;case"pointerover":var m=h.pointerId;return $o.set(m,el($o.get(m)||null,e,i,s,l,h)),!0;case"gotpointercapture":return m=h.pointerId,tl.set(m,el(tl.get(m)||null,e,i,s,l,h)),!0}return!1}function Sx(e){var i=Di(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){e.blockedOn=i,gi(e.priority,function(){if(s.tag===13){var l=ci();l=fe(l);var h=nr(s,l);h!==null&&ui(h,s,l),Ph(s,l)}});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=zh(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);Fu=l,s.target.dispatchEvent(l),Fu=null}else return i=aa(s),i!==null&&yx(i),e.blockedOn=s,!1;i.shift()}return!0}function Ex(e,i,s){zc(e)&&s.delete(i)}function Qy(){Bh=!1,Ja!==null&&zc(Ja)&&(Ja=null),$a!==null&&zc($a)&&($a=null),ts!==null&&zc(ts)&&(ts=null),$o.forEach(Ex),tl.forEach(Ex)}function Ic(e,i){e.blockedOn===i&&(e.blockedOn=null,Bh||(Bh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Qy)))}var Bc=null;function Tx(e){Bc!==e&&(Bc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Bc===e&&(Bc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],h=e[i+2];if(typeof l!="function"){if(Ih(l||s)===null)continue;break}var m=aa(s);m!==null&&(e.splice(i,3),i-=3,If(m,{pending:!0,data:h,method:s.method,action:l},l,h))}}))}function nl(e){function i(G){return Ic(G,e)}Ja!==null&&Ic(Ja,e),$a!==null&&Ic($a,e),ts!==null&&Ic(ts,e),$o.forEach(i),tl.forEach(i);for(var s=0;s<es.length;s++){var l=es[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<es.length&&(s=es[0],s.blockedOn===null);)Sx(s),s.blockedOn===null&&es.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var h=s[l],m=s[l+1],E=h[Un]||null;if(typeof m=="function")E||Tx(s);else if(E){var D=null;if(m&&m.hasAttribute("formAction")){if(h=m,E=m[Un]||null)D=E.formAction;else if(Ih(h)!==null)continue}else D=E.action;typeof D=="function"?s[l+1]=D:(s.splice(l,3),l-=3),Tx(s)}}}function Fh(e){this._internalRoot=e}Fc.prototype.render=Fh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=ci();vx(s,l,e,i,null,null)},Fc.prototype.unmount=Fh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;vx(e.current,2,null,e,null,null),yc(),i[ia]=null}};function Fc(e){this._internalRoot=e}Fc.prototype.unstable_scheduleHydration=function(e){if(e){var i=Ne();e={blockedOn:null,target:e,priority:i};for(var s=0;s<es.length&&i!==0&&i<es[s].priority;s++);es.splice(s,0,e),s===0&&Sx(e)}};var Ax=t.version;if(Ax!=="19.1.1")throw Error(a(527,Ax,"19.1.1"));et.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=d(i),e=e!==null?p(e):null,e=e===null?null:e.stateNode,e};var Jy={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{$=Hc.inject(Jy),ut=Hc}catch{}}return il.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",h=V0,m=k0,E=X0,D=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(h=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(D=i.unstable_transitionCallbacks)),i=gx(e,1,!1,null,null,s,l,h,m,E,D,null),e[ia]=i.current,bh(e),new Fh(i)},il.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,h="",m=V0,E=k0,D=X0,G=null,ct=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(h=s.identifierPrefix),s.onUncaughtError!==void 0&&(m=s.onUncaughtError),s.onCaughtError!==void 0&&(E=s.onCaughtError),s.onRecoverableError!==void 0&&(D=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(G=s.unstable_transitionCallbacks),s.formState!==void 0&&(ct=s.formState)),i=gx(e,1,!0,i,s??null,l,h,m,E,D,G,ct),i.context=xx(null),s=i.current,l=ci(),l=fe(l),h=Ba(l),h.callback=null,Fa(s,h,l),s=l,i.current.lanes=s,Nt(i,s),Yi(i),e[ia]=i.current,bh(e),new Fc(i)},il.version="19.1.1",il}var Px;function ob(){if(Px)return Gh.exports;Px=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Gh.exports=rb(),Gh.exports}var lb=ob();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wp="181",Wr={ROTATE:0,DOLLY:1,PAN:2},Xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cb=0,Ox=1,ub=2,l_=1,fb=2,Aa=3,ds=0,Zn=1,Ti=2,Qi=0,qr=1,_l=2,zx=3,Ix=4,hb=5,Hs=100,db=101,pb=102,mb=103,gb=104,xb=200,vb=201,_b=202,yb=203,Ud=204,Ld=205,bb=206,Mb=207,Sb=208,Eb=209,Tb=210,Ab=211,wb=212,Rb=213,Cb=214,Nd=0,Pd=1,Od=2,Zr=3,zd=4,Id=5,Bd=6,Fd=7,Rp=0,Db=1,Ub=2,hs=0,c_=1,u_=2,f_=3,Cp=4,h_=5,d_=6,p_=7,m_=300,Kr=301,Qr=302,Eu=303,Hd=304,Nu=306,yl=1e3,Ra=1001,Gd=1002,mi=1003,Lb=1004,Gc=1005,ni=1006,Wh=1007,Vs=1008,Nb=1008,ea=1009,g_=1010,x_=1011,bl=1012,Dp=1013,ks=1014,Bi=1015,Ji=1016,Up=1017,Lp=1018,Ml=1020,v_=35902,__=35899,y_=1021,b_=1022,Ai=1023,Sl=1026,El=1027,Pu=1028,Np=1029,Pp=1030,Op=1031,zp=1033,xu=33776,vu=33777,_u=33778,yu=33779,Vd=35840,kd=35841,Xd=35842,Wd=35843,qd=36196,Yd=37492,jd=37496,Zd=37808,Kd=37809,Qd=37810,Jd=37811,$d=37812,tp=37813,ep=37814,np=37815,ip=37816,ap=37817,sp=37818,rp=37819,op=37820,lp=37821,cp=36492,up=36494,fp=36495,hp=36283,dp=36284,pp=36285,mp=36286,Pb=3200,Ob=3201,Ip=0,zb=1,us="",Yn="srgb",Jr="srgb-linear",Tu="linear",Ve="srgb",wr=7680,Bx=519,Ib=512,Bb=513,Fb=514,M_=515,Hb=516,Gb=517,Vb=518,kb=519,Fx=35044,Xb=35048,Hx="300 es",Ki=2e3,Au=2001;function S_(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function wu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wb(){const r=wu("canvas");return r.style.display="block",r}const Gx={};function Vx(...r){const t="THREE."+r.shift();console.log(t,...r)}function pe(...r){const t="THREE."+r.shift();console.warn(t,...r)}function sn(...r){const t="THREE."+r.shift();console.error(t,...r)}function Tl(...r){const t=r.join(" ");t in Gx||(Gx[t]=!0,pe(...r))}function qb(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}class Ws{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kx=1234567;const ml=Math.PI/180,Al=180/Math.PI;function ao(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function _e(r,t,n){return Math.max(t,Math.min(n,r))}function Bp(r,t){return(r%t+t)%t}function Yb(r,t,n,a,o){return a+(r-t)*(o-a)/(n-t)}function jb(r,t,n){return r!==t?(n-r)/(t-r):0}function gl(r,t,n){return(1-n)*r+n*t}function Zb(r,t,n,a){return gl(r,t,1-Math.exp(-n*a))}function Kb(r,t=1){return t-Math.abs(Bp(r,t*2)-t)}function Qb(r,t,n){return r<=t?0:r>=n?1:(r=(r-t)/(n-t),r*r*(3-2*r))}function Jb(r,t,n){return r<=t?0:r>=n?1:(r=(r-t)/(n-t),r*r*r*(r*(r*6-15)+10))}function $b(r,t){return r+Math.floor(Math.random()*(t-r+1))}function tM(r,t){return r+Math.random()*(t-r)}function eM(r){return r*(.5-Math.random())}function nM(r){r!==void 0&&(kx=r);let t=kx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iM(r){return r*ml}function aM(r){return r*Al}function sM(r){return(r&r-1)===0&&r!==0}function rM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function oM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function lM(r,t,n,a,o){const c=Math.cos,u=Math.sin,f=c(n/2),d=u(n/2),p=c((t+a)/2),g=u((t+a)/2),x=c((t-a)/2),v=u((t-a)/2),y=c((a-t)/2),M=u((a-t)/2);switch(o){case"XYX":r.set(f*g,d*x,d*v,f*p);break;case"YZY":r.set(d*v,f*g,d*x,f*p);break;case"ZXZ":r.set(d*x,d*v,f*g,f*p);break;case"XZX":r.set(f*g,d*M,d*y,f*p);break;case"YXY":r.set(d*y,f*g,d*M,f*p);break;case"ZYZ":r.set(d*M,d*y,f*g,f*p);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function kr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Xn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const fn={DEG2RAD:ml,RAD2DEG:Al,generateUUID:ao,clamp:_e,euclideanModulo:Bp,mapLinear:Yb,inverseLerp:jb,lerp:gl,damp:Zb,pingpong:Kb,smoothstep:Qb,smootherstep:Jb,randInt:$b,randFloat:tM,randFloatSpread:eM,seededRandom:nM,degToRad:iM,radToDeg:aM,isPowerOfTwo:sM,ceilPowerOfTwo:rM,floorPowerOfTwo:oM,setQuaternionFromProperEuler:lM,normalize:Xn,denormalize:kr};class Bt{constructor(t=0,n=0){Bt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(_e(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(_e(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hi{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,f){let d=a[o+0],p=a[o+1],g=a[o+2],x=a[o+3],v=c[u+0],y=c[u+1],M=c[u+2],S=c[u+3];if(f<=0){t[n+0]=d,t[n+1]=p,t[n+2]=g,t[n+3]=x;return}if(f>=1){t[n+0]=v,t[n+1]=y,t[n+2]=M,t[n+3]=S;return}if(x!==S||d!==v||p!==y||g!==M){let b=d*v+p*y+g*M+x*S;b<0&&(v=-v,y=-y,M=-M,S=-S,b=-b);let _=1-f;if(b<.9995){const w=Math.acos(b),A=Math.sin(w);_=Math.sin(_*w)/A,f=Math.sin(f*w)/A,d=d*_+v*f,p=p*_+y*f,g=g*_+M*f,x=x*_+S*f}else{d=d*_+v*f,p=p*_+y*f,g=g*_+M*f,x=x*_+S*f;const w=1/Math.sqrt(d*d+p*p+g*g+x*x);d*=w,p*=w,g*=w,x*=w}}t[n]=d,t[n+1]=p,t[n+2]=g,t[n+3]=x}static multiplyQuaternionsFlat(t,n,a,o,c,u){const f=a[o],d=a[o+1],p=a[o+2],g=a[o+3],x=c[u],v=c[u+1],y=c[u+2],M=c[u+3];return t[n]=f*M+g*x+d*y-p*v,t[n+1]=d*M+g*v+p*x-f*y,t[n+2]=p*M+g*y+f*v-d*x,t[n+3]=g*M-f*x-d*v-p*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,f=Math.cos,d=Math.sin,p=f(a/2),g=f(o/2),x=f(c/2),v=d(a/2),y=d(o/2),M=d(c/2);switch(u){case"XYZ":this._x=v*g*x+p*y*M,this._y=p*y*x-v*g*M,this._z=p*g*M+v*y*x,this._w=p*g*x-v*y*M;break;case"YXZ":this._x=v*g*x+p*y*M,this._y=p*y*x-v*g*M,this._z=p*g*M-v*y*x,this._w=p*g*x+v*y*M;break;case"ZXY":this._x=v*g*x-p*y*M,this._y=p*y*x+v*g*M,this._z=p*g*M+v*y*x,this._w=p*g*x-v*y*M;break;case"ZYX":this._x=v*g*x-p*y*M,this._y=p*y*x+v*g*M,this._z=p*g*M-v*y*x,this._w=p*g*x+v*y*M;break;case"YZX":this._x=v*g*x+p*y*M,this._y=p*y*x+v*g*M,this._z=p*g*M-v*y*x,this._w=p*g*x-v*y*M;break;case"XZY":this._x=v*g*x-p*y*M,this._y=p*y*x-v*g*M,this._z=p*g*M+v*y*x,this._w=p*g*x+v*y*M;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],f=n[5],d=n[9],p=n[2],g=n[6],x=n[10],v=a+f+x;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(g-d)*y,this._y=(c-p)*y,this._z=(u-o)*y}else if(a>f&&a>x){const y=2*Math.sqrt(1+a-f-x);this._w=(g-d)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(c+p)/y}else if(f>x){const y=2*Math.sqrt(1+f-a-x);this._w=(c-p)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(d+g)/y}else{const y=2*Math.sqrt(1+x-a-f);this._w=(u-o)/y,this._x=(c+p)/y,this._y=(d+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,f=n._x,d=n._y,p=n._z,g=n._w;return this._x=a*g+u*f+o*p-c*d,this._y=o*g+u*d+c*f-a*p,this._z=c*g+u*p+a*d-o*f,this._w=u*g-a*f-o*d-c*p,this._onChangeCallback(),this}slerp(t,n){if(n<=0)return this;if(n>=1)return this.copy(t);let a=t._x,o=t._y,c=t._z,u=t._w,f=this.dot(t);f<0&&(a=-a,o=-o,c=-c,u=-u,f=-f);let d=1-n;if(f<.9995){const p=Math.acos(f),g=Math.sin(p);d=Math.sin(d*p)/g,n=Math.sin(n*p)/g,this._x=this._x*d+a*n,this._y=this._y*d+o*n,this._z=this._z*d+c*n,this._w=this._w*d+u*n,this._onChangeCallback()}else this._x=this._x*d+a*n,this._y=this._y*d+o*n,this._z=this._z*d+c*n,this._w=this._w*d+u*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,n=0,a=0){k.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Xx.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Xx.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,f=t.z,d=t.w,p=2*(u*o-f*a),g=2*(f*n-c*o),x=2*(c*a-u*n);return this.x=n+d*p+u*x-f*g,this.y=a+d*g+f*p-c*x,this.z=o+d*x+c*g-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this.z=_e(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this.z=_e(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(_e(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,f=n.y,d=n.z;return this.x=o*d-c*f,this.y=c*u-a*d,this.z=a*f-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(_e(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qh=new k,Xx=new Hi;class ve{constructor(t,n,a,o,c,u,f,d,p){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,f,d,p)}set(t,n,a,o,c,u,f,d,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=f,g[3]=n,g[4]=c,g[5]=d,g[6]=a,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],f=a[3],d=a[6],p=a[1],g=a[4],x=a[7],v=a[2],y=a[5],M=a[8],S=o[0],b=o[3],_=o[6],w=o[1],A=o[4],N=o[7],O=o[2],L=o[5],F=o[8];return c[0]=u*S+f*w+d*O,c[3]=u*b+f*A+d*L,c[6]=u*_+f*N+d*F,c[1]=p*S+g*w+x*O,c[4]=p*b+g*A+x*L,c[7]=p*_+g*N+x*F,c[2]=v*S+y*w+M*O,c[5]=v*b+y*A+M*L,c[8]=v*_+y*N+M*F,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8];return n*u*g-n*f*p-a*c*g+a*f*d+o*c*p-o*u*d}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8],x=g*u-f*p,v=f*d-g*c,y=p*c-u*d,M=n*x+a*v+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=x*S,t[1]=(o*p-g*a)*S,t[2]=(f*a-o*u)*S,t[3]=v*S,t[4]=(g*n-o*d)*S,t[5]=(o*c-f*n)*S,t[6]=y*S,t[7]=(a*d-p*n)*S,t[8]=(u*n-a*c)*S,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,f){const d=Math.cos(c),p=Math.sin(c);return this.set(a*d,a*p,-a*(d*u+p*f)+u+t,-o*p,o*d,-o*(-p*u+d*f)+f+n,0,0,1),this}scale(t,n){return this.premultiply(Yh.makeScale(t,n)),this}rotate(t){return this.premultiply(Yh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Yh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yh=new ve,Wx=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qx=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cM(){const r={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Ve&&(o.r=Ca(o.r),o.g=Ca(o.g),o.b=Ca(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ve&&(o.r=Yr(o.r),o.g=Yr(o.g),o.b=Yr(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===us?Tu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return Tl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return Tl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[Jr]:{primaries:t,whitePoint:a,transfer:Tu,toXYZ:Wx,fromXYZ:qx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:a,transfer:Ve,toXYZ:Wx,fromXYZ:qx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),r}const Ue=cM();function Ca(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Rr;class uM{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Rr===void 0&&(Rr=wu("canvas")),Rr.width=t.width,Rr.height=t.height;const o=Rr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=Rr}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=wu("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Ca(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Ca(n[a]/255)*255):n[a]=Ca(n[a]);return{data:n,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fM=0;class Fp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?c.push(jh(o[u].image)):c.push(jh(o[u]))}else c=jh(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function jh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?uM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let hM=0;const Zh=new k;class zn extends Ws{constructor(t=zn.DEFAULT_IMAGE,n=zn.DEFAULT_MAPPING,a=Ra,o=Ra,c=ni,u=Vs,f=Ai,d=ea,p=zn.DEFAULT_ANISOTROPY,g=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=ao(),this.name="",this.source=new Fp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=d,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){pe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){pe(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==m_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yl:t.x=t.x-Math.floor(t.x);break;case Ra:t.x=t.x<0?0:1;break;case Gd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yl:t.y=t.y-Math.floor(t.y);break;case Ra:t.y=t.y<0?0:1;break;case Gd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=m_;zn.DEFAULT_ANISOTROPY=1;class Ye{constructor(t=0,n=0,a=0,o=1){Ye.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const d=t.elements,p=d[0],g=d[4],x=d[8],v=d[1],y=d[5],M=d[9],S=d[2],b=d[6],_=d[10];if(Math.abs(g-v)<.01&&Math.abs(x-S)<.01&&Math.abs(M-b)<.01){if(Math.abs(g+v)<.1&&Math.abs(x+S)<.1&&Math.abs(M+b)<.1&&Math.abs(p+y+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const A=(p+1)/2,N=(y+1)/2,O=(_+1)/2,L=(g+v)/4,F=(x+S)/4,V=(M+b)/4;return A>N&&A>O?A<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(A),o=L/a,c=F/a):N>O?N<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(N),a=L/o,c=V/o):O<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(O),a=F/c,o=V/c),this.set(a,o,c,n),this}let w=Math.sqrt((b-M)*(b-M)+(x-S)*(x-S)+(v-g)*(v-g));return Math.abs(w)<.001&&(w=1),this.x=(b-M)/w,this.y=(x-S)/w,this.z=(v-g)/w,this.w=Math.acos((p+y+_-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this.z=_e(this.z,t.z,n.z),this.w=_e(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this.z=_e(this.z,t,n),this.w=_e(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(_e(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dM extends Ws{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new Ye(0,0,t,n),this.scissorTest=!1,this.viewport=new Ye(0,0,t,n);const o={width:t,height:n,depth:a.depth},c=new zn(o);this.textures=[];const u=a.count;for(let f=0;f<u;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(t={}){const n={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new Fp(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends dM{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class E_ extends zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=mi,this.minFilter=mi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pM extends zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=mi,this.minFilter=mi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs{constructor(t=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(Pi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(Pi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=Pi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,f=c.count;u<f;u++)t.isMesh===!0?t.getVertexPosition(u,Pi):Pi.fromBufferAttribute(c,u),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Vc.copy(a.boundingBox)),Vc.applyMatrix4(t.matrixWorld),this.union(Vc)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(al),kc.subVectors(this.max,al),Cr.subVectors(t.a,al),Dr.subVectors(t.b,al),Ur.subVectors(t.c,al),is.subVectors(Dr,Cr),as.subVectors(Ur,Dr),Us.subVectors(Cr,Ur);let n=[0,-is.z,is.y,0,-as.z,as.y,0,-Us.z,Us.y,is.z,0,-is.x,as.z,0,-as.x,Us.z,0,-Us.x,-is.y,is.x,0,-as.y,as.x,0,-Us.y,Us.x,0];return!Kh(n,Cr,Dr,Ur,kc)||(n=[1,0,0,0,1,0,0,0,1],!Kh(n,Cr,Dr,Ur,kc))?!1:(Xc.crossVectors(is,as),n=[Xc.x,Xc.y,Xc.z],Kh(n,Cr,Dr,Ur,kc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ya),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ya=[new k,new k,new k,new k,new k,new k,new k,new k],Pi=new k,Vc=new qs,Cr=new k,Dr=new k,Ur=new k,is=new k,as=new k,Us=new k,al=new k,kc=new k,Xc=new k,Ls=new k;function Kh(r,t,n,a,o){for(let c=0,u=r.length-3;c<=u;c+=3){Ls.fromArray(r,c);const f=o.x*Math.abs(Ls.x)+o.y*Math.abs(Ls.y)+o.z*Math.abs(Ls.z),d=t.dot(Ls),p=n.dot(Ls),g=a.dot(Ls);if(Math.max(-Math.max(d,p,g),Math.min(d,p,g))>f)return!1}return!0}const mM=new qs,sl=new k,Qh=new k;class Ys{constructor(t=new k,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):mM.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sl.subVectors(t,this.center);const n=sl.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(sl,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sl.copy(t.center).add(Qh)),this.expandByPoint(sl.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ba=new k,Jh=new k,Wc=new k,ss=new k,$h=new k,qc=new k,td=new k;class Cl{constructor(t=new k,n=new k(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ba)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=ba.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ba.copy(this.origin).addScaledVector(this.direction,n),ba.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){Jh.copy(t).add(n).multiplyScalar(.5),Wc.copy(n).sub(t).normalize(),ss.copy(this.origin).sub(Jh);const c=t.distanceTo(n)*.5,u=-this.direction.dot(Wc),f=ss.dot(this.direction),d=-ss.dot(Wc),p=ss.lengthSq(),g=Math.abs(1-u*u);let x,v,y,M;if(g>0)if(x=u*d-f,v=u*f-d,M=c*g,x>=0)if(v>=-M)if(v<=M){const S=1/g;x*=S,v*=S,y=x*(x+u*v+2*f)+v*(u*x+v+2*d)+p}else v=c,x=Math.max(0,-(u*v+f)),y=-x*x+v*(v+2*d)+p;else v=-c,x=Math.max(0,-(u*v+f)),y=-x*x+v*(v+2*d)+p;else v<=-M?(x=Math.max(0,-(-u*c+f)),v=x>0?-c:Math.min(Math.max(-c,-d),c),y=-x*x+v*(v+2*d)+p):v<=M?(x=0,v=Math.min(Math.max(-c,-d),c),y=v*(v+2*d)+p):(x=Math.max(0,-(u*c+f)),v=x>0?c:Math.min(Math.max(-c,-d),c),y=-x*x+v*(v+2*d)+p);else v=u>0?-c:c,x=Math.max(0,-(u*v+f)),y=-x*x+v*(v+2*d)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(Jh).addScaledVector(Wc,v),y}intersectSphere(t,n){ba.subVectors(t.center,this.origin);const a=ba.dot(this.direction),o=ba.dot(ba)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),f=a-u,d=a+u;return d<0?null:f<0?this.at(d,n):this.at(f,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,f,d;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,v=this.origin;return p>=0?(a=(t.min.x-v.x)*p,o=(t.max.x-v.x)*p):(a=(t.max.x-v.x)*p,o=(t.min.x-v.x)*p),g>=0?(c=(t.min.y-v.y)*g,u=(t.max.y-v.y)*g):(c=(t.max.y-v.y)*g,u=(t.min.y-v.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),x>=0?(f=(t.min.z-v.z)*x,d=(t.max.z-v.z)*x):(f=(t.max.z-v.z)*x,d=(t.min.z-v.z)*x),a>d||f>o)||((f>a||a!==a)&&(a=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,ba)!==null}intersectTriangle(t,n,a,o,c){$h.subVectors(n,t),qc.subVectors(a,t),td.crossVectors($h,qc);let u=this.direction.dot(td),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;ss.subVectors(this.origin,t);const d=f*this.direction.dot(qc.crossVectors(ss,qc));if(d<0)return null;const p=f*this.direction.dot($h.cross(ss));if(p<0||d+p>u)return null;const g=-f*ss.dot(td);return g<0?null:this.at(g/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,n,a,o,c,u,f,d,p,g,x,v,y,M,S,b){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,f,d,p,g,x,v,y,M,S,b)}set(t,n,a,o,c,u,f,d,p,g,x,v,y,M,S,b){const _=this.elements;return _[0]=t,_[4]=n,_[8]=a,_[12]=o,_[1]=c,_[5]=u,_[9]=f,_[13]=d,_[2]=p,_[6]=g,_[10]=x,_[14]=v,_[3]=y,_[7]=M,_[11]=S,_[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,a=t.elements,o=1/Lr.setFromMatrixColumn(t,0).length(),c=1/Lr.setFromMatrixColumn(t,1).length(),u=1/Lr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),f=Math.sin(a),d=Math.cos(o),p=Math.sin(o),g=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const v=u*g,y=u*x,M=f*g,S=f*x;n[0]=d*g,n[4]=-d*x,n[8]=p,n[1]=y+M*p,n[5]=v-S*p,n[9]=-f*d,n[2]=S-v*p,n[6]=M+y*p,n[10]=u*d}else if(t.order==="YXZ"){const v=d*g,y=d*x,M=p*g,S=p*x;n[0]=v+S*f,n[4]=M*f-y,n[8]=u*p,n[1]=u*x,n[5]=u*g,n[9]=-f,n[2]=y*f-M,n[6]=S+v*f,n[10]=u*d}else if(t.order==="ZXY"){const v=d*g,y=d*x,M=p*g,S=p*x;n[0]=v-S*f,n[4]=-u*x,n[8]=M+y*f,n[1]=y+M*f,n[5]=u*g,n[9]=S-v*f,n[2]=-u*p,n[6]=f,n[10]=u*d}else if(t.order==="ZYX"){const v=u*g,y=u*x,M=f*g,S=f*x;n[0]=d*g,n[4]=M*p-y,n[8]=v*p+S,n[1]=d*x,n[5]=S*p+v,n[9]=y*p-M,n[2]=-p,n[6]=f*d,n[10]=u*d}else if(t.order==="YZX"){const v=u*d,y=u*p,M=f*d,S=f*p;n[0]=d*g,n[4]=S-v*x,n[8]=M*x+y,n[1]=x,n[5]=u*g,n[9]=-f*g,n[2]=-p*g,n[6]=y*x+M,n[10]=v-S*x}else if(t.order==="XZY"){const v=u*d,y=u*p,M=f*d,S=f*p;n[0]=d*g,n[4]=-x,n[8]=p*g,n[1]=v*x+S,n[5]=u*g,n[9]=y*x-M,n[2]=M*x-y,n[6]=f*g,n[10]=S*x+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gM,t,xM)}lookAt(t,n,a){const o=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),rs.crossVectors(a,fi),rs.lengthSq()===0&&(Math.abs(a.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),rs.crossVectors(a,fi)),rs.normalize(),Yc.crossVectors(fi,rs),o[0]=rs.x,o[4]=Yc.x,o[8]=fi.x,o[1]=rs.y,o[5]=Yc.y,o[9]=fi.y,o[2]=rs.z,o[6]=Yc.z,o[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],f=a[4],d=a[8],p=a[12],g=a[1],x=a[5],v=a[9],y=a[13],M=a[2],S=a[6],b=a[10],_=a[14],w=a[3],A=a[7],N=a[11],O=a[15],L=o[0],F=o[4],V=o[8],C=o[12],T=o[1],H=o[5],Y=o[9],K=o[13],Q=o[2],at=o[6],I=o[10],et=o[14],Z=o[3],st=o[7],U=o[11],W=o[15];return c[0]=u*L+f*T+d*Q+p*Z,c[4]=u*F+f*H+d*at+p*st,c[8]=u*V+f*Y+d*I+p*U,c[12]=u*C+f*K+d*et+p*W,c[1]=g*L+x*T+v*Q+y*Z,c[5]=g*F+x*H+v*at+y*st,c[9]=g*V+x*Y+v*I+y*U,c[13]=g*C+x*K+v*et+y*W,c[2]=M*L+S*T+b*Q+_*Z,c[6]=M*F+S*H+b*at+_*st,c[10]=M*V+S*Y+b*I+_*U,c[14]=M*C+S*K+b*et+_*W,c[3]=w*L+A*T+N*Q+O*Z,c[7]=w*F+A*H+N*at+O*st,c[11]=w*V+A*Y+N*I+O*U,c[15]=w*C+A*K+N*et+O*W,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],f=t[5],d=t[9],p=t[13],g=t[2],x=t[6],v=t[10],y=t[14],M=t[3],S=t[7],b=t[11],_=t[15];return M*(+c*d*x-o*p*x-c*f*v+a*p*v+o*f*y-a*d*y)+S*(+n*d*y-n*p*v+c*u*v-o*u*y+o*p*g-c*d*g)+b*(+n*p*x-n*f*y-c*u*x+a*u*y+c*f*g-a*p*g)+_*(-o*f*g-n*d*x+n*f*v+o*u*x-a*u*v+a*d*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8],x=t[9],v=t[10],y=t[11],M=t[12],S=t[13],b=t[14],_=t[15],w=x*b*p-S*v*p+S*d*y-f*b*y-x*d*_+f*v*_,A=M*v*p-g*b*p-M*d*y+u*b*y+g*d*_-u*v*_,N=g*S*p-M*x*p+M*f*y-u*S*y-g*f*_+u*x*_,O=M*x*d-g*S*d-M*f*v+u*S*v+g*f*b-u*x*b,L=n*w+a*A+o*N+c*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return t[0]=w*F,t[1]=(S*v*c-x*b*c-S*o*y+a*b*y+x*o*_-a*v*_)*F,t[2]=(f*b*c-S*d*c+S*o*p-a*b*p-f*o*_+a*d*_)*F,t[3]=(x*d*c-f*v*c-x*o*p+a*v*p+f*o*y-a*d*y)*F,t[4]=A*F,t[5]=(g*b*c-M*v*c+M*o*y-n*b*y-g*o*_+n*v*_)*F,t[6]=(M*d*c-u*b*c-M*o*p+n*b*p+u*o*_-n*d*_)*F,t[7]=(u*v*c-g*d*c+g*o*p-n*v*p-u*o*y+n*d*y)*F,t[8]=N*F,t[9]=(M*x*c-g*S*c-M*a*y+n*S*y+g*a*_-n*x*_)*F,t[10]=(u*S*c-M*f*c+M*a*p-n*S*p-u*a*_+n*f*_)*F,t[11]=(g*f*c-u*x*c-g*a*p+n*x*p+u*a*y-n*f*y)*F,t[12]=O*F,t[13]=(g*S*o-M*x*o+M*a*v-n*S*v-g*a*b+n*x*b)*F,t[14]=(M*f*o-u*S*o-M*a*d+n*S*d+u*a*b-n*f*b)*F,t[15]=(u*x*o-g*f*o+g*a*d-n*x*d-u*a*v+n*f*v)*F,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,f=t.y,d=t.z,p=c*u,g=c*f;return this.set(p*u+a,p*f-o*d,p*d+o*f,0,p*f+o*d,g*f+a,g*d-o*u,0,p*d-o*f,g*d+o*u,c*d*d+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,f=n._z,d=n._w,p=c+c,g=u+u,x=f+f,v=c*p,y=c*g,M=c*x,S=u*g,b=u*x,_=f*x,w=d*p,A=d*g,N=d*x,O=a.x,L=a.y,F=a.z;return o[0]=(1-(S+_))*O,o[1]=(y+N)*O,o[2]=(M-A)*O,o[3]=0,o[4]=(y-N)*L,o[5]=(1-(v+_))*L,o[6]=(b+w)*L,o[7]=0,o[8]=(M+A)*F,o[9]=(b-w)*F,o[10]=(1-(v+S))*F,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;let c=Lr.set(o[0],o[1],o[2]).length();const u=Lr.set(o[4],o[5],o[6]).length(),f=Lr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Oi.copy(this);const p=1/c,g=1/u,x=1/f;return Oi.elements[0]*=p,Oi.elements[1]*=p,Oi.elements[2]*=p,Oi.elements[4]*=g,Oi.elements[5]*=g,Oi.elements[6]*=g,Oi.elements[8]*=x,Oi.elements[9]*=x,Oi.elements[10]*=x,n.setFromRotationMatrix(Oi),a.x=c,a.y=u,a.z=f,this}makePerspective(t,n,a,o,c,u,f=Ki,d=!1){const p=this.elements,g=2*c/(n-t),x=2*c/(a-o),v=(n+t)/(n-t),y=(a+o)/(a-o);let M,S;if(d)M=c/(u-c),S=u*c/(u-c);else if(f===Ki)M=-(u+c)/(u-c),S=-2*u*c/(u-c);else if(f===Au)M=-u/(u-c),S=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=x,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=S,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,u,f=Ki,d=!1){const p=this.elements,g=2/(n-t),x=2/(a-o),v=-(n+t)/(n-t),y=-(a+o)/(a-o);let M,S;if(d)M=1/(u-c),S=u/(u-c);else if(f===Ki)M=-2/(u-c),S=-(u+c)/(u-c);else if(f===Au)M=-1/(u-c),S=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=x,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=M,p[14]=S,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const Lr=new k,Oi=new Ie,gM=new k(0,0,0),xM=new k(1,1,1),rs=new k,Yc=new k,fi=new k,Yx=new Ie,jx=new Hi;class Ri{constructor(t=0,n=0,a=0,o=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],f=o[8],d=o[1],p=o[5],g=o[9],x=o[2],v=o[6],y=o[10];switch(n){case"XYZ":this._y=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,y),this._z=Math.atan2(d,p)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(d,c));break;case"ZYX":this._y=Math.asin(-_e(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(d,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(f,y));break;case"XZY":this._z=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return Yx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yx,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return jx.setFromEuler(this),this.setFromQuaternion(jx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Hp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vM=0;const Zx=new k,Nr=new Hi,Ma=new Ie,jc=new k,rl=new k,_M=new k,yM=new Hi,Kx=new k(1,0,0),Qx=new k(0,1,0),Jx=new k(0,0,1),$x={type:"added"},bM={type:"removed"},Pr={type:"childadded",child:null},ed={type:"childremoved",child:null};class dn extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new k,n=new Ri,a=new Hi,o=new k(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ve}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Nr.setFromAxisAngle(t,n),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,n){return Nr.setFromAxisAngle(t,n),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Kx,t)}rotateY(t){return this.rotateOnAxis(Qx,t)}rotateZ(t){return this.rotateOnAxis(Jx,t)}translateOnAxis(t,n){return Zx.copy(t).applyQuaternion(this.quaternion),this.position.add(Zx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Kx,t)}translateY(t){return this.translateOnAxis(Qx,t)}translateZ(t){return this.translateOnAxis(Jx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?jc.copy(t):jc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(rl,jc,this.up):Ma.lookAt(jc,rl,this.up),this.quaternion.setFromRotationMatrix(Ma),o&&(Ma.extractRotation(o.matrixWorld),Nr.setFromRotationMatrix(Ma),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(sn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($x),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(bM),ed.child=t,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($x),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,t,_M),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,yM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let p=0,g=d.length;p<g;p++){const x=d[p];c(t.shapes,x)}else c(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,p=this.material.length;d<p;d++)f.push(c(t.materials,this.material[d]));o.material=f}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(c(t.animations,d))}}if(n){const f=u(t.geometries),d=u(t.materials),p=u(t.textures),g=u(t.images),x=u(t.shapes),v=u(t.skeletons),y=u(t.animations),M=u(t.nodes);f.length>0&&(a.geometries=f),d.length>0&&(a.materials=d),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),x.length>0&&(a.shapes=x),v.length>0&&(a.skeletons=v),y.length>0&&(a.animations=y),M.length>0&&(a.nodes=M)}return a.object=o,a;function u(f){const d=[];for(const p in f){const g=f[p];delete g.metadata,d.push(g)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}dn.DEFAULT_UP=new k(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new k,Sa=new k,nd=new k,Ea=new k,Or=new k,zr=new k,tv=new k,id=new k,ad=new k,sd=new k,rd=new Ye,od=new Ye,ld=new Ye;class Ii{constructor(t=new k,n=new k,a=new k){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),zi.subVectors(t,n),o.cross(zi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){zi.subVectors(o,n),Sa.subVectors(a,n),nd.subVectors(t,n);const u=zi.dot(zi),f=zi.dot(Sa),d=zi.dot(nd),p=Sa.dot(Sa),g=Sa.dot(nd),x=u*p-f*f;if(x===0)return c.set(0,0,0),null;const v=1/x,y=(p*d-f*g)*v,M=(u*g-f*d)*v;return c.set(1-y-M,M,y)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(t,n,a,o,c,u,f,d){return this.getBarycoord(t,n,a,o,Ea)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(c,Ea.x),d.addScaledVector(u,Ea.y),d.addScaledVector(f,Ea.z),d)}static getInterpolatedAttribute(t,n,a,o,c,u){return rd.setScalar(0),od.setScalar(0),ld.setScalar(0),rd.fromBufferAttribute(t,n),od.fromBufferAttribute(t,a),ld.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(rd,c.x),u.addScaledVector(od,c.y),u.addScaledVector(ld,c.z),u}static isFrontFacing(t,n,a,o){return zi.subVectors(a,n),Sa.subVectors(t,n),zi.cross(Sa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),zi.cross(Sa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Ii.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return Ii.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return Ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,f;Or.subVectors(o,a),zr.subVectors(c,a),id.subVectors(t,a);const d=Or.dot(id),p=zr.dot(id);if(d<=0&&p<=0)return n.copy(a);ad.subVectors(t,o);const g=Or.dot(ad),x=zr.dot(ad);if(g>=0&&x<=g)return n.copy(o);const v=d*x-g*p;if(v<=0&&d>=0&&g<=0)return u=d/(d-g),n.copy(a).addScaledVector(Or,u);sd.subVectors(t,c);const y=Or.dot(sd),M=zr.dot(sd);if(M>=0&&y<=M)return n.copy(c);const S=y*p-d*M;if(S<=0&&p>=0&&M<=0)return f=p/(p-M),n.copy(a).addScaledVector(zr,f);const b=g*M-y*x;if(b<=0&&x-g>=0&&y-M>=0)return tv.subVectors(c,o),f=(x-g)/(x-g+(y-M)),n.copy(o).addScaledVector(tv,f);const _=1/(b+S+v);return u=S*_,f=v*_,n.copy(a).addScaledVector(Or,u).addScaledVector(zr,f)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const T_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function cd(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class ge{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Ue.workingColorSpace){return this.r=t,this.g=n,this.b=a,Ue.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Ue.workingColorSpace){if(t=Bp(t,1),n=_e(n,0,1),a=_e(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=cd(u,c,t+1/3),this.g=cd(u,c,t),this.b=cd(u,c,t-1/3)}return Ue.colorSpaceToWorking(this,o),this}setStyle(t,n=Yn){function a(c){c!==void 0&&parseFloat(c)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:pe("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Yn){const a=T_[t.toLowerCase()];return a!==void 0?this.setHex(a,n):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Ue.workingToColorSpace(Hn.copy(this),t),Math.round(_e(Hn.r*255,0,255))*65536+Math.round(_e(Hn.g*255,0,255))*256+Math.round(_e(Hn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ue.workingColorSpace){Ue.workingToColorSpace(Hn.copy(this),n);const a=Hn.r,o=Hn.g,c=Hn.b,u=Math.max(a,o,c),f=Math.min(a,o,c);let d,p;const g=(f+u)/2;if(f===u)d=0,p=0;else{const x=u-f;switch(p=g<=.5?x/(u+f):x/(2-u-f),u){case a:d=(o-c)/x+(o<c?6:0);break;case o:d=(c-a)/x+2;break;case c:d=(a-o)/x+4;break}d/=6}return t.h=d,t.s=p,t.l=g,t}getRGB(t,n=Ue.workingColorSpace){return Ue.workingToColorSpace(Hn.copy(this),n),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Yn){Ue.workingToColorSpace(Hn.copy(this),t);const n=Hn.r,a=Hn.g,o=Hn.b;return t!==Yn?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(os),this.setHSL(os.h+t,os.s+n,os.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(os),t.getHSL(Zc);const a=gl(os.h,Zc.h,n),o=gl(os.s,Zc.s,n),c=gl(os.l,Zc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new ge;ge.NAMES=T_;let MM=0;class ps extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=qr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ud,this.blendDst=Ld,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){pe(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){pe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(a.blending=this.blending),this.side!==ds&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Ud&&(a.blendSrc=this.blendSrc),this.blendDst!==Ld&&(a.blendDst=this.blendDst),this.blendEquation!==Hs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bx&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const f in c){const d=c[f];delete d.metadata,u.push(d)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $r extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vn=new k,Kc=new Bt;let SM=0;class wi{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SM++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=Fx,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Kc.fromBufferAttribute(this,n),Kc.applyMatrix3(t),this.setXY(n,Kc.x,Kc.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix3(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=kr(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=kr(n,this.array)),n}setX(t,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=kr(n,this.array)),n}setY(t,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=kr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=kr(n,this.array)),n}setW(t,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=Xn(n,this.array),a=Xn(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=Xn(n,this.array),a=Xn(a,this.array),o=Xn(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=Xn(n,this.array),a=Xn(a,this.array),o=Xn(o,this.array),c=Xn(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fx&&(t.usage=this.usage),t}}class A_ extends wi{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class w_ extends wi{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class be extends wi{constructor(t,n,a){super(new Float32Array(t),n,a)}}let EM=0;const Ei=new Ie,ud=new dn,Ir=new k,hi=new qs,ol=new qs,Dn=new k;class tn extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S_(t)?w_:A_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ve().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,n,a){return Ei.makeTranslation(t,n,a),this.applyMatrix4(Ei),this}scale(t,n,a){return Ei.makeScale(t,n,a),this.applyMatrix4(Ei),this}lookAt(t){return ud.lookAt(t),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new be(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];hi.setFromBufferAttribute(c),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const a=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const f=n[c];ol.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(hi.min,ol.min),hi.expandByPoint(Dn),Dn.addVectors(hi.max,ol.max),hi.expandByPoint(Dn)):(hi.expandByPoint(ol.min),hi.expandByPoint(ol.max))}hi.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)Dn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(Dn));if(n)for(let c=0,u=n.length;c<u;c++){const f=n[c],d=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)Dn.fromBufferAttribute(f,p),d&&(Ir.fromBufferAttribute(t,p),Dn.add(Ir)),o=Math.max(o,a.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),f=[],d=[];for(let V=0;V<a.count;V++)f[V]=new k,d[V]=new k;const p=new k,g=new k,x=new k,v=new Bt,y=new Bt,M=new Bt,S=new k,b=new k;function _(V,C,T){p.fromBufferAttribute(a,V),g.fromBufferAttribute(a,C),x.fromBufferAttribute(a,T),v.fromBufferAttribute(c,V),y.fromBufferAttribute(c,C),M.fromBufferAttribute(c,T),g.sub(p),x.sub(p),y.sub(v),M.sub(v);const H=1/(y.x*M.y-M.x*y.y);isFinite(H)&&(S.copy(g).multiplyScalar(M.y).addScaledVector(x,-y.y).multiplyScalar(H),b.copy(x).multiplyScalar(y.x).addScaledVector(g,-M.x).multiplyScalar(H),f[V].add(S),f[C].add(S),f[T].add(S),d[V].add(b),d[C].add(b),d[T].add(b))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let V=0,C=w.length;V<C;++V){const T=w[V],H=T.start,Y=T.count;for(let K=H,Q=H+Y;K<Q;K+=3)_(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const A=new k,N=new k,O=new k,L=new k;function F(V){O.fromBufferAttribute(o,V),L.copy(O);const C=f[V];A.copy(C),A.sub(O.multiplyScalar(O.dot(C))).normalize(),N.crossVectors(L,C);const H=N.dot(d[V])<0?-1:1;u.setXYZW(V,A.x,A.y,A.z,H)}for(let V=0,C=w.length;V<C;++V){const T=w[V],H=T.start,Y=T.count;for(let K=H,Q=H+Y;K<Q;K+=3)F(t.getX(K+0)),F(t.getX(K+1)),F(t.getX(K+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new wi(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,y=a.count;v<y;v++)a.setXYZ(v,0,0,0);const o=new k,c=new k,u=new k,f=new k,d=new k,p=new k,g=new k,x=new k;if(t)for(let v=0,y=t.count;v<y;v+=3){const M=t.getX(v+0),S=t.getX(v+1),b=t.getX(v+2);o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),g.subVectors(u,c),x.subVectors(o,c),g.cross(x),f.fromBufferAttribute(a,M),d.fromBufferAttribute(a,S),p.fromBufferAttribute(a,b),f.add(g),d.add(g),p.add(g),a.setXYZ(M,f.x,f.y,f.z),a.setXYZ(S,d.x,d.y,d.z),a.setXYZ(b,p.x,p.y,p.z)}else for(let v=0,y=n.count;v<y;v+=3)o.fromBufferAttribute(n,v+0),c.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),g.subVectors(u,c),x.subVectors(o,c),g.cross(x),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Dn.fromBufferAttribute(t,n),Dn.normalize(),t.setXYZ(n,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(f,d){const p=f.array,g=f.itemSize,x=f.normalized,v=new p.constructor(d.length*g);let y=0,M=0;for(let S=0,b=d.length;S<b;S++){f.isInterleavedBufferAttribute?y=d[S]*f.data.stride+f.offset:y=d[S]*g;for(let _=0;_<g;_++)v[M++]=p[y++]}return new wi(v,g,x)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new tn,a=this.index.array,o=this.attributes;for(const f in o){const d=o[f],p=t(d,a);n.setAttribute(f,p)}const c=this.morphAttributes;for(const f in c){const d=[],p=c[f];for(let g=0,x=p.length;g<x;g++){const v=p[g],y=t(v,a);d.push(y)}n.morphAttributes[f]=d}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,d=u.length;f<d;f++){const p=u[f];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const p in d)d[p]!==void 0&&(t[p]=d[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const d in a){const p=a[d];t.data.attributes[d]=p.toJSON(t.data)}const o={};let c=!1;for(const d in this.morphAttributes){const p=this.morphAttributes[d],g=[];for(let x=0,v=p.length;x<v;x++){const y=p[x];g.push(y.toJSON(t.data))}g.length>0&&(o[d]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(t.data.boundingSphere=f.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const c=t.morphAttributes;for(const p in c){const g=[],x=c[p];for(let v=0,y=x.length;v<y;v++)g.push(x[v].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,g=u.length;p<g;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const f=t.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ev=new Ie,Ns=new Cl,Qc=new Ys,nv=new k,Jc=new k,$c=new k,tu=new k,fd=new k,eu=new k,iv=new k,nu=new k;class ze extends dn{constructor(t=new tn,n=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const f=this.morphTargetInfluences;if(c&&f){eu.set(0,0,0);for(let d=0,p=c.length;d<p;d++){const g=f[d],x=c[d];g!==0&&(fd.fromBufferAttribute(x,t),u?eu.addScaledVector(fd,g):eu.addScaledVector(fd.sub(n),g))}n.add(eu)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Qc.copy(a.boundingSphere),Qc.applyMatrix4(c),Ns.copy(t.ray).recast(t.near),!(Qc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Qc,nv)===null||Ns.origin.distanceToSquared(nv)>(t.far-t.near)**2))&&(ev.copy(c).invert(),Ns.copy(t.ray).applyMatrix4(ev),!(a.boundingBox!==null&&Ns.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,Ns)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,f=c.index,d=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,x=c.attributes.normal,v=c.groups,y=c.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,S=v.length;M<S;M++){const b=v[M],_=u[b.materialIndex],w=Math.max(b.start,y.start),A=Math.min(f.count,Math.min(b.start+b.count,y.start+y.count));for(let N=w,O=A;N<O;N+=3){const L=f.getX(N),F=f.getX(N+1),V=f.getX(N+2);o=iu(this,_,t,a,p,g,x,L,F,V),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=b.materialIndex,n.push(o))}}else{const M=Math.max(0,y.start),S=Math.min(f.count,y.start+y.count);for(let b=M,_=S;b<_;b+=3){const w=f.getX(b),A=f.getX(b+1),N=f.getX(b+2);o=iu(this,u,t,a,p,g,x,w,A,N),o&&(o.faceIndex=Math.floor(b/3),n.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,S=v.length;M<S;M++){const b=v[M],_=u[b.materialIndex],w=Math.max(b.start,y.start),A=Math.min(d.count,Math.min(b.start+b.count,y.start+y.count));for(let N=w,O=A;N<O;N+=3){const L=N,F=N+1,V=N+2;o=iu(this,_,t,a,p,g,x,L,F,V),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=b.materialIndex,n.push(o))}}else{const M=Math.max(0,y.start),S=Math.min(d.count,y.start+y.count);for(let b=M,_=S;b<_;b+=3){const w=b,A=b+1,N=b+2;o=iu(this,u,t,a,p,g,x,w,A,N),o&&(o.faceIndex=Math.floor(b/3),n.push(o))}}}}function TM(r,t,n,a,o,c,u,f){let d;if(t.side===Zn?d=a.intersectTriangle(u,c,o,!0,f):d=a.intersectTriangle(o,c,u,t.side===ds,f),d===null)return null;nu.copy(f),nu.applyMatrix4(r.matrixWorld);const p=n.ray.origin.distanceTo(nu);return p<n.near||p>n.far?null:{distance:p,point:nu.clone(),object:r}}function iu(r,t,n,a,o,c,u,f,d,p){r.getVertexPosition(f,Jc),r.getVertexPosition(d,$c),r.getVertexPosition(p,tu);const g=TM(r,t,n,a,Jc,$c,tu,iv);if(g){const x=new k;Ii.getBarycoord(iv,Jc,$c,tu,x),o&&(g.uv=Ii.getInterpolatedAttribute(o,f,d,p,x,new Bt)),c&&(g.uv1=Ii.getInterpolatedAttribute(c,f,d,p,x,new Bt)),u&&(g.normal=Ii.getInterpolatedAttribute(u,f,d,p,x,new k),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:d,c:p,normal:new k,materialIndex:0};Ii.getNormal(Jc,$c,tu,v.normal),g.face=v,g.barycoord=x}return g}class $i extends tn{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const f=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const d=[],p=[],g=[],x=[];let v=0,y=0;M("z","y","x",-1,-1,a,n,t,u,c,0),M("z","y","x",1,-1,a,n,-t,u,c,1),M("x","z","y",1,1,t,a,n,o,u,2),M("x","z","y",1,-1,t,a,-n,o,u,3),M("x","y","z",1,-1,t,n,a,o,c,4),M("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(x,2));function M(S,b,_,w,A,N,O,L,F,V,C){const T=N/F,H=O/V,Y=N/2,K=O/2,Q=L/2,at=F+1,I=V+1;let et=0,Z=0;const st=new k;for(let U=0;U<I;U++){const W=U*H-K;for(let pt=0;pt<at;pt++){const dt=pt*T-Y;st[S]=dt*w,st[b]=W*A,st[_]=Q,p.push(st.x,st.y,st.z),st[S]=0,st[b]=0,st[_]=L>0?1:-1,g.push(st.x,st.y,st.z),x.push(pt/F),x.push(1-U/V),et+=1}}for(let U=0;U<V;U++)for(let W=0;W<F;W++){const pt=v+W+at*U,dt=v+W+at*(U+1),Mt=v+(W+1)+at*(U+1),Rt=v+(W+1)+at*U;d.push(pt,dt,Rt),d.push(dt,Mt,Rt),Z+=6}f.addGroup(y,Z,C),y+=Z,v+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function to(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function Wn(r){const t={};for(let n=0;n<r.length;n++){const a=to(r[n]);for(const o in a)t[o]=a[o]}return t}function AM(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function R_(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const wl={clone:to,merge:Wn};var wM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wM,this.fragmentShader=RM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=AM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class Gp extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new k,av=new Bt,sv=new Bt;class pi extends Gp{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,n){return this.getViewBounds(t,av,sv),n.subVectors(sv,av)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(ml*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/d,n-=u.offsetY*a/p,o*=u.width/d,a*=u.height/p}const f=this.filmOffset;f!==0&&(c+=t*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Br=-90,Fr=1;class CM extends dn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new pi(Br,Fr,t,n);o.layers=this.layers,this.add(o);const c=new pi(Br,Fr,t,n);c.layers=this.layers,this.add(c);const u=new pi(Br,Fr,t,n);u.layers=this.layers,this.add(u);const f=new pi(Br,Fr,t,n);f.layers=this.layers,this.add(f);const d=new pi(Br,Fr,t,n);d.layers=this.layers,this.add(d);const p=new pi(Br,Fr,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,f,d]=n;for(const p of n)this.remove(p);if(t===Ki)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Au)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,f,d,p,g]=this.children,x=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,u),t.setRenderTarget(a,2,o),t.render(n,f),t.setRenderTarget(a,3,o),t.render(n,d),t.setRenderTarget(a,4,o),t.render(n,p),a.texture.generateMipmaps=S,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(x,v,y),t.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class C_ extends zn{constructor(t=[],n=Kr,a,o,c,u,f,d,p,g){super(t,n,a,o,c,u,f,d,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class DM extends Fi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new C_(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new $i(5,5,5),c=new hn({name:"CubemapFromEquirect",uniforms:to(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Zn,blending:Qi});c.uniforms.tEquirect.value=n;const u=new ze(o,c),f=n.minFilter;return n.minFilter===Vs&&(n.minFilter=ni),new CM(1,10,this).update(t,u),n.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}class jn extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UM={type:"move"};class hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const f=this._targetRay,d=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const S of t.hand.values()){const b=n.getJointPose(S,a),_=this._getHandJoint(p,S);b!==null&&(_.matrix.fromArray(b.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=b.radius),_.visible=b!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],v=g.position.distanceTo(x.position),y=.02,M=.005;p.inputState.pinching&&v>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(UM)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new jn;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}class Vp{constructor(t,n=1,a=1e3){this.isFog=!0,this.name="",this.color=new ge(t),this.near=n,this.far=a}clone(){return new Vp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kp extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Rl extends zn{constructor(t=null,n=1,a=1,o,c,u,f,d,p=mi,g=mi,x,v){super(null,u,f,d,p,g,o,c,x,v),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rv extends wi{constructor(t,n,a,o=1){super(t,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hr=new Ie,ov=new Ie,au=[],lv=new qs,LM=new Ie,ll=new ze,cl=new Ys;class D_ extends ze{constructor(t,n,a){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new rv(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<a;o++)this.setMatrixAt(o,LM)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new qs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Hr),lv.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(lv)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Hr),cl.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(cl)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const a=n.morphTargetInfluences,o=this.morphTexture.source.data.data,c=a.length+1,u=t*c+1;for(let f=0;f<a.length;f++)a[f]=o[u+f]}raycast(t,n){const a=this.matrixWorld,o=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(a),t.ray.intersectsSphere(cl)!==!1))for(let c=0;c<o;c++){this.getMatrixAt(c,Hr),ov.multiplyMatrices(a,Hr),ll.matrixWorld=ov,ll.raycast(t,au);for(let u=0,f=au.length;u<f;u++){const d=au[u];d.instanceId=c,d.object=this,n.push(d)}au.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new rv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const a=n.morphTargetInfluences,o=a.length+1;this.morphTexture===null&&(this.morphTexture=new Rl(new Float32Array(o*this.count),o,this.count,Pu,Bi));const c=this.morphTexture.source.data.data;let u=0;for(let p=0;p<a.length;p++)u+=a[p];const f=this.geometry.morphTargetsRelative?1:1-u,d=o*t;c[d]=f,c.set(a,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dd=new k,NM=new k,PM=new ve;class wa{constructor(t=new k(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=dd.subVectors(a,n).cross(NM.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(dd),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||PM.getNormalMatrix(t),o=this.coplanarPoint(dd).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new Ys,OM=new Bt(.5,.5),su=new k;class Xp{constructor(t=new wa,n=new wa,a=new wa,o=new wa,c=new wa,u=new wa){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const f=this.planes;return f[0].copy(t),f[1].copy(n),f[2].copy(a),f[3].copy(o),f[4].copy(c),f[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=Ki,a=!1){const o=this.planes,c=t.elements,u=c[0],f=c[1],d=c[2],p=c[3],g=c[4],x=c[5],v=c[6],y=c[7],M=c[8],S=c[9],b=c[10],_=c[11],w=c[12],A=c[13],N=c[14],O=c[15];if(o[0].setComponents(p-u,y-g,_-M,O-w).normalize(),o[1].setComponents(p+u,y+g,_+M,O+w).normalize(),o[2].setComponents(p+f,y+x,_+S,O+A).normalize(),o[3].setComponents(p-f,y-x,_-S,O-A).normalize(),a)o[4].setComponents(d,v,b,N).normalize(),o[5].setComponents(p-d,y-v,_-b,O-N).normalize();else if(o[4].setComponents(p-d,y-v,_-b,O-N).normalize(),n===Ki)o[5].setComponents(p+d,y+v,_+b,O+N).normalize();else if(n===Au)o[5].setComponents(d,v,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const n=OM.distanceTo(t.center);return Ps.radius=.7071067811865476+n,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(su.x=o.normal.x>0?t.max.x:t.min.x,su.y=o.normal.y>0?t.max.y:t.min.y,su.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(su)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class U_ extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ru=new k,Cu=new k,cv=new Ie,ul=new Cl,ru=new Ys,pd=new k,uv=new k;class zM extends dn{constructor(t=new tn,n=new U_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)Ru.fromBufferAttribute(n,o-1),Cu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=Ru.distanceTo(Cu);t.setAttribute("lineDistance",new be(a,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),ru.copy(a.boundingSphere),ru.applyMatrix4(o),ru.radius+=c,t.ray.intersectsSphere(ru)===!1)return;cv.copy(o).invert(),ul.copy(t.ray).applyMatrix4(cv);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,p=this.isLineSegments?2:1,g=a.index,v=a.attributes.position;if(g!==null){const y=Math.max(0,u.start),M=Math.min(g.count,u.start+u.count);for(let S=y,b=M-1;S<b;S+=p){const _=g.getX(S),w=g.getX(S+1),A=ou(this,t,ul,d,_,w,S);A&&n.push(A)}if(this.isLineLoop){const S=g.getX(M-1),b=g.getX(y),_=ou(this,t,ul,d,S,b,M-1);_&&n.push(_)}}else{const y=Math.max(0,u.start),M=Math.min(v.count,u.start+u.count);for(let S=y,b=M-1;S<b;S+=p){const _=ou(this,t,ul,d,S,S+1,S);_&&n.push(_)}if(this.isLineLoop){const S=ou(this,t,ul,d,M-1,y,M-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function ou(r,t,n,a,o,c,u){const f=r.geometry.attributes.position;if(Ru.fromBufferAttribute(f,o),Cu.fromBufferAttribute(f,c),n.distanceSqToSegment(Ru,Cu,pd,uv)>a)return;pd.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(pd);if(!(p<t.near||p>t.far))return{distance:p,point:uv.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const fv=new k,hv=new k;class IM extends zM{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)fv.fromBufferAttribute(n,o),hv.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+fv.distanceTo(hv);t.setAttribute("lineDistance",new be(a,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class BM extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dv=new Ie,gp=new Cl,lu=new Ys,cu=new k;class Wp extends dn{constructor(t=new tn,n=new BM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),lu.copy(a.boundingSphere),lu.applyMatrix4(o),lu.radius+=c,t.ray.intersectsSphere(lu)===!1)return;dv.copy(o).invert(),gp.copy(t.ray).applyMatrix4(dv);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,p=a.index,x=a.attributes.position;if(p!==null){const v=Math.max(0,u.start),y=Math.min(p.count,u.start+u.count);for(let M=v,S=y;M<S;M++){const b=p.getX(M);cu.fromBufferAttribute(x,b),pv(cu,b,d,o,t,n,this)}}else{const v=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let M=v,S=y;M<S;M++)cu.fromBufferAttribute(x,M),pv(cu,M,d,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function pv(r,t,n,a,o,c,u){const f=gp.distanceSqToPoint(r);if(f<n){const d=new k;gp.closestPointToPoint(r,d),d.applyMatrix4(a);const p=o.ray.origin.distanceTo(d);if(p<o.near||p>o.far)return;c.push({distance:p,distanceToRay:Math.sqrt(f),point:d,index:t,face:null,faceIndex:null,barycoord:null,object:u})}}class L_ extends zn{constructor(t,n,a,o,c,u,f,d,p){super(t,n,a,o,c,u,f,d,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class N_ extends zn{constructor(t,n,a=ks,o,c,u,f=mi,d=mi,p,g=Sl,x=1){if(g!==Sl&&g!==El)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:x};super(v,o,c,u,f,d,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class P_ extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dl extends tn{constructor(t=1,n=1,a=1,o=32,c=1,u=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:f,thetaLength:d};const p=this;o=Math.floor(o),c=Math.floor(c);const g=[],x=[],v=[],y=[];let M=0;const S=[],b=a/2;let _=0;w(),u===!1&&(t>0&&A(!0),n>0&&A(!1)),this.setIndex(g),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(y,2));function w(){const N=new k,O=new k;let L=0;const F=(n-t)/a;for(let V=0;V<=c;V++){const C=[],T=V/c,H=T*(n-t)+t;for(let Y=0;Y<=o;Y++){const K=Y/o,Q=K*d+f,at=Math.sin(Q),I=Math.cos(Q);O.x=H*at,O.y=-T*a+b,O.z=H*I,x.push(O.x,O.y,O.z),N.set(at,F,I).normalize(),v.push(N.x,N.y,N.z),y.push(K,1-T),C.push(M++)}S.push(C)}for(let V=0;V<o;V++)for(let C=0;C<c;C++){const T=S[C][V],H=S[C+1][V],Y=S[C+1][V+1],K=S[C][V+1];(t>0||C!==0)&&(g.push(T,H,K),L+=3),(n>0||C!==c-1)&&(g.push(H,Y,K),L+=3)}p.addGroup(_,L,0),_+=L}function A(N){const O=M,L=new Bt,F=new k;let V=0;const C=N===!0?t:n,T=N===!0?1:-1;for(let Y=1;Y<=o;Y++)x.push(0,b*T,0),v.push(0,T,0),y.push(.5,.5),M++;const H=M;for(let Y=0;Y<=o;Y++){const Q=Y/o*d+f,at=Math.cos(Q),I=Math.sin(Q);F.x=C*I,F.y=b*T,F.z=C*at,x.push(F.x,F.y,F.z),v.push(0,T,0),L.x=at*.5+.5,L.y=I*.5*T+.5,y.push(L.x,L.y),M++}for(let Y=0;Y<o;Y++){const K=O+Y,Q=H+Y;N===!0?g.push(Q,Q+1,K):g.push(Q+1,Q,K),V+=3}p.addGroup(_,V,N===!0?1:2),_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let f=0,d=c-1,p;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),p=a[o]-u,p<0)f=o+1;else if(p>0)d=o-1;else{d=o;break}if(o=d,a[o]===u)return o/(c-1);const g=a[o],v=a[o+1]-g,y=(u-g)/v;return(o+y)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),f=this.getPoint(c),d=n||(u.isVector2?new Bt:new k);return d.copy(f).sub(u).normalize(),d}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new k,o=[],c=[],u=[],f=new k,d=new Ie;for(let y=0;y<=t;y++){const M=y/t;o[y]=this.getTangentAt(M,new k)}c[0]=new k,u[0]=new k;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),x=Math.abs(o[0].y),v=Math.abs(o[0].z);g<=p&&(p=g,a.set(1,0,0)),x<=p&&(p=x,a.set(0,1,0)),v<=p&&a.set(0,0,1),f.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],f),u[0].crossVectors(o[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),u[y]=u[y-1].clone(),f.crossVectors(o[y-1],o[y]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(_e(o[y-1].dot(o[y]),-1,1));c[y].applyMatrix4(d.makeRotationAxis(f,M))}u[y].crossVectors(o[y],c[y])}if(n===!0){let y=Math.acos(_e(c[0].dot(c[t]),-1,1));y/=t,o[0].dot(f.crossVectors(c[0],c[t]))>0&&(y=-y);for(let M=1;M<=t;M++)c[M].applyMatrix4(d.makeRotationAxis(o[M],y*M)),u[M].crossVectors(o[M],c[M])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class O_ extends Da{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=f,this.aRotation=d}getPoint(t,n=new Bt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const f=this.aStartAngle+t*c;let d=this.aX+this.xRadius*Math.cos(f),p=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const g=Math.cos(this.aRotation),x=Math.sin(this.aRotation),v=d-this.aX,y=p-this.aY;d=v*g-y*x+this.aX,p=v*x+y*g+this.aY}return a.set(d,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class FM extends O_{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function qp(){let r=0,t=0,n=0,a=0;function o(c,u,f,d){r=c,t=f,n=-3*c+3*u-2*f-d,a=2*c-2*u+f+d}return{initCatmullRom:function(c,u,f,d,p){o(u,f,p*(f-c),p*(d-u))},initNonuniformCatmullRom:function(c,u,f,d,p,g,x){let v=(u-c)/p-(f-c)/(p+g)+(f-u)/g,y=(f-u)/g-(d-u)/(g+x)+(d-f)/x;v*=g,y*=g,o(u,f,v,y)},calc:function(c){const u=c*c,f=u*c;return r+t*c+n*u+a*f}}}const uu=new k,md=new qp,gd=new qp,xd=new qp;class z_ extends Da{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new k){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let f=Math.floor(u),d=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/c)+1)*c:d===0&&f===c-1&&(f=c-2,d=1);let p,g;this.closed||f>0?p=o[(f-1)%c]:(uu.subVectors(o[0],o[1]).add(o[0]),p=uu);const x=o[f%c],v=o[(f+1)%c];if(this.closed||f+2<c?g=o[(f+2)%c]:(uu.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=uu),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(v),y),b=Math.pow(v.distanceToSquared(g),y);S<1e-4&&(S=1),M<1e-4&&(M=S),b<1e-4&&(b=S),md.initNonuniformCatmullRom(p.x,x.x,v.x,g.x,M,S,b),gd.initNonuniformCatmullRom(p.y,x.y,v.y,g.y,M,S,b),xd.initNonuniformCatmullRom(p.z,x.z,v.z,g.z,M,S,b)}else this.curveType==="catmullrom"&&(md.initCatmullRom(p.x,x.x,v.x,g.x,this.tension),gd.initCatmullRom(p.y,x.y,v.y,g.y,this.tension),xd.initCatmullRom(p.z,x.z,v.z,g.z,this.tension));return a.set(md.calc(d),gd.calc(d),xd.calc(d)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new k().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mv(r,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,f=r*r,d=r*f;return(2*n-2*a+c+u)*d+(-3*n+3*a-2*c-u)*f+c*r+n}function HM(r,t){const n=1-r;return n*n*t}function GM(r,t){return 2*(1-r)*r*t}function VM(r,t){return r*r*t}function xl(r,t,n,a){return HM(r,t)+GM(r,n)+VM(r,a)}function kM(r,t){const n=1-r;return n*n*n*t}function XM(r,t){const n=1-r;return 3*n*n*r*t}function WM(r,t){return 3*(1-r)*r*r*t}function qM(r,t){return r*r*r*t}function vl(r,t,n,a,o){return kM(r,t)+XM(r,n)+WM(r,a)+qM(r,o)}class YM extends Da{constructor(t=new Bt,n=new Bt,a=new Bt,o=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Bt){const a=n,o=this.v0,c=this.v1,u=this.v2,f=this.v3;return a.set(vl(t,o.x,c.x,u.x,f.x),vl(t,o.y,c.y,u.y,f.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class I_ extends Da{constructor(t=new k,n=new k,a=new k,o=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new k){const a=n,o=this.v0,c=this.v1,u=this.v2,f=this.v3;return a.set(vl(t,o.x,c.x,u.x,f.x),vl(t,o.y,c.y,u.y,f.y),vl(t,o.z,c.z,u.z,f.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jM extends Da{constructor(t=new Bt,n=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Bt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Bt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ZM extends Da{constructor(t=new k,n=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new k){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new k){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class KM extends Da{constructor(t=new Bt,n=new Bt,a=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Bt){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(xl(t,o.x,c.x,u.x),xl(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B_ extends Da{constructor(t=new k,n=new k,a=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new k){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(xl(t,o.x,c.x,u.x),xl(t,o.y,c.y,u.y),xl(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class QM extends Da{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Bt){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),f=c-u,d=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],x=o[u>o.length-3?o.length-1:u+2];return a.set(mv(f,d.x,p.x,g.x,x.x),mv(f,d.y,p.y,g.y,x.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Bt().fromArray(o))}return this}}var JM=Object.freeze({__proto__:null,ArcCurve:FM,CatmullRomCurve3:z_,CubicBezierCurve:YM,CubicBezierCurve3:I_,EllipseCurve:O_,LineCurve:jM,LineCurve3:ZM,QuadraticBezierCurve:KM,QuadraticBezierCurve3:B_,SplineCurve:QM});class js extends tn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,f=Math.floor(a),d=Math.floor(o),p=f+1,g=d+1,x=t/f,v=n/d,y=[],M=[],S=[],b=[];for(let _=0;_<g;_++){const w=_*v-u;for(let A=0;A<p;A++){const N=A*x-c;M.push(N,-w,0),S.push(0,0,1),b.push(A/f),b.push(1-_/d)}}for(let _=0;_<d;_++)for(let w=0;w<f;w++){const A=w+p*_,N=w+p*(_+1),O=w+1+p*(_+1),L=w+1+p*_;y.push(A,N,L),y.push(N,O,L)}this.setIndex(y),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yp extends tn{constructor(t=.5,n=1,a=32,o=1,c=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:a,phiSegments:o,thetaStart:c,thetaLength:u},a=Math.max(3,a),o=Math.max(1,o);const f=[],d=[],p=[],g=[];let x=t;const v=(n-t)/o,y=new k,M=new Bt;for(let S=0;S<=o;S++){for(let b=0;b<=a;b++){const _=c+b/a*u;y.x=x*Math.cos(_),y.y=x*Math.sin(_),d.push(y.x,y.y,y.z),p.push(0,0,1),M.x=(y.x/n+1)/2,M.y=(y.y/n+1)/2,g.push(M.x,M.y)}x+=v}for(let S=0;S<o;S++){const b=S*(a+1);for(let _=0;_<a;_++){const w=_+b,A=w,N=w+a+1,O=w+a+2,L=w+1;f.push(A,N,L),f.push(N,O,L)}}this.setIndex(f),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class jp extends tn{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:u,thetaLength:f},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const d=Math.min(u+f,Math.PI);let p=0;const g=[],x=new k,v=new k,y=[],M=[],S=[],b=[];for(let _=0;_<=a;_++){const w=[],A=_/a;let N=0;_===0&&u===0?N=.5/n:_===a&&d===Math.PI&&(N=-.5/n);for(let O=0;O<=n;O++){const L=O/n;x.x=-t*Math.cos(o+L*c)*Math.sin(u+A*f),x.y=t*Math.cos(u+A*f),x.z=t*Math.sin(o+L*c)*Math.sin(u+A*f),M.push(x.x,x.y,x.z),v.copy(x).normalize(),S.push(v.x,v.y,v.z),b.push(L+N,1-A),w.push(p++)}g.push(w)}for(let _=0;_<a;_++)for(let w=0;w<n;w++){const A=g[_][w+1],N=g[_][w],O=g[_+1][w],L=g[_+1][w+1];(_!==0||u>0)&&y.push(A,N,L),(_!==a-1||d<Math.PI)&&y.push(N,O,L)}this.setIndex(y),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Du extends tn{constructor(t=1,n=.4,a=12,o=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:a,tubularSegments:o,arc:c},a=Math.floor(a),o=Math.floor(o);const u=[],f=[],d=[],p=[],g=new k,x=new k,v=new k;for(let y=0;y<=a;y++)for(let M=0;M<=o;M++){const S=M/o*c,b=y/a*Math.PI*2;x.x=(t+n*Math.cos(b))*Math.cos(S),x.y=(t+n*Math.cos(b))*Math.sin(S),x.z=n*Math.sin(b),f.push(x.x,x.y,x.z),g.x=t*Math.cos(S),g.y=t*Math.sin(S),v.subVectors(x,g).normalize(),d.push(v.x,v.y,v.z),p.push(M/o),p.push(y/a)}for(let y=1;y<=a;y++)for(let M=1;M<=o;M++){const S=(o+1)*y+M-1,b=(o+1)*(y-1)+M-1,_=(o+1)*(y-1)+M,w=(o+1)*y+M;u.push(S,b,w),u.push(b,_,w)}this.setIndex(u),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zp extends tn{constructor(t=new B_(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),n=64,a=1,o=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:a,radialSegments:o,closed:c};const u=t.computeFrenetFrames(n,c);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const f=new k,d=new k,p=new Bt;let g=new k;const x=[],v=[],y=[],M=[];S(),this.setIndex(M),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(y,2));function S(){for(let A=0;A<n;A++)b(A);b(c===!1?n:0),w(),_()}function b(A){g=t.getPointAt(A/n,g);const N=u.normals[A],O=u.binormals[A];for(let L=0;L<=o;L++){const F=L/o*Math.PI*2,V=Math.sin(F),C=-Math.cos(F);d.x=C*N.x+V*O.x,d.y=C*N.y+V*O.y,d.z=C*N.z+V*O.z,d.normalize(),v.push(d.x,d.y,d.z),f.x=g.x+a*d.x,f.y=g.y+a*d.y,f.z=g.z+a*d.z,x.push(f.x,f.y,f.z)}}function _(){for(let A=1;A<=n;A++)for(let N=1;N<=o;N++){const O=(o+1)*(A-1)+(N-1),L=(o+1)*A+(N-1),F=(o+1)*A+N,V=(o+1)*(A-1)+N;M.push(O,L,V),M.push(L,F,V)}}function w(){for(let A=0;A<=n;A++)for(let N=0;N<=o;N++)p.x=A/n,p.y=N/o,y.push(p.x,p.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zp(new JM[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $M extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ii extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ip,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tS extends ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class eS extends ps{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ip,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nS extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class iS extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kp extends dn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class aS extends Kp{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const vd=new Ie,gv=new k,xv=new k;class F_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xp,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;gv.setFromMatrixPosition(t.matrixWorld),n.position.copy(gv),xv.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(xv),n.updateMatrixWorld(),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vv=new Ie,fl=new k,_d=new k;class sS extends F_{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,n=0){const a=this.camera,o=this.matrix,c=t.distance||a.far;c!==a.far&&(a.far=c,a.updateProjectionMatrix()),fl.setFromMatrixPosition(t.matrixWorld),a.position.copy(fl),_d.copy(a.position),_d.add(this._cubeDirections[n]),a.up.copy(this._cubeUps[n]),a.lookAt(_d),a.updateMatrixWorld(),o.makeTranslation(-fl.x,-fl.y,-fl.z),vv.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vv,a.coordinateSystem,a.reversedDepth)}}class H_ extends Kp{constructor(t,n,a=0,o=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=o,this.shadow=new sS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qp extends Gp{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,f=o+n,d=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,f-=g*this.view.offsetY,d=f-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class rS extends F_{constructor(){super(new Qp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yd extends Kp{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new rS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class oS extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class lS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}const _v=new Ie;class cS{constructor(t,n,a=0,o=1/0){this.ray=new Cl(t,n),this.near=a,this.far=o,this.camera=null,this.layers=new Hp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):sn("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return _v.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_v),this}intersectObject(t,n=!0,a=[]){return xp(t,this,a,n),a.sort(yv),a}intersectObjects(t,n=!0,a=[]){for(let o=0,c=t.length;o<c;o++)xp(t[o],this,a,n);return a.sort(yv),a}}function yv(r,t){return r.distance-t.distance}function xp(r,t,n,a){let o=!0;if(r.layers.test(t.layers)&&r.raycast(t,n)===!1&&(o=!1),o===!0&&a===!0){const c=r.children;for(let u=0,f=c.length;u<f;u++)xp(c[u],t,n,!0)}}class vp{constructor(t=1,n=0,a=0){this.radius=t,this.phi=n,this.theta=a}set(t,n,a){return this.radius=t,this.phi=n,this.theta=a,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,a){return this.radius=Math.sqrt(t*t+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,a),this.phi=Math.acos(_e(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class uS extends Ws{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){pe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function bv(r,t,n,a){const o=fS(a);switch(n){case y_:return r*t;case Pu:return r*t/o.components*o.byteLength;case Np:return r*t/o.components*o.byteLength;case Pp:return r*t*2/o.components*o.byteLength;case Op:return r*t*2/o.components*o.byteLength;case b_:return r*t*3/o.components*o.byteLength;case Ai:return r*t*4/o.components*o.byteLength;case zp:return r*t*4/o.components*o.byteLength;case xu:case vu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _u:case yu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case kd:case Wd:return Math.max(r,16)*Math.max(t,8)/4;case Vd:case Xd:return Math.max(r,8)*Math.max(t,8)/2;case qd:case Yd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Kd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Qd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case $d:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case tp:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ep:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case np:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ip:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ap:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sp:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case op:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case lp:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case cp:case up:case fp:return Math.ceil(r/4)*Math.ceil(t/4)*16;case hp:case dp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case pp:case mp:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fS(r){switch(r){case ea:case g_:return{byteLength:1,components:1};case bl:case x_:case Ji:return{byteLength:2,components:1};case Up:case Lp:return{byteLength:2,components:4};case ks:case Dp:case Bi:return{byteLength:4,components:1};case v_:case __:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function G_(){let r=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function hS(r){const t=new WeakMap;function n(f,d){const p=f.array,g=f.usage,x=p.byteLength,v=r.createBuffer();r.bindBuffer(d,v),r.bufferData(d,p,g),f.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:x}}function a(f,d,p){const g=d.array,x=d.updateRanges;if(r.bindBuffer(p,f),x.length===0)r.bufferSubData(p,0,g);else{x.sort((y,M)=>y.start-M.start);let v=0;for(let y=1;y<x.length;y++){const M=x[v],S=x[y];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++v,x[v]=S)}x.length=v+1;for(let y=0,M=x.length;y<M;y++){const S=x[y];r.bufferSubData(p,S.start*g.BYTES_PER_ELEMENT,g,S.start,S.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=t.get(f);d&&(r.deleteBuffer(d.buffer),t.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=t.get(f);(!g||g.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=t.get(f);if(p===void 0)t.set(f,n(f,d));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,f,d),p.version=f.version}}return{get:o,remove:c,update:u}}var dS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_S=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,MS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ES=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,AS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,IS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,BS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,FS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kS="gl_FragColor = linearToOutputTexel( gl_FragColor );",XS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,YS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,KS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$S=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,J3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_E=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ME=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,AE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,UE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,IE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,GE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,XE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:dS,alphahash_pars_fragment:pS,alphamap_fragment:mS,alphamap_pars_fragment:gS,alphatest_fragment:xS,alphatest_pars_fragment:vS,aomap_fragment:_S,aomap_pars_fragment:yS,batching_pars_vertex:bS,batching_vertex:MS,begin_vertex:SS,beginnormal_vertex:ES,bsdfs:TS,iridescence_fragment:AS,bumpmap_pars_fragment:wS,clipping_planes_fragment:RS,clipping_planes_pars_fragment:CS,clipping_planes_pars_vertex:DS,clipping_planes_vertex:US,color_fragment:LS,color_pars_fragment:NS,color_pars_vertex:PS,color_vertex:OS,common:zS,cube_uv_reflection_fragment:IS,defaultnormal_vertex:BS,displacementmap_pars_vertex:FS,displacementmap_vertex:HS,emissivemap_fragment:GS,emissivemap_pars_fragment:VS,colorspace_fragment:kS,colorspace_pars_fragment:XS,envmap_fragment:WS,envmap_common_pars_fragment:qS,envmap_pars_fragment:YS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:s3,envmap_vertex:ZS,fog_vertex:KS,fog_pars_vertex:QS,fog_fragment:JS,fog_pars_fragment:$S,gradientmap_pars_fragment:t3,lightmap_pars_fragment:e3,lights_lambert_fragment:n3,lights_lambert_pars_fragment:i3,lights_pars_begin:a3,lights_toon_fragment:r3,lights_toon_pars_fragment:o3,lights_phong_fragment:l3,lights_phong_pars_fragment:c3,lights_physical_fragment:u3,lights_physical_pars_fragment:f3,lights_fragment_begin:h3,lights_fragment_maps:d3,lights_fragment_end:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:x3,logdepthbuf_vertex:v3,map_fragment:_3,map_pars_fragment:y3,map_particle_fragment:b3,map_particle_pars_fragment:M3,metalnessmap_fragment:S3,metalnessmap_pars_fragment:E3,morphinstance_vertex:T3,morphcolor_vertex:A3,morphnormal_vertex:w3,morphtarget_pars_vertex:R3,morphtarget_vertex:C3,normal_fragment_begin:D3,normal_fragment_maps:U3,normal_pars_fragment:L3,normal_pars_vertex:N3,normal_vertex:P3,normalmap_pars_fragment:O3,clearcoat_normal_fragment_begin:z3,clearcoat_normal_fragment_maps:I3,clearcoat_pars_fragment:B3,iridescence_pars_fragment:F3,opaque_fragment:H3,packing:G3,premultiplied_alpha_fragment:V3,project_vertex:k3,dithering_fragment:X3,dithering_pars_fragment:W3,roughnessmap_fragment:q3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:j3,shadowmap_pars_vertex:Z3,shadowmap_vertex:K3,shadowmask_pars_fragment:Q3,skinbase_vertex:J3,skinning_pars_vertex:$3,skinning_vertex:tE,skinnormal_vertex:eE,specularmap_fragment:nE,specularmap_pars_fragment:iE,tonemapping_fragment:aE,tonemapping_pars_fragment:sE,transmission_fragment:rE,transmission_pars_fragment:oE,uv_pars_fragment:lE,uv_pars_vertex:cE,uv_vertex:uE,worldpos_vertex:fE,background_vert:hE,background_frag:dE,backgroundCube_vert:pE,backgroundCube_frag:mE,cube_vert:gE,cube_frag:xE,depth_vert:vE,depth_frag:_E,distanceRGBA_vert:yE,distanceRGBA_frag:bE,equirect_vert:ME,equirect_frag:SE,linedashed_vert:EE,linedashed_frag:TE,meshbasic_vert:AE,meshbasic_frag:wE,meshlambert_vert:RE,meshlambert_frag:CE,meshmatcap_vert:DE,meshmatcap_frag:UE,meshnormal_vert:LE,meshnormal_frag:NE,meshphong_vert:PE,meshphong_frag:OE,meshphysical_vert:zE,meshphysical_frag:IE,meshtoon_vert:BE,meshtoon_frag:FE,points_vert:HE,points_frag:GE,shadow_vert:VE,shadow_frag:kE,sprite_vert:XE,sprite_frag:WE},Gt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ji={basic:{uniforms:Wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Wn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Wn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Wn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Wn([Gt.points,Gt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Wn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Wn([Gt.common,Gt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Wn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Wn([Gt.sprite,Gt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Wn([Gt.common,Gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Wn([Gt.lights,Gt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ji.physical={uniforms:Wn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const fu={r:0,b:0,g:0},Os=new Ri,qE=new Ie;function YE(r,t,n,a,o,c,u){const f=new ge(0);let d=c===!0?0:1,p,g,x=null,v=0,y=null;function M(A){let N=A.isScene===!0?A.background:null;return N&&N.isTexture&&(N=(A.backgroundBlurriness>0?n:t).get(N)),N}function S(A){let N=!1;const O=M(A);O===null?_(f,d):O&&O.isColor&&(_(O,1),N=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?a.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,u),(r.autoClear||N)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(A,N){const O=M(N);O&&(O.isCubeTexture||O.mapping===Nu)?(g===void 0&&(g=new ze(new $i(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:to(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(L,F,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Os.copy(N.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.material.uniforms.envMap.value=O,g.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(qE.makeRotationFromEuler(Os)),g.material.toneMapped=Ue.getTransfer(O.colorSpace)!==Ve,(x!==O||v!==O.version||y!==r.toneMapping)&&(g.material.needsUpdate=!0,x=O,v=O.version,y=r.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null)):O&&O.isTexture&&(p===void 0&&(p=new ze(new js(2,2),new hn({name:"BackgroundMaterial",uniforms:to(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=O,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ue.getTransfer(O.colorSpace)!==Ve,O.matrixAutoUpdate===!0&&O.updateMatrix(),p.material.uniforms.uvTransform.value.copy(O.matrix),(x!==O||v!==O.version||y!==r.toneMapping)&&(p.material.needsUpdate=!0,x=O,v=O.version,y=r.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function _(A,N){A.getRGB(fu,R_(r)),a.buffers.color.setClear(fu.r,fu.g,fu.b,N,u)}function w(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(A,N=1){f.set(A),d=N,_(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,_(f,d)},render:S,addToRenderList:b,dispose:w}}function jE(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=v(null);let c=o,u=!1;function f(T,H,Y,K,Q){let at=!1;const I=x(K,Y,H);c!==I&&(c=I,p(c.object)),at=y(T,K,Y,Q),at&&M(T,K,Y,Q),Q!==null&&t.update(Q,r.ELEMENT_ARRAY_BUFFER),(at||u)&&(u=!1,N(T,H,Y,K),Q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function d(){return r.createVertexArray()}function p(T){return r.bindVertexArray(T)}function g(T){return r.deleteVertexArray(T)}function x(T,H,Y){const K=Y.wireframe===!0;let Q=a[T.id];Q===void 0&&(Q={},a[T.id]=Q);let at=Q[H.id];at===void 0&&(at={},Q[H.id]=at);let I=at[K];return I===void 0&&(I=v(d()),at[K]=I),I}function v(T){const H=[],Y=[],K=[];for(let Q=0;Q<n;Q++)H[Q]=0,Y[Q]=0,K[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:K,object:T,attributes:{},index:null}}function y(T,H,Y,K){const Q=c.attributes,at=H.attributes;let I=0;const et=Y.getAttributes();for(const Z in et)if(et[Z].location>=0){const U=Q[Z];let W=at[Z];if(W===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),U===void 0||U.attribute!==W||W&&U.data!==W.data)return!0;I++}return c.attributesNum!==I||c.index!==K}function M(T,H,Y,K){const Q={},at=H.attributes;let I=0;const et=Y.getAttributes();for(const Z in et)if(et[Z].location>=0){let U=at[Z];U===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(U=T.instanceColor));const W={};W.attribute=U,U&&U.data&&(W.data=U.data),Q[Z]=W,I++}c.attributes=Q,c.attributesNum=I,c.index=K}function S(){const T=c.newAttributes;for(let H=0,Y=T.length;H<Y;H++)T[H]=0}function b(T){_(T,0)}function _(T,H){const Y=c.newAttributes,K=c.enabledAttributes,Q=c.attributeDivisors;Y[T]=1,K[T]===0&&(r.enableVertexAttribArray(T),K[T]=1),Q[T]!==H&&(r.vertexAttribDivisor(T,H),Q[T]=H)}function w(){const T=c.newAttributes,H=c.enabledAttributes;for(let Y=0,K=H.length;Y<K;Y++)H[Y]!==T[Y]&&(r.disableVertexAttribArray(Y),H[Y]=0)}function A(T,H,Y,K,Q,at,I){I===!0?r.vertexAttribIPointer(T,H,Y,Q,at):r.vertexAttribPointer(T,H,Y,K,Q,at)}function N(T,H,Y,K){S();const Q=K.attributes,at=Y.getAttributes(),I=H.defaultAttributeValues;for(const et in at){const Z=at[et];if(Z.location>=0){let st=Q[et];if(st===void 0&&(et==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),et==="instanceColor"&&T.instanceColor&&(st=T.instanceColor)),st!==void 0){const U=st.normalized,W=st.itemSize,pt=t.get(st);if(pt===void 0)continue;const dt=pt.buffer,Mt=pt.type,Rt=pt.bytesPerElement,tt=Mt===r.INT||Mt===r.UNSIGNED_INT||st.gpuType===Dp;if(st.isInterleavedBufferAttribute){const vt=st.data,yt=vt.stride,Xt=st.offset;if(vt.isInstancedInterleavedBuffer){for(let Et=0;Et<Z.locationSize;Et++)_(Z.location+Et,vt.meshPerAttribute);T.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Et=0;Et<Z.locationSize;Et++)b(Z.location+Et);r.bindBuffer(r.ARRAY_BUFFER,dt);for(let Et=0;Et<Z.locationSize;Et++)A(Z.location+Et,W/Z.locationSize,Mt,U,yt*Rt,(Xt+W/Z.locationSize*Et)*Rt,tt)}else{if(st.isInstancedBufferAttribute){for(let vt=0;vt<Z.locationSize;vt++)_(Z.location+vt,st.meshPerAttribute);T.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let vt=0;vt<Z.locationSize;vt++)b(Z.location+vt);r.bindBuffer(r.ARRAY_BUFFER,dt);for(let vt=0;vt<Z.locationSize;vt++)A(Z.location+vt,W/Z.locationSize,Mt,U,W*Rt,W/Z.locationSize*vt*Rt,tt)}}else if(I!==void 0){const U=I[et];if(U!==void 0)switch(U.length){case 2:r.vertexAttrib2fv(Z.location,U);break;case 3:r.vertexAttrib3fv(Z.location,U);break;case 4:r.vertexAttrib4fv(Z.location,U);break;default:r.vertexAttrib1fv(Z.location,U)}}}}w()}function O(){V();for(const T in a){const H=a[T];for(const Y in H){const K=H[Y];for(const Q in K)g(K[Q].object),delete K[Q];delete H[Y]}delete a[T]}}function L(T){if(a[T.id]===void 0)return;const H=a[T.id];for(const Y in H){const K=H[Y];for(const Q in K)g(K[Q].object),delete K[Q];delete H[Y]}delete a[T.id]}function F(T){for(const H in a){const Y=a[H];if(Y[T.id]===void 0)continue;const K=Y[T.id];for(const Q in K)g(K[Q].object),delete K[Q];delete Y[T.id]}}function V(){C(),u=!0,c!==o&&(c=o,p(c.object))}function C(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:V,resetDefaultState:C,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:b,disableUnusedAttributes:w}}function ZE(r,t,n){let a;function o(p){a=p}function c(p,g){r.drawArrays(a,p,g),n.update(g,a,1)}function u(p,g,x){x!==0&&(r.drawArraysInstanced(a,p,g,x),n.update(g,a,x))}function f(p,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,g,0,x);let y=0;for(let M=0;M<x;M++)y+=g[M];n.update(y,a,1)}function d(p,g,x,v){if(x===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<p.length;M++)u(p[M],g[M],v[M]);else{y.multiDrawArraysInstancedWEBGL(a,p,0,g,0,v,0,x);let M=0;for(let S=0;S<x;S++)M+=g[S]*v[S];n.update(M,a,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function KE(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==Ai&&a.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(F){const V=F===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==ea&&a.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Bi&&!V)}function d(F){if(F==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=d(p);g!==p&&(pe("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const x=n.logarithmicDepthBuffer===!0,v=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_TEXTURE_SIZE),b=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),N=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,L=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:b,maxAttributes:_,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:N,vertexTextures:O,maxSamples:L}}function QE(r){const t=this;let n=null,a=0,o=!1,c=!1;const u=new wa,f=new ve,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(x,v){const y=x.length!==0||v||a!==0||o;return o=v,a=x.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,v){n=g(x,v,0)},this.setState=function(x,v,y){const M=x.clippingPlanes,S=x.clipIntersection,b=x.clipShadows,_=r.get(x);if(!o||M===null||M.length===0||c&&!b)c?g(null):p();else{const w=c?0:a,A=w*4;let N=_.clippingState||null;d.value=N,N=g(M,v,A,y);for(let O=0;O!==A;++O)N[O]=n[O];_.clippingState=N,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function p(){d.value!==n&&(d.value=n,d.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(x,v,y,M){const S=x!==null?x.length:0;let b=null;if(S!==0){if(b=d.value,M!==!0||b===null){const _=y+S*4,w=v.matrixWorldInverse;f.getNormalMatrix(w),(b===null||b.length<_)&&(b=new Float32Array(_));for(let A=0,N=y;A!==S;++A,N+=4)u.copy(x[A]).applyMatrix4(w,f),u.normal.toArray(b,N),b[N+3]=u.constant}d.value=b,d.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,b}}function JE(r){let t=new WeakMap;function n(u,f){return f===Eu?u.mapping=Kr:f===Hd&&(u.mapping=Qr),u}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===Eu||f===Hd)if(t.has(u)){const d=t.get(u).texture;return n(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const p=new DM(d.height);return p.fromEquirectangularTexture(r,u),t.set(u,p),u.addEventListener("dispose",o),n(p.texture,u.mapping)}else return null}}return u}function o(u){const f=u.target;f.removeEventListener("dispose",o);const d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}const fs=4,Mv=[.125,.215,.35,.446,.526,.582],Gs=20,$E=256,hl=new Qp,Sv=new ge;let bd=null,Md=0,Sd=0,Ed=!1;const t2=new k;class Uu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:f=t2}=c;bd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,a,o,d,f),n>0&&this._blur(d,0,0,n),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(bd,Md,Sd),this._renderer.xr.enabled=Ed,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Kr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ji,format:Ai,colorSpace:Jr,depthBuffer:!1},o=Ev(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ev(t,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=e2(c)),this._blurMaterial=i2(c,t,n),this._ggxMaterial=n2(c,t,n)}return o}_compileMaterial(t){const n=new ze(new tn,t);this._renderer.compile(n,hl)}_sceneToCubeUV(t,n,a,o,c){const d=new pi(90,1,n,a),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,v=x.autoClear,y=x.toneMapping;x.getClearColor(Sv),x.toneMapping=hs,x.autoClear=!1,x.state.buffers.depth.getReversed()&&(x.setRenderTarget(o),x.clearDepth(),x.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ze(new $i,new $r({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,b=S.material;let _=!1;const w=t.background;w?w.isColor&&(b.color.copy(w),t.background=null,_=!0):(b.color.copy(Sv),_=!0);for(let A=0;A<6;A++){const N=A%3;N===0?(d.up.set(0,p[A],0),d.position.set(c.x,c.y,c.z),d.lookAt(c.x+g[A],c.y,c.z)):N===1?(d.up.set(0,0,p[A]),d.position.set(c.x,c.y,c.z),d.lookAt(c.x,c.y+g[A],c.z)):(d.up.set(0,p[A],0),d.position.set(c.x,c.y,c.z),d.lookAt(c.x,c.y,c.z+g[A]));const O=this._cubeSize;Gr(o,N*O,A>2?O:0,O,O),x.setRenderTarget(o),_&&x.render(S,d),x.render(t,d)}x.toneMapping=y,x.autoClear=v,t.background=w}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===Kr||t.mapping===Qr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Av()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tv());const c=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const f=c.uniforms;f.envMap.value=t;const d=this._cubeSize;Gr(n,0,0,3*d,2*d),a.setRenderTarget(n),a.render(u,hl)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let c=1;c<o;c++)this._applyGGXFilter(t,c-1,c);n.autoClear=a}_applyGGXFilter(t,n,a){const o=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,f=this._lodMeshes[a];f.material=u;const d=u.uniforms,p=a/(this._lodMeshes.length-1),g=n/(this._lodMeshes.length-1),x=Math.sqrt(p*p-g*g),v=.05+p*.95,y=x*v,{_lodMax:M}=this,S=this._sizeLods[a],b=3*S*(a>M-fs?a-M+fs:0),_=4*(this._cubeSize-S);d.envMap.value=t.texture,d.roughness.value=y,d.mipInt.value=M-n,Gr(c,b,_,3*S,2*S),o.setRenderTarget(c),o.render(f,hl),d.envMap.value=c.texture,d.roughness.value=0,d.mipInt.value=M-a,Gr(t,b,_,3*S,2*S),o.setRenderTarget(t),o.render(f,hl)}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,f){const d=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&sn("blur direction must be either latitudinal or longitudinal!");const g=3,x=this._lodMeshes[o];x.material=p;const v=p.uniforms,y=this._sizeLods[a]-1,M=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Gs-1),S=c/M,b=isFinite(c)?1+Math.floor(g*S):Gs;b>Gs&&pe(`sigmaRadians, ${c}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Gs}`);const _=[];let w=0;for(let F=0;F<Gs;++F){const V=F/S,C=Math.exp(-V*V/2);_.push(C),F===0?w+=C:F<b&&(w+=2*C)}for(let F=0;F<_.length;F++)_[F]=_[F]/w;v.envMap.value=t.texture,v.samples.value=b,v.weights.value=_,v.latitudinal.value=u==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:A}=this;v.dTheta.value=M,v.mipInt.value=A-a;const N=this._sizeLods[o],O=3*N*(o>A-fs?o-A+fs:0),L=4*(this._cubeSize-N);Gr(n,O,L,3*N,2*N),d.setRenderTarget(n),d.render(x,hl)}}function e2(r){const t=[],n=[],a=[];let o=r;const c=r-fs+1+Mv.length;for(let u=0;u<c;u++){const f=Math.pow(2,o);t.push(f);let d=1/f;u>r-fs?d=Mv[u-r+fs-1]:u===0&&(d=0),n.push(d);const p=1/(f-2),g=-p,x=1+p,v=[g,g,x,g,x,x,g,g,x,x,g,x],y=6,M=6,S=3,b=2,_=1,w=new Float32Array(S*M*y),A=new Float32Array(b*M*y),N=new Float32Array(_*M*y);for(let L=0;L<y;L++){const F=L%3*2/3-1,V=L>2?0:-1,C=[F,V,0,F+2/3,V,0,F+2/3,V+1,0,F,V,0,F+2/3,V+1,0,F,V+1,0];w.set(C,S*M*L),A.set(v,b*M*L);const T=[L,L,L,L,L,L];N.set(T,_*M*L)}const O=new tn;O.setAttribute("position",new wi(w,S)),O.setAttribute("uv",new wi(A,b)),O.setAttribute("faceIndex",new wi(N,_)),a.push(new ze(O,null)),o>fs&&o--}return{lodMeshes:a,sizeLods:t,sigmas:n}}function Ev(r,t,n){const a=new Fi(r,t,n);return a.texture.mapping=Nu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Gr(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function n2(r,t,n){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$E,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ou(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function i2(r,t,n){const a=new Float32Array(Gs),o=new k(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Tv(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Av(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ou(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function a2(r){let t=new WeakMap,n=null;function a(f){if(f&&f.isTexture){const d=f.mapping,p=d===Eu||d===Hd,g=d===Kr||d===Qr;if(p||g){let x=t.get(f);const v=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Uu(r)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{const y=f.image;return p&&y&&y.height>0||g&&y&&o(y)?(n===null&&(n=new Uu(r)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",c),x.texture):null}}}return f}function o(f){let d=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function s2(r){const t={};function n(a){if(t[a]!==void 0)return t[a];const o=r.getExtension(a);return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&Tl("WebGLRenderer: "+a+" extension not supported."),o}}}function r2(r,t,n,a){const o={},c=new WeakMap;function u(x){const v=x.target;v.index!==null&&t.remove(v.index);for(const M in v.attributes)t.remove(v.attributes[M]);v.removeEventListener("dispose",u),delete o[v.id];const y=c.get(v);y&&(t.remove(y),c.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function f(x,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,n.memory.geometries++),v}function d(x){const v=x.attributes;for(const y in v)t.update(v[y],r.ARRAY_BUFFER)}function p(x){const v=[],y=x.index,M=x.attributes.position;let S=0;if(y!==null){const w=y.array;S=y.version;for(let A=0,N=w.length;A<N;A+=3){const O=w[A+0],L=w[A+1],F=w[A+2];v.push(O,L,L,F,F,O)}}else if(M!==void 0){const w=M.array;S=M.version;for(let A=0,N=w.length/3-1;A<N;A+=3){const O=A+0,L=A+1,F=A+2;v.push(O,L,L,F,F,O)}}else return;const b=new(S_(v)?w_:A_)(v,1);b.version=S;const _=c.get(x);_&&t.remove(_),c.set(x,b)}function g(x){const v=c.get(x);if(v){const y=x.index;y!==null&&v.version<y.version&&p(x)}else p(x);return c.get(x)}return{get:f,update:d,getWireframeAttribute:g}}function o2(r,t,n){let a;function o(v){a=v}let c,u;function f(v){c=v.type,u=v.bytesPerElement}function d(v,y){r.drawElements(a,y,c,v*u),n.update(y,a,1)}function p(v,y,M){M!==0&&(r.drawElementsInstanced(a,y,c,v*u,M),n.update(y,a,M))}function g(v,y,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,y,0,c,v,0,M);let b=0;for(let _=0;_<M;_++)b+=y[_];n.update(b,a,1)}function x(v,y,M,S){if(M===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let _=0;_<v.length;_++)p(v[_]/u,y[_],S[_]);else{b.multiDrawElementsInstancedWEBGL(a,y,0,c,v,0,S,0,M);let _=0;for(let w=0;w<M;w++)_+=y[w]*S[w];n.update(_,a,1)}}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=x}function l2(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,f){switch(n.calls++,u){case r.TRIANGLES:n.triangles+=f*(c/3);break;case r.LINES:n.lines+=f*(c/2);break;case r.LINE_STRIP:n.lines+=f*(c-1);break;case r.LINE_LOOP:n.lines+=f*c;break;case r.POINTS:n.points+=f*c;break;default:sn("WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function c2(r,t,n){const a=new WeakMap,o=new Ye;function c(u,f,d){const p=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=g!==void 0?g.length:0;let v=a.get(f);if(v===void 0||v.count!==x){let C=function(){F.dispose(),a.delete(f),f.removeEventListener("dispose",C)};v!==void 0&&v.texture.dispose();const y=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,S=f.morphAttributes.color!==void 0,b=f.morphAttributes.position||[],_=f.morphAttributes.normal||[],w=f.morphAttributes.color||[];let A=0;y===!0&&(A=1),M===!0&&(A=2),S===!0&&(A=3);let N=f.attributes.position.count*A,O=1;N>t.maxTextureSize&&(O=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);const L=new Float32Array(N*O*4*x),F=new E_(L,N,O,x);F.type=Bi,F.needsUpdate=!0;const V=A*4;for(let T=0;T<x;T++){const H=b[T],Y=_[T],K=w[T],Q=N*O*4*T;for(let at=0;at<H.count;at++){const I=at*V;y===!0&&(o.fromBufferAttribute(H,at),L[Q+I+0]=o.x,L[Q+I+1]=o.y,L[Q+I+2]=o.z,L[Q+I+3]=0),M===!0&&(o.fromBufferAttribute(Y,at),L[Q+I+4]=o.x,L[Q+I+5]=o.y,L[Q+I+6]=o.z,L[Q+I+7]=0),S===!0&&(o.fromBufferAttribute(K,at),L[Q+I+8]=o.x,L[Q+I+9]=o.y,L[Q+I+10]=o.z,L[Q+I+11]=K.itemSize===4?o.w:1)}}v={count:x,texture:F,size:new Bt(N,O)},a.set(f,v),f.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(r,"morphTexture",u.morphTexture,n);else{let y=0;for(let S=0;S<p.length;S++)y+=p[S];const M=f.morphTargetsRelative?1:1-y;d.getUniforms().setValue(r,"morphTargetBaseInfluence",M),d.getUniforms().setValue(r,"morphTargetInfluences",p)}d.getUniforms().setValue(r,"morphTargetsTexture",v.texture,n),d.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:c}}function u2(r,t,n,a){let o=new WeakMap;function c(d){const p=a.render.frame,g=d.geometry,x=t.get(d,g);if(o.get(x)!==p&&(t.update(x),o.set(x,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),o.get(d)!==p&&(n.update(d.instanceMatrix,r.ARRAY_BUFFER),d.instanceColor!==null&&n.update(d.instanceColor,r.ARRAY_BUFFER),o.set(d,p))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==p&&(v.update(),o.set(v,p))}return x}function u(){o=new WeakMap}function f(d){const p=d.target;p.removeEventListener("dispose",f),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:c,dispose:u}}const V_=new zn,wv=new N_(1,1),k_=new E_,X_=new pM,W_=new C_,Rv=[],Cv=[],Dv=new Float32Array(16),Uv=new Float32Array(9),Lv=new Float32Array(4);function so(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=Rv[o];if(c===void 0&&(c=new Float32Array(o),Rv[o]=c),t!==0){a.toArray(c,0);for(let u=1,f=0;u!==t;++u)f+=n,r[u].toArray(c,f)}return c}function Sn(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function En(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function zu(r,t){let n=Cv[t];n===void 0&&(n=new Int32Array(t),Cv[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function f2(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function h2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;r.uniform2fv(this.addr,t),En(n,t)}}function d2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sn(n,t))return;r.uniform3fv(this.addr,t),En(n,t)}}function p2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;r.uniform4fv(this.addr,t),En(n,t)}}function m2(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(Sn(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),En(n,t)}else{if(Sn(n,a))return;Lv.set(a),r.uniformMatrix2fv(this.addr,!1,Lv),En(n,a)}}function g2(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(Sn(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),En(n,t)}else{if(Sn(n,a))return;Uv.set(a),r.uniformMatrix3fv(this.addr,!1,Uv),En(n,a)}}function x2(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(Sn(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),En(n,t)}else{if(Sn(n,a))return;Dv.set(a),r.uniformMatrix4fv(this.addr,!1,Dv),En(n,a)}}function v2(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function _2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;r.uniform2iv(this.addr,t),En(n,t)}}function y2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sn(n,t))return;r.uniform3iv(this.addr,t),En(n,t)}}function b2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;r.uniform4iv(this.addr,t),En(n,t)}}function M2(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function S2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;r.uniform2uiv(this.addr,t),En(n,t)}}function E2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sn(n,t))return;r.uniform3uiv(this.addr,t),En(n,t)}}function T2(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;r.uniform4uiv(this.addr,t),En(n,t)}}function A2(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(wv.compareFunction=M_,c=wv):c=V_,n.setTexture2D(t||c,o)}function w2(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||X_,o)}function R2(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||W_,o)}function C2(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||k_,o)}function D2(r){switch(r){case 5126:return f2;case 35664:return h2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return y2;case 35669:case 35673:return b2;case 5125:return M2;case 36294:return S2;case 36295:return E2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}function U2(r,t){r.uniform1fv(this.addr,t)}function L2(r,t){const n=so(t,this.size,2);r.uniform2fv(this.addr,n)}function N2(r,t){const n=so(t,this.size,3);r.uniform3fv(this.addr,n)}function P2(r,t){const n=so(t,this.size,4);r.uniform4fv(this.addr,n)}function O2(r,t){const n=so(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function z2(r,t){const n=so(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function I2(r,t){const n=so(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function B2(r,t){r.uniform1iv(this.addr,t)}function F2(r,t){r.uniform2iv(this.addr,t)}function H2(r,t){r.uniform3iv(this.addr,t)}function G2(r,t){r.uniform4iv(this.addr,t)}function V2(r,t){r.uniform1uiv(this.addr,t)}function k2(r,t){r.uniform2uiv(this.addr,t)}function X2(r,t){r.uniform3uiv(this.addr,t)}function W2(r,t){r.uniform4uiv(this.addr,t)}function q2(r,t,n){const a=this.cache,o=t.length,c=zu(n,o);Sn(a,c)||(r.uniform1iv(this.addr,c),En(a,c));for(let u=0;u!==o;++u)n.setTexture2D(t[u]||V_,c[u])}function Y2(r,t,n){const a=this.cache,o=t.length,c=zu(n,o);Sn(a,c)||(r.uniform1iv(this.addr,c),En(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||X_,c[u])}function j2(r,t,n){const a=this.cache,o=t.length,c=zu(n,o);Sn(a,c)||(r.uniform1iv(this.addr,c),En(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||W_,c[u])}function Z2(r,t,n){const a=this.cache,o=t.length,c=zu(n,o);Sn(a,c)||(r.uniform1iv(this.addr,c),En(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||k_,c[u])}function K2(r){switch(r){case 5126:return U2;case 35664:return L2;case 35665:return N2;case 35666:return P2;case 35674:return O2;case 35675:return z2;case 35676:return I2;case 5124:case 35670:return B2;case 35667:case 35671:return F2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return k2;case 36295:return X2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return Z2}}class Q2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=D2(n.type)}}class J2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=K2(n.type)}}class $2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const f=o[c];f.setValue(t,n[f.id],a)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function Nv(r,t){r.seq.push(t),r.map[t.id]=t}function tT(r,t,n){const a=r.name,o=a.length;for(Td.lastIndex=0;;){const c=Td.exec(a),u=Td.lastIndex;let f=c[1];const d=c[2]==="]",p=c[3];if(d&&(f=f|0),p===void 0||p==="["&&u+2===o){Nv(n,p===void 0?new Q2(f,r,t):new J2(f,r,t));break}else{let x=n.map[f];x===void 0&&(x=new $2(f),Nv(n,x)),n=x}}}class bu{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<a;++o){const c=t.getActiveUniform(n,o),u=t.getUniformLocation(n,c.name);tT(c,u,this)}}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const f=n[c],d=a[f.id];d.needsUpdate!==!1&&f.setValue(t,d.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function Pv(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const eT=37297;let nT=0;function iT(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const f=u+1;a.push(`${f===t?">":" "} ${f}: ${n[u]}`)}return a.join(`
`)}const Ov=new ve;function aT(r){Ue._getMatrix(Ov,Ue.workingColorSpace,r);const t=`mat3( ${Ov.elements.map(n=>n.toFixed(4))} )`;switch(Ue.getTransfer(r)){case Tu:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function zv(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const f=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+iT(r.getShaderSource(t),f)}else return c}function sT(r,t){const n=aT(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rT(r,t){let n;switch(t){case c_:n="Linear";break;case u_:n="Reinhard";break;case f_:n="Cineon";break;case Cp:n="ACESFilmic";break;case d_:n="AgX";break;case p_:n="Neutral";break;case h_:n="Custom";break;default:pe("WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const hu=new k;function oT(){Ue.getLuminanceCoefficients(hu);const r=hu.x.toFixed(4),t=hu.y.toFixed(4),n=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function cT(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function uT(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),u=c.name;let f=1;c.type===r.FLOAT_MAT2&&(f=2),c.type===r.FLOAT_MAT3&&(f=3),c.type===r.FLOAT_MAT4&&(f=4),n[u]={type:c.type,location:r.getAttribLocation(t,u),locationSize:f}}return n}function pl(r){return r!==""}function Iv(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bv(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fT=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(r){return r.replace(fT,dT)}const hT=new Map;function dT(r,t){let n=ye[t];if(n===void 0){const a=hT.get(t);if(a!==void 0)n=ye[a],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return _p(n)}const pT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(r){return r.replace(pT,mT)}function mT(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Hv(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===l_?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===fb?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Aa&&(t="SHADOWMAP_TYPE_VSM"),t}function xT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Kr:case Qr:t="ENVMAP_TYPE_CUBE";break;case Nu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qr:t="ENVMAP_MODE_REFRACTION";break}return t}function _T(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Rp:t="ENVMAP_BLENDING_MULTIPLY";break;case Db:t="ENVMAP_BLENDING_MIX";break;case Ub:t="ENVMAP_BLENDING_ADD";break}return t}function yT(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function bT(r,t,n,a){const o=r.getContext(),c=n.defines;let u=n.vertexShader,f=n.fragmentShader;const d=gT(n),p=xT(n),g=vT(n),x=_T(n),v=yT(n),y=lT(n),M=cT(c),S=o.createProgram();let b,_,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(pl).join(`
`),b.length>0&&(b+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(pl).join(`
`),_.length>0&&(_+=`
`)):(b=[Hv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),_=[Hv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+x:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hs?"#define TONE_MAPPING":"",n.toneMapping!==hs?ye.tonemapping_pars_fragment:"",n.toneMapping!==hs?rT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,sT("linearToOutputTexel",n.outputColorSpace),oT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pl).join(`
`)),u=_p(u),u=Iv(u,n),u=Bv(u,n),f=_p(f),f=Iv(f,n),f=Bv(f,n),u=Fv(u),f=Fv(f),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,b=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,_=["#define varying in",n.glslVersion===Hx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const A=w+b+u,N=w+_+f,O=Pv(o,o.VERTEX_SHADER,A),L=Pv(o,o.FRAGMENT_SHADER,N);o.attachShader(S,O),o.attachShader(S,L),n.index0AttributeName!==void 0?o.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(S,0,"position"),o.linkProgram(S);function F(H){if(r.debug.checkShaderErrors){const Y=o.getProgramInfoLog(S)||"",K=o.getShaderInfoLog(O)||"",Q=o.getShaderInfoLog(L)||"",at=Y.trim(),I=K.trim(),et=Q.trim();let Z=!0,st=!0;if(o.getProgramParameter(S,o.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,S,O,L);else{const U=zv(o,O,"vertex"),W=zv(o,L,"fragment");sn("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(S,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+at+`
`+U+`
`+W)}else at!==""?pe("WebGLProgram: Program Info Log:",at):(I===""||et==="")&&(st=!1);st&&(H.diagnostics={runnable:Z,programLog:at,vertexShader:{log:I,prefix:b},fragmentShader:{log:et,prefix:_}})}o.deleteShader(O),o.deleteShader(L),V=new bu(o,S),C=uT(o,S)}let V;this.getUniforms=function(){return V===void 0&&F(this),V};let C;this.getAttributes=function(){return C===void 0&&F(this),C};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(S,eT)),T},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nT++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=O,this.fragmentShader=L,this}let MT=0;class ST{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(t);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new ET(t),n.set(t,a)),a}}class ET{constructor(t){this.id=MT++,this.code=t,this.usedTimes=0}}function TT(r,t,n,a,o,c,u){const f=new Hp,d=new ST,p=new Set,g=[],x=o.logarithmicDepthBuffer,v=o.vertexTextures;let y=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(C){return p.add(C),C===0?"uv":`uv${C}`}function b(C,T,H,Y,K){const Q=Y.fog,at=K.geometry,I=C.isMeshStandardMaterial?Y.environment:null,et=(C.isMeshStandardMaterial?n:t).get(C.envMap||I),Z=et&&et.mapping===Nu?et.image.height:null,st=M[C.type];C.precision!==null&&(y=o.getMaxPrecision(C.precision),y!==C.precision&&pe("WebGLProgram.getParameters:",C.precision,"not supported, using",y,"instead."));const U=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,W=U!==void 0?U.length:0;let pt=0;at.morphAttributes.position!==void 0&&(pt=1),at.morphAttributes.normal!==void 0&&(pt=2),at.morphAttributes.color!==void 0&&(pt=3);let dt,Mt,Rt,tt;if(st){const Ne=ji[st];dt=Ne.vertexShader,Mt=Ne.fragmentShader}else dt=C.vertexShader,Mt=C.fragmentShader,d.update(C),Rt=d.getVertexShaderID(C),tt=d.getFragmentShaderID(C);const vt=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Xt=K.isInstancedMesh===!0,Et=K.isBatchedMesh===!0,Ut=!!C.map,me=!!C.matcap,Kt=!!et,le=!!C.aoMap,X=!!C.lightMap,re=!!C.bumpMap,Qt=!!C.normalMap,ce=!!C.displacementMap,Ht=!!C.emissiveMap,Se=!!C.metalnessMap,Wt=!!C.roughnessMap,te=C.anisotropy>0,B=C.clearcoat>0,R=C.dispersion>0,lt=C.iridescence>0,$=C.sheen>0,ut=C.transmission>0,ft=te&&!!C.anisotropyMap,Pt=B&&!!C.clearcoatMap,J=B&&!!C.clearcoatNormalMap,wt=B&&!!C.clearcoatRoughnessMap,Ot=lt&&!!C.iridescenceMap,Tt=lt&&!!C.iridescenceThicknessMap,Ct=$&&!!C.sheenColorMap,qt=$&&!!C.sheenRoughnessMap,ie=!!C.specularMap,Vt=!!C.specularColorMap,ue=!!C.specularIntensityMap,q=ut&&!!C.transmissionMap,Ft=ut&&!!C.thicknessMap,zt=!!C.gradientMap,Nt=!!C.alphaMap,Dt=C.alphaTest>0,At=!!C.alphaHash,jt=!!C.extensions;let fe=hs;C.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(fe=r.toneMapping);const Be={shaderID:st,shaderType:C.type,shaderName:C.name,vertexShader:dt,fragmentShader:Mt,defines:C.defines,customVertexShaderID:Rt,customFragmentShaderID:tt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:y,batching:Et,batchingColor:Et&&K._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&K.instanceColor!==null,instancingMorph:Xt&&K.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:vt===null?r.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Jr,alphaToCoverage:!!C.alphaToCoverage,map:Ut,matcap:me,envMap:Kt,envMapMode:Kt&&et.mapping,envMapCubeUVHeight:Z,aoMap:le,lightMap:X,bumpMap:re,normalMap:Qt,displacementMap:v&&ce,emissiveMap:Ht,normalMapObjectSpace:Qt&&C.normalMapType===zb,normalMapTangentSpace:Qt&&C.normalMapType===Ip,metalnessMap:Se,roughnessMap:Wt,anisotropy:te,anisotropyMap:ft,clearcoat:B,clearcoatMap:Pt,clearcoatNormalMap:J,clearcoatRoughnessMap:wt,dispersion:R,iridescence:lt,iridescenceMap:Ot,iridescenceThicknessMap:Tt,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:qt,specularMap:ie,specularColorMap:Vt,specularIntensityMap:ue,transmission:ut,transmissionMap:q,thicknessMap:Ft,gradientMap:zt,opaque:C.transparent===!1&&C.blending===qr&&C.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Dt,alphaHash:At,combine:C.combine,mapUv:Ut&&S(C.map.channel),aoMapUv:le&&S(C.aoMap.channel),lightMapUv:X&&S(C.lightMap.channel),bumpMapUv:re&&S(C.bumpMap.channel),normalMapUv:Qt&&S(C.normalMap.channel),displacementMapUv:ce&&S(C.displacementMap.channel),emissiveMapUv:Ht&&S(C.emissiveMap.channel),metalnessMapUv:Se&&S(C.metalnessMap.channel),roughnessMapUv:Wt&&S(C.roughnessMap.channel),anisotropyMapUv:ft&&S(C.anisotropyMap.channel),clearcoatMapUv:Pt&&S(C.clearcoatMap.channel),clearcoatNormalMapUv:J&&S(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&S(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&S(C.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&S(C.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&S(C.sheenColorMap.channel),sheenRoughnessMapUv:qt&&S(C.sheenRoughnessMap.channel),specularMapUv:ie&&S(C.specularMap.channel),specularColorMapUv:Vt&&S(C.specularColorMap.channel),specularIntensityMapUv:ue&&S(C.specularIntensityMap.channel),transmissionMapUv:q&&S(C.transmissionMap.channel),thicknessMapUv:Ft&&S(C.thicknessMap.channel),alphaMapUv:Nt&&S(C.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Qt||te),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!at.attributes.uv&&(Ut||Nt),fog:!!Q,useFog:C.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:yt,skinning:K.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:pt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:C.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ut&&C.map.isVideoTexture===!0&&Ue.getTransfer(C.map.colorSpace)===Ve,decodeVideoTextureEmissive:Ht&&C.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(C.emissiveMap.colorSpace)===Ve,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ti,flipSided:C.side===Zn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:jt&&C.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&C.extensions.multiDraw===!0||Et)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Be.vertexUv1s=p.has(1),Be.vertexUv2s=p.has(2),Be.vertexUv3s=p.has(3),p.clear(),Be}function _(C){const T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)T.push(H),T.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(w(T,C),A(T,C),T.push(r.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function w(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function A(C,T){f.disableAll(),T.supportsVertexTextures&&f.enable(0),T.instancing&&f.enable(1),T.instancingColor&&f.enable(2),T.instancingMorph&&f.enable(3),T.matcap&&f.enable(4),T.envMap&&f.enable(5),T.normalMapObjectSpace&&f.enable(6),T.normalMapTangentSpace&&f.enable(7),T.clearcoat&&f.enable(8),T.iridescence&&f.enable(9),T.alphaTest&&f.enable(10),T.vertexColors&&f.enable(11),T.vertexAlphas&&f.enable(12),T.vertexUv1s&&f.enable(13),T.vertexUv2s&&f.enable(14),T.vertexUv3s&&f.enable(15),T.vertexTangents&&f.enable(16),T.anisotropy&&f.enable(17),T.alphaHash&&f.enable(18),T.batching&&f.enable(19),T.dispersion&&f.enable(20),T.batchingColor&&f.enable(21),T.gradientMap&&f.enable(22),C.push(f.mask),f.disableAll(),T.fog&&f.enable(0),T.useFog&&f.enable(1),T.flatShading&&f.enable(2),T.logarithmicDepthBuffer&&f.enable(3),T.reversedDepthBuffer&&f.enable(4),T.skinning&&f.enable(5),T.morphTargets&&f.enable(6),T.morphNormals&&f.enable(7),T.morphColors&&f.enable(8),T.premultipliedAlpha&&f.enable(9),T.shadowMapEnabled&&f.enable(10),T.doubleSided&&f.enable(11),T.flipSided&&f.enable(12),T.useDepthPacking&&f.enable(13),T.dithering&&f.enable(14),T.transmission&&f.enable(15),T.sheen&&f.enable(16),T.opaque&&f.enable(17),T.pointsUvs&&f.enable(18),T.decodeVideoTexture&&f.enable(19),T.decodeVideoTextureEmissive&&f.enable(20),T.alphaToCoverage&&f.enable(21),C.push(f.mask)}function N(C){const T=M[C.type];let H;if(T){const Y=ji[T];H=wl.clone(Y.uniforms)}else H=C.uniforms;return H}function O(C,T){let H;for(let Y=0,K=g.length;Y<K;Y++){const Q=g[Y];if(Q.cacheKey===T){H=Q,++H.usedTimes;break}}return H===void 0&&(H=new bT(r,T,C,c),g.push(H)),H}function L(C){if(--C.usedTimes===0){const T=g.indexOf(C);g[T]=g[g.length-1],g.pop(),C.destroy()}}function F(C){d.remove(C)}function V(){d.dispose()}return{getParameters:b,getProgramCacheKey:_,getUniforms:N,acquireProgram:O,releaseProgram:L,releaseShaderCache:F,programs:g,dispose:V}}function AT(){let r=new WeakMap;function t(u){return r.has(u)}function n(u){let f=r.get(u);return f===void 0&&(f={},r.set(u,f)),f}function a(u){r.delete(u)}function o(u,f,d){r.get(u)[f]=d}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function wT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Gv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vv(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(x,v,y,M,S,b){let _=r[t];return _===void 0?(_={id:x.id,object:x,geometry:v,material:y,groupOrder:M,renderOrder:x.renderOrder,z:S,group:b},r[t]=_):(_.id=x.id,_.object=x,_.geometry=v,_.material=y,_.groupOrder=M,_.renderOrder=x.renderOrder,_.z=S,_.group=b),t++,_}function f(x,v,y,M,S,b){const _=u(x,v,y,M,S,b);y.transmission>0?a.push(_):y.transparent===!0?o.push(_):n.push(_)}function d(x,v,y,M,S,b){const _=u(x,v,y,M,S,b);y.transmission>0?a.unshift(_):y.transparent===!0?o.unshift(_):n.unshift(_)}function p(x,v){n.length>1&&n.sort(x||wT),a.length>1&&a.sort(v||Gv),o.length>1&&o.sort(v||Gv)}function g(){for(let x=t,v=r.length;x<v;x++){const y=r[x];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:f,unshift:d,finish:g,sort:p}}function RT(){let r=new WeakMap;function t(a,o){const c=r.get(a);let u;return c===void 0?(u=new Vv,r.set(a,[u])):o>=c.length?(u=new Vv,c.push(u)):u=c[o],u}function n(){r=new WeakMap}return{get:t,dispose:n}}function CT(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new k,color:new ge};break;case"SpotLight":n={position:new k,direction:new k,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":n={color:new ge,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=n,n}}}function DT(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let UT=0;function LT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function NT(r){const t=new CT,n=DT(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new k);const o=new k,c=new Ie,u=new Ie;function f(p){let g=0,x=0,v=0;for(let C=0;C<9;C++)a.probe[C].set(0,0,0);let y=0,M=0,S=0,b=0,_=0,w=0,A=0,N=0,O=0,L=0,F=0;p.sort(LT);for(let C=0,T=p.length;C<T;C++){const H=p[C],Y=H.color,K=H.intensity,Q=H.distance,at=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=Y.r*K,x+=Y.g*K,v+=Y.b*K;else if(H.isLightProbe){for(let I=0;I<9;I++)a.probe[I].addScaledVector(H.sh.coefficients[I],K);F++}else if(H.isDirectionalLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const et=H.shadow,Z=n.get(H);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,a.directionalShadow[y]=Z,a.directionalShadowMap[y]=at,a.directionalShadowMatrix[y]=H.shadow.matrix,w++}a.directional[y]=I,y++}else if(H.isSpotLight){const I=t.get(H);I.position.setFromMatrixPosition(H.matrixWorld),I.color.copy(Y).multiplyScalar(K),I.distance=Q,I.coneCos=Math.cos(H.angle),I.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),I.decay=H.decay,a.spot[S]=I;const et=H.shadow;if(H.map&&(a.spotLightMap[O]=H.map,O++,et.updateMatrices(H),H.castShadow&&L++),a.spotLightMatrix[S]=et.matrix,H.castShadow){const Z=n.get(H);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,a.spotShadow[S]=Z,a.spotShadowMap[S]=at,N++}S++}else if(H.isRectAreaLight){const I=t.get(H);I.color.copy(Y).multiplyScalar(K),I.halfWidth.set(H.width*.5,0,0),I.halfHeight.set(0,H.height*.5,0),a.rectArea[b]=I,b++}else if(H.isPointLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),I.distance=H.distance,I.decay=H.decay,H.castShadow){const et=H.shadow,Z=n.get(H);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,Z.shadowCameraNear=et.camera.near,Z.shadowCameraFar=et.camera.far,a.pointShadow[M]=Z,a.pointShadowMap[M]=at,a.pointShadowMatrix[M]=H.shadow.matrix,A++}a.point[M]=I,M++}else if(H.isHemisphereLight){const I=t.get(H);I.skyColor.copy(H.color).multiplyScalar(K),I.groundColor.copy(H.groundColor).multiplyScalar(K),a.hemi[_]=I,_++}}b>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Gt.LTC_FLOAT_1,a.rectAreaLTC2=Gt.LTC_FLOAT_2):(a.rectAreaLTC1=Gt.LTC_HALF_1,a.rectAreaLTC2=Gt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=x,a.ambient[2]=v;const V=a.hash;(V.directionalLength!==y||V.pointLength!==M||V.spotLength!==S||V.rectAreaLength!==b||V.hemiLength!==_||V.numDirectionalShadows!==w||V.numPointShadows!==A||V.numSpotShadows!==N||V.numSpotMaps!==O||V.numLightProbes!==F)&&(a.directional.length=y,a.spot.length=S,a.rectArea.length=b,a.point.length=M,a.hemi.length=_,a.directionalShadow.length=w,a.directionalShadowMap.length=w,a.pointShadow.length=A,a.pointShadowMap.length=A,a.spotShadow.length=N,a.spotShadowMap.length=N,a.directionalShadowMatrix.length=w,a.pointShadowMatrix.length=A,a.spotLightMatrix.length=N+O-L,a.spotLightMap.length=O,a.numSpotLightShadowsWithMaps=L,a.numLightProbes=F,V.directionalLength=y,V.pointLength=M,V.spotLength=S,V.rectAreaLength=b,V.hemiLength=_,V.numDirectionalShadows=w,V.numPointShadows=A,V.numSpotShadows=N,V.numSpotMaps=O,V.numLightProbes=F,a.version=UT++)}function d(p,g){let x=0,v=0,y=0,M=0,S=0;const b=g.matrixWorldInverse;for(let _=0,w=p.length;_<w;_++){const A=p[_];if(A.isDirectionalLight){const N=a.directional[x];N.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(b),x++}else if(A.isSpotLight){const N=a.spot[y];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(b),N.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(b),y++}else if(A.isRectAreaLight){const N=a.rectArea[M];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(b),u.identity(),c.copy(A.matrixWorld),c.premultiply(b),u.extractRotation(c),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(u),N.halfHeight.applyMatrix4(u),M++}else if(A.isPointLight){const N=a.point[v];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(b),v++}else if(A.isHemisphereLight){const N=a.hemi[S];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(b),S++}}}return{setup:f,setupView:d,state:a}}function kv(r){const t=new NT(r),n=[],a=[];function o(g){p.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function u(g){a.push(g)}function f(){t.setup(n)}function d(g){t.setupView(n,g)}const p={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:u}}function PT(r){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let f;return u===void 0?(f=new kv(r),t.set(o,[f])):c>=u.length?(f=new kv(r),u.push(f)):f=u[c],f}function a(){t=new WeakMap}return{get:n,dispose:a}}const OT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IT(r,t,n){let a=new Xp;const o=new Bt,c=new Bt,u=new Ye,f=new nS({depthPacking:Ob}),d=new iS,p={},g=n.maxTextureSize,x={[ds]:Zn,[Zn]:ds,[Ti]:Ti},v=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:OT,fragmentShader:zT}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const M=new tn;M.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ze(M,v),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l_;let _=this.type;this.render=function(L,F,V){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||L.length===0)return;const C=r.getRenderTarget(),T=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),Y=r.state;Y.setBlending(Qi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const K=_!==Aa&&this.type===Aa,Q=_===Aa&&this.type!==Aa;for(let at=0,I=L.length;at<I;at++){const et=L[at],Z=et.shadow;if(Z===void 0){pe("WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const st=Z.getFrameExtents();if(o.multiply(st),c.copy(Z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/st.x),o.x=c.x*st.x,Z.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/st.y),o.y=c.y*st.y,Z.mapSize.y=c.y)),Z.map===null||K===!0||Q===!0){const W=this.type!==Aa?{minFilter:mi,magFilter:mi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Fi(o.x,o.y,W),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const U=Z.getViewportCount();for(let W=0;W<U;W++){const pt=Z.getViewport(W);u.set(c.x*pt.x,c.y*pt.y,c.x*pt.z,c.y*pt.w),Y.viewport(u),Z.updateMatrices(et,W),a=Z.getFrustum(),N(F,V,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===Aa&&w(Z,V),Z.needsUpdate=!1}_=this.type,b.needsUpdate=!1,r.setRenderTarget(C,T,H)};function w(L,F){const V=t.update(S);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Fi(o.x,o.y)),v.uniforms.shadow_pass.value=L.map.texture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(F,null,V,v,S,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(F,null,V,y,S,null)}function A(L,F,V,C){let T=null;const H=V.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)T=H;else if(T=V.isPointLight===!0?d:f,r.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const Y=T.uuid,K=F.uuid;let Q=p[Y];Q===void 0&&(Q={},p[Y]=Q);let at=Q[K];at===void 0&&(at=T.clone(),Q[K]=at,F.addEventListener("dispose",O)),T=at}if(T.visible=F.visible,T.wireframe=F.wireframe,C===Aa?T.side=F.shadowSide!==null?F.shadowSide:F.side:T.side=F.shadowSide!==null?F.shadowSide:x[F.side],T.alphaMap=F.alphaMap,T.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,T.map=F.map,T.clipShadows=F.clipShadows,T.clippingPlanes=F.clippingPlanes,T.clipIntersection=F.clipIntersection,T.displacementMap=F.displacementMap,T.displacementScale=F.displacementScale,T.displacementBias=F.displacementBias,T.wireframeLinewidth=F.wireframeLinewidth,T.linewidth=F.linewidth,V.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Y=r.properties.get(T);Y.light=V}return T}function N(L,F,V,C,T){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&T===Aa)&&(!L.frustumCulled||a.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,L.matrixWorld);const K=t.update(L),Q=L.material;if(Array.isArray(Q)){const at=K.groups;for(let I=0,et=at.length;I<et;I++){const Z=at[I],st=Q[Z.materialIndex];if(st&&st.visible){const U=A(L,st,C,T);L.onBeforeShadow(r,L,F,V,K,U,Z),r.renderBufferDirect(V,null,K,U,L,Z),L.onAfterShadow(r,L,F,V,K,U,Z)}}}else if(Q.visible){const at=A(L,Q,C,T);L.onBeforeShadow(r,L,F,V,K,at,null),r.renderBufferDirect(V,null,K,at,L,null),L.onAfterShadow(r,L,F,V,K,at,null)}}const Y=L.children;for(let K=0,Q=Y.length;K<Q;K++)N(Y[K],F,V,C,T)}function O(L){L.target.removeEventListener("dispose",O);for(const V in p){const C=p[V],T=L.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}const BT={[Nd]:Pd,[Od]:Bd,[zd]:Fd,[Zr]:Id,[Pd]:Nd,[Bd]:Od,[Fd]:zd,[Id]:Zr};function FT(r,t){function n(){let q=!1;const Ft=new Ye;let zt=null;const Nt=new Ye(0,0,0,0);return{setMask:function(Dt){zt!==Dt&&!q&&(r.colorMask(Dt,Dt,Dt,Dt),zt=Dt)},setLocked:function(Dt){q=Dt},setClear:function(Dt,At,jt,fe,Be){Be===!0&&(Dt*=fe,At*=fe,jt*=fe),Ft.set(Dt,At,jt,fe),Nt.equals(Ft)===!1&&(r.clearColor(Dt,At,jt,fe),Nt.copy(Ft))},reset:function(){q=!1,zt=null,Nt.set(-1,0,0,0)}}}function a(){let q=!1,Ft=!1,zt=null,Nt=null,Dt=null;return{setReversed:function(At){if(Ft!==At){const jt=t.get("EXT_clip_control");At?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Ft=At;const fe=Dt;Dt=null,this.setClear(fe)}},getReversed:function(){return Ft},setTest:function(At){At?vt(r.DEPTH_TEST):yt(r.DEPTH_TEST)},setMask:function(At){zt!==At&&!q&&(r.depthMask(At),zt=At)},setFunc:function(At){if(Ft&&(At=BT[At]),Nt!==At){switch(At){case Nd:r.depthFunc(r.NEVER);break;case Pd:r.depthFunc(r.ALWAYS);break;case Od:r.depthFunc(r.LESS);break;case Zr:r.depthFunc(r.LEQUAL);break;case zd:r.depthFunc(r.EQUAL);break;case Id:r.depthFunc(r.GEQUAL);break;case Bd:r.depthFunc(r.GREATER);break;case Fd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Nt=At}},setLocked:function(At){q=At},setClear:function(At){Dt!==At&&(Ft&&(At=1-At),r.clearDepth(At),Dt=At)},reset:function(){q=!1,zt=null,Nt=null,Dt=null,Ft=!1}}}function o(){let q=!1,Ft=null,zt=null,Nt=null,Dt=null,At=null,jt=null,fe=null,Be=null;return{setTest:function(Ne){q||(Ne?vt(r.STENCIL_TEST):yt(r.STENCIL_TEST))},setMask:function(Ne){Ft!==Ne&&!q&&(r.stencilMask(Ne),Ft=Ne)},setFunc:function(Ne,gi,pn){(zt!==Ne||Nt!==gi||Dt!==pn)&&(r.stencilFunc(Ne,gi,pn),zt=Ne,Nt=gi,Dt=pn)},setOp:function(Ne,gi,pn){(At!==Ne||jt!==gi||fe!==pn)&&(r.stencilOp(Ne,gi,pn),At=Ne,jt=gi,fe=pn)},setLocked:function(Ne){q=Ne},setClear:function(Ne){Be!==Ne&&(r.clearStencil(Ne),Be=Ne)},reset:function(){q=!1,Ft=null,zt=null,Nt=null,Dt=null,At=null,jt=null,fe=null,Be=null}}}const c=new n,u=new a,f=new o,d=new WeakMap,p=new WeakMap;let g={},x={},v=new WeakMap,y=[],M=null,S=!1,b=null,_=null,w=null,A=null,N=null,O=null,L=null,F=new ge(0,0,0),V=0,C=!1,T=null,H=null,Y=null,K=null,Q=null;const at=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,et=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),I=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),I=et>=2);let st=null,U={};const W=r.getParameter(r.SCISSOR_BOX),pt=r.getParameter(r.VIEWPORT),dt=new Ye().fromArray(W),Mt=new Ye().fromArray(pt);function Rt(q,Ft,zt,Nt){const Dt=new Uint8Array(4),At=r.createTexture();r.bindTexture(q,At),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let jt=0;jt<zt;jt++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Ft,0,r.RGBA,1,1,Nt,0,r.RGBA,r.UNSIGNED_BYTE,Dt):r.texImage2D(Ft+jt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Dt);return At}const tt={};tt[r.TEXTURE_2D]=Rt(r.TEXTURE_2D,r.TEXTURE_2D,1),tt[r.TEXTURE_CUBE_MAP]=Rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[r.TEXTURE_2D_ARRAY]=Rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),tt[r.TEXTURE_3D]=Rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),f.setClear(0),vt(r.DEPTH_TEST),u.setFunc(Zr),re(!1),Qt(Ox),vt(r.CULL_FACE),le(Qi);function vt(q){g[q]!==!0&&(r.enable(q),g[q]=!0)}function yt(q){g[q]!==!1&&(r.disable(q),g[q]=!1)}function Xt(q,Ft){return x[q]!==Ft?(r.bindFramebuffer(q,Ft),x[q]=Ft,q===r.DRAW_FRAMEBUFFER&&(x[r.FRAMEBUFFER]=Ft),q===r.FRAMEBUFFER&&(x[r.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Et(q,Ft){let zt=y,Nt=!1;if(q){zt=v.get(Ft),zt===void 0&&(zt=[],v.set(Ft,zt));const Dt=q.textures;if(zt.length!==Dt.length||zt[0]!==r.COLOR_ATTACHMENT0){for(let At=0,jt=Dt.length;At<jt;At++)zt[At]=r.COLOR_ATTACHMENT0+At;zt.length=Dt.length,Nt=!0}}else zt[0]!==r.BACK&&(zt[0]=r.BACK,Nt=!0);Nt&&r.drawBuffers(zt)}function Ut(q){return M!==q?(r.useProgram(q),M=q,!0):!1}const me={[Hs]:r.FUNC_ADD,[db]:r.FUNC_SUBTRACT,[pb]:r.FUNC_REVERSE_SUBTRACT};me[mb]=r.MIN,me[gb]=r.MAX;const Kt={[xb]:r.ZERO,[vb]:r.ONE,[_b]:r.SRC_COLOR,[Ud]:r.SRC_ALPHA,[Tb]:r.SRC_ALPHA_SATURATE,[Sb]:r.DST_COLOR,[bb]:r.DST_ALPHA,[yb]:r.ONE_MINUS_SRC_COLOR,[Ld]:r.ONE_MINUS_SRC_ALPHA,[Eb]:r.ONE_MINUS_DST_COLOR,[Mb]:r.ONE_MINUS_DST_ALPHA,[Ab]:r.CONSTANT_COLOR,[wb]:r.ONE_MINUS_CONSTANT_COLOR,[Rb]:r.CONSTANT_ALPHA,[Cb]:r.ONE_MINUS_CONSTANT_ALPHA};function le(q,Ft,zt,Nt,Dt,At,jt,fe,Be,Ne){if(q===Qi){S===!0&&(yt(r.BLEND),S=!1);return}if(S===!1&&(vt(r.BLEND),S=!0),q!==hb){if(q!==b||Ne!==C){if((_!==Hs||N!==Hs)&&(r.blendEquation(r.FUNC_ADD),_=Hs,N=Hs),Ne)switch(q){case qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _l:r.blendFunc(r.ONE,r.ONE);break;case zx:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ix:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:sn("WebGLState: Invalid blending: ",q);break}else switch(q){case qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _l:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zx:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ix:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",q);break}w=null,A=null,O=null,L=null,F.set(0,0,0),V=0,b=q,C=Ne}return}Dt=Dt||Ft,At=At||zt,jt=jt||Nt,(Ft!==_||Dt!==N)&&(r.blendEquationSeparate(me[Ft],me[Dt]),_=Ft,N=Dt),(zt!==w||Nt!==A||At!==O||jt!==L)&&(r.blendFuncSeparate(Kt[zt],Kt[Nt],Kt[At],Kt[jt]),w=zt,A=Nt,O=At,L=jt),(fe.equals(F)===!1||Be!==V)&&(r.blendColor(fe.r,fe.g,fe.b,Be),F.copy(fe),V=Be),b=q,C=!1}function X(q,Ft){q.side===Ti?yt(r.CULL_FACE):vt(r.CULL_FACE);let zt=q.side===Zn;Ft&&(zt=!zt),re(zt),q.blending===qr&&q.transparent===!1?le(Qi):le(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),u.setFunc(q.depthFunc),u.setTest(q.depthTest),u.setMask(q.depthWrite),c.setMask(q.colorWrite);const Nt=q.stencilWrite;f.setTest(Nt),Nt&&(f.setMask(q.stencilWriteMask),f.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),f.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ht(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function re(q){T!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),T=q)}function Qt(q){q!==cb?(vt(r.CULL_FACE),q!==H&&(q===Ox?r.cullFace(r.BACK):q===ub?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):yt(r.CULL_FACE),H=q}function ce(q){q!==Y&&(I&&r.lineWidth(q),Y=q)}function Ht(q,Ft,zt){q?(vt(r.POLYGON_OFFSET_FILL),(K!==Ft||Q!==zt)&&(r.polygonOffset(Ft,zt),K=Ft,Q=zt)):yt(r.POLYGON_OFFSET_FILL)}function Se(q){q?vt(r.SCISSOR_TEST):yt(r.SCISSOR_TEST)}function Wt(q){q===void 0&&(q=r.TEXTURE0+at-1),st!==q&&(r.activeTexture(q),st=q)}function te(q,Ft,zt){zt===void 0&&(st===null?zt=r.TEXTURE0+at-1:zt=st);let Nt=U[zt];Nt===void 0&&(Nt={type:void 0,texture:void 0},U[zt]=Nt),(Nt.type!==q||Nt.texture!==Ft)&&(st!==zt&&(r.activeTexture(zt),st=zt),r.bindTexture(q,Ft||tt[q]),Nt.type=q,Nt.texture=Ft)}function B(){const q=U[st];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function R(){try{r.compressedTexImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function lt(){try{r.compressedTexImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function $(){try{r.texSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function ut(){try{r.texSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function ft(){try{r.compressedTexSubImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function Pt(){try{r.compressedTexSubImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function J(){try{r.texStorage2D(...arguments)}catch(q){q("WebGLState:",q)}}function wt(){try{r.texStorage3D(...arguments)}catch(q){q("WebGLState:",q)}}function Ot(){try{r.texImage2D(...arguments)}catch(q){q("WebGLState:",q)}}function Tt(){try{r.texImage3D(...arguments)}catch(q){q("WebGLState:",q)}}function Ct(q){dt.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),dt.copy(q))}function qt(q){Mt.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),Mt.copy(q))}function ie(q,Ft){let zt=p.get(Ft);zt===void 0&&(zt=new WeakMap,p.set(Ft,zt));let Nt=zt.get(q);Nt===void 0&&(Nt=r.getUniformBlockIndex(Ft,q.name),zt.set(q,Nt))}function Vt(q,Ft){const Nt=p.get(Ft).get(q);d.get(Ft)!==Nt&&(r.uniformBlockBinding(Ft,Nt,q.__bindingPointIndex),d.set(Ft,Nt))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},st=null,U={},x={},v=new WeakMap,y=[],M=null,S=!1,b=null,_=null,w=null,A=null,N=null,O=null,L=null,F=new ge(0,0,0),V=0,C=!1,T=null,H=null,Y=null,K=null,Q=null,dt.set(0,0,r.canvas.width,r.canvas.height),Mt.set(0,0,r.canvas.width,r.canvas.height),c.reset(),u.reset(),f.reset()}return{buffers:{color:c,depth:u,stencil:f},enable:vt,disable:yt,bindFramebuffer:Xt,drawBuffers:Et,useProgram:Ut,setBlending:le,setMaterial:X,setFlipSided:re,setCullFace:Qt,setLineWidth:ce,setPolygonOffset:Ht,setScissorTest:Se,activeTexture:Wt,bindTexture:te,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:lt,texImage2D:Ot,texImage3D:Tt,updateUBOMapping:ie,uniformBlockBinding:Vt,texStorage2D:J,texStorage3D:wt,texSubImage2D:$,texSubImage3D:ut,compressedTexSubImage2D:ft,compressedTexSubImage3D:Pt,scissor:Ct,viewport:qt,reset:ue}}function HT(r,t,n,a,o,c,u){const f=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Bt,g=new WeakMap;let x;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(B,R){return y?new OffscreenCanvas(B,R):wu("canvas")}function S(B,R,lt){let $=1;const ut=te(B);if((ut.width>lt||ut.height>lt)&&($=lt/Math.max(ut.width,ut.height)),$<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const ft=Math.floor($*ut.width),Pt=Math.floor($*ut.height);x===void 0&&(x=M(ft,Pt));const J=R?M(ft,Pt):x;return J.width=ft,J.height=Pt,J.getContext("2d").drawImage(B,0,0,ft,Pt),pe("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ft+"x"+Pt+")."),J}else return"data"in B&&pe("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),B;return B}function b(B){return B.generateMipmaps}function _(B){r.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(B,R,lt,$,ut=!1){if(B!==null){if(r[B]!==void 0)return r[B];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ft=R;if(R===r.RED&&(lt===r.FLOAT&&(ft=r.R32F),lt===r.HALF_FLOAT&&(ft=r.R16F),lt===r.UNSIGNED_BYTE&&(ft=r.R8)),R===r.RED_INTEGER&&(lt===r.UNSIGNED_BYTE&&(ft=r.R8UI),lt===r.UNSIGNED_SHORT&&(ft=r.R16UI),lt===r.UNSIGNED_INT&&(ft=r.R32UI),lt===r.BYTE&&(ft=r.R8I),lt===r.SHORT&&(ft=r.R16I),lt===r.INT&&(ft=r.R32I)),R===r.RG&&(lt===r.FLOAT&&(ft=r.RG32F),lt===r.HALF_FLOAT&&(ft=r.RG16F),lt===r.UNSIGNED_BYTE&&(ft=r.RG8)),R===r.RG_INTEGER&&(lt===r.UNSIGNED_BYTE&&(ft=r.RG8UI),lt===r.UNSIGNED_SHORT&&(ft=r.RG16UI),lt===r.UNSIGNED_INT&&(ft=r.RG32UI),lt===r.BYTE&&(ft=r.RG8I),lt===r.SHORT&&(ft=r.RG16I),lt===r.INT&&(ft=r.RG32I)),R===r.RGB_INTEGER&&(lt===r.UNSIGNED_BYTE&&(ft=r.RGB8UI),lt===r.UNSIGNED_SHORT&&(ft=r.RGB16UI),lt===r.UNSIGNED_INT&&(ft=r.RGB32UI),lt===r.BYTE&&(ft=r.RGB8I),lt===r.SHORT&&(ft=r.RGB16I),lt===r.INT&&(ft=r.RGB32I)),R===r.RGBA_INTEGER&&(lt===r.UNSIGNED_BYTE&&(ft=r.RGBA8UI),lt===r.UNSIGNED_SHORT&&(ft=r.RGBA16UI),lt===r.UNSIGNED_INT&&(ft=r.RGBA32UI),lt===r.BYTE&&(ft=r.RGBA8I),lt===r.SHORT&&(ft=r.RGBA16I),lt===r.INT&&(ft=r.RGBA32I)),R===r.RGB&&(lt===r.UNSIGNED_INT_5_9_9_9_REV&&(ft=r.RGB9_E5),lt===r.UNSIGNED_INT_10F_11F_11F_REV&&(ft=r.R11F_G11F_B10F)),R===r.RGBA){const Pt=ut?Tu:Ue.getTransfer($);lt===r.FLOAT&&(ft=r.RGBA32F),lt===r.HALF_FLOAT&&(ft=r.RGBA16F),lt===r.UNSIGNED_BYTE&&(ft=Pt===Ve?r.SRGB8_ALPHA8:r.RGBA8),lt===r.UNSIGNED_SHORT_4_4_4_4&&(ft=r.RGBA4),lt===r.UNSIGNED_SHORT_5_5_5_1&&(ft=r.RGB5_A1)}return(ft===r.R16F||ft===r.R32F||ft===r.RG16F||ft===r.RG32F||ft===r.RGBA16F||ft===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function N(B,R){let lt;return B?R===null||R===ks||R===Ml?lt=r.DEPTH24_STENCIL8:R===Bi?lt=r.DEPTH32F_STENCIL8:R===bl&&(lt=r.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ks||R===Ml?lt=r.DEPTH_COMPONENT24:R===Bi?lt=r.DEPTH_COMPONENT32F:R===bl&&(lt=r.DEPTH_COMPONENT16),lt}function O(B,R){return b(B)===!0||B.isFramebufferTexture&&B.minFilter!==mi&&B.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function L(B){const R=B.target;R.removeEventListener("dispose",L),V(R),R.isVideoTexture&&g.delete(R)}function F(B){const R=B.target;R.removeEventListener("dispose",F),T(R)}function V(B){const R=a.get(B);if(R.__webglInit===void 0)return;const lt=B.source,$=v.get(lt);if($){const ut=$[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&C(B),Object.keys($).length===0&&v.delete(lt)}a.remove(B)}function C(B){const R=a.get(B);r.deleteTexture(R.__webglTexture);const lt=B.source,$=v.get(lt);delete $[R.__cacheKey],u.memory.textures--}function T(B){const R=a.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),a.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let ut=0;ut<R.__webglFramebuffer[$].length;ut++)r.deleteFramebuffer(R.__webglFramebuffer[$][ut]);else r.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)r.deleteFramebuffer(R.__webglFramebuffer[$]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const lt=B.textures;for(let $=0,ut=lt.length;$<ut;$++){const ft=a.get(lt[$]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),u.memory.textures--),a.remove(lt[$])}a.remove(B)}let H=0;function Y(){H=0}function K(){const B=H;return B>=o.maxTextures&&pe("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+o.maxTextures),H+=1,B}function Q(B){const R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function at(B,R){const lt=a.get(B);if(B.isVideoTexture&&Se(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&lt.__version!==B.version){const $=B.image;if($===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(lt,B,R);return}}else B.isExternalTexture&&(lt.__webglTexture=B.sourceTexture?B.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,lt.__webglTexture,r.TEXTURE0+R)}function I(B,R){const lt=a.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&lt.__version!==B.version){tt(lt,B,R);return}else B.isExternalTexture&&(lt.__webglTexture=B.sourceTexture?B.sourceTexture:null);n.bindTexture(r.TEXTURE_2D_ARRAY,lt.__webglTexture,r.TEXTURE0+R)}function et(B,R){const lt=a.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&lt.__version!==B.version){tt(lt,B,R);return}n.bindTexture(r.TEXTURE_3D,lt.__webglTexture,r.TEXTURE0+R)}function Z(B,R){const lt=a.get(B);if(B.version>0&&lt.__version!==B.version){vt(lt,B,R);return}n.bindTexture(r.TEXTURE_CUBE_MAP,lt.__webglTexture,r.TEXTURE0+R)}const st={[yl]:r.REPEAT,[Ra]:r.CLAMP_TO_EDGE,[Gd]:r.MIRRORED_REPEAT},U={[mi]:r.NEAREST,[Lb]:r.NEAREST_MIPMAP_NEAREST,[Gc]:r.NEAREST_MIPMAP_LINEAR,[ni]:r.LINEAR,[Wh]:r.LINEAR_MIPMAP_NEAREST,[Vs]:r.LINEAR_MIPMAP_LINEAR},W={[Ib]:r.NEVER,[kb]:r.ALWAYS,[Bb]:r.LESS,[M_]:r.LEQUAL,[Fb]:r.EQUAL,[Vb]:r.GEQUAL,[Hb]:r.GREATER,[Gb]:r.NOTEQUAL};function pt(B,R){if(R.type===Bi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ni||R.magFilter===Wh||R.magFilter===Gc||R.magFilter===Vs||R.minFilter===ni||R.minFilter===Wh||R.minFilter===Gc||R.minFilter===Vs)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(B,r.TEXTURE_WRAP_S,st[R.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,st[R.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,st[R.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,U[R.magFilter]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,U[R.minFilter]),R.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,W[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===mi||R.minFilter!==Gc&&R.minFilter!==Vs||R.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||a.get(R).__currentAnisotropy){const lt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(B,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),a.get(R).__currentAnisotropy=R.anisotropy}}}function dt(B,R){let lt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",L));const $=R.source;let ut=v.get($);ut===void 0&&(ut={},v.set($,ut));const ft=Q(R);if(ft!==B.__cacheKey){ut[ft]===void 0&&(ut[ft]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,lt=!0),ut[ft].usedTimes++;const Pt=ut[B.__cacheKey];Pt!==void 0&&(ut[B.__cacheKey].usedTimes--,Pt.usedTimes===0&&C(R)),B.__cacheKey=ft,B.__webglTexture=ut[ft].texture}return lt}function Mt(B,R,lt){return Math.floor(Math.floor(B/lt)/R)}function Rt(B,R,lt,$){const ft=B.updateRanges;if(ft.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,lt,$,R.data);else{ft.sort((Tt,Ct)=>Tt.start-Ct.start);let Pt=0;for(let Tt=1;Tt<ft.length;Tt++){const Ct=ft[Pt],qt=ft[Tt],ie=Ct.start+Ct.count,Vt=Mt(qt.start,R.width,4),ue=Mt(Ct.start,R.width,4);qt.start<=ie+1&&Vt===ue&&Mt(qt.start+qt.count-1,R.width,4)===Vt?Ct.count=Math.max(Ct.count,qt.start+qt.count-Ct.start):(++Pt,ft[Pt]=qt)}ft.length=Pt+1;const J=r.getParameter(r.UNPACK_ROW_LENGTH),wt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ot=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Tt=0,Ct=ft.length;Tt<Ct;Tt++){const qt=ft[Tt],ie=Math.floor(qt.start/4),Vt=Math.ceil(qt.count/4),ue=ie%R.width,q=Math.floor(ie/R.width),Ft=Vt,zt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,q),n.texSubImage2D(r.TEXTURE_2D,0,ue,q,Ft,zt,lt,$,R.data)}B.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,J),r.pixelStorei(r.UNPACK_SKIP_PIXELS,wt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ot)}}function tt(B,R,lt){let $=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=r.TEXTURE_3D);const ut=dt(B,R),ft=R.source;n.bindTexture($,B.__webglTexture,r.TEXTURE0+lt);const Pt=a.get(ft);if(ft.version!==Pt.__version||ut===!0){n.activeTexture(r.TEXTURE0+lt);const J=Ue.getPrimaries(Ue.workingColorSpace),wt=R.colorSpace===us?null:Ue.getPrimaries(R.colorSpace),Ot=R.colorSpace===us||J===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Tt=S(R.image,!1,o.maxTextureSize);Tt=Wt(R,Tt);const Ct=c.convert(R.format,R.colorSpace),qt=c.convert(R.type);let ie=A(R.internalFormat,Ct,qt,R.colorSpace,R.isVideoTexture);pt($,R);let Vt;const ue=R.mipmaps,q=R.isVideoTexture!==!0,Ft=Pt.__version===void 0||ut===!0,zt=ft.dataReady,Nt=O(R,Tt);if(R.isDepthTexture)ie=N(R.format===El,R.type),Ft&&(q?n.texStorage2D(r.TEXTURE_2D,1,ie,Tt.width,Tt.height):n.texImage2D(r.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Ct,qt,null));else if(R.isDataTexture)if(ue.length>0){q&&Ft&&n.texStorage2D(r.TEXTURE_2D,Nt,ie,ue[0].width,ue[0].height);for(let Dt=0,At=ue.length;Dt<At;Dt++)Vt=ue[Dt],q?zt&&n.texSubImage2D(r.TEXTURE_2D,Dt,0,0,Vt.width,Vt.height,Ct,qt,Vt.data):n.texImage2D(r.TEXTURE_2D,Dt,ie,Vt.width,Vt.height,0,Ct,qt,Vt.data);R.generateMipmaps=!1}else q?(Ft&&n.texStorage2D(r.TEXTURE_2D,Nt,ie,Tt.width,Tt.height),zt&&Rt(R,Tt,Ct,qt)):n.texImage2D(r.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Ct,qt,Tt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&Ft&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,ie,ue[0].width,ue[0].height,Tt.depth);for(let Dt=0,At=ue.length;Dt<At;Dt++)if(Vt=ue[Dt],R.format!==Ai)if(Ct!==null)if(q){if(zt)if(R.layerUpdates.size>0){const jt=bv(Vt.width,Vt.height,R.format,R.type);for(const fe of R.layerUpdates){const Be=Vt.data.subarray(fe*jt/Vt.data.BYTES_PER_ELEMENT,(fe+1)*jt/Vt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,fe,Vt.width,Vt.height,1,Ct,Be)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,Vt.width,Vt.height,Tt.depth,Ct,Vt.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Dt,ie,Vt.width,Vt.height,Tt.depth,0,Vt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?zt&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,Dt,0,0,0,Vt.width,Vt.height,Tt.depth,Ct,qt,Vt.data):n.texImage3D(r.TEXTURE_2D_ARRAY,Dt,ie,Vt.width,Vt.height,Tt.depth,0,Ct,qt,Vt.data)}else{q&&Ft&&n.texStorage2D(r.TEXTURE_2D,Nt,ie,ue[0].width,ue[0].height);for(let Dt=0,At=ue.length;Dt<At;Dt++)Vt=ue[Dt],R.format!==Ai?Ct!==null?q?zt&&n.compressedTexSubImage2D(r.TEXTURE_2D,Dt,0,0,Vt.width,Vt.height,Ct,Vt.data):n.compressedTexImage2D(r.TEXTURE_2D,Dt,ie,Vt.width,Vt.height,0,Vt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?zt&&n.texSubImage2D(r.TEXTURE_2D,Dt,0,0,Vt.width,Vt.height,Ct,qt,Vt.data):n.texImage2D(r.TEXTURE_2D,Dt,ie,Vt.width,Vt.height,0,Ct,qt,Vt.data)}else if(R.isDataArrayTexture)if(q){if(Ft&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,ie,Tt.width,Tt.height,Tt.depth),zt)if(R.layerUpdates.size>0){const Dt=bv(Tt.width,Tt.height,R.format,R.type);for(const At of R.layerUpdates){const jt=Tt.data.subarray(At*Dt/Tt.data.BYTES_PER_ELEMENT,(At+1)*Dt/Tt.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,At,Tt.width,Tt.height,1,Ct,qt,jt)}R.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ct,qt,Tt.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,ie,Tt.width,Tt.height,Tt.depth,0,Ct,qt,Tt.data);else if(R.isData3DTexture)q?(Ft&&n.texStorage3D(r.TEXTURE_3D,Nt,ie,Tt.width,Tt.height,Tt.depth),zt&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ct,qt,Tt.data)):n.texImage3D(r.TEXTURE_3D,0,ie,Tt.width,Tt.height,Tt.depth,0,Ct,qt,Tt.data);else if(R.isFramebufferTexture){if(Ft)if(q)n.texStorage2D(r.TEXTURE_2D,Nt,ie,Tt.width,Tt.height);else{let Dt=Tt.width,At=Tt.height;for(let jt=0;jt<Nt;jt++)n.texImage2D(r.TEXTURE_2D,jt,ie,Dt,At,0,Ct,qt,null),Dt>>=1,At>>=1}}else if(ue.length>0){if(q&&Ft){const Dt=te(ue[0]);n.texStorage2D(r.TEXTURE_2D,Nt,ie,Dt.width,Dt.height)}for(let Dt=0,At=ue.length;Dt<At;Dt++)Vt=ue[Dt],q?zt&&n.texSubImage2D(r.TEXTURE_2D,Dt,0,0,Ct,qt,Vt):n.texImage2D(r.TEXTURE_2D,Dt,ie,Ct,qt,Vt);R.generateMipmaps=!1}else if(q){if(Ft){const Dt=te(Tt);n.texStorage2D(r.TEXTURE_2D,Nt,ie,Dt.width,Dt.height)}zt&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Ct,qt,Tt)}else n.texImage2D(r.TEXTURE_2D,0,ie,Ct,qt,Tt);b(R)&&_($),Pt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function vt(B,R,lt){if(R.image.length!==6)return;const $=dt(B,R),ut=R.source;n.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+lt);const ft=a.get(ut);if(ut.version!==ft.__version||$===!0){n.activeTexture(r.TEXTURE0+lt);const Pt=Ue.getPrimaries(Ue.workingColorSpace),J=R.colorSpace===us?null:Ue.getPrimaries(R.colorSpace),wt=R.colorSpace===us||Pt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ot=R.isCompressedTexture||R.image[0].isCompressedTexture,Tt=R.image[0]&&R.image[0].isDataTexture,Ct=[];for(let At=0;At<6;At++)!Ot&&!Tt?Ct[At]=S(R.image[At],!0,o.maxCubemapSize):Ct[At]=Tt?R.image[At].image:R.image[At],Ct[At]=Wt(R,Ct[At]);const qt=Ct[0],ie=c.convert(R.format,R.colorSpace),Vt=c.convert(R.type),ue=A(R.internalFormat,ie,Vt,R.colorSpace),q=R.isVideoTexture!==!0,Ft=ft.__version===void 0||$===!0,zt=ut.dataReady;let Nt=O(R,qt);pt(r.TEXTURE_CUBE_MAP,R);let Dt;if(Ot){q&&Ft&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,ue,qt.width,qt.height);for(let At=0;At<6;At++){Dt=Ct[At].mipmaps;for(let jt=0;jt<Dt.length;jt++){const fe=Dt[jt];R.format!==Ai?ie!==null?q?zt&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,0,0,fe.width,fe.height,ie,fe.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,ue,fe.width,fe.height,0,fe.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?zt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,0,0,fe.width,fe.height,ie,Vt,fe.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,ue,fe.width,fe.height,0,ie,Vt,fe.data)}}}else{if(Dt=R.mipmaps,q&&Ft){Dt.length>0&&Nt++;const At=te(Ct[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,ue,At.width,At.height)}for(let At=0;At<6;At++)if(Tt){q?zt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Ct[At].width,Ct[At].height,ie,Vt,Ct[At].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ue,Ct[At].width,Ct[At].height,0,ie,Vt,Ct[At].data);for(let jt=0;jt<Dt.length;jt++){const Be=Dt[jt].image[At].image;q?zt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,0,0,Be.width,Be.height,ie,Vt,Be.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,ue,Be.width,Be.height,0,ie,Vt,Be.data)}}else{q?zt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ie,Vt,Ct[At]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ue,ie,Vt,Ct[At]);for(let jt=0;jt<Dt.length;jt++){const fe=Dt[jt];q?zt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,0,0,ie,Vt,fe.image[At]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,ue,ie,Vt,fe.image[At])}}}b(R)&&_(r.TEXTURE_CUBE_MAP),ft.__version=ut.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function yt(B,R,lt,$,ut,ft){const Pt=c.convert(lt.format,lt.colorSpace),J=c.convert(lt.type),wt=A(lt.internalFormat,Pt,J,lt.colorSpace),Ot=a.get(R),Tt=a.get(lt);if(Tt.__renderTarget=R,!Ot.__hasExternalTextures){const Ct=Math.max(1,R.width>>ft),qt=Math.max(1,R.height>>ft);ut===r.TEXTURE_3D||ut===r.TEXTURE_2D_ARRAY?n.texImage3D(ut,ft,wt,Ct,qt,R.depth,0,Pt,J,null):n.texImage2D(ut,ft,wt,Ct,qt,0,Pt,J,null)}n.bindFramebuffer(r.FRAMEBUFFER,B),Ht(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,ut,Tt.__webglTexture,0,ce(R)):(ut===r.TEXTURE_2D||ut>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,ut,Tt.__webglTexture,ft),n.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(B,R,lt){if(r.bindRenderbuffer(r.RENDERBUFFER,B),R.depthBuffer){const $=R.depthTexture,ut=$&&$.isDepthTexture?$.type:null,ft=N(R.stencilBuffer,ut),Pt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=ce(R);Ht(R)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,ft,R.width,R.height):lt?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,ft,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ft,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pt,r.RENDERBUFFER,B)}else{const $=R.textures;for(let ut=0;ut<$.length;ut++){const ft=$[ut],Pt=c.convert(ft.format,ft.colorSpace),J=c.convert(ft.type),wt=A(ft.internalFormat,Pt,J,ft.colorSpace),Ot=ce(R);lt&&Ht(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ot,wt,R.width,R.height):Ht(R)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ot,wt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,wt,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=a.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),at(R.depthTexture,0);const ut=$.__webglTexture,ft=ce(R);if(R.depthTexture.format===Sl)Ht(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0,ft):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0);else if(R.depthTexture.format===El)Ht(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0,ft):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Ut(B){const R=a.get(B),lt=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){const $=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){const ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",ut)};$.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=$}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");const $=B.texture.mipmaps;$&&$.length>0?Et(R.__webglFramebuffer[0],B):Et(R.__webglFramebuffer,B)}else if(lt){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=r.createRenderbuffer(),Xt(R.__webglDepthbuffer[$],B,!1);else{const ut=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,ft)}}else{const $=B.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),Xt(R.__webglDepthbuffer,B,!1);else{const ut=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,ft)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function me(B,R,lt){const $=a.get(B);R!==void 0&&yt($.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),lt!==void 0&&Ut(B)}function Kt(B){const R=B.texture,lt=a.get(B),$=a.get(R);B.addEventListener("dispose",F);const ut=B.textures,ft=B.isWebGLCubeRenderTarget===!0,Pt=ut.length>1;if(Pt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=R.version,u.memory.textures++),ft){lt.__webglFramebuffer=[];for(let J=0;J<6;J++)if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer[J]=[];for(let wt=0;wt<R.mipmaps.length;wt++)lt.__webglFramebuffer[J][wt]=r.createFramebuffer()}else lt.__webglFramebuffer[J]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer=[];for(let J=0;J<R.mipmaps.length;J++)lt.__webglFramebuffer[J]=r.createFramebuffer()}else lt.__webglFramebuffer=r.createFramebuffer();if(Pt)for(let J=0,wt=ut.length;J<wt;J++){const Ot=a.get(ut[J]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=r.createTexture(),u.memory.textures++)}if(B.samples>0&&Ht(B)===!1){lt.__webglMultisampledFramebuffer=r.createFramebuffer(),lt.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let J=0;J<ut.length;J++){const wt=ut[J];lt.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,lt.__webglColorRenderbuffer[J]);const Ot=c.convert(wt.format,wt.colorSpace),Tt=c.convert(wt.type),Ct=A(wt.internalFormat,Ot,Tt,wt.colorSpace,B.isXRRenderTarget===!0),qt=ce(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,Ct,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,lt.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&(lt.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(lt.__webglDepthRenderbuffer,B,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ft){n.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),pt(r.TEXTURE_CUBE_MAP,R);for(let J=0;J<6;J++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)yt(lt.__webglFramebuffer[J][wt],B,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt);else yt(lt.__webglFramebuffer[J],B,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(R)&&_(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pt){for(let J=0,wt=ut.length;J<wt;J++){const Ot=ut[J],Tt=a.get(Ot);let Ct=r.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ct=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Ct,Tt.__webglTexture),pt(Ct,Ot),yt(lt.__webglFramebuffer,B,Ot,r.COLOR_ATTACHMENT0+J,Ct,0),b(Ot)&&_(Ct)}n.unbindTexture()}else{let J=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(J=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(J,$.__webglTexture),pt(J,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)yt(lt.__webglFramebuffer[wt],B,R,r.COLOR_ATTACHMENT0,J,wt);else yt(lt.__webglFramebuffer,B,R,r.COLOR_ATTACHMENT0,J,0);b(R)&&_(J),n.unbindTexture()}B.depthBuffer&&Ut(B)}function le(B){const R=B.textures;for(let lt=0,$=R.length;lt<$;lt++){const ut=R[lt];if(b(ut)){const ft=w(B),Pt=a.get(ut).__webglTexture;n.bindTexture(ft,Pt),_(ft),n.unbindTexture()}}}const X=[],re=[];function Qt(B){if(B.samples>0){if(Ht(B)===!1){const R=B.textures,lt=B.width,$=B.height;let ut=r.COLOR_BUFFER_BIT;const ft=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=a.get(B),J=R.length>1;if(J)for(let Ot=0;Ot<R.length;Ot++)n.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ot,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ot,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const wt=B.texture.mipmaps;wt&&wt.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ot=0;Ot<R.length;Ot++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ut|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ut|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const Tt=a.get(R[Ot]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Tt,0)}r.blitFramebuffer(0,0,lt,$,0,0,lt,$,ut,r.NEAREST),d===!0&&(X.length=0,re.length=0,X.push(r.COLOR_ATTACHMENT0+Ot),B.depthBuffer&&B.resolveDepthBuffer===!1&&(X.push(ft),re.push(ft),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,X))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let Ot=0;Ot<R.length;Ot++){n.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ot,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const Tt=a.get(R[Ot]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ot,r.TEXTURE_2D,Tt,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&d){const R=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function ce(B){return Math.min(o.maxSamples,B.samples)}function Ht(B){const R=a.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Se(B){const R=u.render.frame;g.get(B)!==R&&(g.set(B,R),B.update())}function Wt(B,R){const lt=B.colorSpace,$=B.format,ut=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||lt!==Jr&&lt!==us&&(Ue.getTransfer(lt)===Ve?($!==Ai||ut!==ea)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",lt)),R}function te(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(p.width=B.naturalWidth||B.width,p.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(p.width=B.displayWidth,p.height=B.displayHeight):(p.width=B.width,p.height=B.height),p}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.setTexture2D=at,this.setTexture2DArray=I,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=me,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ht}function GT(r,t){function n(a,o=us){let c;const u=Ue.getTransfer(o);if(a===ea)return r.UNSIGNED_BYTE;if(a===Up)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Lp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===v_)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===__)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===g_)return r.BYTE;if(a===x_)return r.SHORT;if(a===bl)return r.UNSIGNED_SHORT;if(a===Dp)return r.INT;if(a===ks)return r.UNSIGNED_INT;if(a===Bi)return r.FLOAT;if(a===Ji)return r.HALF_FLOAT;if(a===y_)return r.ALPHA;if(a===b_)return r.RGB;if(a===Ai)return r.RGBA;if(a===Sl)return r.DEPTH_COMPONENT;if(a===El)return r.DEPTH_STENCIL;if(a===Pu)return r.RED;if(a===Np)return r.RED_INTEGER;if(a===Pp)return r.RG;if(a===Op)return r.RG_INTEGER;if(a===zp)return r.RGBA_INTEGER;if(a===xu||a===vu||a===_u||a===yu)if(u===Ve)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===xu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===vu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===_u)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===yu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===xu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===vu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===_u)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===yu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Vd||a===kd||a===Xd||a===Wd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Vd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===kd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Xd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Wd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===qd||a===Yd||a===jd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===qd||a===Yd)return u===Ve?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===jd)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Zd||a===Kd||a===Qd||a===Jd||a===$d||a===tp||a===ep||a===np||a===ip||a===ap||a===sp||a===rp||a===op||a===lp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===Zd)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Kd)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Qd)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Jd)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===$d)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===tp)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===ep)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===np)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===ip)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===ap)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===sp)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===rp)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===op)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===lp)return u===Ve?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===cp||a===up||a===fp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===cp)return u===Ve?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===up)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===fp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===hp||a===dp||a===pp||a===mp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===hp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===dp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===pp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===mp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ml?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}const VT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class XT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new P_(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new hn({vertexShader:VT,fragmentShader:kT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ze(new js(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WT extends Ws{constructor(t,n){super();const a=this;let o=null,c=1,u=null,f="local-floor",d=1,p=null,g=null,x=null,v=null,y=null,M=null;const S=typeof XRWebGLBinding<"u",b=new XT,_={},w=n.getContextAttributes();let A=null,N=null;const O=[],L=[],F=new Bt;let V=null;const C=new pi;C.viewport=new Ye;const T=new pi;T.viewport=new Ye;const H=[C,T],Y=new oS;let K=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let vt=O[tt];return vt===void 0&&(vt=new hd,O[tt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(tt){let vt=O[tt];return vt===void 0&&(vt=new hd,O[tt]=vt),vt.getGripSpace()},this.getHand=function(tt){let vt=O[tt];return vt===void 0&&(vt=new hd,O[tt]=vt),vt.getHandSpace()};function at(tt){const vt=L.indexOf(tt.inputSource);if(vt===-1)return;const yt=O[vt];yt!==void 0&&(yt.update(tt.inputSource,tt.frame,p||u),yt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function I(){o.removeEventListener("select",at),o.removeEventListener("selectstart",at),o.removeEventListener("selectend",at),o.removeEventListener("squeeze",at),o.removeEventListener("squeezestart",at),o.removeEventListener("squeezeend",at),o.removeEventListener("end",I),o.removeEventListener("inputsourceschange",et);for(let tt=0;tt<O.length;tt++){const vt=L[tt];vt!==null&&(L[tt]=null,O[tt].disconnect(vt))}K=null,Q=null,b.reset();for(const tt in _)delete _[tt];t.setRenderTarget(A),y=null,v=null,x=null,o=null,N=null,Rt.stop(),a.isPresenting=!1,t.setPixelRatio(V),t.setSize(F.width,F.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){c=tt,a.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){f=tt,a.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(tt){p=tt},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return x===null&&S&&(x=new XRWebGLBinding(o,n)),x},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(tt){if(o=tt,o!==null){if(A=t.getRenderTarget(),o.addEventListener("select",at),o.addEventListener("selectstart",at),o.addEventListener("selectend",at),o.addEventListener("squeeze",at),o.addEventListener("squeezestart",at),o.addEventListener("squeezeend",at),o.addEventListener("end",I),o.addEventListener("inputsourceschange",et),w.xrCompatible!==!0&&await n.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(F),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Xt=null,Et=null;w.depth&&(Et=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,yt=w.stencil?El:Sl,Xt=w.stencil?Ml:ks);const Ut={colorFormat:n.RGBA8,depthFormat:Et,scaleFactor:c};x=this.getBinding(),v=x.createProjectionLayer(Ut),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),N=new Fi(v.textureWidth,v.textureHeight,{format:Ai,type:ea,depthTexture:new N_(v.textureWidth,v.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const yt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(o,n,yt),o.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new Fi(y.framebufferWidth,y.framebufferHeight,{format:Ai,type:ea,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),p=null,u=await o.requestReferenceSpace(f),Rt.setContext(o),Rt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function et(tt){for(let vt=0;vt<tt.removed.length;vt++){const yt=tt.removed[vt],Xt=L.indexOf(yt);Xt>=0&&(L[Xt]=null,O[Xt].disconnect(yt))}for(let vt=0;vt<tt.added.length;vt++){const yt=tt.added[vt];let Xt=L.indexOf(yt);if(Xt===-1){for(let Ut=0;Ut<O.length;Ut++)if(Ut>=L.length){L.push(yt),Xt=Ut;break}else if(L[Ut]===null){L[Ut]=yt,Xt=Ut;break}if(Xt===-1)break}const Et=O[Xt];Et&&Et.connect(yt)}}const Z=new k,st=new k;function U(tt,vt,yt){Z.setFromMatrixPosition(vt.matrixWorld),st.setFromMatrixPosition(yt.matrixWorld);const Xt=Z.distanceTo(st),Et=vt.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,me=Et[14]/(Et[10]-1),Kt=Et[14]/(Et[10]+1),le=(Et[9]+1)/Et[5],X=(Et[9]-1)/Et[5],re=(Et[8]-1)/Et[0],Qt=(Ut[8]+1)/Ut[0],ce=me*re,Ht=me*Qt,Se=Xt/(-re+Qt),Wt=Se*-re;if(vt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Wt),tt.translateZ(Se),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Et[10]===-1)tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const te=me+Se,B=Kt+Se,R=ce-Wt,lt=Ht+(Xt-Wt),$=le*Kt/B*te,ut=X*Kt/B*te;tt.projectionMatrix.makePerspective(R,lt,$,ut,te,B),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function W(tt,vt){vt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(vt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(o===null)return;let vt=tt.near,yt=tt.far;b.texture!==null&&(b.depthNear>0&&(vt=b.depthNear),b.depthFar>0&&(yt=b.depthFar)),Y.near=T.near=C.near=vt,Y.far=T.far=C.far=yt,(K!==Y.near||Q!==Y.far)&&(o.updateRenderState({depthNear:Y.near,depthFar:Y.far}),K=Y.near,Q=Y.far),Y.layers.mask=tt.layers.mask|6,C.layers.mask=Y.layers.mask&3,T.layers.mask=Y.layers.mask&5;const Xt=tt.parent,Et=Y.cameras;W(Y,Xt);for(let Ut=0;Ut<Et.length;Ut++)W(Et[Ut],Xt);Et.length===2?U(Y,C,T):Y.projectionMatrix.copy(C.projectionMatrix),pt(tt,Y,Xt)};function pt(tt,vt,yt){yt===null?tt.matrix.copy(vt.matrixWorld):(tt.matrix.copy(yt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(vt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Al*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(v===null&&y===null))return d},this.setFoveation=function(tt){d=tt,v!==null&&(v.fixedFoveation=tt),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=tt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(Y)},this.getCameraTexture=function(tt){return _[tt]};let dt=null;function Mt(tt,vt){if(g=vt.getViewerPose(p||u),M=vt,g!==null){const yt=g.views;y!==null&&(t.setRenderTargetFramebuffer(N,y.framebuffer),t.setRenderTarget(N));let Xt=!1;yt.length!==Y.cameras.length&&(Y.cameras.length=0,Xt=!0);for(let Kt=0;Kt<yt.length;Kt++){const le=yt[Kt];let X=null;if(y!==null)X=y.getViewport(le);else{const Qt=x.getViewSubImage(v,le);X=Qt.viewport,Kt===0&&(t.setRenderTargetTextures(N,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(N))}let re=H[Kt];re===void 0&&(re=new pi,re.layers.enable(Kt),re.viewport=new Ye,H[Kt]=re),re.matrix.fromArray(le.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(le.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(X.x,X.y,X.width,X.height),Kt===0&&(Y.matrix.copy(re.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Xt===!0&&Y.cameras.push(re)}const Et=o.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&S){x=a.getBinding();const Kt=x.getDepthInformation(yt[0]);Kt&&Kt.isValid&&Kt.texture&&b.init(Kt,o.renderState)}if(Et&&Et.includes("camera-access")&&S){t.state.unbindTexture(),x=a.getBinding();for(let Kt=0;Kt<yt.length;Kt++){const le=yt[Kt].camera;if(le){let X=_[le];X||(X=new P_,_[le]=X);const re=x.getCameraImage(le);X.sourceTexture=re}}}}for(let yt=0;yt<O.length;yt++){const Xt=L[yt],Et=O[yt];Xt!==null&&Et!==void 0&&Et.update(Xt,vt,p||u)}dt&&dt(tt,vt),vt.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:vt}),M=null}const Rt=new G_;Rt.setAnimationLoop(Mt),this.setAnimationLoop=function(tt){dt=tt},this.dispose=function(){}}}const zs=new Ri,qT=new Ie;function YT(r,t){function n(b,_){b.matrixAutoUpdate===!0&&b.updateMatrix(),_.value.copy(b.matrix)}function a(b,_){_.color.getRGB(b.fogColor.value,R_(r)),_.isFog?(b.fogNear.value=_.near,b.fogFar.value=_.far):_.isFogExp2&&(b.fogDensity.value=_.density)}function o(b,_,w,A,N){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(b,_):_.isMeshToonMaterial?(c(b,_),x(b,_)):_.isMeshPhongMaterial?(c(b,_),g(b,_)):_.isMeshStandardMaterial?(c(b,_),v(b,_),_.isMeshPhysicalMaterial&&y(b,_,N)):_.isMeshMatcapMaterial?(c(b,_),M(b,_)):_.isMeshDepthMaterial?c(b,_):_.isMeshDistanceMaterial?(c(b,_),S(b,_)):_.isMeshNormalMaterial?c(b,_):_.isLineBasicMaterial?(u(b,_),_.isLineDashedMaterial&&f(b,_)):_.isPointsMaterial?d(b,_,w,A):_.isSpriteMaterial?p(b,_):_.isShadowMaterial?(b.color.value.copy(_.color),b.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(b,_){b.opacity.value=_.opacity,_.color&&b.diffuse.value.copy(_.color),_.emissive&&b.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(b.map.value=_.map,n(_.map,b.mapTransform)),_.alphaMap&&(b.alphaMap.value=_.alphaMap,n(_.alphaMap,b.alphaMapTransform)),_.bumpMap&&(b.bumpMap.value=_.bumpMap,n(_.bumpMap,b.bumpMapTransform),b.bumpScale.value=_.bumpScale,_.side===Zn&&(b.bumpScale.value*=-1)),_.normalMap&&(b.normalMap.value=_.normalMap,n(_.normalMap,b.normalMapTransform),b.normalScale.value.copy(_.normalScale),_.side===Zn&&b.normalScale.value.negate()),_.displacementMap&&(b.displacementMap.value=_.displacementMap,n(_.displacementMap,b.displacementMapTransform),b.displacementScale.value=_.displacementScale,b.displacementBias.value=_.displacementBias),_.emissiveMap&&(b.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,b.emissiveMapTransform)),_.specularMap&&(b.specularMap.value=_.specularMap,n(_.specularMap,b.specularMapTransform)),_.alphaTest>0&&(b.alphaTest.value=_.alphaTest);const w=t.get(_),A=w.envMap,N=w.envMapRotation;A&&(b.envMap.value=A,zs.copy(N),zs.x*=-1,zs.y*=-1,zs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),b.envMapRotation.value.setFromMatrix4(qT.makeRotationFromEuler(zs)),b.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=_.reflectivity,b.ior.value=_.ior,b.refractionRatio.value=_.refractionRatio),_.lightMap&&(b.lightMap.value=_.lightMap,b.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,b.lightMapTransform)),_.aoMap&&(b.aoMap.value=_.aoMap,b.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,b.aoMapTransform))}function u(b,_){b.diffuse.value.copy(_.color),b.opacity.value=_.opacity,_.map&&(b.map.value=_.map,n(_.map,b.mapTransform))}function f(b,_){b.dashSize.value=_.dashSize,b.totalSize.value=_.dashSize+_.gapSize,b.scale.value=_.scale}function d(b,_,w,A){b.diffuse.value.copy(_.color),b.opacity.value=_.opacity,b.size.value=_.size*w,b.scale.value=A*.5,_.map&&(b.map.value=_.map,n(_.map,b.uvTransform)),_.alphaMap&&(b.alphaMap.value=_.alphaMap,n(_.alphaMap,b.alphaMapTransform)),_.alphaTest>0&&(b.alphaTest.value=_.alphaTest)}function p(b,_){b.diffuse.value.copy(_.color),b.opacity.value=_.opacity,b.rotation.value=_.rotation,_.map&&(b.map.value=_.map,n(_.map,b.mapTransform)),_.alphaMap&&(b.alphaMap.value=_.alphaMap,n(_.alphaMap,b.alphaMapTransform)),_.alphaTest>0&&(b.alphaTest.value=_.alphaTest)}function g(b,_){b.specular.value.copy(_.specular),b.shininess.value=Math.max(_.shininess,1e-4)}function x(b,_){_.gradientMap&&(b.gradientMap.value=_.gradientMap)}function v(b,_){b.metalness.value=_.metalness,_.metalnessMap&&(b.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,b.metalnessMapTransform)),b.roughness.value=_.roughness,_.roughnessMap&&(b.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,b.roughnessMapTransform)),_.envMap&&(b.envMapIntensity.value=_.envMapIntensity)}function y(b,_,w){b.ior.value=_.ior,_.sheen>0&&(b.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),b.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(b.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,b.sheenColorMapTransform)),_.sheenRoughnessMap&&(b.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,b.sheenRoughnessMapTransform))),_.clearcoat>0&&(b.clearcoat.value=_.clearcoat,b.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(b.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,b.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(b.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Zn&&b.clearcoatNormalScale.value.negate())),_.dispersion>0&&(b.dispersion.value=_.dispersion),_.iridescence>0&&(b.iridescence.value=_.iridescence,b.iridescenceIOR.value=_.iridescenceIOR,b.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(b.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,b.iridescenceMapTransform)),_.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),_.transmission>0&&(b.transmission.value=_.transmission,b.transmissionSamplerMap.value=w.texture,b.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(b.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,b.transmissionMapTransform)),b.thickness.value=_.thickness,_.thicknessMap&&(b.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=_.attenuationDistance,b.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(b.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(b.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=_.specularIntensity,b.specularColor.value.copy(_.specularColor),_.specularColorMap&&(b.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,b.specularColorMapTransform)),_.specularIntensityMap&&(b.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,_){_.matcap&&(b.matcap.value=_.matcap)}function S(b,_){const w=t.get(_).light;b.referencePosition.value.setFromMatrixPosition(w.matrixWorld),b.nearDistance.value=w.shadow.camera.near,b.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function jT(r,t,n,a){let o={},c={},u=[];const f=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function d(w,A){const N=A.program;a.uniformBlockBinding(w,N)}function p(w,A){let N=o[w.id];N===void 0&&(M(w),N=g(w),o[w.id]=N,w.addEventListener("dispose",b));const O=A.program;a.updateUBOMapping(w,O);const L=t.render.frame;c[w.id]!==L&&(v(w),c[w.id]=L)}function g(w){const A=x();w.__bindingPointIndex=A;const N=r.createBuffer(),O=w.__size,L=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,O,L),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,A,N),N}function x(){for(let w=0;w<f;w++)if(u.indexOf(w)===-1)return u.push(w),w;return sn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(w){const A=o[w.id],N=w.uniforms,O=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let L=0,F=N.length;L<F;L++){const V=Array.isArray(N[L])?N[L]:[N[L]];for(let C=0,T=V.length;C<T;C++){const H=V[C];if(y(H,L,C,O)===!0){const Y=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let Q=0;for(let at=0;at<K.length;at++){const I=K[at],et=S(I);typeof I=="number"||typeof I=="boolean"?(H.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,Y+Q,H.__data)):I.isMatrix3?(H.__data[0]=I.elements[0],H.__data[1]=I.elements[1],H.__data[2]=I.elements[2],H.__data[3]=0,H.__data[4]=I.elements[3],H.__data[5]=I.elements[4],H.__data[6]=I.elements[5],H.__data[7]=0,H.__data[8]=I.elements[6],H.__data[9]=I.elements[7],H.__data[10]=I.elements[8],H.__data[11]=0):(I.toArray(H.__data,Q),Q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Y,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(w,A,N,O){const L=w.value,F=A+"_"+N;if(O[F]===void 0)return typeof L=="number"||typeof L=="boolean"?O[F]=L:O[F]=L.clone(),!0;{const V=O[F];if(typeof L=="number"||typeof L=="boolean"){if(V!==L)return O[F]=L,!0}else if(V.equals(L)===!1)return V.copy(L),!0}return!1}function M(w){const A=w.uniforms;let N=0;const O=16;for(let F=0,V=A.length;F<V;F++){const C=Array.isArray(A[F])?A[F]:[A[F]];for(let T=0,H=C.length;T<H;T++){const Y=C[T],K=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,at=K.length;Q<at;Q++){const I=K[Q],et=S(I),Z=N%O,st=Z%et.boundary,U=Z+st;N+=st,U!==0&&O-U<et.storage&&(N+=O-U),Y.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=N,N+=et.storage}}}const L=N%O;return L>0&&(N+=O-L),w.__size=N,w.__cache={},this}function S(w){const A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pe("WebGLRenderer: Unsupported uniform value type.",w),A}function b(w){const A=w.target;A.removeEventListener("dispose",b);const N=u.indexOf(A.__bindingPointIndex);u.splice(N,1),r.deleteBuffer(o[A.id]),delete o[A.id],delete c[A.id]}function _(){for(const w in o)r.deleteBuffer(o[w]);u=[],o={},c={}}return{bind:d,update:p,dispose:_}}const ZT=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ta=null;function KT(){return Ta===null&&(Ta=new Rl(ZT,32,32,Pp,Ji),Ta.minFilter=ni,Ta.magFilter=ni,Ta.wrapS=Ra,Ta.wrapT=Ra,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}class QT{constructor(t={}){const{canvas:n=Wb(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let y;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=a.getContextAttributes().alpha}else y=u;const M=new Set([zp,Op,Np]),S=new Set([ea,ks,bl,Ml,Up,Lp]),b=new Uint32Array(4),_=new Int32Array(4);let w=null,A=null;const N=[],O=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let F=!1;this._outputColorSpace=Yn;let V=0,C=0,T=null,H=-1,Y=null;const K=new Ye,Q=new Ye;let at=null;const I=new ge(0);let et=0,Z=n.width,st=n.height,U=1,W=null,pt=null;const dt=new Ye(0,0,Z,st),Mt=new Ye(0,0,Z,st);let Rt=!1;const tt=new Xp;let vt=!1,yt=!1;const Xt=new Ie,Et=new k,Ut=new Ye,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function le(){return T===null?U:1}let X=a;function re(P,it){return n.getContext(P,it)}try{const P={alpha:!0,depth:o,stencil:c,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${wp}`),n.addEventListener("webglcontextlost",Dt,!1),n.addEventListener("webglcontextrestored",At,!1),n.addEventListener("webglcontextcreationerror",jt,!1),X===null){const it="webgl2";if(X=re(it,P),X===null)throw re(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let Qt,ce,Ht,Se,Wt,te,B,R,lt,$,ut,ft,Pt,J,wt,Ot,Tt,Ct,qt,ie,Vt,ue,q,Ft;function zt(){Qt=new s2(X),Qt.init(),ue=new GT(X,Qt),ce=new KE(X,Qt,t,ue),Ht=new FT(X,Qt),ce.reversedDepthBuffer&&v&&Ht.buffers.depth.setReversed(!0),Se=new l2(X),Wt=new AT,te=new HT(X,Qt,Ht,Wt,ce,ue,Se),B=new JE(L),R=new a2(L),lt=new hS(X),q=new jE(X,lt),$=new r2(X,lt,Se,q),ut=new u2(X,$,lt,Se),qt=new c2(X,ce,te),Ot=new QE(Wt),ft=new TT(L,B,R,Qt,ce,q,Ot),Pt=new YT(L,Wt),J=new RT,wt=new PT(Qt),Ct=new YE(L,B,R,Ht,ut,y,d),Tt=new IT(L,ut,ce),Ft=new jT(X,Se,ce,Ht),ie=new ZE(X,Qt,Se),Vt=new o2(X,Qt,Se),Se.programs=ft.programs,L.capabilities=ce,L.extensions=Qt,L.properties=Wt,L.renderLists=J,L.shadowMap=Tt,L.state=Ht,L.info=Se}zt();const Nt=new WT(L,X);this.xr=Nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=Qt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Qt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(Z,st,!1))},this.getSize=function(P){return P.set(Z,st)},this.setSize=function(P,it,gt=!0){if(Nt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=P,st=it,n.width=Math.floor(P*U),n.height=Math.floor(it*U),gt===!0&&(n.style.width=P+"px",n.style.height=it+"px"),this.setViewport(0,0,P,it)},this.getDrawingBufferSize=function(P){return P.set(Z*U,st*U).floor()},this.setDrawingBufferSize=function(P,it,gt){Z=P,st=it,U=gt,n.width=Math.floor(P*gt),n.height=Math.floor(it*gt),this.setViewport(0,0,P,it)},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(dt)},this.setViewport=function(P,it,gt,xt){P.isVector4?dt.set(P.x,P.y,P.z,P.w):dt.set(P,it,gt,xt),Ht.viewport(K.copy(dt).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(Mt)},this.setScissor=function(P,it,gt,xt){P.isVector4?Mt.set(P.x,P.y,P.z,P.w):Mt.set(P,it,gt,xt),Ht.scissor(Q.copy(Mt).multiplyScalar(U).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(P){Ht.setScissorTest(Rt=P)},this.setOpaqueSort=function(P){W=P},this.setTransparentSort=function(P){pt=P},this.getClearColor=function(P){return P.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(P=!0,it=!0,gt=!0){let xt=0;if(P){let rt=!1;if(T!==null){const Lt=T.texture.format;rt=M.has(Lt)}if(rt){const Lt=T.texture.type,It=S.has(Lt),Yt=Ct.getClearColor(),kt=Ct.getClearAlpha(),ee=Yt.r,ae=Yt.g,Jt=Yt.b;It?(b[0]=ee,b[1]=ae,b[2]=Jt,b[3]=kt,X.clearBufferuiv(X.COLOR,0,b)):(_[0]=ee,_[1]=ae,_[2]=Jt,_[3]=kt,X.clearBufferiv(X.COLOR,0,_))}else xt|=X.COLOR_BUFFER_BIT}it&&(xt|=X.DEPTH_BUFFER_BIT),gt&&(xt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Dt,!1),n.removeEventListener("webglcontextrestored",At,!1),n.removeEventListener("webglcontextcreationerror",jt,!1),Ct.dispose(),J.dispose(),wt.dispose(),Wt.dispose(),B.dispose(),R.dispose(),ut.dispose(),q.dispose(),Ft.dispose(),ft.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Un),Nt.removeEventListener("sessionend",ia),Ci.stop()};function Dt(P){P.preventDefault(),Vx("WebGLRenderer: Context Lost."),F=!0}function At(){Vx("WebGLRenderer: Context Restored."),F=!1;const P=Se.autoReset,it=Tt.enabled,gt=Tt.autoUpdate,xt=Tt.needsUpdate,rt=Tt.type;zt(),Se.autoReset=P,Tt.enabled=it,Tt.autoUpdate=gt,Tt.needsUpdate=xt,Tt.type=rt}function jt(P){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){const it=P.target;it.removeEventListener("dispose",fe),Be(it)}function Be(P){Ne(P),Wt.remove(P)}function Ne(P){const it=Wt.get(P).programs;it!==void 0&&(it.forEach(function(gt){ft.releaseProgram(gt)}),P.isShaderMaterial&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,it,gt,xt,rt,Lt){it===null&&(it=me);const It=rt.isMesh&&rt.matrixWorld.determinant()<0,Yt=La(P,it,gt,xt,rt);Ht.setMaterial(xt,It);let kt=gt.index,ee=1;if(xt.wireframe===!0){if(kt=$.getWireframeAttribute(gt),kt===void 0)return;ee=2}const ae=gt.drawRange,Jt=gt.attributes.position;let Ee=ae.start*ee,Pe=(ae.start+ae.count)*ee;Lt!==null&&(Ee=Math.max(Ee,Lt.start*ee),Pe=Math.min(Pe,(Lt.start+Lt.count)*ee)),kt!==null?(Ee=Math.max(Ee,0),Pe=Math.min(Pe,kt.count)):Jt!=null&&(Ee=Math.max(Ee,0),Pe=Math.min(Pe,Jt.count));const Ce=Pe-Ee;if(Ce<0||Ce===1/0)return;q.setup(rt,xt,Yt,gt,kt);let Je,Fe=ie;if(kt!==null&&(Je=lt.get(kt),Fe=Vt,Fe.setIndex(Je)),rt.isMesh)xt.wireframe===!0?(Ht.setLineWidth(xt.wireframeLinewidth*le()),Fe.setMode(X.LINES)):Fe.setMode(X.TRIANGLES);else if(rt.isLine){let ne=xt.linewidth;ne===void 0&&(ne=1),Ht.setLineWidth(ne*le()),rt.isLineSegments?Fe.setMode(X.LINES):rt.isLineLoop?Fe.setMode(X.LINE_LOOP):Fe.setMode(X.LINE_STRIP)}else rt.isPoints?Fe.setMode(X.POINTS):rt.isSprite&&Fe.setMode(X.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)Tl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const ne=rt._multiDrawStarts,Ke=rt._multiDrawCounts,Ae=rt._multiDrawCount,Gn=kt?lt.get(kt).bytesPerElement:1,_n=Wt.get(xt).currentProgram.getUniforms();for(let Ln=0;Ln<Ae;Ln++)_n.setValue(X,"_gl_DrawID",Ln),Fe.render(ne[Ln]/Gn,Ke[Ln])}else if(rt.isInstancedMesh)Fe.renderInstances(Ee,Ce,rt.count);else if(gt.isInstancedBufferGeometry){const ne=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Ke=Math.min(gt.instanceCount,ne);Fe.renderInstances(Ee,Ce,Ke)}else Fe.render(Ee,Ce)};function gi(P,it,gt){P.transparent===!0&&P.side===Ti&&P.forceSinglePass===!1?(P.side=Zn,P.needsUpdate=!0,Di(P,it,gt),P.side=ds,P.needsUpdate=!0,Di(P,it,gt),P.side=Ti):Di(P,it,gt)}this.compile=function(P,it,gt=null){gt===null&&(gt=P),A=wt.get(gt),A.init(it),O.push(A),gt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),P!==gt&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),A.setupLights();const xt=new Set;return P.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let It=0;It<Lt.length;It++){const Yt=Lt[It];gi(Yt,gt,rt),xt.add(Yt)}else gi(Lt,gt,rt),xt.add(Lt)}),A=O.pop(),xt},this.compileAsync=function(P,it,gt=null){const xt=this.compile(P,it,gt);return new Promise(rt=>{function Lt(){if(xt.forEach(function(It){Wt.get(It).currentProgram.isReady()&&xt.delete(It)}),xt.size===0){rt(P);return}setTimeout(Lt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let pn=null;function Tn(P){pn&&pn(P)}function Un(){Ci.stop()}function ia(){Ci.start()}const Ci=new G_;Ci.setAnimationLoop(Tn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(P){pn=P,Nt.setAnimationLoop(P),P===null?Ci.stop():Ci.start()},Nt.addEventListener("sessionstart",Un),Nt.addEventListener("sessionend",ia),this.render=function(P,it){if(it!==void 0&&it.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(it),it=Nt.getCamera()),P.isScene===!0&&P.onBeforeRender(L,P,it,T),A=wt.get(P,O.length),A.init(it),O.push(A),Xt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),tt.setFromProjectionMatrix(Xt,Ki,it.reversedDepth),yt=this.localClippingEnabled,vt=Ot.init(this.clippingPlanes,yt),w=J.get(P,N.length),w.init(),N.push(w),Nt.enabled===!0&&Nt.isPresenting===!0){const Lt=L.xr.getDepthSensingMesh();Lt!==null&&oo(Lt,it,-1/0,L.sortObjects)}oo(P,it,0,L.sortObjects),w.finish(),L.sortObjects===!0&&w.sort(W,pt),Kt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Kt&&Ct.addToRenderList(w,P),this.info.render.frame++,vt===!0&&Ot.beginShadows();const gt=A.state.shadowsArray;Tt.render(gt,P,it),vt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const xt=w.opaque,rt=w.transmissive;if(A.setupLights(),it.isArrayCamera){const Lt=it.cameras;if(rt.length>0)for(let It=0,Yt=Lt.length;It<Yt;It++){const kt=Lt[It];lo(xt,rt,P,kt)}Kt&&Ct.render(P);for(let It=0,Yt=Lt.length;It<Yt;It++){const kt=Lt[It];Ll(w,P,kt,kt.viewport)}}else rt.length>0&&lo(xt,rt,P,it),Kt&&Ct.render(P),Ll(w,P,it);T!==null&&C===0&&(te.updateMultisampleRenderTarget(T),te.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(L,P,it),q.resetDefaultState(),H=-1,Y=null,O.pop(),O.length>0?(A=O[O.length-1],vt===!0&&Ot.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,N.pop(),N.length>0?w=N[N.length-1]:w=null};function oo(P,it,gt,xt){if(P.visible===!1)return;if(P.layers.test(it.layers)){if(P.isGroup)gt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(it);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||tt.intersectsSprite(P)){xt&&Ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Xt);const It=ut.update(P),Yt=P.material;Yt.visible&&w.push(P,It,Yt,gt,Ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||tt.intersectsObject(P))){const It=ut.update(P),Yt=P.material;if(xt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ut.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ut.copy(It.boundingSphere.center)),Ut.applyMatrix4(P.matrixWorld).applyMatrix4(Xt)),Array.isArray(Yt)){const kt=It.groups;for(let ee=0,ae=kt.length;ee<ae;ee++){const Jt=kt[ee],Ee=Yt[Jt.materialIndex];Ee&&Ee.visible&&w.push(P,It,Ee,gt,Ut.z,Jt)}}else Yt.visible&&w.push(P,It,Yt,gt,Ut.z,null)}}const Lt=P.children;for(let It=0,Yt=Lt.length;It<Yt;It++)oo(Lt[It],it,gt,xt)}function Ll(P,it,gt,xt){const{opaque:rt,transmissive:Lt,transparent:It}=P;A.setupLightsView(gt),vt===!0&&Ot.setGlobalState(L.clippingPlanes,gt),xt&&Ht.viewport(K.copy(xt)),rt.length>0&&Gi(rt,it,gt),Lt.length>0&&Gi(Lt,it,gt),It.length>0&&Gi(It,it,gt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function lo(P,it,gt,xt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;A.state.transmissionRenderTarget[xt.id]===void 0&&(A.state.transmissionRenderTarget[xt.id]=new Fi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Ji:ea,minFilter:Vs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Lt=A.state.transmissionRenderTarget[xt.id],It=xt.viewport||K;Lt.setSize(It.z*L.transmissionResolutionScale,It.w*L.transmissionResolutionScale);const Yt=L.getRenderTarget(),kt=L.getActiveCubeFace(),ee=L.getActiveMipmapLevel();L.setRenderTarget(Lt),L.getClearColor(I),et=L.getClearAlpha(),et<1&&L.setClearColor(16777215,.5),L.clear(),Kt&&Ct.render(gt);const ae=L.toneMapping;L.toneMapping=hs;const Jt=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),A.setupLightsView(xt),vt===!0&&Ot.setGlobalState(L.clippingPlanes,xt),Gi(P,gt,xt),te.updateMultisampleRenderTarget(Lt),te.updateRenderTargetMipmap(Lt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Pe=0,Ce=it.length;Pe<Ce;Pe++){const Je=it[Pe],{object:Fe,geometry:ne,material:Ke,group:Ae}=Je;if(Ke.side===Ti&&Fe.layers.test(xt.layers)){const Gn=Ke.side;Ke.side=Zn,Ke.needsUpdate=!0,Zs(Fe,gt,xt,ne,Ke,Ae),Ke.side=Gn,Ke.needsUpdate=!0,Ee=!0}}Ee===!0&&(te.updateMultisampleRenderTarget(Lt),te.updateRenderTargetMipmap(Lt))}L.setRenderTarget(Yt,kt,ee),L.setClearColor(I,et),Jt!==void 0&&(xt.viewport=Jt),L.toneMapping=ae}function Gi(P,it,gt){const xt=it.isScene===!0?it.overrideMaterial:null;for(let rt=0,Lt=P.length;rt<Lt;rt++){const It=P[rt],{object:Yt,geometry:kt,group:ee}=It;let ae=It.material;ae.allowOverride===!0&&xt!==null&&(ae=xt),Yt.layers.test(gt.layers)&&Zs(Yt,it,gt,kt,ae,ee)}}function Zs(P,it,gt,xt,rt,Lt){P.onBeforeRender(L,it,gt,xt,rt,Lt),P.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(L,it,gt,xt,P,Lt),rt.transparent===!0&&rt.side===Ti&&rt.forceSinglePass===!1?(rt.side=Zn,rt.needsUpdate=!0,L.renderBufferDirect(gt,it,xt,rt,P,Lt),rt.side=ds,rt.needsUpdate=!0,L.renderBufferDirect(gt,it,xt,rt,P,Lt),rt.side=Ti):L.renderBufferDirect(gt,it,xt,rt,P,Lt),P.onAfterRender(L,it,gt,xt,rt,Lt)}function Di(P,it,gt){it.isScene!==!0&&(it=me);const xt=Wt.get(P),rt=A.state.lights,Lt=A.state.shadowsArray,It=rt.state.version,Yt=ft.getParameters(P,rt.state,Lt,it,gt),kt=ft.getProgramCacheKey(Yt);let ee=xt.programs;xt.environment=P.isMeshStandardMaterial?it.environment:null,xt.fog=it.fog,xt.envMap=(P.isMeshStandardMaterial?R:B).get(P.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&P.envMap===null?it.environmentRotation:P.envMapRotation,ee===void 0&&(P.addEventListener("dispose",fe),ee=new Map,xt.programs=ee);let ae=ee.get(kt);if(ae!==void 0){if(xt.currentProgram===ae&&xt.lightsStateVersion===It)return Ua(P,Yt),ae}else Yt.uniforms=ft.getUniforms(P),P.onBeforeCompile(Yt,L),ae=ft.acquireProgram(Yt,kt),ee.set(kt,ae),xt.uniforms=Yt.uniforms;const Jt=xt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Jt.clippingPlanes=Ot.uniform),Ua(P,Yt),xt.needsLights=Nl(P),xt.lightsStateVersion=It,xt.needsLights&&(Jt.ambientLightColor.value=rt.state.ambient,Jt.lightProbe.value=rt.state.probe,Jt.directionalLights.value=rt.state.directional,Jt.directionalLightShadows.value=rt.state.directionalShadow,Jt.spotLights.value=rt.state.spot,Jt.spotLightShadows.value=rt.state.spotShadow,Jt.rectAreaLights.value=rt.state.rectArea,Jt.ltc_1.value=rt.state.rectAreaLTC1,Jt.ltc_2.value=rt.state.rectAreaLTC2,Jt.pointLights.value=rt.state.point,Jt.pointLightShadows.value=rt.state.pointShadow,Jt.hemisphereLights.value=rt.state.hemi,Jt.directionalShadowMap.value=rt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Jt.spotShadowMap.value=rt.state.spotShadowMap,Jt.spotLightMatrix.value=rt.state.spotLightMatrix,Jt.spotLightMap.value=rt.state.spotLightMap,Jt.pointShadowMap.value=rt.state.pointShadowMap,Jt.pointShadowMatrix.value=rt.state.pointShadowMatrix),xt.currentProgram=ae,xt.uniformsList=null,ae}function aa(P){if(P.uniformsList===null){const it=P.currentProgram.getUniforms();P.uniformsList=bu.seqWithValue(it.seq,P.uniforms)}return P.uniformsList}function Ua(P,it){const gt=Wt.get(P);gt.outputColorSpace=it.outputColorSpace,gt.batching=it.batching,gt.batchingColor=it.batchingColor,gt.instancing=it.instancing,gt.instancingColor=it.instancingColor,gt.instancingMorph=it.instancingMorph,gt.skinning=it.skinning,gt.morphTargets=it.morphTargets,gt.morphNormals=it.morphNormals,gt.morphColors=it.morphColors,gt.morphTargetsCount=it.morphTargetsCount,gt.numClippingPlanes=it.numClippingPlanes,gt.numIntersection=it.numClipIntersection,gt.vertexAlphas=it.vertexAlphas,gt.vertexTangents=it.vertexTangents,gt.toneMapping=it.toneMapping}function La(P,it,gt,xt,rt){it.isScene!==!0&&(it=me),te.resetTextureUnits();const Lt=it.fog,It=xt.isMeshStandardMaterial?it.environment:null,Yt=T===null?L.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Jr,kt=(xt.isMeshStandardMaterial?R:B).get(xt.envMap||It),ee=xt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ae=!!gt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),Jt=!!gt.morphAttributes.position,Ee=!!gt.morphAttributes.normal,Pe=!!gt.morphAttributes.color;let Ce=hs;xt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ce=L.toneMapping);const Je=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Fe=Je!==void 0?Je.length:0,ne=Wt.get(xt),Ke=A.state.lights;if(vt===!0&&(yt===!0||P!==Y)){const An=P===Y&&xt.id===H;Ot.setState(xt,P,An)}let Ae=!1;xt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ke.state.version||ne.outputColorSpace!==Yt||rt.isBatchedMesh&&ne.batching===!1||!rt.isBatchedMesh&&ne.batching===!0||rt.isBatchedMesh&&ne.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&ne.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&ne.instancing===!1||!rt.isInstancedMesh&&ne.instancing===!0||rt.isSkinnedMesh&&ne.skinning===!1||!rt.isSkinnedMesh&&ne.skinning===!0||rt.isInstancedMesh&&ne.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ne.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ne.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ne.instancingMorph===!1&&rt.morphTexture!==null||ne.envMap!==kt||xt.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ot.numPlanes||ne.numIntersection!==Ot.numIntersection)||ne.vertexAlphas!==ee||ne.vertexTangents!==ae||ne.morphTargets!==Jt||ne.morphNormals!==Ee||ne.morphColors!==Pe||ne.toneMapping!==Ce||ne.morphTargetsCount!==Fe)&&(Ae=!0):(Ae=!0,ne.__version=xt.version);let Gn=ne.currentProgram;Ae===!0&&(Gn=Di(xt,it,rt));let _n=!1,Ln=!1,Pa=!1;const je=Gn.getUniforms(),rn=ne.uniforms;if(Ht.useProgram(Gn.program)&&(_n=!0,Ln=!0,Pa=!0),xt.id!==H&&(H=xt.id,Ln=!0),_n||Y!==P){Ht.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),je.setValue(X,"projectionMatrix",P.projectionMatrix),je.setValue(X,"viewMatrix",P.matrixWorldInverse);const on=je.map.cameraPosition;on!==void 0&&on.setValue(X,Et.setFromMatrixPosition(P.matrixWorld)),ce.logarithmicDepthBuffer&&je.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&je.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,Ln=!0,Pa=!0)}if(rt.isSkinnedMesh){je.setOptional(X,rt,"bindMatrix"),je.setOptional(X,rt,"bindMatrixInverse");const An=rt.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),je.setValue(X,"boneTexture",An.boneTexture,te))}rt.isBatchedMesh&&(je.setOptional(X,rt,"batchingTexture"),je.setValue(X,"batchingTexture",rt._matricesTexture,te),je.setOptional(X,rt,"batchingIdTexture"),je.setValue(X,"batchingIdTexture",rt._indirectTexture,te),je.setOptional(X,rt,"batchingColorTexture"),rt._colorsTexture!==null&&je.setValue(X,"batchingColorTexture",rt._colorsTexture,te));const Vn=gt.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&qt.update(rt,gt,Gn),(Ln||ne.receiveShadow!==rt.receiveShadow)&&(ne.receiveShadow=rt.receiveShadow,je.setValue(X,"receiveShadow",rt.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(rn.envMap.value=kt,rn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&it.environment!==null&&(rn.envMapIntensity.value=it.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=KT()),Ln&&(je.setValue(X,"toneMappingExposure",L.toneMappingExposure),ne.needsLights&&mn(rn,Pa),Lt&&xt.fog===!0&&Pt.refreshFogUniforms(rn,Lt),Pt.refreshMaterialUniforms(rn,xt,U,st,A.state.transmissionRenderTarget[P.id]),bu.upload(X,aa(ne),rn,te)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(bu.upload(X,aa(ne),rn,te),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&je.setValue(X,"center",rt.center),je.setValue(X,"modelViewMatrix",rt.modelViewMatrix),je.setValue(X,"normalMatrix",rt.normalMatrix),je.setValue(X,"modelMatrix",rt.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){const An=xt.uniformsGroups;for(let on=0,co=An.length;on<co;on++){const Vi=An[on];Ft.update(Vi,Gn),Ft.bind(Vi,Gn)}}return Gn}function mn(P,it){P.ambientLightColor.needsUpdate=it,P.lightProbe.needsUpdate=it,P.directionalLights.needsUpdate=it,P.directionalLightShadows.needsUpdate=it,P.pointLights.needsUpdate=it,P.pointLightShadows.needsUpdate=it,P.spotLights.needsUpdate=it,P.spotLightShadows.needsUpdate=it,P.rectAreaLights.needsUpdate=it,P.hemisphereLights.needsUpdate=it}function Nl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,it,gt){const xt=Wt.get(P);xt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),Wt.get(P.texture).__webglTexture=it,Wt.get(P.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:gt,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,it){const gt=Wt.get(P);gt.__webglFramebuffer=it,gt.__useDefaultFramebuffer=it===void 0};const Pl=X.createFramebuffer();this.setRenderTarget=function(P,it=0,gt=0){T=P,V=it,C=gt;let xt=!0,rt=null,Lt=!1,It=!1;if(P){const kt=Wt.get(P);if(kt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(X.FRAMEBUFFER,null),xt=!1;else if(kt.__webglFramebuffer===void 0)te.setupRenderTarget(P);else if(kt.__hasExternalTextures)te.rebindTextures(P,Wt.get(P.texture).__webglTexture,Wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Jt=P.depthTexture;if(kt.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(P.width!==Jt.image.width||P.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(P)}}const ee=P.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(It=!0);const ae=Wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ae[it])?rt=ae[it][gt]:rt=ae[it],Lt=!0):P.samples>0&&te.useMultisampledRTT(P)===!1?rt=Wt.get(P).__webglMultisampledFramebuffer:Array.isArray(ae)?rt=ae[gt]:rt=ae,K.copy(P.viewport),Q.copy(P.scissor),at=P.scissorTest}else K.copy(dt).multiplyScalar(U).floor(),Q.copy(Mt).multiplyScalar(U).floor(),at=Rt;if(gt!==0&&(rt=Pl),Ht.bindFramebuffer(X.FRAMEBUFFER,rt)&&xt&&Ht.drawBuffers(P,rt),Ht.viewport(K),Ht.scissor(Q),Ht.setScissorTest(at),Lt){const kt=Wt.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt.__webglTexture,gt)}else if(It){const kt=it;for(let ee=0;ee<P.textures.length;ee++){const ae=Wt.get(P.textures[ee]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ee,ae.__webglTexture,gt,kt)}}else if(P!==null&&gt!==0){const kt=Wt.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,gt)}H=-1},this.readRenderTargetPixels=function(P,it,gt,xt,rt,Lt,It,Yt=0){if(!(P&&P.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){Ht.bindFramebuffer(X.FRAMEBUFFER,kt);try{const ee=P.textures[Yt],ae=ee.format,Jt=ee.type;if(!ce.textureFormatReadable(ae)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Jt)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=P.width-xt&&gt>=0&&gt<=P.height-rt&&(P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Yt),X.readPixels(it,gt,xt,rt,ue.convert(ae),ue.convert(Jt),Lt))}finally{const ee=T!==null?Wt.get(T).__webglFramebuffer:null;Ht.bindFramebuffer(X.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(P,it,gt,xt,rt,Lt,It,Yt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(it>=0&&it<=P.width-xt&&gt>=0&&gt<=P.height-rt){Ht.bindFramebuffer(X.FRAMEBUFFER,kt);const ee=P.textures[Yt],ae=ee.format,Jt=ee.type;if(!ce.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.bufferData(X.PIXEL_PACK_BUFFER,Lt.byteLength,X.STREAM_READ),P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Yt),X.readPixels(it,gt,xt,rt,ue.convert(ae),ue.convert(Jt),0);const Pe=T!==null?Wt.get(T).__webglFramebuffer:null;Ht.bindFramebuffer(X.FRAMEBUFFER,Pe);const Ce=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await qb(X,Ce,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Lt),X.deleteBuffer(Ee),X.deleteSync(Ce),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,it=null,gt=0){const xt=Math.pow(2,-gt),rt=Math.floor(P.image.width*xt),Lt=Math.floor(P.image.height*xt),It=it!==null?it.x:0,Yt=it!==null?it.y:0;te.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,gt,0,0,It,Yt,rt,Lt),Ht.unbindTexture()};const sa=X.createFramebuffer(),Na=X.createFramebuffer();this.copyTextureToTexture=function(P,it,gt=null,xt=null,rt=0,Lt=null){Lt===null&&(rt!==0?(Tl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=rt,rt=0):Lt=0);let It,Yt,kt,ee,ae,Jt,Ee,Pe,Ce;const Je=P.isCompressedTexture?P.mipmaps[Lt]:P.image;if(gt!==null)It=gt.max.x-gt.min.x,Yt=gt.max.y-gt.min.y,kt=gt.isBox3?gt.max.z-gt.min.z:1,ee=gt.min.x,ae=gt.min.y,Jt=gt.isBox3?gt.min.z:0;else{const Vn=Math.pow(2,-rt);It=Math.floor(Je.width*Vn),Yt=Math.floor(Je.height*Vn),P.isDataArrayTexture?kt=Je.depth:P.isData3DTexture?kt=Math.floor(Je.depth*Vn):kt=1,ee=0,ae=0,Jt=0}xt!==null?(Ee=xt.x,Pe=xt.y,Ce=xt.z):(Ee=0,Pe=0,Ce=0);const Fe=ue.convert(it.format),ne=ue.convert(it.type);let Ke;it.isData3DTexture?(te.setTexture3D(it,0),Ke=X.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(te.setTexture2DArray(it,0),Ke=X.TEXTURE_2D_ARRAY):(te.setTexture2D(it,0),Ke=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,it.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,it.unpackAlignment);const Ae=X.getParameter(X.UNPACK_ROW_LENGTH),Gn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),_n=X.getParameter(X.UNPACK_SKIP_PIXELS),Ln=X.getParameter(X.UNPACK_SKIP_ROWS),Pa=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Je.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Je.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,ee),X.pixelStorei(X.UNPACK_SKIP_ROWS,ae),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Jt);const je=P.isDataArrayTexture||P.isData3DTexture,rn=it.isDataArrayTexture||it.isData3DTexture;if(P.isDepthTexture){const Vn=Wt.get(P),An=Wt.get(it),on=Wt.get(Vn.__renderTarget),co=Wt.get(An.__renderTarget);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,on.__webglFramebuffer),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,co.__webglFramebuffer);for(let Vi=0;Vi<kt;Vi++)je&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get(P).__webglTexture,rt,Jt+Vi),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get(it).__webglTexture,Lt,Ce+Vi)),X.blitFramebuffer(ee,ae,It,Yt,Ee,Pe,It,Yt,X.DEPTH_BUFFER_BIT,X.NEAREST);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(rt!==0||P.isRenderTargetTexture||Wt.has(P)){const Vn=Wt.get(P),An=Wt.get(it);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,sa),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,Na);for(let on=0;on<kt;on++)je?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Vn.__webglTexture,rt,Jt+on):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Vn.__webglTexture,rt),rn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,An.__webglTexture,Lt,Ce+on):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,An.__webglTexture,Lt),rt!==0?X.blitFramebuffer(ee,ae,It,Yt,Ee,Pe,It,Yt,X.COLOR_BUFFER_BIT,X.NEAREST):rn?X.copyTexSubImage3D(Ke,Lt,Ee,Pe,Ce+on,ee,ae,It,Yt):X.copyTexSubImage2D(Ke,Lt,Ee,Pe,ee,ae,It,Yt);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else rn?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Ke,Lt,Ee,Pe,Ce,It,Yt,kt,Fe,ne,Je.data):it.isCompressedArrayTexture?X.compressedTexSubImage3D(Ke,Lt,Ee,Pe,Ce,It,Yt,kt,Fe,Je.data):X.texSubImage3D(Ke,Lt,Ee,Pe,Ce,It,Yt,kt,Fe,ne,Je):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Lt,Ee,Pe,It,Yt,Fe,ne,Je.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Lt,Ee,Pe,Je.width,Je.height,Fe,Je.data):X.texSubImage2D(X.TEXTURE_2D,Lt,Ee,Pe,It,Yt,Fe,ne,Je);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ae),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Gn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,_n),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ln),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Pa),Lt===0&&it.generateMipmaps&&X.generateMipmap(Ke),Ht.unbindTexture()},this.initRenderTarget=function(P){Wt.get(P).__webglFramebuffer===void 0&&te.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?te.setTextureCube(P,0):P.isData3DTexture?te.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?te.setTexture2DArray(P,0):te.setTexture2D(P,0),Ht.unbindTexture()},this.resetState=function(){V=0,C=0,T=null,Ht.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ue._getUnpackColorSpace()}}const Xv={type:"change"},Jp={type:"start"},q_={type:"end"},du=new Cl,Wv=new wa,JT=Math.cos(70*fn.DEG2RAD),Mn=new k,ti=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ad=1e-6;class $T extends uS{constructor(t,n=null){super(t,n),this.state=qe.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wr.ROTATE,MIDDLE:Wr.DOLLY,RIGHT:Wr.PAN},this.touches={ONE:Xr.ROTATE,TWO:Xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Hi,this._lastTargetPosition=new k,this._quat=new Hi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vp,this._sphericalDelta=new vp,this._scale=1,this._panOffset=new k,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new k,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eA.bind(this),this._onPointerDown=tA.bind(this),this._onPointerUp=nA.bind(this),this._onContextMenu=cA.bind(this),this._onMouseWheel=sA.bind(this),this._onKeyDown=rA.bind(this),this._onTouchStart=oA.bind(this),this._onTouchMove=lA.bind(this),this._onMouseDown=iA.bind(this),this._onMouseMove=aA.bind(this),this._interceptControlDown=uA.bind(this),this._interceptControlUp=fA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xv),this.update(),this.state=qe.NONE}update(t=null){const n=this.object.position;Mn.copy(n).sub(this.target),Mn.applyQuaternion(this._quat),this._spherical.setFromVector3(Mn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(a)&&isFinite(o)&&(a<-Math.PI?a+=ti:a>Math.PI&&(a-=ti),o<-Math.PI?o+=ti:o>Math.PI&&(o-=ti),a<=o?this._spherical.theta=Math.max(a,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+o)/2?Math.max(a,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=u!=this._spherical.radius}if(Mn.setFromSpherical(this._spherical),Mn.applyQuaternion(this._quatInverse),n.copy(this.target).add(Mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const f=Mn.length();u=this._clampDistance(f*this._scale);const d=f-u;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),c=!!d}else if(this.object.isOrthographicCamera){const f=new k(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=d!==this.object.zoom;const p=new k(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(f),this.object.updateMatrixWorld(),u=Mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(du.origin.copy(this.object.position),du.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(du.direction))<JT?this.object.lookAt(this.target):(Wv.setFromNormalAndCoplanarPoint(this.object.up,this.target),du.intersectPlane(Wv,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Ad||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ad||this._lastTargetPosition.distanceToSquared(this.target)>Ad?(this.dispatchEvent(Xv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ti/60*this.autoRotateSpeed*t:ti/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Mn.setFromMatrixColumn(n,0),Mn.multiplyScalar(-t),this._panOffset.add(Mn)}_panUp(t,n){this.screenSpacePanning===!0?Mn.setFromMatrixColumn(n,1):(Mn.setFromMatrixColumn(n,0),Mn.crossVectors(this.object.up,Mn)),Mn.multiplyScalar(t),this._panOffset.add(Mn)}_pan(t,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Mn.copy(o).sub(this.target);let c=Mn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/a.clientHeight,this.object.matrix),this._panUp(2*n*c/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),o=t-a.left,c=n-a.top,u=a.width,f=a.height;this._mouse.x=o/u*2-1,this._mouse.y=-(c/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateStart.set(a,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panStart.set(a,o)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),c=.5*(t.pageY+a.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panEnd.set(a,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(t.pageX+n.x)*.5,f=(t.pageY+n.y)*.5;this._updateZoomParameters(u,f)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Bt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,a={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function tA(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function eA(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function nA(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(q_),this.state=qe.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function iA(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Wr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=qe.DOLLY;break;case Wr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}break;case Wr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Jp)}function aA(r){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function sA(r){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(r.preventDefault(),this.dispatchEvent(Jp),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(q_))}function rA(r){this.enabled!==!1&&this._handleKeyDown(r)}function oA(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=qe.TOUCH_ROTATE;break;case Xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case Xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=qe.TOUCH_DOLLY_PAN;break;case Xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Jp)}function lA(r){switch(this._trackPointer(r),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=qe.NONE}}function cA(r){this.enabled!==!1&&r.preventDefault()}function uA(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fA(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Mu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ro{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hA=new Qp(-1,1,1,-1,0,1);class dA extends tn{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const pA=new dA;class $p{constructor(t){this._mesh=new ze(pA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Y_ extends ro{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wl.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $p(this.material)}render(t,n,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class qv extends ro{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,a){const o=t.getContext(),c=t.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let u,f;this.inverse?(u=0,f=1):(u=1,f=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),c.buffers.stencil.setFunc(o.ALWAYS,u,4294967295),c.buffers.stencil.setClear(f),c.buffers.stencil.setLocked(!0),t.setRenderTarget(a),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(o.EQUAL,1,4294967295),c.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),c.buffers.stencil.setLocked(!0)}}class mA extends ro{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class gA{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const a=t.getSize(new Bt);this._width=a.width,this._height=a.height,n=new Fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ji}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Y_(Mu),this.copyPass.material.blending=Qi,this.clock=new lS}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let a=!1;for(let o=0,c=this.passes.length;o<c;o++){const u=this.passes[o];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),u.render(this.renderer,this.writeBuffer,this.readBuffer,t,a),u.needsSwap){if(a){const f=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}qv!==void 0&&(u instanceof qv?a=!0:u instanceof mA&&(a=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(a,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const pu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xA extends ro{constructor(){super(),this.uniforms=wl.clone(pu.uniforms),this.material=new $M({name:pu.name,uniforms:this.uniforms,vertexShader:pu.vertexShader,fragmentShader:pu.fragmentShader}),this._fsQuad=new $p(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===Ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===c_?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===u_?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f_?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===d_?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===p_?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===h_&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vA extends kp{constructor(){super();const t=new $i;t.deleteAttribute("uv");const n=new ii({side:Zn}),a=new ii,o=new H_(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const c=new ze(t,n);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const u=new D_(t,a,6),f=new dn;f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),f.updateMatrix(),u.setMatrixAt(0,f.matrix),f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),f.updateMatrix(),u.setMatrixAt(1,f.matrix),f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),f.updateMatrix(),u.setMatrixAt(2,f.matrix),f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),f.updateMatrix(),u.setMatrixAt(3,f.matrix),f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),f.updateMatrix(),u.setMatrixAt(4,f.matrix),f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),f.updateMatrix(),u.setMatrixAt(5,f.matrix),this.add(u);const d=new ze(t,Vr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new ze(t,Vr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new ze(t,Vr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new ze(t,Vr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const v=new ze(t,Vr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const y=new ze(t,Vr(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(const n of t)n.dispose()}}function Vr(r){return new eS({color:0,emissive:16777215,emissiveIntensity:r})}function _A(r,t=!1){const n=r[0].index!==null,a=new Set(Object.keys(r[0].attributes)),o=new Set(Object.keys(r[0].morphAttributes)),c={},u={},f=r[0].morphTargetsRelative,d=new tn;let p=0;for(let g=0;g<r.length;++g){const x=r[g];let v=0;if(n!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const y in x.attributes){if(!a.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;c[y]===void 0&&(c[y]=[]),c[y].push(x.attributes[y]),v++}if(v!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(f!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const y in x.morphAttributes){if(!o.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;u[y]===void 0&&(u[y]=[]),u[y].push(x.morphAttributes[y])}if(t){let y;if(n)y=x.index.count;else if(x.attributes.position!==void 0)y=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;d.addGroup(p,y,g),p+=y}}if(n){let g=0;const x=[];for(let v=0;v<r.length;++v){const y=r[v].index;for(let M=0;M<y.count;++M)x.push(y.getX(M)+g);g+=r[v].attributes.position.count}d.setIndex(x)}for(const g in c){const x=Yv(c[g]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;d.setAttribute(g,x)}for(const g in u){const x=u[g][0].length;if(x===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[g]=[];for(let v=0;v<x;++v){const y=[];for(let S=0;S<u[g].length;++S)y.push(u[g][S][v]);const M=Yv(y);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;d.morphAttributes[g].push(M)}}return d}function Yv(r){let t,n,a,o=-1,c=0;for(let p=0;p<r.length;++p){const g=r[p];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=g.itemSize),n!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=g.normalized),a!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=g.gpuType),o!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=g.count*n}const u=new t(c),f=new wi(u,n,a);let d=0;for(let p=0;p<r.length;++p){const g=r[p];if(g.isInterleavedBufferAttribute){const x=d/n;for(let v=0,y=g.count;v<y;v++)for(let M=0;M<n;M++){const S=g.getComponent(v,M);f.setComponent(v+x,M,S)}}else u.set(g.array,d);d+=g.count*n}return o!==void 0&&(f.gpuType=o),f}function Xs(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const ta=Math.PI*2,na=-5.5,Ul=13.1,yA=5.15,qn=r=>new ge(r),Zi=new dn,bA=new k(0,1,0);function Iu(r){return yA*Math.pow(Math.max(0,1-r),.82)*(.85+.15*Math.min(1,r*10))}const yp=1.5,MA=.9;function j_(r){const t=r()*ta,n=r()*2-1,a=Math.pow(r(),.36),o=Math.sqrt(1-n*n)*a;return new k(Math.cos(t)*o*22,yp+n*a*12.9,Math.sin(t)*o*13)}function jv(r,t){r.onBeforeCompile=n=>{n.uniforms.treeDissolve=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSprigPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSprigPosition = position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float treeDissolve;
varying vec3 vSprigPosition;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (treeDissolve > 0.0) {
          vec3 cell = floor(vSprigPosition * 8.0);
          float threshold = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          if (threshold < treeDissolve) discard;
        }
      `)}}function SA(r){const t=Xs(5479),n=[],a=[],o=[],c=["#10382d","#204e38","#235641","#142f28","#2b614b","#19503b","#3e715c"].map(qn),u=["#5d8473","#809d8c","#bacfbf"].map(qn),f=new k,d=new k,p=new Dl(.61,1,1,5,1).toNonIndexed(),g=r?17:23;for(let y=0;y<g;y++){const M=.055+y/(g-1)*.917,S=Math.round(17-M*9);for(let b=0;b<S;b++){const _=b/S*ta+y*.83+(t()-.5)*.3,w=Iu(M)*(.76+.3*t()),A=na+Ul*M+(t()-.5)*.34,N=Math.cos(_),O=Math.sin(_),L=(t()-.41)*.41+.17,F=.54+w*.065,V=new I_(new k(N*.12,A,O*.12),new k(N*w*.4,A-.36,O*w*.4),new k(N*w*.76,A+L-F,O*w*.76),new k(N*w,A+L,O*w));for(let T=0;T<4;T++){const H=V.getPoint(T/4),Y=V.getPoint((T+1)/4);d.subVectors(Y,H),Zi.position.copy(H).lerp(Y,.5),Zi.quaternion.setFromUnitVectors(bA,f.copy(d).normalize());const K=(.027+w*.011)*(1-T*.17);Zi.scale.set(K,d.length(),K),Zi.updateMatrix(),o.push(p.clone().applyMatrix4(Zi.matrix))}const C=r?18:35;for(let T=0;T<C;T++){const H=.08+T/C*.91,Y=V.getPoint(H),K=_+(T%2?1:-1)*(.29+t()*1.32),Q=Math.cos(K),at=Math.sin(K),I=(.1+w*.175)*Math.pow(1-H,.45)*(.64+.61*t()),et=.14+t()*.55,Z=r?8:15,st=c[Math.floor(t()*c.length)],U=t()<.22;for(let W=0;W<Z;W++){const pt=(W+.4)/Z,dt=W*2.399963+(t()-.5)*.78,Mt=Y.x+Q*I*pt,Rt=Y.z+at*I*pt,tt=Y.y+I*pt*et,vt=(.095+t()*.17+w*.016)*(1-pt*.55),yt=Math.cos(dt)*Math.sin(K),Xt=-Math.cos(dt)*Math.cos(K),Et=Math.sin(dt)*.78+(U?-.17:.22),Ut=.012+t()*.019,me=Math.sin(K)*Ut,Kt=-Math.cos(K)*Ut;n.push(Mt-me,tt-.007,Rt-Kt,Mt+me,tt+.009,Rt+Kt,Mt+(yt+Q*.4)*vt,tt+Et*vt,Rt+(Xt+at*.4)*vt);const le=Et>.31&&t()<.15&&H>.49?u[Math.floor(t()*u.length)]:st,X=.52+t()*.48;a.push(st.r*.48,st.g*.48,st.b*.48,st.r*X,st.g*X,st.b*X,le.r*1.15,le.g*1.15,le.b*1.15)}}}}p.dispose();const x=new tn;x.setAttribute("position",new be(n,3)),x.setAttribute("color",new be(a,3)),x.computeVertexNormals();const v=_A(o);return o.forEach(y=>y.dispose()),{needles:x,branches:v}}const EA=`
  uniform float time;
  uniform float spread;
  uniform float forming;
  uniform float openingPaletteWeight;
  uniform float floating;
  uniform float burstWidth;
  uniform float pixels;
  uniform float audio;
  uniform float garland;
  attribute vec3 drift;
  attribute vec3 color;
  attribute float seed;
  attribute float size;
  attribute float kind;
  varying vec3 vColor;
  varying float vKind;
  varying float vBurst;
  void main(){
    float s=seed*6.283185;
    vec3 target=position+drift;
    target.xz*=burstWidth;
    float expansion=mix(floating*.76,1.,spread);
    vec3 p=mix(position,target,expansion);
    p+=expansion*vec3(sin(time*.61+s)*.61,cos(time*.48+s)*.56,sin(time*.54+s)*.62);
    if(forming>0.){
      // Each drift endpoint is independently sampled in a 3D volume.
      vec3 origin=target*vec3(.91,.62,1.08)+vec3(0.,2.,0.);
      float start=.25*seed;
      float end=.62+.38*fract(seed*83.17);
      float settled=smoothstep(start,end,1.-forming);
      float loose=1.-settled;
      vec3 phase=6.283185*fract(seed*vec3(31.23,57.74,79.18));
      vec3 eddy=sin(phase+time*vec3(.38,.43,.36)+settled*2.6);
      vec3 bend=sin(phase)*vec3(2.4,1.6,2.4);
      p=mix(origin,position,settled)+loose*.48*eddy+4.*settled*loose*bend;
    }
    float wave=.5+.5*sin(time*(1.3+seed*3.)+s*4.);
    vBurst=smoothstep(0.06,.78,spread)*(1.-.53*forming);
    float chase=pow(.5+.5*sin(position.y*1.58-time*1.85),3.);
    float sparkle=mix(.67+.68*pow(wave,2.),.93+.21*wave+.23*chase,garland);
    vColor=color*(sparkle+audio*.35)*(1.+1.38*vBurst);
    if(openingPaletteWeight>0.){
      float palettePick=fract(seed*47.);
      vec3 openingColor=vec3(.94,.94,.92);
      if(palettePick>=.96) openingColor=vec3(.20,.64,1.);
      else if(palettePick>=.84) openingColor=vec3(.96,.065,.085);
      else if(palettePick>=.39) openingColor=vec3(1.,.64,.16);
      vColor=mix(vColor,openingColor*(sparkle+audio*.35),openingPaletteWeight);
    }
    vKind=kind;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float sparkSize=size+vBurst*(3.8+5.1*seed*seed);
    gl_PointSize=clamp(sparkSize*pixels*35./max(1.,-mv.z)*(1.+audio*.045),1.,94.);
    gl_Position=projectionMatrix*mv;
  }
`,TA=`
  varying vec3 vColor;
  varying float vKind;
  varying float vBurst;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    float core=exp(-r*r*mix(44.,16.,vBurst));
    float halo=exp(-r*r*mix(9.,6.4,vBurst))*(1.-smoothstep(.57,1.,r));
    float glint=exp(-abs(p.x)*36.-abs(p.y)*6.)+exp(-abs(p.y)*41.-abs(p.x)*6.);
    float brightness=halo*(.66+.17*vBurst)+core*.82+glint*vKind*.64;
    if(brightness<.015)discard;
    gl_FragColor=vec4(vColor+core*.67,brightness);
    #include <colorspace_fragment>
  }
`;function tm(r,t=!1){const n=new tn;for(const[u,f]of[["position",3],["drift",3],["color",3],["seed",1],["size",1],["kind",1]])n.setAttribute(u,new be(r.flatMap(d=>d[u]),f));const a={time:{value:0},spread:{value:0},floating:{value:0},burstWidth:{value:1},pixels:{value:1},audio:{value:0},garland:{value:t?1:0}},o=new hn({uniforms:a,vertexShader:EA,fragmentShader:TA,transparent:!0,blending:_l,depthWrite:!1,toneMapped:!1}),c=new Wp(n,o);return a.forming={value:0},a.openingPaletteWeight={value:0},c.frustumCulled=!1,c}function AA(r,t){const n=Xs(4618),a=Xs(28749),o=[t.primary,t.accent,"#fff2d5","#a6defb"].map(qn);return Array.from({length:r},()=>{const c=Math.pow(n(),1.36)*.99,u=n()*ta,f=Iu(c)*(.55+n()*.49),d=na+Ul*c+(n()-.5)*.43,p=Math.cos(u)*f,g=Math.sin(u)*f,x=n(),v=n(),y=o[x<.62?0:x<.8?1:x<.92?2:3].clone().multiplyScalar(.14+v*.58),M=j_(a);return{position:[p,d,g],drift:[M.x-p,M.y-d,M.z-g],color:y.toArray(),seed:n(),size:.72+v*v*(v>.978?11.4:4.5),kind:v>.989?.62:0}})}function Zv(r,t,n,a=96,o=5){return new ze(new Zp(r,a,t,o,!1),n)}function wA(r){const t=new jn,n=Xs(36093);function a(b,_=0){const w=.088+.876*b,A=b*ta*7.15,N=b*ta*35,O=Iu(w)*1.025+.095+Math.cos(A*2+.8)*.07+Math.cos(N)*_,L=na+Ul*w+Math.sin(A*2+.9)*.115+Math.sin(N)*_;return new k(Math.cos(A)*O,L,Math.sin(A)*O)}const o=b=>new z_(Array.from({length:420},(_,w)=>a(w/419,b))),c=o(.034),u=o(-.034),f=new ii({color:"#f3ad56",metalness:.64,roughness:.31,emissive:"#ffad48",emissiveIntensity:.79}),d=new ii({color:"#dbad72",metalness:.67,roughness:.34,emissive:"#ffd89e",emissiveIntensity:.4}),p=r?490:720,g=[Zv(c,.019,f,p,5),Zv(u,.012,d,p,5)];t.add(...g);const x=[],v=["#ffc774","#ffdf9e","#fff0c6","#ff9295","#83ead7"].map(qn),y=r?218:326;for(let b=0;b<y;b++){const _=b/(y-1),w=(b%3===0?u:c).getPointAt(_),A=b%11===4||b%11===8,N=b%23===0,O=v[N?2:A?b%2?3:4:b%3===0?1:0];x.push({position:w.toArray(),drift:[0,0,0],color:O.clone().multiplyScalar(N?1.78:1.39).toArray(),seed:n(),size:N?21:A?11.6:8.1+n()*3.8,kind:N?.85:A?.1:0})}const M=tm(x,!0);t.add(M);function S(b){const _=1-b;for(const A of g){const N=A.geometry,L=Math.ceil(p*_)*N.index.count/p;N.setDrawRange(L,N.index.count-L)}const w=Math.ceil((y-1)*_);M.geometry.setDrawRange(w,y-w),t.visible=b>0}return{group:t,points:M,setGatherProgress:S}}function RA(){const r=new jn;r.position.y=na+Ul+.57;const t=new tn,n=[],a=[],o=qn("#ffb453").multiplyScalar(1.52),c=qn("#fff0bf").multiplyScalar(2.8),u=[0,0,.29],f=[0,0,-.29],d=Array.from({length:10},(y,M)=>{const S=Math.PI/2+M*ta/10,b=M%2?.425:.985;return[Math.cos(S)*b,Math.sin(S)*b,0]});for(let y=0;y<10;y++){const M=d[y],S=d[(y+1)%10];n.push(...u,...M,...S,...f,...S,...M);const b=y%2?o:c;a.push(...b.toArray(),...c.toArray(),...o.toArray(),...b.toArray(),...o.toArray(),...c.toArray())}t.setAttribute("position",new be(n,3)),t.setAttribute("color",new be(a,3)),t.computeVertexNormals();const p=new ii({color:"#ffd48c",vertexColors:!0,emissive:"#ff9d47",emissiveIntensity:.87,metalness:.45,roughness:.24,side:Ti}),g=new ze(t,p),x=tm([{position:[0,0,.05],drift:[0,0,0],color:qn("#ffc77d").multiplyScalar(.86).toArray(),seed:.4,size:104,kind:.74}]),v=new H_("#ffc179",13,12,2);return r.add(g,x,v),{group:r,mesh:g,glow:x,lamp:v}}function Is(r,t,n){const a=new D_(r,t,n);return a.instanceMatrix.setUsage(Xb),a.frustumCulled=!1,a}function Bs(r,t,n,a,o,c,u,f,d=0,p=0,g=0){Zi.position.set(n,a,o),Zi.rotation.set(d,p,g),Zi.scale.set(c,u,f),Zi.updateMatrix(),r.setMatrixAt(t,Zi.matrix)}function Kv(r,t,n){const a=j_(t);a.y=Math.max(na+.3,yp+(a.y-yp)*MA);const o=new k(t()-.5,t()-.5,t()-.5).normalize();return{home:r,target:a,axis:o,spin:(.55+t()*1.9)*(t()<.5?-1:1),lift:n}}function Qv(r,t){const n=r.map(([x,v=1])=>({mesh:x,stride:v,home:x.instanceMatrix.array.slice()})),a=new Ie,o=new Ie,c=new k,u=new k,f=new Hi;let d=0,p=1,g=0;return(x,v,y)=>{if(!(v===d&&y===p&&x===g)){if(v===0){if(d!==0)for(const{mesh:M,home:S}of n)M.instanceMatrix.array.set(S),M.instanceMatrix.needsUpdate=!0}else{const M=Math.sin(v*Math.PI);for(let S=0;S<x;S++){const{home:b,target:_,axis:w,spin:A,lift:N}=t[S];c.set(fn.lerp(b.x,_.x*y,v),fn.lerp(b.y,_.y,v)+M*N,fn.lerp(b.z,_.z*y,v)),f.setFromAxisAngle(w,A*v),u.copy(b).applyQuaternion(f),a.makeRotationFromQuaternion(f).setPosition(c.sub(u));for(const{mesh:O,stride:L,home:F}of n)for(let V=0;V<L;V++){const C=S*L+V;o.fromArray(F,C*16).premultiply(a),O.setMatrixAt(C,o)}}for(const{mesh:S}of n)S.instanceMatrix.needsUpdate=!0}d=v,p=y,g=x}}}function CA(r){const t=Xs(69917),n=Xs(86147),a=new jn,o=new jn,c=new tS({metalness:.74,roughness:.22,clearcoat:.8,clearcoatRoughness:.13,envMapIntensity:1.25}),u=new ii({color:"#f7bb64",metalness:.79,roughness:.29,envMapIntensity:1.22}),f=new ii({roughness:.48,metalness:.37,envMapIntensity:.95}),d=new ii({roughness:.34,metalness:.52,envMapIntensity:1.15}),p=Is(new Dl(.49,.55,.38,9),u,600),g=Is(new jp(1,r?9:14,r?7:10),c,600),x=Is(new Du(1.005,.026,5,14),u,600),v=Is(new $i(1,1,1),f,600),y=Is(new $i(1,1,1),d,600),M=Is(new $i(1,1,1),d,600),S=Is(new Du(.26,.085,6,10),d,1200),b=[],_=[],w=[],A=[];for(let T=0;T<600;T++){const H=.112+Math.pow(t(),1.14)*.79,Y=t()*ta,K=Iu(H)*(.86+t()*.16),Q=(T<30?.17:.08)+Math.pow(t(),1.7)*(T<30?.2:.16),[at,I,et]=[Math.cos(Y)*K,na+Ul*H,Math.sin(Y)*K];Bs(g,T,at,I,et,Q,Q*(.92+t()*.15),Q),Bs(p,T,at,I+Q*.97,et,Q,Q,Q),Bs(x,T,at,I,et,Q,Q,Q,Math.PI*.5,0,t()*.25),b.push(t()),w.push(Kv(new k(at,I,et),n,.53));const Z=T%9,st=Z*ta/9+(t()-.5)*(.45+T%4*.045),U=3.4+Math.pow(t(),.73)*(2.75+Z%3*.49),W=Math.cos(st)*U,pt=Math.sin(st)*U,dt=T<26?.45+t()*.72:.12+t()*.36,Mt=dt*(.47+t()*.62),Rt=na-.41+Mt*.5+(T%27===0&&T>12?.29:0),tt=t()*ta;Bs(v,T,W,Rt,pt,dt,Mt,dt,0,tt),Bs(y,T,W,Rt,pt,dt*.17,Mt*1.017,dt*1.014,0,tt),Bs(M,T,W,Rt,pt,dt*1.014,Mt*1.019,dt*.14,0,tt);for(let vt=0;vt<2;vt++){const yt=vt?1:-1;Bs(S,T*2+vt,W+Math.cos(tt)*yt*dt*.13,Rt+Mt*.57,pt-Math.sin(tt)*yt*dt*.13,dt*.66,dt*.44,dt*.6,Math.PI*.44,0,yt*.26)}_.push(t()),A.push(Kv(new k(W,Rt,pt),n,1.8))}a.add(v,y,M,S),o.add(g,p,x);const N=Qv([[g],[p],[x]],w),O=Qv([[v],[y],[M],[S,2]],A);function L(T){const H=qn(T.bellColor),Y=qn("#a22642"),K=qn("#edf0d7"),Q=qn("#387e84"),at=qn(T.box1),I=qn(T.box2),et=qn("#f6c979"),Z=qn("#e5eee0");for(let st=0;st<T.bells;st++){const U=b[st];g.setColorAt(st,U<.42?H:U<.68?Y:U<.84?K:Q)}for(let st=0;st<T.boxes;st++){const U=_[st],W=U>.86?Z:U>.49?I:at;v.setColorAt(st,W),y.setColorAt(st,U>.86?at:et),M.setColorAt(st,U>.86?at:et),S.setColorAt(st*2,U>.86?at:et),S.setColorAt(st*2+1,U>.86?at:et)}g.count=p.count=T.bells,x.count=T.bells,v.count=y.count=M.count=T.boxes,S.count=T.boxes*2;for(const st of[g,v,y,M,S])st.instanceColor&&(st.instanceColor.needsUpdate=!0)}const F=[c,u,f,d];let V=1;function C(T){if(T!==V){V=T,a.visible=o.visible=T>0;for(const H of F){H.opacity=T;const Y=T>0&&T<1;H.transparent!==Y&&(H.transparent=Y,H.needsUpdate=!0)}}}return{boxes:a,baubles:o,setOpacity:C,update:L,frame(T,H){N(g.count,T,H),O(v.count,T,H)}}}function DA(r,t){const n=new jn,a=new jn,o=SA(r),c=new ii({vertexColors:!0,roughness:.88,side:Ti,envMapIntensity:.72}),u=new ii({color:"#433327",roughness:.93}),f=u.clone(),d={value:0};jv(c,d),jv(f,d);const p=new jn;p.add(new ze(o.branches,f),new ze(o.needles,c));const g=new ze(new Dl(.13,.28,2.55,9),u);g.position.y=na+.68,a.add(g,p);const x=wA(r),v=RA(),y=CA(r);a.add(x.group,v.group,y.baubles,y.boxes),n.add(a);let M,S;function b(_){(!S||["particles","primary","accent"].some(w=>S[w]!==_[w]))&&(M&&(n.remove(M),M.geometry.dispose(),M.material.dispose()),M=tm(AA(_.particles,_)),n.add(M)),(!S||["boxes","bells","box1","box2","bellColor"].some(w=>S[w]!==_[w]))&&y.update(_),S={..._}}return b(t),{root:n,update:b,frame({time:_,dt:w,spread:A,forming:N=0,burstWidth:O,particleWidth:L=O,floating:F,audio:V,pixels:C,spin:T,autoTurn:H=!0}){H&&T!==!1&&F<.05&&(n.rotation.y+=w*.12),a.visible=F<.98;const Y=Math.max(.001,1-F);a.scale.setScalar(Y),a.position.y=(1-Y)*-.45,d.value=N>0?fn.smoothstep(N,.02,.38):fn.smoothstep(A,.04,.61),y.setOpacity(N>0?1-d.value:1),p.visible=d.value<1;const K=1+.21*d.value;x.setGatherProgress(1-N),a.visible&&y.frame(N>0?0:A,O),p.scale.set(K,1,K),v.mesh.rotation.y=T===!1?.07:Math.sin(_*.54)*.7,v.mesh.rotation.z=T===!1?.04:Math.sin(_*.61)*.085,v.group.scale.setScalar(1+V*.19),v.lamp.intensity=3+V*12;for(const at of[M,x.points,v.glow]){const I=at.material.uniforms;I.time.value=_,I.pixels.value=C,I.audio.value=V}const Q=M.material.uniforms;Q.forming.value=N,Q.openingPaletteWeight.value=N>0?d.value:0,Q.spread.value=A,Q.floating.value=F,Q.burstWidth.value=L}}}function UA(){const r=new jn,t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d"),a=n.createRadialGradient(128,128,10,128,128,128);a.addColorStop(0,"rgba(255,172,85,.49)"),a.addColorStop(.22,"rgba(219,140,75,.36)"),a.addColorStop(.49,"rgba(144,103,78,.28)"),a.addColorStop(.73,"rgba(114,103,92,.1)"),a.addColorStop(1,"rgba(20,20,20,0)"),n.fillStyle=a,n.fillRect(0,0,256,256);const o=Xs(1818);for(let p=0;p<4300;p++){const g=o()*ta,x=Math.sqrt(o())*124,v=.2+o()*1.75;n.fillStyle=p%5?"rgba(255,224,163,"+(1-x/124)*.29+")":"rgba(10,25,46,"+(1-x/124)*.24+")",n.fillRect(128+Math.cos(g)*x,128+Math.sin(g)*x,v,v*.83)}const c=new L_(t);c.colorSpace=Yn;const u=new ze(new js(26,22),new $r({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=na-.42,u.renderOrder=-4,r.add(u);const f=new $r({color:"#ebb278",transparent:!0,opacity:.22,depthWrite:!1,toneMapped:!1,side:Ti}),d=new ze(new Yp(6.51,6.55,128),f);return d.rotation.x=-Math.PI/2,d.position.y=na-.405,d.renderOrder=-3,r.add(d),{group:r,ringMaterial:f}}const bp={count:6e3,gold:"#ffd98a",accent:"#ff5964",gifts:220,balls:220},di=15/13.1,Su=5.92*di;function Jv(r){return{particles:r.count,primary:r.gold,accent:r.accent,boxes:r.gifts,bells:r.balls,box1:"#a02a41",box2:"#2d7561",bellColor:"#f2c14e"}}function LA(r,t){const n=DA(t,Jv(bp)),a=UA(),o=new jn;o.scale.setScalar(di),o.position.y=Su,o.add(n.root,a.group),r.add(o);let c=0,u=0,f=0,d=!1;return{resetRotation(){n.root.rotation.y=0},steer(p,g=0){d=!!p,d&&(n.root.rotation.y+=g)},config(p){n.update(Jv(p))},update(p,g,x,v,y,M,S,b=0){c=fn.damp(c,Number(v),v?7.6:5.9,g),v&&c>.999&&(c=1),!v&&c<7e-4&&(c=0),u=fn.damp(u,Number(y),2.8,g),f=fn.damp(f,x,6,g);const _=fn.clamp(S*.81,.43,1),w=_*(1+.07*(b>0?0:c));n.frame({time:p,dt:g,spread:Math.max(c,b),forming:b,burstWidth:w,particleWidth:_,floating:u,audio:f,pixels:M*di,spin:!0,autoTurn:!d}),a.ringMaterial.opacity=.18+.045*Math.sin(p*.8)}}}const eo="aurora",jr={aurora:{label:"极光夜",sky:{auroraStrength:1,starlight:1,cloudCover:0,mist:0},snow:1},clear:{label:"晴夜",sky:{auroraStrength:0,starlight:1,cloudCover:0,mist:0},snow:0},snow:{label:"降雪",sky:{auroraStrength:.12,starlight:.12,cloudCover:1,mist:.37},snow:1.7},mist:{label:"薄雾",sky:{auroraStrength:.28,starlight:.44,cloudCover:.3,mist:1},snow:.12}},NA=Math.PI*2;function Lu(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function PA(){const t=Lu(8721),n=new Float32Array(512*512),a=u=>u*u*u*(u*(u*6-15)+10),o=(u,f,d)=>u+(f-u)*d;for(const[u,f]of[[4,.19],[8,.45],[16,.21],[32,.1],[64,.05]]){const d=Float32Array.from({length:u*u},t);for(let p=0;p<512;p++){const g=p*u/512,x=Math.floor(g),v=a(g-x),y=x*u,M=(x+1)%u*u;for(let S=0;S<512;S++){const b=S*u/512,_=Math.floor(b),w=(_+1)%u,A=a(b-_),N=o(d[y+_],d[y+w],A),O=o(d[M+_],d[M+w],A);n[p*512+S]+=f*o(N,O,v)}}}const c=new Rl(Uint8Array.from(n,u=>Math.round(u*255)),512,512,Pu);return c.wrapS=c.wrapT=yl,c.minFilter=c.magFilter=ni,c.needsUpdate=!0,c}const $v=`
  varying vec2 vUv;
  void main(){ vUv=uv; gl_Position=vec4(position.xy, 1.0, 1.0); }
`,OA=`
  uniform float time;
  uniform float aspect;
  uniform float mobile;
  uniform float lightweight;
  uniform float auroraStrength;
  uniform float starlight;
  uniform float cloudCover;
  uniform sampler2D snowClouds;
  uniform float mist;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    vec2 u=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
  }
  float clouds(vec2 p){
    return .54*noise(p)+.25*noise(p*2.1)+.12*noise(p*4.2)+.06*noise(p*8.4);
  }
  vec3 curtain(vec2 p,float id){
    float x=p.x;
    float arc=.69+id*.115+.113*sin(x*2.3+id*1.26+time*.062)
      +.065*sin(x*5.5+id*2.4-time*.075)+.036*sin(x*10.8+id*.8+time*.09);
    float height=p.y-arc;
    float folds=x+.038*sin(10.*x+time*.15+id*2.)+.018*sin(p.y*5.+x*14.);
    float ribs=pow(.15+.85*noise(vec2(folds*75.,id*5.3)),1.6);
    float fine=noise(vec2(folds*220.,p.y*8.+time*.09));
    float vein=sin(folds*63.+id*7.)*.5+.5;
    float band=exp(-abs(height)*56.);
    float rays=smoothstep(-.035,.025,height)*exp(-max(height,0.)*7.5);
    float envelope=smoothstep(-.83,-.47,x)*(1.-smoothstep(.55,1.16,x));
    float variation=.28+.72*clouds(vec2(x*8.+id*9.,time*.14));
    vec3 teal=mix(vec3(.012,.45,.31),vec3(.075,.90,.61),pow(band,1.5));
    vec3 violet=vec3(.38,.095,.62);
    vec3 shade=mix(teal,violet,smoothstep(.025,.17,height)*(.55+.42*sin(x*4.+id)*sin(x*4.+id)));
    return (shade*(band*(.45+.33*fine)+rays*(.17+1.9*ribs*mix(.4,1.,vein)))+
      vec3(.013,.14,.15)*exp(-abs(height)*16.))*variation*envelope*(1.-id*.16);
  }
  float starfield(vec2 p,float grids,float cutoff) {
    vec2 g=p*grids, cell=floor(g), f=fract(g)-.5;
    float h=hash(cell+grids);
    vec2 s=vec2(hash(cell+56.),hash(cell-22.))-.5;
    float d=length(f-s*.70);
    return smoothstep(cutoff,1.,h) * (exp(-d*d*820.)+.19*exp(-d*d*115.))
      * (.82+.18*sin(time*.64+h*110.));
  }
  void main(){
    vec2 uv=vUv;
    vec2 p=vec2((uv.x-.5)*mix(clamp(aspect,.82,2.1),1.30,mobile),uv.y);
    vec3 c=mix(vec3(.045,.135,.191),vec3(.012,.028,.068),smoothstep(.13,.96,uv.y));
    c+=vec3(.037,.026,.092)*exp(-length((uv-vec2(.76,.72))*vec2(2.,3.))*2.);
    c+=vec3(.009,.044,.054)*clouds(vec2(p.x*6.,p.y*11.))*sin(uv.y*3.1);
    vec2 st=vec2(uv.x*aspect,uv.y);
    float stars=starfield(st,mix(163.,102.,lightweight),.73)*.63+starfield(st,mix(73.,48.,lightweight),.94)*.92;
    c+=vec3(.58,.76,1.)*stars*smoothstep(.16,.48,uv.y)*starlight;
    if(auroraStrength>.002){
      vec2 a=p;
      a.y+=.20*a.x+.035*sin(a.x*6.+time*.05);
      vec3 lights=curtain(a,0.)*.67+curtain(a+vec2(.25,.16),1.)*.57;
      if(lightweight<.5)lights+=curtain(a-vec2(.20,.002),2.)*.35;
      c+=lights*smoothstep(.28,.57,uv.y)*auroraStrength;
    }
    vec2 moon=(uv-vec2(mix(.88,.82,mobile),.827))*vec2(aspect,1.);
    float moonR=length(moon);
    float moonMask=1.-smoothstep(.014,.015,moonR);
    vec2 moonSurface=moon*68.;
    float moonLight=.54+.28*clouds(moonSurface*8.)+.24*sqrt(max(0.,1.-length(moonSurface)));
    float crescent=smoothstep(.015,.023,length(moon-vec2(.008,.004)));
    c+=vec3(.73,.80,.82)*moonMask*moonLight*(.09+.91*crescent);
    c+=vec3(.16,.22,.31)*exp(-moonR*31.)*.48;
    if(cloudCover>.002){
      vec2 drift=vec2(p.x*.525-time*.0035,p.y*1.25);
      drift.y+=.026*sin(drift.x*9.+p.y*6.)+.012*sin(drift.x*23.);
      vec2 detail=mat2(.8,.6,-.6,.8)*drift*1.73+vec2(time*.002,.37);
      float bank=texture2D(snowClouds,drift).r+.20*texture2D(snowClouds,detail).r;
      float cover=smoothstep(.24,.82,bank)*smoothstep(.21,.58,p.y);
      vec3 cloudColor=mix(vec3(.085,.112,.16),vec3(.25,.31,.38),bank);
      c=mix(c,cloudColor,cover*cloudCover);
      c+=vec3(.065,.075,.086)*cloudCover*exp(-moonR*9.)*cover;
    }
    float horizonDistance=(p.y-mix(.31,.42,mobile))*4.8;
    float horizonFog=exp(-horizonDistance*horizonDistance);
    c=mix(c,vec3(.24,.34,.40),horizonFog*mist*.63);
    float dither=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))-.5;
    gl_FragColor=vec4(pow(max(c+dither*.007,0.),vec3(2.45)),1.);
    #include <colorspace_fragment>
  }
`,zA=`
  uniform sampler2D image;
  uniform float time;
  uniform float starlight;
  uniform float mist;
  uniform float mobile;
  varying vec2 vUv;
  void main(){
    vec4 color=texture2D(image,vUv);
    // Painted stars are translucent, while distant terrain is opaque.
    float terrain=smoothstep(.43,.9,color.a);
    color.a*=mix(starlight,1.,terrain);
    float horizon=mix(.31,.42,mobile);
    float drift=.028*sin(vUv.x*8.-time*.17)+.016*sin(vUv.x*20.+time*.11);
    float bankDistance=(vUv.y-horizon-drift)*6.2;
    float bank=exp(-bankDistance*bankDistance);
    color.rgb=mix(color.rgb,vec3(.049,.087,.115),bank*terrain*mist*.74);
    gl_FragColor=color;
    #include <colorspace_fragment>
  }
`;function IA(r){const t=Object.fromEntries(Object.entries(jr[eo].sky).map(([p,g])=>[p,{value:g}])),n=new kp,a=new Gp,o=new js(2,2),c={time:{value:0},aspect:{value:1},mobile:{value:0},lightweight:{value:r?1:0},...t},u=new ze(o,new hn({uniforms:c,vertexShader:$v,fragmentShader:OA,depthTest:!1,depthWrite:!1}));c.snowClouds={value:PA()},u.frustumCulled=!1,n.add(u);const f=new L_(document.createElement("canvas"));f.colorSpace=Yn;const d=new ze(o,new hn({uniforms:{image:{value:f},time:c.time,starlight:c.starlight,mist:c.mist,mobile:c.mobile},vertexShader:$v,fragmentShader:zA,transparent:!0,depthTest:!1,depthWrite:!1}));return d.frustumCulled=!1,d.renderOrder=1,n.add(d),{scene:n,camera:a,uniforms:c,resize(p,g){c.aspect.value=p/g,c.mobile.value=p<760?1:0,BA(f.image,p,g,r),f.needsUpdate=!0},dispose(){o.dispose(),u.material.dispose(),d.material.dispose(),f.dispose(),c.snowClouds.value.dispose()}}}function BA(r,t,n,a){const o=Math.min(1.6,devicePixelRatio||1);r.width=Math.round(t*o),r.height=Math.round(n*o);const c=r.getContext("2d");c.scale(o,o);const u=Lu(4e3);c.fillStyle="#adcfdf";for(let _=0;_<4e3;_++){const w=u()*t,A=u()*n*.72,N=.25+.7*u()**6;c.globalAlpha=.08+.35*u(),c.fillRect(w,A,N,N)}c.globalAlpha=1;const f=t,d=n,p=Lu(8072),g=f<760,x=g?.585:.694,v=(_,w)=>{c.fillStyle=w,c.beginPath(),_.forEach(([A,N],O)=>O?c.lineTo(A*f,N*d):c.moveTo(A*f,N*d)),c.closePath(),c.fill()},y=[{offset:0,height:.17,color:"#152e44",snow:"#456274",shade:"#1c384c",haze:"#163644"},{offset:.034,height:.121,color:"#132b3c",snow:"#3c5969",shade:"#152e3e",haze:"#142d3c"},{offset:.068,height:.086,color:"#0e2634",snow:"#294854",shade:"#102a39",haze:"#122b38"}];for(const[_,w]of y.entries()){const A=x-.052+w.offset,N=[[-.14,A]],O=[];let L=-.16+_*.03;for(;L<1.21;){const V=.067+p()*.18,C=w.height*(.38+p()*.68),T=L+V*(.3+p()*.28),H=A-C,Y=[L,A-.003],K=[T,H],Q=[L+V,A],at=[L+(T-L)*.57,A-C*.51],I=[T+(L+V-T)*.26,A-C*.69],et=[T+(L+V-T)*.58,A-C*.36];N.push(Y,at,K,I,et,Q),O.push({left:Y,tip:K,right:Q,a:at,b:I,c:et,elevation:C,span:V}),L+=V*.87}const F=c.createLinearGradient(0,(A-w.height)*d,0,(A+.06)*d);F.addColorStop(0,w.color),F.addColorStop(1,w.haze),v([...N,[1.2,x+.1],[-.2,x+.1]],F);for(const{tip:V,right:C,a:T,b:H,c:Y,elevation:K,span:Q}of O){const[at,I]=V,et=[at+Q*.13,I+K*.75];v([V,H,Y,C,et,[at+Q*.024,I+K*.31]],w.shade),c.globalAlpha=.69,v([T,V,H,[at+Q*.045,I+K*.22],[at+Q*.059,I+K*.45],[at-Q*.013,I+K*.34],[at-Q*.064,I+K*.51],[at-Q*.082,I+K*.43]],w.snow),c.globalAlpha=.27,v([V,[at+Q*.018,I+K*.27],et,[at+Q*.085,I+K*.55],H],w.snow),c.globalAlpha=1}}function M(_,w,A,N,O){const L=A*O;c.fillStyle=N,c.beginPath(),c.moveTo(_,w-A);for(let F=1;F<=7;F++){const V=F/7,C=w-A+A*V*.94,T=L*V;c.lineTo(_-T,C),c.lineTo(_-T*.55,C-A*.028)}c.lineTo(_-L*.12,w),c.lineTo(_+L*.12,w);for(let F=7;F>0;F--){const V=F/7,C=w-A+A*V*.94,T=L*V;c.lineTo(_+T*.5,C-A*.023),c.lineTo(_+T,C+A*.027)}c.closePath(),c.fill()}for(let _=0;_<3;_++){const w=d*(x+_*.018),A=["#193647","#102b3a","#0a2331"][_];for(let N=-20;N<f+20;N+=4+p()*10){const O=Math.pow(Math.abs(N/f-.57)*1.75,1.5);M(N,w+p()*d*.017+Math.sin(N/f*9+_)*d*.013,(.012+p()*.039)*(1+O*.62)*d,A,.18+p()*.12)}}const S=c.createLinearGradient(0,(x+.022)*d,0,d);S.addColorStop(0,"#163543"),S.addColorStop(.18,"#213e4b"),S.addColorStop(.54,"#142b3c"),S.addColorStop(1,"#05111e"),v([[-.1,x+.034],[.04,x+.043],[.2,x+.025],[.35,x+.047],[.55,x+.038],[.74,x+.045],[.9,x+.023],[1.1,x+.041],[1.1,1],[-.1,1]],S);for(let _=0;_<12;_++){const w=d*(x+.055+_*.021),A=c.createLinearGradient(0,w,0,w+d*.03);A.addColorStop(0,"rgba(119,170,184,0)"),A.addColorStop(.45,"rgba(119,170,184,.09)"),A.addColorStop(1,"rgba(119,170,184,0)"),c.fillStyle=A,c.beginPath(),c.moveTo(-20,w),c.bezierCurveTo(f*.26,w-d*.016,f*.69,w+d*.029,f+20,w-d*.006),c.lineTo(f+20,w+d*.018),c.bezierCurveTo(f*.6,w+d*.04,f*.3,w+d*.012,-20,w+d*.026),c.fill()}for(let _=0;_<(a?3200:13500);_++){const w=p()*f,A=d*(x+.05+p()*(.95-x)),N=(A/d-x)*3;c.fillStyle=p()<.5?"rgba(161,199,212,.10)":"rgba(0,13,29,.15)",c.fillRect(w,A,(.2+p()*4.6)*N,.3+N*p())}for(let _=0;_<34;_++){const w=_%2,A=(w?.84+p()*.19:p()*.18-.01)*f,N=d*(x+.039+p()*.025);M(A,N,d*(.022+p()*.057)*(g?.8:1),w?"#0a202d":"#0b202c",.19+p()*.09)}const b=c.createLinearGradient(0,d*.78,0,d);b.addColorStop(0,"rgba(3,10,18,0)"),b.addColorStop(1,"rgba(3,10,18,.61)"),c.fillStyle=b,c.fillRect(0,d*.78,f,d*.22)}class FA extends ro{constructor(t,n,a){super(),this.sky=t,this.scene=n,this.camera=a,this.needsSwap=!1}render(t,n,a){t.setRenderTarget(this.renderToScreen?null:a),t.clear(),t.render(this.sky.scene,this.sky.camera),t.clearDepth(),t.render(this.scene,this.camera)}}const HA=`
  uniform float time; uniform float pixels; uniform float snowAmount;
  attribute float seed; attribute float size;
  varying float vAlpha;
  void main(){
    vec3 p=position;
    p.y=mod(p.y-time*(.36+seed*.77)+32.,28.)-10.;
    p.x+=sin(time*.5+seed*37.+p.y*.32)*(.38+seed*.5);
    p.z+=cos(time*.39+seed*41.)*.53;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float density=smoothstep(seed*.72,seed*.72+.28,snowAmount);
    float heavy=max(0.,snowAmount-1.);
    vAlpha=smoothstep(3.,11.,-mv.z)*(.24+seed*.61)*smoothstep(-9.5,-6.,p.y)*density*(1.+heavy*.18);
    gl_PointSize=clamp(size*pixels*38./max(2.,-mv.z)*(1.+heavy*.40),1.,12.);
    gl_Position=projectionMatrix*mv;
  }
`,GA=`
  varying float vAlpha;
  void main(){
    float r=length(gl_PointCoord-.5);
    float a=(1.-smoothstep(.07,.48,r))*vAlpha;
    if(a<.018)discard;
    gl_FragColor=vec4(.63,.81,1.,a);
    #include <colorspace_fragment>
  }
`;function VA(r){const t=Lu(4817),n=[],a=[],o=[];for(let f=0;f<(r?400:1400);f++){const d=t()*NA,p=Math.sqrt(t())*30;n.push(Math.cos(d)*p,t()*28,Math.sin(d)*p),a.push(.85+Math.pow(t(),4)*4.3),o.push(t())}const c=new tn;c.setAttribute("position",new be(n,3)),c.setAttribute("seed",new be(o,1)),c.setAttribute("size",new be(a,1));const u=new Wp(c,new hn({uniforms:{time:{value:0},pixels:{value:1},snowAmount:{value:jr[eo].snow}},vertexShader:HA,fragmentShader:GA,transparent:!0,depthWrite:!1,toneMapped:!1}));return u.frustumCulled=!1,u}function kA(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const t_=[["#162c36","#37666b","#badcd3","#f5d7a1"],["#301b39","#77425a","#d99894","#f1c393"],["#102746","#305b7a","#a4c9d5","#dfdafa"],["#15302f","#406553","#96b7a2","#e9ce93"]];function XA(){return t_.concat(t_).map(([r,t,n,a],o)=>{const c=document.createElement("canvas"),u=360;c.width=c.height=u;const f=c.getContext("2d"),d=kA(o+891),p=f.createLinearGradient(0,0,0,u);p.addColorStop(0,r),p.addColorStop(.76,t),p.addColorStop(1,n),f.fillStyle=p,f.fillRect(0,0,u,u),f.fillStyle=a;for(let g=0;g<85;g++)f.globalAlpha=.12+d()*.64,f.fillRect(d()*u,d()*210,.6+d()*1.7,.6+d()*1.7);f.globalAlpha=1,f.beginPath(),f.arc(81+d()*200,83+d()*61,21+d()*22,0,Math.PI*2),f.fill();for(let g=0;g<3;g++){f.fillStyle=g===2?r:g===1?t:n,f.globalAlpha=.78+g*.08,f.beginPath(),f.moveTo(-40,243+g*24);for(let x=-35;x<410;x+=28+d()*43)f.lineTo(x,215+g*26-d()*(85-g*20)),f.lineTo(x+30,245+g*20-d()*31);f.lineTo(390,360),f.lineTo(0,360),f.fill()}return f.globalAlpha=1,f.strokeStyle=a,f.lineWidth=1,f.strokeRect(15,15,330,330),f.fillStyle="#fff2d3",f.font="11px Georgia",f.textAlign="center",f.letterSpacing="3px",f.fillText("CHRISTMAS "+String(o+1).padStart(2,"0"),180,322),{id:"default-"+(o+1),name:"冬夜 "+(o+1),order:o,postcard:!0,blob:new Promise((g,x)=>c.toBlob(v=>v?g(v):x(new Error("风景卡生成失败")),"image/webp",.84))}})}function WA(){return Promise.all(XA().map(async r=>({...r,blob:await r.blob})))}const qA="aurora-christmas-album",no="photos",YA=Array.from({length:8},(r,t)=>[t*2.399963+.53,(2.25+t*7%9*.6)*15/13.1+(t===0?.32:0),.47]);function jA(){return new Promise((r,t)=>{const n=indexedDB.open(qA,2);n.onupgradeneeded=()=>{const a=n.result;a.objectStoreNames.contains(no)||a.createObjectStore(no,{keyPath:"id"}),a.createObjectStore("preferences")},n.onsuccess=()=>{const a=n.result;a.onversionchange=()=>a.close(),r(a)},n.onerror=()=>t(n.error)})}async function ZA(r){const t="winter-prints-initialized";if(await new Promise((o,c)=>{const u=r.transaction("preferences").objectStore("preferences").get(t);u.onsuccess=()=>o(u.result),u.onerror=()=>c(u.error)}))return;const a=await WA();await new Promise((o,c)=>{const u=r.transaction(["preferences",no],"readwrite"),f=u.objectStore("preferences"),d=f.get(t);d.onsuccess=()=>{if(!d.result){for(const p of a)u.objectStore(no).put(p);f.put(!0,t)}},u.oncomplete=o,u.onabort=()=>c(u.error)})}function wd(r,t,n){return new Promise((a,o)=>{const c=r.transaction(no,t),u=n(c.objectStore(no));c.oncomplete=()=>a(u?.result),c.onabort=()=>o(c.error??new Error("照片存储已中断。")),c.onerror=()=>o(c.error)})}async function KA(r){const t=new Uint8Array(await r.slice(0,12).arrayBuffer()),n=(u,f)=>String.fromCharCode(...t.slice(u,u+f)),a=t[0]===255&&t[1]===216&&t[2]===255,o=t[0]===137&&n(1,3)==="PNG"&&t[4]===13&&t[5]===10,c=n(0,4)==="RIFF"&&n(8,4)==="WEBP";if(!(a||o||c))throw new Error("请选择 JPG、PNG 或 WEBP 照片。")}function QA(r){const a=new Float32Array(131072),o=[[-1.75,.25,.15,.92,[5.4,6.7,7.8]],[1.05,.4,.48,.23,[7.5,6,3.8]],[2.9,-.14,.08,.75,[3.1,4.7,5.5]],[.05,1.2,1.8,.22,[2.3,2.9,3.1]]];for(let b=0;b<128;b++){const _=Math.PI*((b+.5)/128-.5);for(let w=0;w<256;w++){const A=2*Math.PI*((w+.5)/256-.5),N=4*(b*256+w);a.set([.065,.085,.11,1],N);for(const[O,L,F,V,C]of o){const T=Math.atan2(Math.sin(A-O),Math.cos(A-O))/F,H=(_-L)/V,Y=Math.exp(-(T**4+H**4));for(let K=0;K<3;K++)a[N+K]+=Y*C[K]}}}const c=new Rl(a,256,128,Ai,Bi);c.mapping=Eu,c.needsUpdate=!0;const u=new Uu(r),f=u.fromEquirectangular(c);u.dispose(),c.dispose();const d=new Uint8Array(8192*4);for(let b=0;b<64;b++)for(let _=0;_<128;_++){const w=180+40*Math.sin(b*13.37)+16*Math.sin(b*1.73+_*.13);d.set([w,w,w,255],(b*128+_)*4)}const p=new Rl(d,128,64);p.wrapS=p.wrapT=yl,p.minFilter=Nb,p.magFilter=ni,p.generateMipmaps=!0,p.needsUpdate=!0;const g=new ii({color:14862747,metalness:1,roughness:.36,roughnessMap:p,envMap:f.texture}),x=new ii({color:16640969,metalness:1,roughness:.095,envMap:f.texture}),v=new ii({color:2698804,metalness:.92,roughness:.3,envMap:f.texture,envMapIntensity:1.7}),y=[];for(let b=0;b<6;b++){const _=b*Math.PI/3,w=Math.sin(_),A=Math.cos(_);y.push(0,0,0,w*.135,A*.135,0);for(const N of[-1,1])y.push(w*.086,A*.086,0,w*.114+N*A*.036,A*.114-N*w*.036,0)}const M=new tn;M.setAttribute("position",new be(y,3));const S=new U_({color:11375729,transparent:!0,opacity:.75});return{satin:g,polish:x,backing:v,engraving:M,ink:S,dispose(){g.dispose(),x.dispose(),v.dispose(),M.dispose(),S.dispose(),p.dispose(),f.dispose()}}}function e_(r,t,n){const a=[],o=[],c=[],u=(d,[p,g])=>[(d===0||d===3?-1:1)*(r/2+p),(d<2?-1:1)*(t/2+p),g];for(let d=0;d<n.length-1;d++)for(let p=0;p<4;p++){const g=(p+1)%4,x=a.length/3;a.push(...u(p,n[d]),...u(g,n[d]),...u(g,n[d+1]),...u(p,n[d+1]));const v=p%2?t:r;o.push(0,0,v,0,v,1,0,1),c.push(x,x+1,x+2,x,x+2,x+3)}const f=new tn;return f.setAttribute("position",new be(a,3)),f.setAttribute("uv",new be(o,2)),f.setIndex(c),f.computeVertexNormals(),f}async function JA(r,t,n){const a=URL.createObjectURL(r.blob);try{const o=new Image;o.src=a,await o.decode();const c=o.naturalWidth/o.naturalHeight,u=Math.min(3.3,2.85*c),f=u/c,d=Math.min(2048,n.capabilities.maxTextureSize),p=Math.min(1,d/Math.max(o.naturalWidth,o.naturalHeight));let g=o;if(p<1){g=document.createElement("canvas"),g.width=Math.max(1,Math.round(o.naturalWidth*p)),g.height=Math.max(1,Math.round(o.naturalHeight*p));const O=g.getContext("2d");O.imageSmoothingQuality="high",O.drawImage(o,0,0,g.width,g.height)}const x=new zn(g);x.colorSpace=Yn,x.anisotropy=n.capabilities.getMaxAnisotropy(),x.needsUpdate=!0;const v=new $r({map:x,toneMapped:!1,fog:!1}),y=new ze(new js(u,f),v),M=new ze(e_(u,f,[[.128,-.12],[.151,-.093],[.151,.015],[.127,.047],[.045,.047]]),t.satin),S=new ze(e_(u,f,[[.045,.047],[.035,.065],[.012,.067],[-.006,.012]]),t.polish),b=new jn,_=new jn,w=new ze(new $i(u+.25,f+.25,.115),t.backing);w.position.z=-.0625;const A=new IM(t.engraving,t.ink);A.scale.setScalar(Math.min(u,f)/1.159),A.position.z=-.122,_.add(y,M,S,w,A),b.add(_);const N=new k;return{id:r.id,name:r.name,url:a,group:b,home:N,width:u,height:f,placed:!1,pivot:_,flipTime:1,print:r.postcard?r.order:null,homeRotation:new Hi,focusOffset:new k,dispose(){b.removeFromParent();for(const O of[y,M,S,w])O.geometry.dispose();x.dispose(),v.dispose(),URL.revokeObjectURL(a)}}}catch(o){throw URL.revokeObjectURL(a),o}}function $A(r,t,n){let a=[],o,c,u=!1,f=!1,d=null,p=null,g=null,x=null,v=null,y=null;const M=matchMedia("(prefers-reduced-motion: reduce)");let S=Promise.resolve();const b=new Bt,_=new Bt,w=new cS,A=new k,N=new k,O=new k,L=new wa,F=new k,V=new k,C=new Hi,T=new Hi,H=new Ri,Y=new k,K=()=>a.map(({id:st,name:U,url:W})=>({id:st,name:U,url:W}));function Q(st){const U=S.then(async()=>{if(f)throw new Error("相册已关闭。");return st()});return S=U.catch(()=>{}),U}function at(st){r.add(st.group),a.push(st)}function I(st){return o??=QA(t),JA(st,o,t)}async function et(){if(u)return;c??=await jA(),await ZA(c);const st=await wd(c,"readonly",W=>W.getAll());st.sort((W,pt)=>W.order-pt.order||W.id.localeCompare(pt.id));const U=[];try{for(const W of st)U.push(await I(W))}catch(W){throw U.forEach(pt=>pt.dispose()),W}U.forEach(at),u=!0}function Z(st,U,W="mouse"){if(!Number.isFinite(st)||!Number.isFinite(U))return!1;b.set(st,U),w.setFromCamera(b,n);let pt=1/0,dt=null;function Mt(Rt,tt,vt,yt){if(Y.set(0,0,1).applyQuaternion(yt),L.setFromNormalAndCoplanarPoint(Y,tt),!w.ray.intersectPlane(L,F)||(C.copy(yt).invert(),V.copy(F).sub(tt).applyQuaternion(C),Math.abs(V.x)>(Rt.width/2+.15)*vt||Math.abs(V.y)>(Rt.height/2+.15)*vt))return;const Xt=F.distanceToSquared(n.position);Xt<pt&&(pt=Xt,dt=Rt)}for(const Rt of a)Rt.placed&&(Mt(Rt,Rt.group.position,Rt.group.scale.x,Rt.group.quaternion),Rt===d&&Mt(Rt,Rt.home,Rt.homeScale,Rt.homeRotation));return p=dt,d=W==="mouse"||W==="pointer"?dt:null,!!dt}return{list:()=>Q(async()=>(await et(),K())),add:st=>Q(async()=>{await et();const U=[],W=[],pt=Date.now();try{for(const dt of Array.from(st)){await KA(dt);const Rt={id:Array.from(crypto.getRandomValues(new Uint8Array(16)),tt=>tt.toString(16).padStart(2,"0")).join(""),name:dt.name||"照片",blob:dt,order:pt+U.length/1e3};W.push(await I(Rt)),U.push(Rt)}await wd(c,"readwrite",dt=>{for(const Mt of U)dt.add(Mt)})}catch(dt){throw W.forEach(Mt=>Mt.dispose()),dt}return W.forEach(at),K()}),remove:st=>Q(async()=>{await et(),await wd(c,"readwrite",W=>W.delete(st));const U=a.find(W=>W.id===st);return U&&(p===U&&(p=null),d===U&&(d=null),g===U&&(g=null),x===U&&(x=null),v===U&&(v=null),y===U&&(y=null),a=a.filter(W=>W!==U),U.dispose()),K()}),aim:Z,tap(){v=p===v?null:p},grab(){return g||(g=p),!!g},grabNearest(st,U){if(_.set(st,U),!x){d=p=null;let W=1/0;for(const pt of a){if(!pt.placed)continue;const dt=V.copy(pt.home).project(n);if(Math.abs(dt.x)>1||Math.abs(dt.y)>1||Math.abs(dt.z)>1)continue;const Mt=pt.home.distanceToSquared(n.position);Mt<W&&(W=Mt,x=pt)}}return!!x},release(){g=null},releaseHand(){x=null},clearAim(){d=p=null},update(st,U,W=st*.12){const pt=a.length;if(!pt)return;const dt=Math.ceil(pt/12),Mt=Math.ceil(pt/dt),Rt=Math.min(1,3.8/dt),tt=1-Math.exp(-5.6*U),vt=1-Math.exp(-9*U),yt=x??g??v??d;yt&&yt!==y&&!M.matches&&(yt.flipTime=0),y=yt;const Xt=Math.atan2(n.position.x,n.position.z);n.getWorldDirection(A);for(let Et=0;Et<pt;Et++){const Ut=a[Et],me=Math.floor(Et/Mt),Kt=Math.min(Mt,pt-me*Mt),le=Ut.print===null?null:YA[Ut.print],X=(Et%Mt+.5*me)*2*Math.PI/Kt+.38,re=(le?.[0]??X)+W,Qt=le?.[1]??(dt===1?5.3+Math.sin(re*2)*.65:3.1+8.4*me/Math.max(2,dt-1)),ce=Rt*(le?.[2]??1);Ut.home.set(Math.sin(re)*8,Qt+.16*Math.sin(st*.92+Et*1.3),Math.cos(re)*8),Ut.homeScale=ce,H.set(-.035,.4*Math.sin(re-Xt),.025*Math.sin(re+me)),Ut.homeRotation.copy(n.quaternion).multiply(T.setFromEuler(H));const Ht=Ut.group;Ut.placed||(Ht.position.copy(Ut.home),Ht.scale.setScalar(ce),Ht.quaternion.copy(Ut.homeRotation),Ut.placed=!0),N.copy(Ut.home);let Se=ce;if(Ut===yt){Se*=1.3;const Wt=Math.tan(fn.degToRad(n.fov/2)),te=Math.max(5.4,Se*(Ut.height+.3)/(1.12*Wt),Se*(Ut.width+.3)/(1.32*Wt*n.aspect));N.copy(n.position).addScaledVector(A,te),N.add(O.set(.1,-.14,0).applyQuaternion(n.quaternion)),Ut===x&&(O.set(_.x*.24*te*Wt*n.aspect,_.y*.24*te*Wt,0).applyQuaternion(n.quaternion),N.add(O))}Ut.focusOffset.lerp(N.sub(Ut.home),tt),Ht.position.copy(Ut.home).add(Ut.focusOffset),Ht.scale.setScalar(fn.lerp(Ht.scale.x,Se,tt)),Ht.quaternion.slerp(Ut===yt?n.quaternion:Ut.homeRotation,vt),Ut.flipTime<1&&(Ut.flipTime=M.matches?1:Math.min(1,Ut.flipTime+U/.76),Ut.pivot.rotation.y=Ut.flipTime<1?2*Math.PI*fn.smoothstep(Ut.flipTime,0,1):0)}},dispose(){f=!0,S.finally(()=>{a.forEach(st=>st.dispose()),a=[],o?.dispose(),c?.close()})}}}function n_(r=35,t=r){let n=0,a=0,o=!0;return{add(c){n+=c,o=c===0},advance(c){const u=o?t:r,f=Math.exp(-u*c),d=u*n-a,p=(n+d*c)*f,g=n-p;return a=(a+u*d*c)*f,n=p,g},stop(){n=a=0,o=!0}}}function Z_(r){return r.getMonth()===11&&r.getDate()===25}const tw=4.85,ew=1.32,i_=[.75,1.52,1.12,.68,1.53,1.08],Rd=[16726326,5884671,16761917,3730329,16734109,16741181].map(r=>new ge(r)),nw=`
  uniform vec2 center;
  uniform float elapsed;
  uniform float aspect;
  uniform float pixels;
  uniform float rotation;
  uniform float riseTime;
  uniform float scale;
  attribute vec2 direction;
  attribute vec3 spark;
  varying float vAlpha;
  varying vec3 vLight;
  uniform vec3 tint;

  void main(){
    float trail=spark.x;
    float seed=spark.y;
    float part=spark.z;
    vec2 point=center;
    float size=1.;
    vAlpha=0.;
    vLight=vec3(1.,.61,.25);
    float age=elapsed-riseTime;
    if(part<.5){
      float t=elapsed-trail;
      if(t>=0. && t<riseTime){
        float travel=1.-pow(1.-t/riseTime,1.42);
        point.y=mix(.24,center.y,travel)-.12*trail*trail;
        // Keep the rocket directly below the burst. Only older embers drift.
        point.x+=.008*(seed-.5)*trail*smoothstep(.04,.32,trail)/aspect;
        vAlpha=exp(-trail*6.)*smoothstep(0.,.045,t);
        size=3.+8.*exp(-trail*72.);
        vLight+=vec3(.45,.35,.45)*exp(-trail*12.);
      }
    }else if(age>=0.){
      if(part>1.5){
        vAlpha=.85*exp(-age*13.);
        size=60.+age*80.;
      }else{
        // Sample earlier positions along the same ballistic arc to draw a continuous tail.
        float t=max(0.,age-trail*min(age,.64));
        vec2 ray=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*direction;
        float radius=min(.265,aspect*.245)*scale;
        point+=ray*vec2(1./aspect,1.)*radius*(1.-exp(-2.2*t));
        point.y-=radius*(.084+.023*seed)*t*t;
        float fade=1.-smoothstep(1.15,2.35+seed*1.05,age);
        float head=1.-smoothstep(.0,.083,trail);
        float heat=exp(-age*1.15);
        float shimmer=.91+.09*sin(seed*92.+age*22.);
        vAlpha=smoothstep(.01,.17,age)*fade*shimmer*(.36+.64*head)*pow(1.-trail,1.4);
        size=2.7+1.8*heat+head*2.5;
        // Carry the shell color along each arc, cooling to gold at the tail.
        float colorWeight=mix(.08,.92,1.-smoothstep(.12,.86,trail));
        vLight=mix(vec3(1.,.42+.32*heat,.13+.27*heat),tint,colorWeight);
        vLight+=vec3(.52,.42,.34)*exp(-age*5.);
      }
    }
    gl_PointSize=max(1.,size*pixels);
    gl_Position=vec4(point*2.-1.,0.,1.);
  }
`,iw=`
  varying float vAlpha;
  varying vec3 vLight;
  void main(){
    float distanceFromCenter=length(gl_PointCoord-.5);
    float halo=(1.-smoothstep(.08,.50,distanceFromCenter))*.32;
    float core=1.-smoothstep(.02,.23,distanceFromCenter);
    float alpha=vAlpha*(halo+core*.68);
    if(alpha<.01)discard;
    gl_FragColor=vec4(vLight*1.9,alpha);
    #include <colorspace_fragment>
  }
`;function aw(r,t){const n=[],a=[],o=[];function c(u,f,d,p,g){n.push(0,0,0),a.push(u,f),o.push(d,p,g)}for(let u=0;u<150;u++)c(0,0,u*.004,Math.random(),0);c(0,0,0,0,2);for(let u=0;u<r;u++){const f=(u+(Math.random()-.5)*.9)*Math.PI*2/r,d=Math.random(),p=Math.random()*.95,g=Math.sqrt(1-p*p)*(.92+.08*d);for(let x=0;x<t;x++)c(Math.cos(f)*g,Math.sin(f)*g,x/(t-1),d,1)}return new tn().setAttribute("position",new be(n,3)).setAttribute("direction",new be(a,2)).setAttribute("spark",new be(o,3))}function sw(r,t){const n=aw(t?96:152,t?40:72),a={value:1},o={value:1},c=Array.from({length:t?7:10},()=>{const v={center:{value:new Bt},elapsed:{value:0},riseTime:{value:ew},rotation:{value:0},tint:{value:Rd[0]},scale:{value:1},aspect:a,pixels:o},y=new hn({uniforms:v,vertexShader:nw,fragmentShader:iw,blending:_l,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),M=new Wp(n,y);return M.frustumCulled=!1,M.renderOrder=2,M.visible=!1,r.add(M),M});let u=0,f=-1/0,d=!1,p=0,g=0;function x(){const v=c.find(b=>!b.visible);if(!v)return!1;const y=v.material.uniforms,M=u%2?.765:.3,S=[1,.83,.74,1,.86,.78][u%6];return y.scale.value=S,y.center.value.set(M+(Math.random()-.5)*.1,.93-.24*S+Math.random()*.05),y.rotation.value=Math.random()*Math.PI*2,y.tint.value=Rd[u++%Rd.length],y.elapsed.value=0,v.visible=!0,!0}return{resize(v,y,M){a.value=v/y,o.value=M},launch:x,update(v,y=Date.now()){for(const S of c){if(!S.visible)continue;const b=S.material.uniforms.elapsed;b.value+=v,b.value>=tw&&(S.visible=!1)}const M=Math.floor(y/1e3);if(M!==f&&(f=M,d=Z_(new Date(y))),!d){p=0,g=0;return}p=Math.max(0,p-v),p===0&&x()&&(p=i_[g]*(t?1.25:1),g=(g+1)%i_.length)},dispose(){for(const v of c)r.remove(v),v.material.dispose();n.dispose()}}}const rw={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class io extends ro{constructor(t,n=1,a,o){super(),this.strength=n,this.radius=a,this.threshold=o,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new Fi(c,u,{type:Ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const x=new Fi(c,u,{type:Ji});x.texture.name="UnrealBloomPass.h"+g,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const v=new Fi(c,u,{type:Ji});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),c=Math.round(c/2),u=Math.round(u/2)}const f=rw;this.highPassUniforms=wl.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const d=[6,10,14,18,22];c=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(d[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Bt(1/c,1/u),c=Math.round(c/2),u=Math.round(u/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wl.clone(Mu.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Mu.vertexShader,fragmentShader:Mu.fragmentShader,blending:_l,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new $r,this._fsQuad=new $p(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let a=Math.round(t/2),o=Math.round(n/2);this.renderTargetBright.setSize(a,o);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(a,o),this.renderTargetsVertical[c].setSize(a,o),this.separableBlurMaterials[c].uniforms.invSize.value=new Bt(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(t,n,a,o,c){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const u=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),c&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let f=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this._fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[d].uniforms.direction.value=io.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=io.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this._fsQuad.render(t),f=this.renderTargetsVertical[d];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(a),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=u}_getSeparableBlurMaterial(t){const n=[],a=t/3;for(let o=0;o<t;o++)n.push(.39894*Math.exp(-.5*o*o/(a*a))/a);return new hn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(t){return new hn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}io.BlurDirectionX=new Bt(1,0);io.BlurDirectionY=new Bt(0,1);function ow(r,t,n,a){const o=new URLSearchParams(location.search).has("lite"),c=new QT({canvas:r,antialias:!o,alpha:!1,powerPreference:o?"low-power":"high-performance"});c.autoClear=!1,c.toneMapping=Cp,c.toneMappingExposure=1.12;const u=new kp,f=new pi(38,1,.12,460),d=new $T(f,r);d.enablePan=!1,d.enableDamping=!0,d.dampingFactor=.085,d.rotateSpeed=1,d.minDistance=8*di,d.maxDistance=45*di,d.minPolarAngle=.55,d.maxPolarAngle=Math.PI*.55,d.target.set(0,.74*di+Su,0),f.position.set(0,3.45*di+Su,29.5*di),d.update(),d.saveState();const p=new Uu(c),g=new vA,x=p.fromScene(g,.032);u.environment=x.texture,u.environmentIntensity=.39,g.dispose(),p.dispose(),u.add(new aS(11592436,3291958,1.23));const v=new yd(10543103,1.92);v.position.set(-8,6,-6),u.add(v);const y=new yd(16769446,1.9);y.position.set(6,5,9),u.add(y);const M=new yd(6933411,.77);M.position.set(-6,3,7),u.add(M);const S=IA(o),b=VA(o),_=LA(u,o),w=$A(u,c,f),A=sw(S.scene,o);b.scale.setScalar(di),b.position.y=Su,u.add(b);let N=jr[eo];const O=b.material.uniforms.snowAmount;function L($){for(const[ut,ft]of Object.entries(N.sky)){const Pt=S.uniforms[ut];Pt.value=fn.damp(Pt.value,ft,5,$)}O.value=fn.damp(O.value,N.snow,5,$),b.visible=O.value>.008}u.fog=new Vp("#142b3b",37*di,72*di);const F=new gA(c);F.addPass(new FA(S,u,f));const V=new io(new Bt(600,400),.31,.49,.59);F.addPass(V);const C=new Y_({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 uvv;void main(){uvv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 uvv;void main(){vec4 c=texture2D(tDiffuse,uvv);float v=smoothstep(.2,.76,length(uvv-.5));gl_FragColor=vec4(c.rgb*(1.-.32*v),1.);}"});F.addPass(C),F.addPass(new xA);let T=Math.min(devicePixelRatio,o?1:1.45),H=0,Y=0,K=0;function Q(){const $=r.clientWidth,ut=r.clientHeight,ft=$<=700;if(!$||!ut)return;const Pt=$!==H||ut!==Y;if(!(!Pt&&T===K)){if(Pt){S.resize($,ut),f.aspect=$/ut,f.fov=40,d.position0.z=(ft?Math.min(44,Math.max(40,19.7/f.aspect)):29.5)*di,H||(f.position.z=d.position0.z,d.update());const J=ft?0:$*.083;f.setViewOffset($,ut,-J,ft?ut*.095:-ut*.005,$,ut),f.updateProjectionMatrix()}A.resize($,ut,T),c.setDrawingBufferSize($,ut,T),F.setSize(Math.floor($*T),Math.floor(ut*T)),o&&V.setSize($*T*.55,ut*T*.55),H=$,Y=ut,K=T}}const at=new ResizeObserver(Q);at.observe(r),Q();let I=!1,et=!1,Z=!1,st=!1,U=0,W=0,pt=0,dt=-10,Mt=0,Rt=0,tt;const vt=new vp,yt=new k,Xt=n_(32,52),Et=n_();function Ut(){Xt.stop(),Et.stop()}const me=new Set,Kt=new AbortController,le={signal:Kt.signal};function X($){const ut=r.getBoundingClientRect();return w.aim(($.clientX-ut.left)/ut.width*2-1,1-($.clientY-ut.top)/ut.height*2,$.pointerType==="touch"?"touch":"mouse")}r.addEventListener("pointerdown",$=>{if($.button===2&&$.pointerType==="mouse"&&!me.size&&a?.(),$.button!==0)return;if(me.add($.pointerId),me.size>1){I=!1,w.release();return}const ut=X($);$.pointerType==="touch"?w.tap():ut&&w.grab(),I=$.pointerType!=="touch"||!ut},le);const re=$=>{me.delete($.pointerId)&&(I=!1,w.release(),$.pointerType==="touch"&&w.clearAim())};window.addEventListener("pointerup",re,le),window.addEventListener("pointercancel",re,le),r.addEventListener("lostpointercapture",re,le),r.addEventListener("pointermove",$=>{!me.size&&$.pointerType!=="touch"&&(r.style.cursor=X($)?"zoom-in":"grab")},le),r.addEventListener("pointerleave",()=>w.clearAim(),le);function Qt(){me.clear(),I=!1,et=!1,st=!1,Ut(),w.release(),w.releaseHand(),w.clearAim()}window.addEventListener("blur",Qt,le),document.addEventListener("visibilitychange",()=>{document.hidden&&Qt()},le);let ce=null;function Ht($){ce||(ce={start:performance.now(),position:f.position.clone(),target:d.target.clone(),done:$},d.enabled=!1)}function Se(){ce&&(f.position.copy(ce.position),d.target.copy(ce.target),d.enabled=!0,d.update(),ce=null)}function Wt($){if(!ce)return 0;const ut=$-ce.start-2350,Pt=fn.clamp(ut/7200,0,1);if(Pt===1){const{done:Ct}=ce;return Se(),Ct(),0}const J=fn.smootherstep(Pt,0,.83),wt=1-J,Ot=wt*1.04,Tt=fn.lerp(8.4,ce.position.z,J);return d.target.y=fn.lerp(15.1,ce.target.y,J),f.position.set(Math.sin(Ot)*Tt,fn.lerp(23.6,ce.position.y,J),Math.cos(Ot)*Tt),1-Pt}const te=1e3/60;let B=0;function R($){if(tt=requestAnimationFrame(R),document.hidden){pt=B=0;return}if($+.5<B)return;(!B||$-B>=te)&&(B=$),B+=te;const ut=pt?Math.min(.14,Math.max(0,($-pt)/1e3)):1/60;pt=$,W+=ut;const ft=Wt($);L(ut),A.update(ut);const Pt=Xt.advance(ut),J=Et.advance(ut);if(_.steer(st,Pt),U+=st?Pt:ut*.12,Math.abs(J)>1e-6){vt.setFromVector3(yt.subVectors(f.position,d.target));const Ot=vt.phi-J;vt.phi=fn.clamp(Ot,d.minPolarAngle,d.maxPolarAngle),vt.phi!==Ot&&Et.stop(),f.position.copy(yt.setFromSpherical(vt)).add(d.target)}d.update(),S.uniforms.time.value=W,b.material.uniforms.time.value=W,b.material.uniforms.pixels.value=T*di,_.update(W,ut,t.sample(),I||et,Z,T,f.aspect,ft),w.update(W,ut,U);const wt=(360-d.getAzimuthalAngle()*180/Math.PI)%360;Math.abs(wt-dt)>.02&&(n(wt),dt=wt),F.render(),++Rt>45&&ut>.036?Mt++:Mt=Math.max(0,Mt-.25),Mt>28&&T>.8&&(T=Math.max(.78,T*.83),Mt=0,Q())}tt=requestAnimationFrame(R);function lt(){Qt(),d.enableDamping=!1,d.update(),d.reset(),d.enableDamping=!0,_.resetRotation(),U=0}return{album:w,beginEntrance:Ht,finishEntrance:Se,resetView:lt,config:_.config,setMode:$=>{Z=$==="float"},launchFirework:A.launch,setWeather($){N=jr[$]??jr[eo]},hand($){return $.visible&&$.steering&&!ce?(Xt.add($.turnRadians),Et.add($.tiltRadians)):Ut(),et=$.visible&&$.spreading,$.visible?(st=!0,$.pinched?w.grabNearest($.x*2-1,1-$.y*2):(w.releaseHand(),!1)):(w.releaseHand(),st=!1,!1)},dispose(){cancelAnimationFrame(tt),at.disconnect(),Kt.abort(),d.dispose(),w.dispose(),A.dispose(),S.dispose(),x.dispose(),u.traverse($=>{if($.geometry?.dispose(),$.material)for(const ut of[].concat($.material))ut.dispose()}),V.dispose(),C.dispose(),F.passes.at(-1).dispose(),F.dispose(),c.dispose()}}}const lw=[{id:"1777295881",title:"All I Want for Christmas Is You",artist:"Mariah Carey",filename:"all-i-want-for-christmas-is-you",album:"merry-christmas-30th-anniversary-edition/1777295879"},{id:"1437587351",title:"Last Christmas",artist:"Wham!",filename:"last-christmas",album:"a-very-special-christmas-essential/1437587154"},{id:"1444319982",title:"Santa Tell Me",artist:"Ariana Grande",filename:"santa-tell-me",album:"santa-tell-me-single/1444319981"},{id:"we-wish-you-a-merry-christmas",title:"We Wish You a Merry Christmas",filename:"we-wish-you-a-merry-christmas"},{id:"lonely-christmas",title:"Lonely Christmas",artist:"陳奕迅 Eason Chan",filename:"lonely-christmas"}],em=[{id:"silent-night",title:"平安夜",english:"Silent Night"},{id:"jingle-bells",title:"铃儿响叮当",english:"Jingle Bells"},{id:"merry-christmas",title:"祝你圣诞快乐",english:"We Wish You a Merry Christmas"},{id:"christmas-tree",title:"哦，圣诞树",english:"Oh, Christmas Tree"}],cw=""+new URL("all-i-want-for-christmas-is-you-Bf912v6w.mp3",import.meta.url).href,uw=""+new URL("last-christmas-VMRmHpCL.mp3",import.meta.url).href,fw=""+new URL("lonely-christmas-CKgCWFaR.mp3",import.meta.url).href,hw=""+new URL("santa-tell-me-DSo0KN3p.mp3",import.meta.url).href,dw=""+new URL("we-wish-you-a-merry-christmas-iUWoIwox.mp3",import.meta.url).href,a_=Object.assign({"./preloaded-music/all-i-want-for-christmas-is-you.mp3":cw,"./preloaded-music/last-christmas.mp3":uw,"./preloaded-music/lonely-christmas.mp3":fw,"./preloaded-music/santa-tell-me.mp3":hw,"./preloaded-music/we-wish-you-a-merry-christmas.mp3":dw}),Fs=lw.map(r=>{const t="./preloaded-music/"+r.filename+".",n=Object.keys(a_).find(a=>a.startsWith(t));return n?{...r,recording:a_[n]}:r}).filter(r=>r.recording||r.album),K_=Fs.filter(r=>!!r.recording),Q_=K_[0]??em[0];function s_(r){if(r.recording)return new URL(r.recording,document.baseURI).href;const t=r.recording?null:document.getElementById("music-"+r.id);if(!r.recording&&!t)return new URL("./music/"+r.id+".wav",document.baseURI).href;const n=r.recording?r.recording.slice(r.recording.indexOf(",")+1):t.textContent,a=r.recording?r.recording.slice(5,r.recording.indexOf(";")):"audio/wav",o=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(n):Uint8Array.from(atob(n),c=>c.charCodeAt(0));return URL.createObjectURL(new Blob([o],{type:a}))}function pw(r,t=()=>{}){let n,a,o,c,u,f=Q_,d=f,p=!1,g=!1,x=0,v=0;const y=[...K_,...em],M=({id:O,title:L,english:F,artist:V,recording:C,imported:T})=>({id:O,title:L,english:F,artist:V,imported:T,preloaded:!!C}),S=()=>r({...M(d),playing:p,loading:g});function b(){if(n)return;n=new AudioContext,a=n.createAnalyser(),a.fftSize=512,a.smoothingTimeConstant=.72,o=new Uint8Array(a.frequencyBinCount),c=new Audio,c.crossOrigin="anonymous",c.onended=()=>{c.ended&&(p=g=!1,S())};const O=n.createGain();O.gain.value=.34,n.createMediaElementSource(c).connect(O),O.connect(a),a.connect(n.destination),c.onerror=()=>{!p||!c.error||(d.imported?(t(new Error("导入的音频播放中断，已切回歌单。")),A(f).catch(t)):(p=!1,S(),t(new Error("曲目播放中断，请重新选择。"))))}}function _(O,L){c.pause(),c.loop=O.filename!=="santa-tell-me",c.src=L,u&&URL.revokeObjectURL(u),u=L.startsWith("blob:")?L:null,d=O}async function w(O=0){const L=++x;g=!0,p=!1,S();let F;try{const V=Promise.all([n.resume(),c.play()]);if(O){const C=new Promise((T,H)=>{F=setTimeout(()=>H(new Error("音频加载超时")),O)});await Promise.race([V,C])}else await V;return L!==x?null:(p=!0,!0)}catch(V){if(L!==x)return null;throw c.pause(),V}finally{clearTimeout(F),L===x&&(g=!1,S())}}async function A(O){return b(),f=O,(d!==O||!c.hasAttribute("src")||c.error)&&_(O,s_(O)),w()}function N(){x++,c.pause(),p=g=!1}return{stop(){!p&&!g||(N(),S())},async toggle(){if(p||g){N(),S();return}if(!d.imported)return A(f);try{return await w(8500)}catch{return A(f)}},async choose(O){const L=y.find(F=>F.id===O);if(L)return d.id===O&&(p||g)?this.toggle():A(L)},async importFile(O){b();const L=p||g,F=O.name.replace(/\.[^.]+$/,"")||O.name;_({id:null,title:F,imported:!0},URL.createObjectURL(O));try{return await w(8500)}catch{throw _(f,s_(f)),S(),L&&await w().catch(t),new Error("无法播放此音频，请换一个可播放的文件。")}},sample(){if(!a||!p)return v*=.91,v;a.getByteFrequencyData(o);let O=0;for(let L=1;L<35;L++)O+=o[L];return v+=.18*(Math.min(1,O/34/135)-v),v},dispose(){x++,c&&(c.onerror=null,c.onended=null,c.pause(),c.removeAttribute("src"),c.load(),u&&URL.revokeObjectURL(u),n.close())}}}const mw=`// Loaded as a classic Blob worker so the Emscripten loader can use importScripts.\r
let detector;\r
self.onmessage = async ({ data }) => {\r
  try {\r
    if (data.kind === 'init') {\r
      // file: documents and their Blob workers can have distinct opaque origins.\r
      // The worker creates its own URLs for structured-cloned inline resources.\r
      const localUrl = asset => asset instanceof Blob ? URL.createObjectURL(asset) : asset;\r
      const { HandLandmarker } = await import(localUrl(data.sdk));\r
      detector = await HandLandmarker.createFromOptions({\r
        wasmLoaderPath: localUrl(data.files.wasmLoaderPath),\r
        wasmBinaryPath: localUrl(data.files.wasmBinaryPath),\r
      }, {\r
        baseOptions: { modelAssetBuffer: new Uint8Array(data.model), delegate: 'CPU' },\r
        runningMode: 'VIDEO',\r
        numHands: 1,\r
        minHandDetectionConfidence: 0.55,\r
        minHandPresenceConfidence: 0.6,\r
        minTrackingConfidence: 0.55,\r
      });\r
      self.postMessage({ kind: 'ready' });\r
    } else {\r
      const result = detector.detectForVideo(data.bitmap, data.time);\r
      self.postMessage({ kind: 'result', image: result.landmarks[0], world: result.worldLandmarks[0], time: data.time });\r
    }\r
  } catch (error) {\r
    self.postMessage({ kind: 'error', message: error.message || String(error) });\r
  } finally {\r
    data.bitmap?.close();\r
  }\r
};\r
`,ei=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y,r.z-t.z),cs=(r,t,n)=>Math.min(n,Math.max(t,r)),mu=[0,5,9,13,17],Mp=.145,Sp=.855,gw=2*Math.PI/(Sp-Mp);function Cd(r,t,n=1){let a=!1,o=0,c=0;return{get active(){return a},interrupt(){c=0},update(u,f){return u===a?(c=0,a):(c||(o=f),c++,f-o>=(u?r:t)&&c>=(u?n:1)&&(a=u,c=0),a)}}}function xw(r,t){const[n,a,,o]=r.slice(t,t+4),c=ei(n,a),u=ei(a,o),f=ei(n,o),d=(c*c+u*u-f*f)/Math.max(1e-9,2*c*u);return ei(o,r[0])<=ei(a,r[0])*1.1?0:d<-.5?2:d<-.2?1:0}function vw(){let r,t,n,a,o,c,u,f;const d=()=>{r=Cd(60,60),t=Cd(60,60),n=Cd(120,60,3),a=null,u=null,f=!1,o=-1/0,c=!1};return d(),function(g,x,v,y=1){const M=r.active?175:f?140:60;if(!g?.length)return c=!0,u=null,v-o>=M?d():(r.interrupt(),t.interrupt(),n.interrupt()),{visible:!!a,x:a?.x??.5,y:a?.y??.5,pinched:r.active,palm:t.active,spreading:f,fist:n.active,steering:!1,turnRadians:0,tiltRadians:0};c&&v-o>=M&&d(),c=!1;const S=x?.length?x:g.map(Et=>({...Et,y:Et.y/y})),b=Math.max(1e-5,ei(S[5],S[17]),.78*ei(S[0],S[9])),_=ei(S[4],S[8])/b,w=(Et,Ut)=>Math.hypot(g[Et].x-g[Ut].x,(g[Et].y-g[Ut].y)/y),A=Math.max(1e-5,w(5,17),.78*w(0,9)),N=w(4,8)/A,O=_<.82?Math.min(_,N):_,L=[5,9,13,17].map(Et=>xw(S,Et)),F=L.filter(Et=>Et===2).length,C=[8,12,16,20].filter(Et=>ei(S[Et],S[0])<ei(S[Et-2],S[0])*1.04).length>=3&&F===0,T=ei(S[8],S[0])<.9*ei(S[5],S[0]),H=(g[2].y-g[4].y)/y,Y=Math.min(g[5].y,g[6].y,g[9].y,g[10].y),K=C&&O>.6&&H>Math.max(.4*A,Math.abs(g[4].x-g[2].x))&&g[4].y<Y-.18*A*y&&g[4].y<g[3].y&&g[3].y<g[2].y,Q=C&&!K&&(T||O>=.6),at=r.update(!Q&&(r.active?O<.6:O<=.35),v),I=n.update(Q&&!at,v),et=F>=3&&L.every(Boolean),Z=Math.min(...[5,9,13,17].map(Et=>ei(S[4],S[Et])))<.53*b&&ei(S[4],S[17])<1.09*b,st=et&&!Z&&O>.6,U=t.update(st,v);I?f=!1:U&&!at&&(f=!0);const W=at||O<=.35,pt=cs(1-(at?(g[4].x+g[8].x)/2:g[8].x),0,1),dt=cs(at?(g[4].y+g[8].y)/2:g[8].y,0,1),Mt=1-mu.reduce((Et,Ut)=>Et+g[Ut].x,0)/mu.length,Rt=mu.reduce((Et,Ut)=>Et+g[Ut].y,0)/mu.length,vt=!W&&!Q&&!I&&!K;let yt=0,Xt=0;if(vt){(!u||v-o>250)&&(u={x:Mt,y:Rt});const Et=.004,Ut=.003,me=cs(u.x,Mt-Et,Mt+Et),Kt=cs(u.y,Rt-Ut,Rt+Ut),le=cs(u.x,Mp,Sp);yt=(cs(me,Mp,Sp)-le)*gw,Xt=(Kt-u.y)*Math.PI,u.x=me,u.y=Kt}else u=null;if(a){const Et=cs((v-o)/1e3,.008,.12),Ut=Math.hypot(pt-a.x,dt-a.y)/Et,me=cs((Ut-.1)/1.1,0,1),Kt=1-Math.exp(-2*Math.PI*(1.8+19*me*me)*Et);a.x+=(pt-a.x)*Kt,a.y+=(dt-a.y)*Kt}else a={x:pt,y:dt};return o=v,{visible:!0,...a,pinched:at,palm:!at&&U,spreading:f,fist:!at&&I,steering:vt,turnRadians:yt,tiltRadians:Xt}}}const _w={sdk:["vision_bundle.mjs","text/javascript"],loader:["vision_wasm_nosimd_internal.js","text/javascript"],wasm:["vision_wasm_nosimd_internal.wasm","application/wasm"],simdLoader:["vision_wasm_internal.js","text/javascript"],simdWasm:["vision_wasm_internal.wasm","application/wasm"],model:["hand_landmarker.task","application/octet-stream"]};function r_(r){const t={NotAllowedError:"摄像头权限未开启，请在浏览器中允许访问。",NotFoundError:"未找到摄像头，请连接设备后重试。",NotReadableError:"摄像头正被占用，关闭其他摄像应用后重试。"};return r.name==="AbortError"?r:new Error(t[r.name]||r.message||"摄像头连接失败。")}function gu(r,t){const[n,a]=_w[r],o=document.getElementById("hands-"+r);if(!o)return new URL("./hands/"+n,document.baseURI).href;const c=o.textContent.trim(),u=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(c):Uint8Array.from(atob(c),d=>d.charCodeAt(0)),f=URL.createObjectURL(new Blob([u],{type:a}));return t.push(f),f}async function yw(r,t){const n=URL.createObjectURL(new Blob([mw],{type:"text/javascript"}));let a;if(typeof OffscreenCanvas<"u"&&typeof createImageBitmap=="function")try{a=new Worker(n);const u=async x=>x.startsWith("blob:")?(await fetch(x,{signal:t})).blob():x,[f,d,p]=await Promise.all([u(r.sdk),u(r.files.wasmLoaderPath),u(r.files.wasmBinaryPath)]);await new Promise((x,v)=>{const y=()=>v(new DOMException("已关闭手势","AbortError")),M=b=>_=>{t.removeEventListener("abort",S),b(_)},S=M(y);a.onerror=M(b=>v(new Error(b.message))),a.onmessage=M(({data:b})=>{b.kind==="ready"?x():v(new Error(b.message))}),t.addEventListener("abort",S,{once:!0}),t.aborted?S():a.postMessage({kind:"init",sdk:f,files:{wasmLoaderPath:d,wasmBinaryPath:p},model:r.model})});let g;return{async detect(x,v){const y=await createImageBitmap(x);if(t.aborted)throw y.close(),new DOMException("已关闭手势","AbortError");return new Promise((M,S)=>{g=S,a.onmessage=({data:b})=>b.kind==="result"?M(b):S(new Error(b.message)),a.onerror=b=>S(new Error(b.message)),a.postMessage({kind:"frame",bitmap:y,time:v},[y])})},close(){a.terminate(),g?.(new DOMException("已关闭手势","AbortError"))}}}catch(u){if(a?.terminate(),t.aborted)throw u}finally{URL.revokeObjectURL(n)}else URL.revokeObjectURL(n);const{HandLandmarker:o}=await import(r.sdk),c=await o.createFromOptions(r.files,{baseOptions:{modelAssetBuffer:new Uint8Array(r.model),delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.6,minTrackingConfidence:.55});return{detect(u,f){const d=c.detectForVideo(u,f);return{image:d.landmarks[0],world:d.worldLandmarks[0]}},close:()=>c.close()}}async function bw(r,{onFrame:t,onStatus:n=()=>{},onError:a=()=>{},signal:o}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("摄像头需要安全上下文。请用 Chrome 或 Edge 打开离线文件，或使用 HTTPS / localhost。");const c=new AbortController,u=[],f=vw();let d,p,g=0,x=!1,v;function y(_){_!==v&&(v=_,n(_))}function M(){x||(x=!0,c.abort(),o?.removeEventListener("abort",M),cancelAnimationFrame(g),p?.close(),d?.getTracks().forEach(_=>_.stop()),d&&r.srcObject===d&&(r.srcObject=null),u.forEach(_=>URL.revokeObjectURL(_)),t({visible:!1,x:.5,y:.5,pinched:!1,palm:!1,fist:!1}))}function S(){if(x||o?.aborted)throw new DOMException("已关闭手势","AbortError")}function b(_){x||(M(),a(r_(_)))}o?.addEventListener("abort",M,{once:!0});try{S(),y("等待摄像头授权"),d=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1}),x&&d.getTracks().forEach(C=>C.stop()),S(),d.getVideoTracks()[0].addEventListener("ended",()=>b(new Error("摄像头已断开，请重新连接。")),{once:!0}),r.muted=!0,r.playsInline=!0,r.srcObject=d,await r.play(),S(),y("载入本地手势模型");const _=gu("sdk",u),w=await fetch(gu("model",u),{signal:c.signal});if(!w.ok)throw new Error("本地手势模型读取失败。");const A=await w.arrayBuffer();S();const N=C=>yw({sdk:_,model:A,files:{wasmLoaderPath:gu(C?"simdLoader":"loader",u),wasmBinaryPath:gu(C?"simdWasm":"wasm",u)}},c.signal);if(WebAssembly.validate(Uint8Array.of(0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11)))try{p=await N(!0)}catch(C){if(c.signal.aborted)throw C}p??=await N(!1),x&&p.close(),S(),y("等待手掌进入画面");let L=-1,F=!1;async function V(C){if(x||(g=requestAnimationFrame(V),F||document.hidden||r.readyState<2))return;const T=r.getVideoPlaybackQuality?.().totalVideoFrames||r.currentTime;if(T!==L){L=T,F=!0;try{const{image:H,world:Y}=await p.detect(r,C);if(x)return;const K=f(H,Y,C,r.videoWidth/r.videoHeight),Q=t(K);y(K.visible?K.fist?"握拳 · 星光回位":K.pinched?Q?"捏合 · 已选中照片":"捏合 · 等待相框":K.palm?"张掌 · 星光绽放":K.steering?"移动手掌 · 旋转圣诞树":"跟踪手掌":"等待手掌进入画面")}catch(H){b(H)}finally{F=!1}}}return g=requestAnimationFrame(V),M}catch(_){throw M(),r_(_)}}const Mw={star:z.createElement(z.Fragment,null,z.createElement("path",{d:"m12 1.5 2.4 7.8L22.5 12l-8.1 2.7-2.4 7.8-2.4-7.8L1.5 12l8.1-2.7Z"}),z.createElement("path",{d:"m4 4 3 3m10 10 3 3m0-16-3 3M7 17l-3 3"})),tree:z.createElement(z.Fragment,null,z.createElement("path",{d:"m12 3 5 7h-3l5 6H5l5-6H7Z"}),z.createElement("path",{d:"M12 16v5"})),spark:z.createElement(z.Fragment,null,z.createElement("path",{d:"m9 5 1.8 5.2L16 12l-5.2 1.8L9 19l-1.8-5.2L2 12l5.2-1.8Z"}),z.createElement("path",{d:"m18 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"})),firework:z.createElement("path",{d:"M12 2v5m0 4h.01M5.6 4.6l3.6 3.6M2 11h5m10 0h5m-3.6-6.4-3.6 3.6M5.6 17.4l3.6-3.6m5.6 0 3.6 3.6M12 15v7"}),sliders:z.createElement(z.Fragment,null,z.createElement("path",{d:"M4 6h6m4 0h6M4 12h2m4 0h10M4 18h9m4 0h3"}),z.createElement("circle",{cx:"12",cy:"6",r:"2"}),z.createElement("circle",{cx:"8",cy:"12",r:"2"}),z.createElement("circle",{cx:"15",cy:"18",r:"2"})),album:z.createElement(z.Fragment,null,z.createElement("rect",{x:"3",y:"5",width:"17",height:"15",rx:"2"}),z.createElement("circle",{cx:"8",cy:"10",r:"1.4"}),z.createElement("path",{d:"m4 17 4-3 3 2 4-5 5 6M7 2h14"})),gift:z.createElement(z.Fragment,null,z.createElement("path",{d:"M4 11v9h16v-9M3 7h18v4H3zM12 7v13"}),z.createElement("path",{d:"M12 7H8.9A2.4 2.4 0 1 1 11 3.5L12 7Zm0 0h3.1A2.4 2.4 0 1 0 13 3.5L12 7Z"})),full:z.createElement("path",{d:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"}),hand:z.createElement(z.Fragment,null,z.createElement("path",{d:"M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v7c0 4.2-2.5 7.5-6.5 7.5-2.3 0-4.2-1.1-5.8-3.4L3 13c-1-1.6 1-3.2 2.2-2L7 13"})),sound:z.createElement(z.Fragment,null,z.createElement("path",{d:"M3 10h4l5-4v12l-5-4H3Zm12-2a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"})),mute:z.createElement(z.Fragment,null,z.createElement("path",{d:"M3 10h4l5-4v12l-5-4H3Zm13-1 5 6m0-6-5 6"})),play:z.createElement("path",{d:"m8 5 11 7-11 7z",fill:"currentColor",stroke:"none"}),pause:z.createElement(z.Fragment,null,z.createElement("path",{d:"M8 5v14m8-14v14",strokeWidth:"3"})),next:z.createElement(z.Fragment,null,z.createElement("path",{d:"m6 6 9 6-9 6Z",fill:"currentColor",stroke:"none"}),z.createElement("path",{d:"M18 6v12"})),close:z.createElement("path",{d:"m6 6 12 12M18 6 6 18"}),minus:z.createElement("path",{d:"M5 12h14"}),plus:z.createElement("path",{d:"M5 12h14M12 5v14"}),link:z.createElement(z.Fragment,null,z.createElement("path",{d:"m9 15 6-6m-4-2 2-2a4 4 0 0 1 6 6l-2 2m-4 4-2 2a4 4 0 0 1-6-6l2-2"})),mouse:z.createElement(z.Fragment,null,z.createElement("rect",{x:"6",y:"2",width:"12",height:"19",rx:"6"}),z.createElement("path",{d:"M12 3v6"})),orbit:z.createElement(z.Fragment,null,z.createElement("ellipse",{cx:"12",cy:"12",rx:"10",ry:"4.5",transform:"rotate(-27 12 12)"}),z.createElement("circle",{cx:"12",cy:"12",r:"4.8"})),zoom:z.createElement(z.Fragment,null,z.createElement("circle",{cx:"10",cy:"10",r:"6"}),z.createElement("path",{d:"m15 15 5 5M7 10h6m-3-3v6"})),upload:z.createElement(z.Fragment,null,z.createElement("path",{d:"M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"})),camera:z.createElement(z.Fragment,null,z.createElement("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}),z.createElement("path",{d:"m16 10 6-3v10l-6-3"})),headphones:z.createElement(z.Fragment,null,z.createElement("path",{d:"M4 14v-2a8 8 0 0 1 16 0v2"}),z.createElement("rect",{x:"3",y:"12",width:"4",height:"8",rx:"2"}),z.createElement("rect",{x:"17",y:"12",width:"4",height:"8",rx:"2"})),eye:z.createElement(z.Fragment,null,z.createElement("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"}),z.createElement("circle",{cx:"12",cy:"12",r:"2.8"}))};function un({name:r,size:t=18,...n}){return z.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...n},Mw[r])}function Sw(){const r=de.useRef();return de.useEffect(()=>{const t=r.current.getContext("2d"),n=180;let a=1207;const o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=t.createLinearGradient(0,0,n,n);c.addColorStop(0,"#040f19"),c.addColorStop(.6,"#1c454b"),c.addColorStop(1,"#879ba3"),t.fillStyle=c,t.fillRect(0,0,n,n);for(let u=0;u<180;u++)t.fillStyle="rgba(219,233,223,"+o()*.8+")",t.fillRect(o()*n,o()*n,1.4,1.4);for(let u=0;u<n;u+=1.3){const f=60+Math.sin(u*.045)*14-u*.15,d=t.createLinearGradient(0,f-58,0,f+8);d.addColorStop(0,"#69eab000"),d.addColorStop(.85,"#69eab04a"),d.addColorStop(1,"#69eab000"),t.fillStyle=d,t.fillRect(u,f-56,1.5,65)}for(let u=0;u<3;u++){t.fillStyle=["#617e85","#35535d","#122c36"][u],t.beginPath(),t.moveTo(0,n);for(let f=0;f<=n;f+=2)t.lineTo(f,110+u*16+Math.cos(f*.044+u*2)*13+Math.sin(f*.069)*7+o()*3);t.lineTo(n,n),t.fill()}t.strokeStyle="#b99c64",t.lineWidth=.7,t.strokeRect(8,8,164,164),t.font="italic 18px Georgia",t.fillStyle="#f0e6cf",t.fillText("Nocturne",17,153)},[]),z.createElement("canvas",{ref:r,width:"180",height:"180",className:"cover","aria-hidden":"true"})}function Ew({ready:r,onStart:t,onSkip:n}){const a=de.useRef(null),[o,c]=de.useState(!1);de.useEffect(()=>{const f=a.current;return f.showModal(),()=>f.close()},[]);function u(){if(!(o||!r)){if(matchMedia("(prefers-reduced-motion: reduce)").matches){n();return}c(!0),t()}}return z.createElement("dialog",{ref:a,className:"prelude"+(o?" unsealed":""),"aria-label":"圣诞来信",onCancel:f=>{f.preventDefault(),n()}},z.createElement("div",{className:"letter-night","aria-hidden":"true"}),z.createElement("div",{className:"letter-desk"},z.createElement("button",{className:"envelope","aria-label":"拆开信封","aria-disabled":!r||o,onClick:u},z.createElement("span",{className:"letter-card"},z.createElement("em",{lang:"en"},"Merry Christmas"),z.createElement("span",null,"愿今夜的星光，落在你身旁")),z.createElement("span",{className:"envelope-pocket","aria-hidden":"true"}),z.createElement("span",{className:"envelope-lid","aria-hidden":"true"}),z.createElement("span",{className:"envelope-seal","aria-hidden":"true"},"✵"),z.createElement("span",{className:"envelope-address","aria-hidden":"true"},z.createElement("i",{lang:"en"},"For you"),z.createElement("small",null,"亲启"))),z.createElement("div",{className:"letter-caption"},z.createElement("span",{lang:"en"},"Aurora Noël"),z.createElement("p",null,r?"轻点火漆，拆开圣诞来信":"正在点亮星光…"))),z.createElement("button",{className:"opening-skip",onClick:n},"跳过开场 ",z.createElement("span",{"aria-hidden":"true"},"↗")))}function Tw({topics:r,onDismiss:t,introductory:n}){const a=de.useRef(null),o=de.useRef(null);return de.useEffect(()=>{const c=a.current;return c.showModal(),o.current.focus(),()=>c.close()},[]),z.createElement("dialog",{className:"guide-booklet",ref:a,"aria-labelledby":"guide-booklet-title",onCancel:c=>{c.preventDefault(),t()}},z.createElement("div",{className:"booklet-paper"},z.createElement("button",{type:"button",className:"booklet-close","aria-label":"合上手册",onClick:t},z.createElement(un,{name:"close",size:18})),z.createElement("div",{className:"booklet-heading"},z.createElement("div",{className:"booklet-brand"},z.createElement(un,{name:"star",size:14}),z.createElement("span",{lang:"fr"},"Aurora Noël")),z.createElement("h2",{id:"guide-booklet-title",ref:o,tabIndex:-1},"使用手册")),z.createElement("div",{className:"booklet-topics"},r.map(({title:c,icon:u,pointer:f,gesture:d})=>z.createElement("section",{className:"booklet-topic",key:c},z.createElement("h3",null,z.createElement("span",null,z.createElement(un,{name:u,size:18})),c),z.createElement("dl",null,z.createElement("div",null,z.createElement("dt",null,"鼠标 / 触屏"),z.createElement("dd",null,f.map(([,p])=>p).join("，"))),d&&z.createElement("div",null,z.createElement("dt",null,"手势"),z.createElement("dd",null,d[1])))))),z.createElement("div",{className:"booklet-actions"},z.createElement("p",null,z.createElement(un,{name:"camera",size:15}),"在右下角启用摄像头，即可使用手势。"),z.createElement("button",{type:"button",className:"booklet-continue",onClick:t},n?"进入场景":"返回场景"))))}function o_(){const r=new Date;if(Z_(r))return null;const t=r.getFullYear()+ +(r.getMonth()===11&&r.getDate()>25),n=Math.ceil((new Date(t,11,25)-r)/1e3);return[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60]}function Aw(){const[r,t]=de.useState(o_);return de.useEffect(()=>{let n;function a(){clearTimeout(n),t(o_()),document.hidden||(n=setTimeout(a,1e3-Date.now()%1e3))}return a(),document.addEventListener("visibilitychange",a),()=>{clearTimeout(n),document.removeEventListener("visibilitychange",a)}},[]),z.createElement("aside",{className:"christmas-clock","aria-label":"圣诞倒计时"},z.createElement("div",{className:"clock-caption"},r?"距离圣诞节":"圣诞快乐"),z.createElement("div",{className:"clock-values",role:"timer","aria-live":"off"},(r??[0,0,0,0]).map((n,a)=>z.createElement("div",{key:a},z.createElement("strong",null,String(n).padStart(2,"0")),z.createElement("small",null,["天","时","分","秒"][a])))))}const ww=["圣诞快乐，愿你和家人平安喜乐。","愿平安夜的钟声，为你捎来远方的问候。","祝你圣诞快乐，新年如意！","愿这个圣诞，有人陪你吃一顿热腾腾的团圆饭。","愿圣诞树下，有一份让你会心一笑的礼物。","祝你和挚爱的人，共度一个温暖的平安夜。","愿今夜的星光照亮归途，家里的灯正为你亮着。","圣诞快乐！愿你许下的心愿，在来年一一实现。","送你一声圣诞问候，愿你岁岁安康。","愿圣诞的欢笑，常伴你和你牵挂的人。","无论相隔多远，都祝你有个美好的圣诞节。","愿这个圣诞留给你一段值得珍藏的回忆。","Merry Christmas to you and your family!","Wishing you a peaceful Christmas Eve.","May your home be filled with love and laughter this Christmas.","Merry Christmas and a Happy New Year!","Sending you a warm Christmas hug from afar.","May you spend Christmas with the people you love.","Wishing you good health and happiness this Christmas.","May the joy of Christmas stay with you all year."];function Rw(r){if(!r.cards.length){r.cards=[...ww];for(let t=r.cards.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[r.cards[t],r.cards[n]]=[r.cards[n],r.cards[t]]}r.cards.at(-1)===r.last&&r.cards.reverse()}return r.last=r.cards.pop()}function Cw({ref:r}){const[t,n]=de.useState([]),a=de.useRef(0),o=de.useRef({cards:[],last:null});return de.useImperativeHandle(r,()=>({drop(){const c=Math.random(),u={id:++a.current,text:Rw(o.current),hue:["#943d49","#306556","#345b76"][Math.floor(Math.random()*3)],height:84+c*5.5,scale:.8+c*.24,drift:(Math.random()-.5)*105,yaw:-32+Math.random()*17,tilt:(Math.random()-.5)*44,spin:(Math.random()-.5)*80,fallMs:570+Math.round(c*55+Math.random()*60)},f=Array.from({length:8},()=>Math.random());n(d=>{const p=x=>Math.min(1,...d.map(v=>Math.abs(v.x-x))),g=f.reduce((x,v)=>p(v)>p(x)?v:x);return[...d.slice(-9),{...u,x:g}]})}}),[]),z.createElement("div",{className:"wish-sky","aria-live":"polite","aria-relevant":"additions"},t.map(c=>z.createElement("div",{key:c.id,className:"wish-drop",style:{"--x":c.x,"--height":c.height+"%","--fall-distance":c.height+"dvh","--tilt":c.tilt+"deg","--yaw":c.yaw+"deg","--spin":c.spin+"deg","--drift":c.drift+"px","--scale":c.scale,"--fall":c.fallMs+"ms","--wrap":c.hue},onAnimationEnd:u=>{u.target===u.currentTarget&&u.animationName==="wish-lifetime"&&n(f=>f.filter(d=>d.id!==c.id))}},z.createElement("div",{className:"wish-shadow","aria-hidden":"true"}),z.createElement("div",{className:"wish-size","aria-hidden":"true"},z.createElement("div",{className:"wish-drift"},z.createElement("div",{className:"wish-fall"},z.createElement("div",{className:"wish-parcel"},z.createElement("div",{className:"wish-face front"}),z.createElement("div",{className:"wish-face side"}),z.createElement("div",{className:"wish-face reverse"}),z.createElement("div",{className:"wish-face left"}),z.createElement("div",{className:"wish-interior"}),z.createElement("div",{className:"wish-lid"},z.createElement("div",{className:"wish-lid-top"},z.createElement("i",null),z.createElement("i",null)),z.createElement("div",{className:"wish-lid-front"}),z.createElement("div",{className:"wish-lid-side"})))))),z.createElement("div",{className:"wish-paper",lang:/^[A-Za-z]/.test(c.text)?"en":"zh-CN"},z.createElement("span",{"aria-hidden":"true"},"✧"),c.text))))}const Dw=["N","NE","E","SE","S","SW","W","NW"],Uw=[["tree","tree","圣诞树"],["float","spark","星光漂浮"]],Lw=[["guide","操作指南"],["scene","布置"],["album","相册"],["music","音乐"],["settings","设置"]],Ep=["MP3","M4A","AAC","WAV","OGG","OPUS","FLAC"],Nw=Ep.map(r=>"."+r.toLowerCase()).join(","),Tp=[{title:"旋转与缩放",icon:"orbit",pointer:[["旋转视角","拖动画面旋转"],["拉近或拉远","滚轮或双指缩放"]],gesture:["旋转圣诞树","左右移动手掌转动树身和相框，上下移动调整视角"]},{title:"绽放星光",icon:"spark",pointer:[["绽放星光","按住画面绽放，松开聚拢"]],gesture:["绽放星光","五指张开绽放，握拳收回"]},{title:"查看照片",icon:"album",pointer:[["查看照片","悬停或轻点相框"]],gesture:["选择照片","捏合选中镜头前最近的相框，松开归位"]},{title:"礼物与天气",icon:"gift",pointer:[["落下礼物","右键落礼"],["切换天气","在布置中切换天气"]]}],Pw=[["鼠标与触屏","mouse",Tp.flatMap(r=>r.pointer)],["摄像头手势","hand",Tp.map(r=>r.gesture).filter(Boolean)]],Ow={visible:!1,pinched:!1,palm:!1,fist:!1};function dl({icon:r,label:t,onClick:n,className:a="",...o}){return z.createElement("button",{className:"icon-btn "+a,title:t,"aria-label":t,onClick:n,...o},z.createElement(un,{name:r}))}function Dd({label:r,value:t,min:n,max:a,step:o=1,onChange:c}){return z.createElement("label",{className:"range"},z.createElement("span",null,r,z.createElement("output",null,t.toLocaleString("en-US"))),z.createElement("input",{type:"range",min:n,max:a,step:o,value:t,style:{"--pct":(t-n)/(a-n)*100+"%"},onChange:u=>c(+u.target.value)}))}function zw(){const[r,t]=de.useState(!0),[n,a]=de.useState(null),o=de.useRef(null),c=de.useRef(),u=de.useRef(),f=de.useRef(),d=de.useRef(),p=de.useRef(),g=de.useRef(),x=de.useRef(),v=de.useRef(),y=de.useRef(),[M,S]=de.useState("tree"),[b,_]=de.useState(bp),[w,A]=de.useState(""),[N,O]=de.useState([]),[L,F]=de.useState(""),[V,C]=de.useState(""),[T,H]=de.useState(!1),[Y,K]=de.useState(eo),[Q,at]=de.useState({...Q_,playing:!1,loading:!1}),[I,et]=de.useState(!1),[Z,st]=de.useState(Fs[0].recording?null:Fs[0]),[U,W]=de.useState(!1),[pt,dt]=de.useState("off"),[Mt,Rt]=de.useState("摄像头未启用"),[tt,vt]=de.useState(!1),[yt,Xt]=de.useState(!1),Et=J=>{F(J),clearTimeout(y.current),y.current=setTimeout(()=>F(""),4800)};de.useEffect(()=>{const J=pw(at,qt=>Et(qt.message));f.current=J;let wt;const Ot=requestAnimationFrame(()=>{try{wt=ow(c.current,J,qt=>{p.current?.style.setProperty("--bearing",-qt*2+"px")},()=>o.current?.drop()),u.current=wt,Xt(!0),wt.album.list().then(O).catch(qt=>Et("相册读取失败 · "+qt.message))}catch(qt){console.error(qt),C("三维场景需要 WebGL 2。请在浏览器设置中开启图形加速，或尝试低配模式。")}}),Tt=qt=>{qt.preventDefault(),C("图形设备连接已中断。请重新打开页面以恢复场景。")},Ct=c.current;return Ct.addEventListener("webglcontextlost",Tt),()=>{cancelAnimationFrame(Ot),Ct.removeEventListener("webglcontextlost",Tt),v.current?.abort(),wt?.dispose(),J.dispose(),clearTimeout(y.current)}},[]),de.useEffect(()=>{u.current?.config(b)},[b,yt]),de.useEffect(()=>{u.current?.setWeather(Y)},[Y,yt]),de.useEffect(()=>{u.current?.setMode(M)},[M,yt]),de.useEffect(()=>{const J=wt=>{wt.key==="Escape"&&!n&&A("")};return window.addEventListener("keydown",J),()=>window.removeEventListener("keydown",J)},[n]);function Ut(J,wt){_(Ot=>({...Ot,[J]:wt}))}function me(J){A(wt=>wt===J?"":J)}function Kt(){_({...bp}),K(eo)}function le(){Kt(),S("tree"),u.current.resetView(),Et("已恢复默认布置和视角")}function X(){t(!1),a("intro")}function re(){u.current?.finishEntrance(),X()}function Qt(){v.current?.abort(),v.current=null,u.current?.hand(Ow),dt("off"),Rt("摄像头未启用")}async function ce(){if(pt!=="off"){Qt();return}const J=new AbortController;v.current=J,dt("loading"),Rt("正在连接摄像头");try{await bw(d.current,{signal:J.signal,onStatus:wt=>{J.signal.aborted||Rt(wt)},onError:wt=>{J.signal.aborted||(Qt(),Et(wt.message))},onFrame:wt=>{if(!J.signal.aborted)return u.current?.hand(wt)}}),J.signal.aborted||dt("on")}catch(wt){J.signal.aborted||(Qt(),Et(wt.message))}}async function Ht(J){if(!(!J?.length||!u.current)){H(!0);try{const wt=await u.current.album.add(J);O(wt),Et("照片已保存到本机相册")}catch(wt){Et("添加失败 · "+wt.message)}finally{H(!1),g.current&&(g.current.value="")}}}const Se=(J,...wt)=>{f.current?.[J](...wt)?.catch(Ot=>Et(Ot.message))};function Wt(J){Se("stop"),st(J),W(!0),A("")}function te(J,...wt){W(!1),st(null),Se(J,...wt)}function B(){if(!Z){Se("toggle");return}U?W(!1):Wt(Z)}function R(J){J.recording?te("choose",J.id):Wt(J)}function lt(){const J=Fs.findIndex(wt=>wt.id===(Z??Q).id);R(Fs[(J+1)%Fs.length])}function $(J){if(!J.length)return;if(J.length>1){Et("请一次选择一个音频文件。");return}const wt=J[0],Ot=wt.name.match(/\.([^.]+)$/)?.[1].toUpperCase();if(!wt.size||!Ep.includes(Ot)){Et("请选择下方所列格式的有效音频文件。");return}te("importFile",wt)}const ut=Q.playing||Q.loading,ft=Z??Q,Pt=()=>{const J=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();J?J.catch(()=>Et("此浏览器未开放全屏功能")):Et("此浏览器未开放全屏功能")};return z.createElement("main",{className:r&&!V?"has-prelude":""},z.createElement("canvas",{ref:c,className:"world","aria-label":"可旋转和缩放的三维极光圣诞树"}),z.createElement("div",{className:"shade"}),z.createElement(Cw,{ref:o}),z.createElement("header",null,z.createElement("div",{className:"brand"},z.createElement("span",{className:"brandmark"},z.createElement(un,{name:"star",size:27})),z.createElement("span",null,"极光观测站",z.createElement("small",null,"AURORA OBSERVATORY"))),z.createElement("div",{className:"compass","aria-hidden":"true",ref:p},z.createElement("div",{className:"tape"},Array.from({length:13},(J,wt)=>{const Ot=wt-2;return z.createElement("span",{key:Ot,style:{left:Ot*90}},Dw[(Ot+8)%8])})),z.createElement("em",null)),z.createElement("div",{className:"header-actions"},z.createElement("button",{className:"sound-btn "+(Q.playing?"on":""),onClick:B},z.createElement("i",{className:"bars"},z.createElement("b",null),z.createElement("b",null),z.createElement("b",null),z.createElement("b",null)),U?"关闭在线播放器":Q.loading?"正在载入音乐":Q.playing?"音乐已开启":"开启音乐"),z.createElement("span",{className:"short-rule"}),z.createElement(dl,{icon:"full",label:"切换全屏",onClick:Pt}))),z.createElement("section",{className:"hero "+(w?"obscured":""),"aria-label":"展示模式"},z.createElement("div",{className:"eyebrow"},z.createElement("i",null)," 极光圣诞树"),z.createElement("h1",null,"Aurora",z.createElement("br",null),z.createElement("em",null,"Noël",z.createElement("span",null,"."))),z.createElement("div",{className:"mode-switch","aria-label":"展示模式"},Uw.map(([J,wt,Ot])=>z.createElement("button",{key:J,"aria-pressed":M===J,onClick:()=>S(J)},z.createElement(un,{name:wt,size:16}),Ot))),z.createElement(Aw,null)),z.createElement("nav",{className:"tools"},z.createElement("button",{"aria-expanded":!!w,onClick:()=>A(w?"":"guide")},z.createElement(un,{name:"sliders"}),"控制面板"),z.createElement("button",{type:"button",className:"firework-button",title:"放烟花","aria-label":"放烟花",disabled:!yt,onClick:()=>u.current?.launchFirework()},z.createElement(un,{name:"firework",size:17}),z.createElement("span",null,"烟花"))),w&&z.createElement("section",{className:"drawer","aria-label":"控制面板"},z.createElement("div",{className:"drawer-head"},z.createElement("h2",null,z.createElement(un,{name:"sliders",size:17})," 控制面板"),z.createElement(dl,{icon:"close",label:"关闭面板",onClick:()=>A("")})),z.createElement("nav",{className:"panel-pages","aria-label":"面板栏目"},Lw.map(([J,wt])=>z.createElement("button",{key:J,"aria-current":w===J?"page":void 0,onClick:()=>A(J)},wt))),z.createElement("div",{key:w,className:"panel-content"},w==="guide"&&Pw.map(([J,wt,Ot])=>z.createElement("section",{key:J,className:"guide-group"},z.createElement("h3",null,z.createElement(un,{name:wt,size:15}),J),z.createElement("dl",null,Ot.map(([Tt,Ct])=>z.createElement("div",{key:Tt},z.createElement("dt",null,Tt),z.createElement("dd",null,Ct)))))),w==="guide"&&z.createElement("button",{className:"text-btn",onClick:()=>a("panel")},"打开使用手册"),w==="scene"&&z.createElement(z.Fragment,null,z.createElement("fieldset",{className:"weather-switch"},z.createElement("legend",null,"天气"),z.createElement("div",null,Object.entries(jr).map(([J,wt])=>z.createElement("button",{key:J,type:"button","aria-pressed":Y===J,onClick:()=>K(J)},wt.label)))),z.createElement(Dd,{label:"星光粒子",value:b.count,min:1e3,max:1e4,step:100,onChange:J=>Ut("count",J)}),z.createElement("div",{className:"palette"},[["gold","主色"],["accent","点缀色"]].map(([J,wt])=>z.createElement("label",{key:J},wt,z.createElement("input",{type:"color","aria-label":wt,value:b[J],onChange:Ot=>Ut(J,Ot.target.value)})))),z.createElement(Dd,{label:"金属礼盒",value:b.gifts,min:0,max:600,onChange:J=>Ut("gifts",J)}),z.createElement(Dd,{label:"玻璃彩球",value:b.balls,min:0,max:600,onChange:J=>Ut("balls",J)}),z.createElement("button",{className:"text-btn",onClick:Kt},"恢复默认布置")),w==="album"&&z.createElement(z.Fragment,null,z.createElement("p",null,"照片保存在此浏览器中，添加后会环绕树身。"),z.createElement("input",{ref:g,type:"file",accept:"image/jpeg,image/png,image/webp",multiple:!0,hidden:!0,onChange:J=>Ht(J.target.files)}),z.createElement("button",{className:"drop",disabled:T||!yt,onDragOver:J=>J.preventDefault(),onDrop:J=>{J.preventDefault(),T||Ht(J.dataTransfer.files)},onClick:()=>g.current.click()},z.createElement(un,{name:"upload"}),z.createElement("strong",null,T?"正在装框…":"添加照片"),z.createElement("small",null,"JPG / PNG / WEBP")),z.createElement("div",{className:"thumbs"},N.map(J=>z.createElement("figure",{key:J.id},z.createElement("img",{src:J.url,alt:J.name}),z.createElement("button",{"aria-label":"移除 "+J.name,onClick:async()=>{try{O(await u.current.album.remove(J.id))}catch(wt){Et(wt.message)}}},"×"))))),w==="music"&&z.createElement(z.Fragment,null,z.createElement("h3",{className:"music-heading"},"默认歌单"),z.createElement("ul",{className:"music-tracks","aria-label":"默认歌单"},Fs.map(J=>z.createElement("li",{key:J.id},z.createElement("button",{type:"button",className:"music-track","aria-current":ft.id===J.id?"true":void 0,onClick:()=>R(J)},z.createElement("span",{className:"music-track-icon"},z.createElement(un,{name:!Z&&ut&&Q.id===J.id?"pause":"play",size:15})),z.createElement("span",{className:"music-track-name",lang:"en"},z.createElement("strong",null,J.title),J.artist&&z.createElement("small",null,J.artist)))))),z.createElement("details",{className:"audio-file-import"},z.createElement("summary",null,"导入音频文件"),z.createElement("input",{ref:x,type:"file","aria-label":"音频文件",accept:Nw,hidden:!0,onChange:J=>{$(J.currentTarget.files),J.currentTarget.value=""}}),z.createElement("button",{type:"button",className:"drop"+(I?" is-dragging":""),"aria-describedby":"audio-file-types",onClick:()=>x.current.click(),onDragOver:J=>{J.preventDefault(),J.dataTransfer.types.includes("Files")&&(J.dataTransfer.dropEffect="copy",et(!0))},onDragLeave:J=>{J.currentTarget.contains(J.relatedTarget)||et(!1)},onDrop:J=>{J.preventDefault(),et(!1),$(J.dataTransfer.files)}},z.createElement(un,{name:"upload"}),z.createElement("strong",null,"点击选择或拖入音频文件")),z.createElement("small",{id:"audio-file-types"},"支持 ",Ep.join(" / ")))),w==="settings"&&z.createElement(z.Fragment,null,z.createElement("p",null,"恢复默认天气、配色、粒子和装饰数量，并回到圣诞树的初始视角。"),z.createElement("button",{className:"confirm",disabled:!yt,onClick:le},"重置场景")))),z.createElement("section",{className:"player "+(Q.playing?"playing":""),"aria-label":"音乐播放器"},z.createElement("button",{className:"art-btn",title:"音乐设置","aria-label":"音乐设置",onClick:()=>me("music")},z.createElement(Sw,null)),z.createElement("button",{className:"track-name",title:"选择音乐",onClick:()=>me("music")},z.createElement("small",null,z.createElement(un,{name:"headphones",size:12}),Z?"在线音乐":Q.imported?"本机音频":"圣诞曲目"),z.createElement("strong",null,ft.title),(ft.artist||ft.english)&&z.createElement("em",null,ft.artist||ft.english)),z.createElement("button",{className:"play-btn","aria-label":Z?U?"关闭在线播放器":"打开在线播放器":Q.loading?"取消载入":Q.playing?"暂停":"播放",onClick:B},z.createElement(un,{name:U?"close":ut?"pause":"play",size:18})),z.createElement(dl,{icon:"next",label:"下一首",onClick:lt})),U&&Z&&z.createElement("section",{className:"online-music-player","aria-label":"在线播放器"},z.createElement("div",{className:"online-music-head"},z.createElement("span",null,"Apple Music"),z.createElement(dl,{icon:"close",label:"关闭 Apple Music",onClick:()=>W(!1)})),navigator.onLine?z.createElement("iframe",{key:Z.id,title:Z.title+" · Apple Music",height:"150",allow:"autoplay *; encrypted-media *",src:"https://embed.music.apple.com/us/album/"+Z.album+"?i="+Z.id+"&l=zh-Hans"}):z.createElement("p",null,"联网后可播放在线曲目。"),z.createElement("div",{className:"online-music-actions"},z.createElement("button",{type:"button",onClick:()=>te("choose",em[0].id)},"播放离线曲目"),z.createElement("a",{href:"https://music.apple.com/us/song/"+Z.id,target:"_blank",rel:"noreferrer"},"在 Apple Music 打开 ↗"))),z.createElement("section",{className:"camera-card "+(tt?"fold ":"")+(pt==="on"?"stream":"")},z.createElement("div",{className:"cam-head"},z.createElement("span",null,z.createElement(un,{name:"hand",size:15}),"手势控制"),z.createElement(dl,{icon:tt?"plus":"minus",label:tt?"展开预览":"收起预览",onClick:()=>vt(!tt)})),z.createElement("div",{className:"cam-body"},z.createElement("video",{muted:!0,playsInline:!0,ref:d}),z.createElement("i",{className:"corner tl"}),z.createElement("i",{className:"corner tr"}),z.createElement("i",{className:"corner bl"}),z.createElement("i",{className:"corner br"}),pt!=="on"&&z.createElement("button",{className:"cam-start",onClick:ce,disabled:!yt},z.createElement(un,{name:"hand",size:24}),pt==="loading"?"取消连接":"启用摄像头"),pt==="on"&&z.createElement("button",{className:"cam-stop",onClick:Qt},"关闭")),z.createElement("div",{className:"cam-status"},z.createElement("i",null),Mt)),z.createElement("footer",null,z.createElement("div",{className:"status"},z.createElement("i",null),yt?"场景实时渲染":V?"场景未启动":"正在点亮星光"),z.createElement("div",{className:"hints"},z.createElement("span",null,z.createElement(un,{name:"orbit"}),"拖动旋转"),z.createElement("span",null,z.createElement(un,{name:"zoom"}),"滚轮 / 双指缩放"),z.createElement("span",null,z.createElement(un,{name:"spark"}),"右键落礼 · 左键按住绽放")),z.createElement("div",{className:"signature"},"AURORA NOËL")),L&&z.createElement("div",{role:"status",className:"toast"},L),V&&z.createElement("div",{className:"failure"},z.createElement("h2",null,"场景暂未启动"),z.createElement("p",null,V),z.createElement("a",{href:"?lite"},"打开低配模式")),r&&!V&&z.createElement(Ew,{ready:yt,onStart:()=>u.current.beginEntrance(X),onSkip:re}),n&&!V&&z.createElement(Tw,{topics:Tp,introductory:n==="intro",onDismiss:()=>a(null)}))}lb.createRoot(document.getElementById("root")).render(z.createElement(zw,null));
