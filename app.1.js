'use strict';
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();
var Ic={exports:{}};
var Qi={};
var Cc={exports:{}};
var te={};
var da=Symbol.for("react.element");
var Am=Symbol.for("react.portal");
var hm=Symbol.for("react.fragment");
var vm=Symbol.for("react.strict_mode");
var ym=Symbol.for("react.profiler");
var xm=Symbol.for("react.provider");
var Em=Symbol.for("react.context");
var Im=Symbol.for("react.forward_ref");
var Cm=Symbol.for("react.suspense");
var km=Symbol.for("react.memo");
var Qm=Symbol.for("react.lazy");
var qs=Symbol.iterator;
function Bm(e){return e===null||typeof e!="object"?null:(e=qs&&e[qs]||e["@@iterator"],typeof e=="function"?e:null)}
var kc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}};
var Qc=Object.assign;
var Bc={};
function gr(e,t,n){this.props=e,this.context=t,this.refs=Bc,this.updater=n||kc}
gr.prototype.isReactComponent={};
gr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};
gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};
function Sc(){}
Sc.prototype=gr.prototype;
function Rl(e,t,n){this.props=e,this.context=t,this.refs=Bc,this.updater=n||kc}
var Ml=Rl.prototype=new Sc;
Ml.constructor=Rl;
Qc(Ml,gr.prototype);
Ml.isPureReactComponent=!0;
var Fs=Array.isArray;
var Nc=Object.prototype.hasOwnProperty;
var Ul={current:null};
var wc={key:!0,ref:!0,__self:!0,__source:!0};
function jc(e,t,n){var r,a={},o=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(o=""+t.key),t)Nc.call(t,r)&&!wc.hasOwnProperty(r)&&(a[r]=t[r]);var s=arguments.length-2;if(s===1)a.children=n;else if(1<s){for(var c=Array(s),u=0;u<s;u++)c[u]=arguments[u+2];a.children=c}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)a[r]===void 0&&(a[r]=s[r]);return{$$typeof:da,type:e,key:o,ref:l,props:a,_owner:Ul.current}}
function Sm(e,t){return{$$typeof:da,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}
function Vl(e){return typeof e=="object"&&e!==null&&e.$$typeof===da}
function Nm(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}
var bs=/\/+/g;
function Li(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Nm(""+e.key):t.toString(36)}
function Ga(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(o){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case da:case Am:l=!0}}if(l)return l=e,a=a(l),e=r===""?"."+Li(l,0):r,Fs(a)?(n="",e!=null&&(n=e.replace(bs,"$&/")+"/"),Ga(a,t,n,"",function(u){return u})):a!=null&&(Vl(a)&&(a=Sm(a,n+(!a.key||l&&l.key===a.key?"":(""+a.key).replace(bs,"$&/")+"/")+e)),t.push(a)),1;if(l=0,r=r===""?".":r+":",Fs(e))for(var s=0;s<e.length;s++){o=e[s];var c=r+Li(o,s);l+=Ga(o,t,n,c,a)}else if(c=Bm(e),typeof c=="function")for(e=c.call(e),s=0;!(o=e.next()).done;)o=o.value,c=r+Li(o,s++),l+=Ga(o,t,n,c,a);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}
function va(e,t,n){if(e==null)return e;var r=[],a=0;return Ga(e,r,"","",function(o){return t.call(n,o,a++)}),r}
function wm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}
var De={current:null};
var Da={transition:null};
var jm={ReactCurrentDispatcher:De,ReactCurrentBatchConfig:Da,ReactCurrentOwner:Ul};
function Rc(){throw Error("act(...) is not supported in production builds of React.")}
te.Children={map:va,forEach:function(e,t,n){va(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return va(e,function(){t++}),t},toArray:function(e){return va(e,function(t){return t})||[]},only:function(e){if(!Vl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};
te.Component=gr;
te.Fragment=hm;
te.Profiler=ym;
te.PureComponent=Rl;
te.StrictMode=vm;
te.Suspense=Cm;
te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jm;
te.act=Rc;
te.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Qc({},e.props),a=e.key,o=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,l=Ul.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(c in t)Nc.call(t,c)&&!wc.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&s!==void 0?s[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){s=Array(c);for(var u=0;u<c;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:da,type:e.type,key:a,ref:o,props:r,_owner:l}};
te.createContext=function(e){return e={$$typeof:Em,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:xm,_context:e},e.Consumer=e};
te.createElement=jc;
te.createFactory=function(e){var t=jc.bind(null,e);return t.type=e,t};
te.createRef=function(){return{current:null}};
te.forwardRef=function(e){return{$$typeof:Im,render:e}};
te.isValidElement=Vl;
te.lazy=function(e){return{$$typeof:Qm,_payload:{_status:-1,_result:e},_init:wm}};
te.memo=function(e,t){return{$$typeof:km,type:e,compare:t===void 0?null:t}};
te.startTransition=function(e){var t=Da.transition;Da.transition={};try{e()}finally{Da.transition=t}};
te.unstable_act=Rc;
te.useCallback=function(e,t){return De.current.useCallback(e,t)};
te.useContext=function(e){return De.current.useContext(e)};
te.useDebugValue=function(){};
te.useDeferredValue=function(e){return De.current.useDeferredValue(e)};
te.useEffect=function(e,t){return De.current.useEffect(e,t)};
te.useId=function(){return De.current.useId()};
te.useImperativeHandle=function(e,t,n){return De.current.useImperativeHandle(e,t,n)};
te.useInsertionEffect=function(e,t){return De.current.useInsertionEffect(e,t)};
te.useLayoutEffect=function(e,t){return De.current.useLayoutEffect(e,t)};
te.useMemo=function(e,t){return De.current.useMemo(e,t)};
te.useReducer=function(e,t,n){return De.current.useReducer(e,t,n)};
te.useRef=function(e){return De.current.useRef(e)};
te.useState=function(e){return De.current.useState(e)};
te.useSyncExternalStore=function(e,t,n){return De.current.useSyncExternalStore(e,t,n)};
te.useTransition=function(){return De.current.useTransition()};
te.version="18.3.1";
Cc.exports=te;
var E=Cc.exports;
var Rm=E;
var Mm=Symbol.for("react.element");
var Um=Symbol.for("react.fragment");
var Vm=Object.prototype.hasOwnProperty;
var zm=Rm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
var qm={key:!0,ref:!0,__self:!0,__source:!0};
function Mc(e,t,n){var r,a={},o=null,l=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)Vm.call(t,r)&&!qm.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:Mm,type:e,key:o,ref:l,props:a,_owner:zm.current}}
Qi.Fragment=Um;
Qi.jsx=Mc;
Qi.jsxs=Mc;
Ic.exports=Qi;
var i=Ic.exports;
var Uc={exports:{}};
var tt={};
var Vc={exports:{}};
var zc={};
(function(e){function t(R,D){var b=R.length;R.push(D);e:for(;0<b;){var O=b-1>>>1,$=R[O];if(0<a($,D))R[O]=D,R[b]=$,b=O;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var D=R[0],b=R.pop();if(b!==D){R[0]=b;e:for(var O=0,$=R.length,se=$>>>1;O<se;){var ne=2*(O+1)-1,de=R[ne],h=ne+1,U=R[h];if(0>a(de,b))h<$&&0>a(U,de)?(R[O]=U,R[h]=b,O=h):(R[O]=de,R[ne]=b,O=ne);else if(h<$&&0>a(U,b))R[O]=U,R[h]=b,O=h;else break e}}return D}function a(R,D){var b=R.sortIndex-D.sortIndex;return b!==0?b:R.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var c=[],u=[],g=1,y=null,f=3,v=!1,I=!1,A=!1,j=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(R){for(var D=n(u);D!==null;){if(D.callback===null)r(u);else if(D.startTime<=R)r(u),D.sortIndex=D.expirationTime,t(c,D);else break;D=n(u)}}function x(R){if(A=!1,m(R),!I)if(n(c)!==null)I=!0,P(C);else{var D=n(u);D!==null&&Ce(x,D.startTime-R)}}function C(R,D){I=!1,A&&(A=!1,p(S),S=-1),v=!0;var b=f;try{for(m(D),y=n(c);y!==null&&(!(y.expirationTime>D)||R&&!W());){var O=y.callback;if(typeof O=="function"){y.callback=null,f=y.priorityLevel;var $=O(y.expirationTime<=D);D=e.unstable_now(),typeof $=="function"?y.callback=$:y===n(c)&&r(c),m(D)}else r(c);y=n(c)}if(y!==null)var se=!0;else{var ne=n(u);ne!==null&&Ce(x,ne.startTime-D),se=!1}return se}finally{y=null,f=b,v=!1}}var B=!1,k=null,S=-1,Q=5,N=-1;function W(){return!(e.unstable_now()-N<Q)}function q(){if(k!==null){var R=e.unstable_now();N=R;var D=!0;try{D=k(!0,R)}finally{D?M():(B=!1,k=null)}}else B=!1}var M;if(typeof d=="function")M=function(){d(q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ce=ae.port2;ae.port1.onmessage=q,M=function(){ce.postMessage(null)}}else M=function(){j(q,0)};function P(R){k=R,B||(B=!0,M())}function Ce(R,D){S=j(function(){R(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){I||v||(I=!0,P(C))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(R){switch(f){case 1:case 2:case 3:var D=3;break;default:D=f}var b=f;f=D;try{return R()}finally{f=b}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,D){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var b=f;f=R;try{return D()}finally{f=b}},e.unstable_scheduleCallback=function(R,D,b){var O=e.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?O+b:O):b=O,R){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=b+$,R={id:g++,callback:D,priorityLevel:R,startTime:b,expirationTime:$,sortIndex:-1},b>O?(R.sortIndex=b,t(u,R),n(c)===null&&R===n(u)&&(A?(p(S),S=-1):A=!0,Ce(x,b-O))):(R.sortIndex=$,t(c,R),I||v||(I=!0,P(C))),R},e.unstable_shouldYield=W,e.unstable_wrapCallback=function(R){var D=f;return function(){var b=f;f=D;try{return R.apply(this,arguments)}finally{f=b}}}})(zc);
Vc.exports=zc;
var Fm=Vc.exports;
var bm=E;
var $e=Fm;
function z(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}
var qc=new Set;
var Jr={};
function Vn(e,t){lr(e,t),lr(e+"Capture",t)}
function lr(e,t){for(Jr[e]=t,e=0;e<t.length;e++)qc.add(t[e])}
var qt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u");
var wo=Object.prototype.hasOwnProperty;
var Gm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
var Gs={};
var Ds={};
function Dm(e){return wo.call(Ds,e)?!0:wo.call(Gs,e)?!1:Gm.test(e)?Ds[e]=!0:(Gs[e]=!0,!1)}
function Ym(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}
function Km(e,t,n,r){if(t===null||typeof t>"u"||Ym(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}
function Ye(e,t,n,r,a,o,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=l}
var Re={};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Re[e]=new Ye(e,0,!1,e,null,!1,!1)});
[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Re[t]=new Ye(t,1,!1,e[1],null,!1,!1)});
["contentEditable","draggable","spellCheck","value"].forEach(function(e){Re[e]=new Ye(e,2,!1,e.toLowerCase(),null,!1,!1)});
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Re[e]=new Ye(e,2,!1,e,null,!1,!1)});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Re[e]=new Ye(e,3,!1,e.toLowerCase(),null,!1,!1)});
["checked","multiple","muted","selected"].forEach(function(e){Re[e]=new Ye(e,3,!0,e,null,!1,!1)});
["capture","download"].forEach(function(e){Re[e]=new Ye(e,4,!1,e,null,!1,!1)});
["cols","rows","size","span"].forEach(function(e){Re[e]=new Ye(e,6,!1,e,null,!1,!1)});
["rowSpan","start"].forEach(function(e){Re[e]=new Ye(e,5,!1,e.toLowerCase(),null,!1,!1)});
var zl=/[\-:]([a-z])/g;
function ql(e){return e[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(zl,ql);Re[t]=new Ye(t,1,!1,e,null,!1,!1)});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(zl,ql);Re[t]=new Ye(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});
["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(zl,ql);Re[t]=new Ye(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});
["tabIndex","crossOrigin"].forEach(function(e){Re[e]=new Ye(e,1,!1,e.toLowerCase(),null,!1,!1)});
Re.xlinkHref=new Ye("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src","href","action","formAction"].forEach(function(e){Re[e]=new Ye(e,1,!1,e.toLowerCase(),null,!0,!0)});
function Fl(e,t,n,r){var a=Re.hasOwnProperty(t)?Re[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Km(t,n,a,r)&&(n=null),r||a===null?Dm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}
var Dt=bm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
var ya=Symbol.for("react.element");
var Gn=Symbol.for("react.portal");
var Dn=Symbol.for("react.fragment");
var bl=Symbol.for("react.strict_mode");
var jo=Symbol.for("react.profiler");
var Fc=Symbol.for("react.provider");
var bc=Symbol.for("react.context");
var Gl=Symbol.for("react.forward_ref");
var Ro=Symbol.for("react.suspense");
var Mo=Symbol.for("react.suspense_list");
var Dl=Symbol.for("react.memo");
var Tt=Symbol.for("react.lazy");
var Gc=Symbol.for("react.offscreen");
var Ys=Symbol.iterator;
function xr(e){return e===null||typeof e!="object"?null:(e=Ys&&e[Ys]||e["@@iterator"],typeof e=="function"?e:null)}
var he=Object.assign;
var Pi;
function Mr(e){if(Pi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Pi=t&&t[1]||""}return`
`+Pi+e}
var Xi=!1;
function Hi(e,t){if(!e||Xi)return"";Xi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),o=r.stack.split(`
`),l=a.length-1,s=o.length-1;1<=l&&0<=s&&a[l]!==o[s];)s--;for(;1<=l&&0<=s;l--,s--)if(a[l]!==o[s]){if(l!==1||s!==1)do if(l--,s--,0>s||a[l]!==o[s]){var c=`
`+a[l].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=l&&0<=s);break}}}finally{Xi=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Mr(e):""}
function Tm(e){switch(e.tag){case 5:return Mr(e.type);case 16:return Mr("Lazy");case 13:return Mr("Suspense");case 19:return Mr("SuspenseList");case 0:case 2:case 15:return e=Hi(e.type,!1),e;case 11:return e=Hi(e.type.render,!1),e;case 1:return e=Hi(e.type,!0),e;default:return""}}
function Uo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Dn:return"Fragment";case Gn:return"Portal";case jo:return"Profiler";case bl:return"StrictMode";case Ro:return"Suspense";case Mo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case bc:return(e.displayName||"Context")+".Consumer";case Fc:return(e._context.displayName||"Context")+".Provider";case Gl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Dl:return t=e.displayName||null,t!==null?t:Uo(e.type)||"Memo";case Tt:t=e._payload,e=e._init;try{return Uo(e(t))}catch{}}return null}
function Wm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uo(t);case 8:return t===bl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}
function ln(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}
function Dc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}
function Zm(e){var t=Dc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}
function xa(e){e._valueTracker||(e._valueTracker=Zm(e))}
function Yc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Dc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}
function _a(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}
function Vo(e,t){var n=t.checked;return he({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}
function Ks(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ln(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}
function Kc(e,t){t=t.checked,t!=null&&Fl(e,"checked",t,!1)}
function zo(e,t){Kc(e,t);var n=ln(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?qo(e,t.type,n):t.hasOwnProperty("defaultValue")&&qo(e,t.type,ln(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}
function Ts(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}
function qo(e,t,n){(t!=="number"||_a(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}
var Ur=Array.isArray;
function $n(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ln(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}
function Fo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(z(91));return he({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}
function Ws(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(z(92));if(Ur(n)){if(1<n.length)throw Error(z(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ln(n)}}
function Tc(e,t){var n=ln(t.value),r=ln(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}
function Zs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}
function Wc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function bo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Wc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}
var Ea;
var Zc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ea=Ea||document.createElement("div"),Ea.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ea.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});
function Or(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}
var qr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0};
var Jm=["Webkit","ms","Moz","O"];
Object.keys(qr).forEach(function(e){Jm.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),qr[t]=qr[e]})});
function Jc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||qr.hasOwnProperty(e)&&qr[e]?(""+t).trim():t+"px"}
function Oc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=Jc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}
var Om=he({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function Go(e,t){if(t){if(Om[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(z(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(z(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(z(61))}if(t.style!=null&&typeof t.style!="object")throw Error(z(62))}}
function Do(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}
var Yo=null;
function Yl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}
var Ko=null;
var er=null;
var tr=null;
function Js(e){if(e=pa(e)){if(typeof Ko!="function")throw Error(z(280));var t=e.stateNode;t&&(t=ji(t),Ko(e.stateNode,e.type,t))}}
function Lc(e){er?tr?tr.push(e):tr=[e]:er=e}
function Pc(){if(er){var e=er,t=tr;if(tr=er=null,Js(e),t)for(e=0;e<t.length;e++)Js(t[e])}}
function Xc(e,t){return e(t)}
function Hc(){}
var _i=!1;
function _c(e,t,n){if(_i)return e(t,n);_i=!0;try{return Xc(e,t,n)}finally{_i=!1,(er!==null||tr!==null)&&(Hc(),Pc())}}
function Lr(e,t){var n=e.stateNode;if(n===null)return null;var r=ji(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}
var To=!1;
if(qt)try{var Er={};Object.defineProperty(Er,"passive",{get:function(){To=!0}}),window.addEventListener("test",Er,Er),window.removeEventListener("test",Er,Er)}catch{To=!1}
function Lm(e,t,n,r,a,o,l,s,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(g){this.onError(g)}}
var Fr=!1;
var $a=null;
var ei=!1;
var Wo=null;
var Pm={onError:function(e){Fr=!0,$a=e}};
function Xm(e,t,n,r,a,o,l,s,c){Fr=!1,$a=null,Lm.apply(Pm,arguments)}
function Hm(e,t,n,r,a,o,l,s,c){if(Xm.apply(this,arguments),Fr){if(Fr){var u=$a;Fr=!1,$a=null}else throw Error(z(198));ei||(ei=!0,Wo=u)}}
function zn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}
function $c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}
function Os(e){if(zn(e)!==e)throw Error(z(188))}
function _m(e){var t=e.alternate;if(!t){if(t=zn(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return Os(a),e;if(o===r)return Os(a),t;o=o.sibling}throw Error(z(188))}if(n.return!==r.return)n=a,r=o;else{for(var l=!1,s=a.child;s;){if(s===n){l=!0,n=a,r=o;break}if(s===r){l=!0,r=a,n=o;break}s=s.sibling}if(!l){for(s=o.child;s;){if(s===n){l=!0,n=o,r=a;break}if(s===r){l=!0,r=o,n=a;break}s=s.sibling}if(!l)throw Error(z(189))}}if(n.alternate!==r)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}
function ed(e){return e=_m(e),e!==null?td(e):null}
function td(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=td(e);if(t!==null)return t;e=e.sibling}return null}
var nd=$e.unstable_scheduleCallback;
var Ls=$e.unstable_cancelCallback;
var $m=$e.unstable_shouldYield;
var ep=$e.unstable_requestPaint;
var xe=$e.unstable_now;
var tp=$e.unstable_getCurrentPriorityLevel;
var Kl=$e.unstable_ImmediatePriority;
var rd=$e.unstable_UserBlockingPriority;
var ti=$e.unstable_NormalPriority;
var np=$e.unstable_LowPriority;
var ad=$e.unstable_IdlePriority;
var Bi=null;
var Bt=null;
function rp(e){if(Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(Bi,e,void 0,(e.current.flags&128)===128)}catch{}}
var vt=Math.clz32?Math.clz32:op;
var ap=Math.log;
var ip=Math.LN2;
function op(e){return e>>>=0,e===0?32:31-(ap(e)/ip|0)|0}
var Ia=64;
var Ca=4194304;
function Vr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}
function ni(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,l=n&268435455;if(l!==0){var s=l&~a;s!==0?r=Vr(s):(o&=l,o!==0&&(r=Vr(o)))}else l=n&~a,l!==0?r=Vr(l):o!==0&&(r=Vr(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&a)&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-vt(t),a=1<<n,r|=e[n],t&=~a;return r}
function lp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function sp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-vt(o),s=1<<l,c=a[l];c===-1?(!(s&n)||s&r)&&(a[l]=lp(s,t)):c<=t&&(e.expiredLanes|=s),o&=~s}}
function Zo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}
function id(){var e=Ia;return Ia<<=1,!(Ia&4194240)&&(Ia=64),e}
function $i(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}
function fa(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-vt(t),e[t]=n}
function up(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-vt(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}
function Tl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-vt(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}
var oe=0;
function od(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}
var ld;
var Wl;
var sd;
var ud;
var cd;
var Jo=!1;
var ka=[];
var Ht=null;
var _t=null;
var $t=null;
var Pr=new Map;
var Xr=new Map;
var Zt=[];
var cp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Ps(e,t){switch(e){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":_t=null;break;case"mouseover":case"mouseout":$t=null;break;case"pointerover":case"pointerout":Pr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xr.delete(t.pointerId)}}
function Ir(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=pa(t),t!==null&&Wl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}
function dp(e,t,n,r,a){switch(t){case"focusin":return Ht=Ir(Ht,e,t,n,r,a),!0;case"dragenter":return _t=Ir(_t,e,t,n,r,a),!0;case"mouseover":return $t=Ir($t,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Pr.set(o,Ir(Pr.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Xr.set(o,Ir(Xr.get(o)||null,e,t,n,r,a)),!0}return!1}
function dd(e){var t=yn(e.target);if(t!==null){var n=zn(t);if(n!==null){if(t=n.tag,t===13){if(t=$c(n),t!==null){e.blockedOn=t,cd(e.priority,function(){sd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}
function Ya(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Oo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Yo=r,n.target.dispatchEvent(r),Yo=null}else return t=pa(n),t!==null&&Wl(t),e.blockedOn=n,!1;t.shift()}return!0}
function Xs(e,t,n){Ya(e)&&n.delete(t)}
function fp(){Jo=!1,Ht!==null&&Ya(Ht)&&(Ht=null),_t!==null&&Ya(_t)&&(_t=null),$t!==null&&Ya($t)&&($t=null),Pr.forEach(Xs),Xr.forEach(Xs)}
function Cr(e,t){e.blockedOn===t&&(e.blockedOn=null,Jo||(Jo=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,fp)))}
function Hr(e){function t(a){return Cr(a,e)}if(0<ka.length){Cr(ka[0],e);for(var n=1;n<ka.length;n++){var r=ka[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ht!==null&&Cr(Ht,e),_t!==null&&Cr(_t,e),$t!==null&&Cr($t,e),Pr.forEach(t),Xr.forEach(t),n=0;n<Zt.length;n++)r=Zt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Zt.length&&(n=Zt[0],n.blockedOn===null);)dd(n),n.blockedOn===null&&Zt.shift()}
var nr=Dt.ReactCurrentBatchConfig;
var ri=!0;
function mp(e,t,n,r){var a=oe,o=nr.transition;nr.transition=null;try{oe=1,Zl(e,t,n,r)}finally{oe=a,nr.transition=o}}
function pp(e,t,n,r){var a=oe,o=nr.transition;nr.transition=null;try{oe=4,Zl(e,t,n,r)}finally{oe=a,nr.transition=o}}
function Zl(e,t,n,r){if(ri){var a=Oo(e,t,n,r);if(a===null)uo(e,t,r,ai,n),Ps(e,r);else if(dp(a,e,t,n,r))r.stopPropagation();else if(Ps(e,r),t&4&&-1<cp.indexOf(e)){for(;a!==null;){var o=pa(a);if(o!==null&&ld(o),o=Oo(e,t,n,r),o===null&&uo(e,t,r,ai,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else uo(e,t,r,null,n)}}
var ai=null;
function Oo(e,t,n,r){if(ai=null,e=Yl(r),e=yn(e),e!==null)if(t=zn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=$c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ai=e,null}
function fd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tp()){case Kl:return 1;case rd:return 4;case ti:case np:return 16;case ad:return 536870912;default:return 16}default:return 16}}
var Ot=null;
var Jl=null;
var Ka=null;
function md(){if(Ka)return Ka;var e,t=Jl,n=t.length,r,a="value"in Ot?Ot.value:Ot.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===a[o-r];r++);return Ka=a.slice(e,1<r?1-r:void 0)}
function Ta(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}
function Qa(){return!0}
function Hs(){return!1}
function nt(e){function t(n,r,a,o,l){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Qa:Hs,this.isPropagationStopped=Hs,this}return he(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qa)},persist:function(){},isPersistent:Qa}),t}
var Ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0};
var Ol=nt(Ar);
var ma=he({},Ar,{view:0,detail:0});
var gp=nt(ma);
var eo;
var to;
var kr;
var Si=he({},ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ll,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(eo=e.screenX-kr.screenX,to=e.screenY-kr.screenY):to=eo=0,kr=e),eo)},movementY:function(e){return"movementY"in e?e.movementY:to}});
var _s=nt(Si);
var Ap=he({},Si,{dataTransfer:0});
var hp=nt(Ap);
var vp=he({},ma,{relatedTarget:0});
var no=nt(vp);
var yp=he({},Ar,{animationName:0,elapsedTime:0,pseudoElement:0});
var xp=nt(yp);
var Ep=he({},Ar,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}});
var Ip=nt(Ep);
var Cp=he({},Ar,{data:0});
var $s=nt(Cp);
var kp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"};
var Qp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"};
var Bp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};
function Sp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Bp[e])?!!t[e]:!1}
function Ll(){return Sp}
var Np=he({},ma,{key:function(e){if(e.key){var t=kp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ta(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ll,charCode:function(e){return e.type==="keypress"?Ta(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ta(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}});
var wp=nt(Np);
var jp=he({},Si,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0});
var eu=nt(jp);
var Rp=he({},ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ll});
var Mp=nt(Rp);
var Up=he({},Ar,{propertyName:0,elapsedTime:0,pseudoElement:0});
var Vp=nt(Up);
var zp=he({},Si,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0});
var qp=nt(zp);
var Fp=[9,13,27,32];
var Pl=qt&&"CompositionEvent"in window;
var br=null;
qt&&"documentMode"in document&&(br=document.documentMode);
var bp=qt&&"TextEvent"in window&&!br;
var pd=qt&&(!Pl||br&&8<br&&11>=br);
var tu=" ";
var nu=!1;
function gd(e,t){switch(e){case"keyup":return Fp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}
function Ad(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}
var Yn=!1;
function Gp(e,t){switch(e){case"compositionend":return Ad(t);case"keypress":return t.which!==32?null:(nu=!0,tu);case"textInput":return e=t.data,e===tu&&nu?null:e;default:return null}}
function Dp(e,t){if(Yn)return e==="compositionend"||!Pl&&gd(e,t)?(e=md(),Ka=Jl=Ot=null,Yn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return pd&&t.locale!=="ko"?null:t.data;default:return null}}
var Yp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};
function ru(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Yp[e.type]:t==="textarea"}
function hd(e,t,n,r){Lc(r),t=ii(t,"onChange"),0<t.length&&(n=new Ol("onChange","change",null,n,r),e.push({event:n,listeners:t}))}
var Gr=null;
var _r=null;
function Kp(e){Nd(e,0)}
function Ni(e){var t=Wn(e);if(Yc(t))return e}
function Tp(e,t){if(e==="change")return t}
var vd=!1;
if(qt){var ro;if(qt){var ao="oninput"in document;if(!ao){var au=document.createElement("div");au.setAttribute("oninput","return;"),ao=typeof au.oninput=="function"}ro=ao}else ro=!1;vd=ro&&(!document.documentMode||9<document.documentMode)}
function iu(){Gr&&(Gr.detachEvent("onpropertychange",yd),_r=Gr=null)}
function yd(e){if(e.propertyName==="value"&&Ni(_r)){var t=[];hd(t,_r,e,Yl(e)),_c(Kp,t)}}
function Wp(e,t,n){e==="focusin"?(iu(),Gr=t,_r=n,Gr.attachEvent("onpropertychange",yd)):e==="focusout"&&iu()}
function Zp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ni(_r)}
function Jp(e,t){if(e==="click")return Ni(t)}
function Op(e,t){if(e==="input"||e==="change")return Ni(t)}
function Lp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}
var xt=typeof Object.is=="function"?Object.is:Lp;
function $r(e,t){if(xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!wo.call(t,a)||!xt(e[a],t[a]))return!1}return!0}
function ou(e){for(;e&&e.firstChild;)e=e.firstChild;return e}
function lu(e,t){var n=ou(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ou(n)}}
function xd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}
function Ed(){for(var e=window,t=_a();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=_a(e.document)}return t}
function Xl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}
function Pp(e){var t=Ed(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&xd(n.ownerDocument.documentElement,n)){if(r!==null&&Xl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=lu(n,o);var l=lu(n,r);a&&l&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}
var Xp=qt&&"documentMode"in document&&11>=document.documentMode;
var Kn=null;
var Lo=null;
var Dr=null;
var Po=!1;
function su(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Po||Kn==null||Kn!==_a(r)||(r=Kn,"selectionStart"in r&&Xl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Dr&&$r(Dr,r)||(Dr=r,r=ii(Lo,"onSelect"),0<r.length&&(t=new Ol("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Kn)))}
function Ba(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}
var Tn={animationend:Ba("Animation","AnimationEnd"),animationiteration:Ba("Animation","AnimationIteration"),animationstart:Ba("Animation","AnimationStart"),transitionend:Ba("Transition","TransitionEnd")};
var io={};
var Id={};
qt&&(Id=document.createElement("div").style,"AnimationEvent"in window||(delete Tn.animationend.animation,delete Tn.animationiteration.animation,delete Tn.animationstart.animation),"TransitionEvent"in window||delete Tn.transitionend.transition);
function wi(e){if(io[e])return io[e];if(!Tn[e])return e;var t=Tn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Id)return io[e]=t[n];return e}
var Cd=wi("animationend");
var kd=wi("animationiteration");
var Qd=wi("animationstart");
var Bd=wi("transitionend");
var Sd=new Map;
var uu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function cn(e,t){Sd.set(e,t),Vn(t,[e])}
for(var oo=0;oo<uu.length;oo++){var lo=uu[oo],Hp=lo.toLowerCase(),_p=lo[0].toUpperCase()+lo.slice(1);cn(Hp,"on"+_p)}
cn(Cd,"onAnimationEnd");
cn(kd,"onAnimationIteration");
cn(Qd,"onAnimationStart");
cn("dblclick","onDoubleClick");
cn("focusin","onFocus");
cn("focusout","onBlur");
cn(Bd,"onTransitionEnd");
lr("onMouseEnter",["mouseout","mouseover"]);
lr("onMouseLeave",["mouseout","mouseover"]);
lr("onPointerEnter",["pointerout","pointerover"]);
lr("onPointerLeave",["pointerout","pointerover"]);
Vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));
Vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Vn("onBeforeInput",["compositionend","keypress","textInput","paste"]);
Vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));
Vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
Vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var zr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
var $p=new Set("cancel close invalid load scroll toggle".split(" ").concat(zr));
function cu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Hm(r,t,void 0,e),e.currentTarget=null}
function Nd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var l=r.length-1;0<=l;l--){var s=r[l],c=s.instance,u=s.currentTarget;if(s=s.listener,c!==o&&a.isPropagationStopped())break e;cu(a,s,u),o=c}else for(l=0;l<r.length;l++){if(s=r[l],c=s.instance,u=s.currentTarget,s=s.listener,c!==o&&a.isPropagationStopped())break e;cu(a,s,u),o=c}}}if(ei)throw e=Wo,ei=!1,Wo=null,e}
function fe(e,t){var n=t[el];n===void 0&&(n=t[el]=new Set);var r=e+"__bubble";n.has(r)||(wd(t,e,2,!1),n.add(r))}
function so(e,t,n){var r=0;t&&(r|=4),wd(n,e,r,t)}
var Sa="_reactListening"+Math.random().toString(36).slice(2);
function ea(e){if(!e[Sa]){e[Sa]=!0,qc.forEach(function(n){n!=="selectionchange"&&($p.has(n)||so(n,!1,e),so(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sa]||(t[Sa]=!0,so("selectionchange",!1,t))}}
function wd(e,t,n,r){switch(fd(t)){case 1:var a=mp;break;case 4:a=pp;break;default:a=Zl}n=a.bind(null,t,n,e),a=void 0,!To||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}
function uo(e,t,n,r,a){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var s=r.stateNode.containerInfo;if(s===a||s.nodeType===8&&s.parentNode===a)break;if(l===4)for(l=r.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===a||c.nodeType===8&&c.parentNode===a))return;l=l.return}for(;s!==null;){if(l=yn(s),l===null)return;if(c=l.tag,c===5||c===6){r=o=l;continue e}s=s.parentNode}}r=r.return}_c(function(){var u=o,g=Yl(n),y=[];e:{var f=Sd.get(e);if(f!==void 0){var v=Ol,I=e;switch(e){case"keypress":if(Ta(n)===0)break e;case"keydown":case"keyup":v=wp;break;case"focusin":I="focus",v=no;break;case"focusout":I="blur",v=no;break;case"beforeblur":case"afterblur":v=no;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=_s;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=hp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Mp;break;case Cd:case kd:case Qd:v=xp;break;case Bd:v=Vp;break;case"scroll":v=gp;break;case"wheel":v=qp;break;case"copy":case"cut":case"paste":v=Ip;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=eu}var A=(t&4)!==0,j=!A&&e==="scroll",p=A?f!==null?f+"Capture":null:f;A=[];for(var d=u,m;d!==null;){m=d;var x=m.stateNode;if(m.tag===5&&x!==null&&(m=x,p!==null&&(x=Lr(d,p),x!=null&&A.push(ta(d,x,m)))),j)break;d=d.return}0<A.length&&(f=new v(f,I,null,n,g),y.push({event:f,listeners:A}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",f&&n!==Yo&&(I=n.relatedTarget||n.fromElement)&&(yn(I)||I[Ft]))break e;if((v||f)&&(f=g.window===g?g:(f=g.ownerDocument)?f.defaultView||f.parentWindow:window,v?(I=n.relatedTarget||n.toElement,v=u,I=I?yn(I):null,I!==null&&(j=zn(I),I!==j||I.tag!==5&&I.tag!==6)&&(I=null)):(v=null,I=u),v!==I)){if(A=_s,x="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(A=eu,x="onPointerLeave",p="onPointerEnter",d="pointer"),j=v==null?f:Wn(v),m=I==null?f:Wn(I),f=new A(x,d+"leave",v,n,g),f.target=j,f.relatedTarget=m,x=null,yn(g)===u&&(A=new A(p,d+"enter",I,n,g),A.target=m,A.relatedTarget=j,x=A),j=x,v&&I)t:{for(A=v,p=I,d=0,m=A;m;m=qn(m))d++;for(m=0,x=p;x;x=qn(x))m++;for(;0<d-m;)A=qn(A),d--;for(;0<m-d;)p=qn(p),m--;for(;d--;){if(A===p||p!==null&&A===p.alternate)break t;A=qn(A),p=qn(p)}A=null}else A=null;v!==null&&du(y,f,v,A,!1),I!==null&&j!==null&&du(y,j,I,A,!0)}}e:{if(f=u?Wn(u):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var C=Tp;else if(ru(f))if(vd)C=Op;else{C=Zp;var B=Wp}else(v=f.nodeName)&&v.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(C=Jp);if(C&&(C=C(e,u))){hd(y,C,n,g);break e}B&&B(e,f,u),e==="focusout"&&(B=f._wrapperState)&&B.controlled&&f.type==="number"&&qo(f,"number",f.value)}switch(B=u?Wn(u):window,e){case"focusin":(ru(B)||B.contentEditable==="true")&&(Kn=B,Lo=u,Dr=null);break;case"focusout":Dr=Lo=Kn=null;break;case"mousedown":Po=!0;break;case"contextmenu":case"mouseup":case"dragend":Po=!1,su(y,n,g);break;case"selectionchange":if(Xp)break;case"keydown":case"keyup":su(y,n,g)}var k;if(Pl)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Yn?gd(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(pd&&n.locale!=="ko"&&(Yn||S!=="onCompositionStart"?S==="onCompositionEnd"&&Yn&&(k=md()):(Ot=g,Jl="value"in Ot?Ot.value:Ot.textContent,Yn=!0)),B=ii(u,S),0<B.length&&(S=new $s(S,e,null,n,g),y.push({event:S,listeners:B}),k?S.data=k:(k=Ad(n),k!==null&&(S.data=k)))),(k=bp?Gp(e,n):Dp(e,n))&&(u=ii(u,"onBeforeInput"),0<u.length&&(g=new $s("onBeforeInput","beforeinput",null,n,g),y.push({event:g,listeners:u}),g.data=k))}Nd(y,t)})}
function ta(e,t,n){return{instance:e,listener:t,currentTarget:n}}
function ii(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=Lr(e,n),o!=null&&r.unshift(ta(e,o,a)),o=Lr(e,t),o!=null&&r.push(ta(e,o,a))),e=e.return}return r}
function qn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}
function du(e,t,n,r,a){for(var o=t._reactName,l=[];n!==null&&n!==r;){var s=n,c=s.alternate,u=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&u!==null&&(s=u,a?(c=Lr(n,o),c!=null&&l.unshift(ta(n,c,s))):a||(c=Lr(n,o),c!=null&&l.push(ta(n,c,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}
var eg=/\r\n?/g;
var tg=/\u0000|\uFFFD/g;
function fu(e){return(typeof e=="string"?e:""+e).replace(eg,`
`).replace(tg,"")}
function Na(e,t,n){if(t=fu(t),fu(e)!==t&&n)throw Error(z(425))}
function oi(){}
var Xo=null;
var Ho=null;
function _o(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}
var $o=typeof setTimeout=="function"?setTimeout:void 0;
var ng=typeof clearTimeout=="function"?clearTimeout:void 0;
var mu=typeof Promise=="function"?Promise:void 0;
var rg=typeof queueMicrotask=="function"?queueMicrotask:typeof mu<"u"?function(e){return mu.resolve(null).then(e).catch(ag)}:$o;
function ag(e){setTimeout(function(){throw e})}
function co(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),Hr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);Hr(t)}
function en(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}
function pu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}
var hr=Math.random().toString(36).slice(2);
var Qt="__reactFiber$"+hr;
var na="__reactProps$"+hr;
var Ft="__reactContainer$"+hr;
var el="__reactEvents$"+hr;
var ig="__reactListeners$"+hr;
var og="__reactHandles$"+hr;
function yn(e){var t=e[Qt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pu(e);e!==null;){if(n=e[Qt])return n;e=pu(e)}return t}e=n,n=e.parentNode}return null}
function pa(e){return e=e[Qt]||e[Ft],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}
function Wn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(z(33))}
function ji(e){return e[na]||null}
var tl=[];
var Zn=-1;
function dn(e){return{current:e}}
function me(e){0>Zn||(e.current=tl[Zn],tl[Zn]=null,Zn--)}
function ue(e,t){Zn++,tl[Zn]=e.current,e.current=t}
var sn={};
var qe=dn(sn);
var Ze=dn(!1);
var Sn=sn;
function sr(e,t){var n=e.type.contextTypes;if(!n)return sn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}
function Je(e){return e=e.childContextTypes,e!=null}
function li(){me(Ze),me(qe)}
function gu(e,t,n){if(qe.current!==sn)throw Error(z(168));ue(qe,t),ue(Ze,n)}
function jd(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(z(108,Wm(e)||"Unknown",a));return he({},n,r)}
function si(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||sn,Sn=qe.current,ue(qe,e),ue(Ze,Ze.current),!0}
function Au(e,t,n){var r=e.stateNode;if(!r)throw Error(z(169));n?(e=jd(e,t,Sn),r.__reactInternalMemoizedMergedChildContext=e,me(Ze),me(qe),ue(qe,e)):me(Ze),ue(Ze,n)}
var Rt=null;
var Ri=!1;
var fo=!1;
function Rd(e){Rt===null?Rt=[e]:Rt.push(e)}
function lg(e){Ri=!0,Rd(e)}
function fn(){if(!fo&&Rt!==null){fo=!0;var e=0,t=oe;try{var n=Rt;for(oe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Rt=null,Ri=!1}catch(a){throw Rt!==null&&(Rt=Rt.slice(e+1)),nd(Kl,fn),a}finally{oe=t,fo=!1}}return null}
var Jn=[];
var On=0;
var ui=null;
var ci=0;
var at=[];
var it=0;
var Nn=null;
var Mt=1;
var Ut="";
function An(e,t){Jn[On++]=ci,Jn[On++]=ui,ui=e,ci=t}
function Md(e,t,n){at[it++]=Mt,at[it++]=Ut,at[it++]=Nn,Nn=e;var r=Mt;e=Ut;var a=32-vt(r)-1;r&=~(1<<a),n+=1;var o=32-vt(t)+a;if(30<o){var l=a-a%5;o=(r&(1<<l)-1).toString(32),r>>=l,a-=l,Mt=1<<32-vt(t)+a|n<<a|r,Ut=o+e}else Mt=1<<o|n<<a|r,Ut=e}
function Hl(e){e.return!==null&&(An(e,1),Md(e,1,0))}
function _l(e){for(;e===ui;)ui=Jn[--On],Jn[On]=null,ci=Jn[--On],Jn[On]=null;for(;e===Nn;)Nn=at[--it],at[it]=null,Ut=at[--it],at[it]=null,Mt=at[--it],at[it]=null}
var _e=null;
var He=null;
var pe=!1;
var ht=null;
function Ud(e,t){var n=lt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}
function hu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,_e=e,He=en(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,_e=e,He=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Nn!==null?{id:Mt,overflow:Ut}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=lt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,_e=e,He=null,!0):!1;default:return!1}}
function nl(e){return(e.mode&1)!==0&&(e.flags&128)===0}
function rl(e){if(pe){var t=He;if(t){var n=t;if(!hu(e,t)){if(nl(e))throw Error(z(418));t=en(n.nextSibling);var r=_e;t&&hu(e,t)?Ud(r,n):(e.flags=e.flags&-4097|2,pe=!1,_e=e)}}else{if(nl(e))throw Error(z(418));e.flags=e.flags&-4097|2,pe=!1,_e=e}}}
function vu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;_e=e}
function wa(e){if(e!==_e)return!1;if(!pe)return vu(e),pe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!_o(e.type,e.memoizedProps)),t&&(t=He)){if(nl(e))throw Vd(),Error(z(418));for(;t;)Ud(e,t),t=en(t.nextSibling)}if(vu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){He=en(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}He=null}}else He=_e?en(e.stateNode.nextSibling):null;return!0}
function Vd(){for(var e=He;e;)e=en(e.nextSibling)}
function ur(){He=_e=null,pe=!1}
function $l(e){ht===null?ht=[e]:ht.push(e)}
var sg=Dt.ReactCurrentBatchConfig;
function Qr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(z(309));var r=n.stateNode}if(!r)throw Error(z(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(l){var s=a.refs;l===null?delete s[o]:s[o]=l},t._stringRef=o,t)}if(typeof e!="string")throw Error(z(284));if(!n._owner)throw Error(z(290,e))}return e}
function ja(e,t){throw e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}
function yu(e){var t=e._init;return t(e._payload)}
function zd(e){function t(p,d){if(e){var m=p.deletions;m===null?(p.deletions=[d],p.flags|=16):m.push(d)}}function n(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function r(p,d){for(p=new Map;d!==null;)d.key!==null?p.set(d.key,d):p.set(d.index,d),d=d.sibling;return p}function a(p,d){return p=an(p,d),p.index=0,p.sibling=null,p}function o(p,d,m){return p.index=m,e?(m=p.alternate,m!==null?(m=m.index,m<d?(p.flags|=2,d):m):(p.flags|=2,d)):(p.flags|=1048576,d)}function l(p){return e&&p.alternate===null&&(p.flags|=2),p}function s(p,d,m,x){return d===null||d.tag!==6?(d=yo(m,p.mode,x),d.return=p,d):(d=a(d,m),d.return=p,d)}function c(p,d,m,x){var C=m.type;return C===Dn?g(p,d,m.props.children,x,m.key):d!==null&&(d.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Tt&&yu(C)===d.type)?(x=a(d,m.props),x.ref=Qr(p,d,m),x.return=p,x):(x=Xa(m.type,m.key,m.props,null,p.mode,x),x.ref=Qr(p,d,m),x.return=p,x)}function u(p,d,m,x){return d===null||d.tag!==4||d.stateNode.containerInfo!==m.containerInfo||d.stateNode.implementation!==m.implementation?(d=xo(m,p.mode,x),d.return=p,d):(d=a(d,m.children||[]),d.return=p,d)}function g(p,d,m,x,C){return d===null||d.tag!==7?(d=kn(m,p.mode,x,C),d.return=p,d):(d=a(d,m),d.return=p,d)}function y(p,d,m){if(typeof d=="string"&&d!==""||typeof d=="number")return d=yo(""+d,p.mode,m),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ya:return m=Xa(d.type,d.key,d.props,null,p.mode,m),m.ref=Qr(p,null,d),m.return=p,m;case Gn:return d=xo(d,p.mode,m),d.return=p,d;case Tt:var x=d._init;return y(p,x(d._payload),m)}if(Ur(d)||xr(d))return d=kn(d,p.mode,m,null),d.return=p,d;ja(p,d)}return null}function f(p,d,m,x){var C=d!==null?d.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return C!==null?null:s(p,d,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ya:return m.key===C?c(p,d,m,x):null;case Gn:return m.key===C?u(p,d,m,x):null;case Tt:return C=m._init,f(p,d,C(m._payload),x)}if(Ur(m)||xr(m))return C!==null?null:g(p,d,m,x,null);ja(p,m)}return null}function v(p,d,m,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return p=p.get(m)||null,s(d,p,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ya:return p=p.get(x.key===null?m:x.key)||null,c(d,p,x,C);case Gn:return p=p.get(x.key===null?m:x.key)||null,u(d,p,x,C);case Tt:var B=x._init;return v(p,d,m,B(x._payload),C)}if(Ur(x)||xr(x))return p=p.get(m)||null,g(d,p,x,C,null);ja(d,x)}return null}function I(p,d,m,x){for(var C=null,B=null,k=d,S=d=0,Q=null;k!==null&&S<m.length;S++){k.index>S?(Q=k,k=null):Q=k.sibling;var N=f(p,k,m[S],x);if(N===null){k===null&&(k=Q);break}e&&k&&N.alternate===null&&t(p,k),d=o(N,d,S),B===null?C=N:B.sibling=N,B=N,k=Q}if(S===m.length)return n(p,k),pe&&An(p,S),C;if(k===null){for(;S<m.length;S++)k=y(p,m[S],x),k!==null&&(d=o(k,d,S),B===null?C=k:B.sibling=k,B=k);return pe&&An(p,S),C}for(k=r(p,k);S<m.length;S++)Q=v(k,p,S,m[S],x),Q!==null&&(e&&Q.alternate!==null&&k.delete(Q.key===null?S:Q.key),d=o(Q,d,S),B===null?C=Q:B.sibling=Q,B=Q);return e&&k.forEach(function(W){return t(p,W)}),pe&&An(p,S),C}function A(p,d,m,x){var C=xr(m);if(typeof C!="function")throw Error(z(150));if(m=C.call(m),m==null)throw Error(z(151));for(var B=C=null,k=d,S=d=0,Q=null,N=m.next();k!==null&&!N.done;S++,N=m.next()){k.index>S?(Q=k,k=null):Q=k.sibling;var W=f(p,k,N.value,x);if(W===null){k===null&&(k=Q);break}e&&k&&W.alternate===null&&t(p,k),d=o(W,d,S),B===null?C=W:B.sibling=W,B=W,k=Q}if(N.done)return n(p,k),pe&&An(p,S),C;if(k===null){for(;!N.done;S++,N=m.next())N=y(p,N.value,x),N!==null&&(d=o(N,d,S),B===null?C=N:B.sibling=N,B=N);return pe&&An(p,S),C}for(k=r(p,k);!N.done;S++,N=m.next())N=v(k,p,S,N.value,x),N!==null&&(e&&N.alternate!==null&&k.delete(N.key===null?S:N.key),d=o(N,d,S),B===null?C=N:B.sibling=N,B=N);return e&&k.forEach(function(q){return t(p,q)}),pe&&An(p,S),C}function j(p,d,m,x){if(typeof m=="object"&&m!==null&&m.type===Dn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ya:e:{for(var C=m.key,B=d;B!==null;){if(B.key===C){if(C=m.type,C===Dn){if(B.tag===7){n(p,B.sibling),d=a(B,m.props.children),d.return=p,p=d;break e}}else if(B.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Tt&&yu(C)===B.type){n(p,B.sibling),d=a(B,m.props),d.ref=Qr(p,B,m),d.return=p,p=d;break e}n(p,B);break}else t(p,B);B=B.sibling}m.type===Dn?(d=kn(m.props.children,p.mode,x,m.key),d.return=p,p=d):(x=Xa(m.type,m.key,m.props,null,p.mode,x),x.ref=Qr(p,d,m),x.return=p,p=x)}return l(p);case Gn:e:{for(B=m.key;d!==null;){if(d.key===B)if(d.tag===4&&d.stateNode.containerInfo===m.containerInfo&&d.stateNode.implementation===m.implementation){n(p,d.sibling),d=a(d,m.children||[]),d.return=p,p=d;break e}else{n(p,d);break}else t(p,d);d=d.sibling}d=xo(m,p.mode,x),d.return=p,p=d}return l(p);case Tt:return B=m._init,j(p,d,B(m._payload),x)}if(Ur(m))return I(p,d,m,x);if(xr(m))return A(p,d,m,x);ja(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,d!==null&&d.tag===6?(n(p,d.sibling),d=a(d,m),d.return=p,p=d):(n(p,d),d=yo(m,p.mode,x),d.return=p,p=d),l(p)):n(p,d)}return j}
var cr=zd(!0);
var qd=zd(!1);
var di=dn(null);
var fi=null;
var Ln=null;
var es=null;
function ts(){es=Ln=fi=null}
function ns(e){var t=di.current;me(di),e._currentValue=t}
function al(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}
function rr(e,t){fi=e,es=Ln=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(We=!0),e.firstContext=null)}
function ct(e){var t=e._currentValue;if(es!==e)if(e={context:e,memoizedValue:t,next:null},Ln===null){if(fi===null)throw Error(z(308));Ln=e,fi.dependencies={lanes:0,firstContext:e}}else Ln=Ln.next=e;return t}
var xn=null;
function rs(e){xn===null?xn=[e]:xn.push(e)}
function Fd(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,rs(t)):(n.next=a.next,a.next=n),t.interleaved=n,bt(e,r)}
function bt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}
var Wt=!1;
function as(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}
function bd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}
function Vt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}
function tn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,re&2){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,bt(e,n)}return a=r.interleaved,a===null?(t.next=t,rs(r)):(t.next=a.next,a.next=t),r.interleaved=t,bt(e,n)}
function Wa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tl(e,n)}}
function xu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}
function mi(e,t,n,r){var a=e.updateQueue;Wt=!1;var o=a.firstBaseUpdate,l=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var c=s,u=c.next;c.next=null,l===null?o=u:l.next=u,l=c;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==l&&(s===null?g.firstBaseUpdate=u:s.next=u,g.lastBaseUpdate=c))}if(o!==null){var y=a.baseState;l=0,g=u=c=null,s=o;do{var f=s.lane,v=s.eventTime;if((r&f)===f){g!==null&&(g=g.next={eventTime:v,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var I=e,A=s;switch(f=t,v=n,A.tag){case 1:if(I=A.payload,typeof I=="function"){y=I.call(v,y,f);break e}y=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=A.payload,f=typeof I=="function"?I.call(v,y,f):I,f==null)break e;y=he({},y,f);break e;case 2:Wt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=a.effects,f===null?a.effects=[s]:f.push(s))}else v={eventTime:v,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(u=g=v,c=y):g=g.next=v,l|=f;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;f=s,s=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);if(g===null&&(c=y),a.baseState=c,a.firstBaseUpdate=u,a.lastBaseUpdate=g,t=a.shared.interleaved,t!==null){a=t;do l|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);jn|=l,e.lanes=l,e.memoizedState=y}}
function Eu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(z(191,a));a.call(r)}}}
var ga={};
var St=dn(ga);
var ra=dn(ga);
var aa=dn(ga);
function En(e){if(e===ga)throw Error(z(174));return e}
function is(e,t){switch(ue(aa,t),ue(ra,e),ue(St,ga),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bo(t,e)}me(St),ue(St,t)}
function dr(){me(St),me(ra),me(aa)}
function Gd(e){En(aa.current);var t=En(St.current),n=bo(t,e.type);t!==n&&(ue(ra,e),ue(St,n))}
function os(e){ra.current===e&&(me(St),me(ra))}
var ge=dn(0);
function pi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}
var mo=[];
function ls(){for(var e=0;e<mo.length;e++)mo[e]._workInProgressVersionPrimary=null;mo.length=0}
var Za=Dt.ReactCurrentDispatcher;
var po=Dt.ReactCurrentBatchConfig;
var wn=0;
var Ae=null;
var ke=null;
var Be=null;
var gi=!1;
var Yr=!1;
var ia=0;
var ug=0;
function Me(){throw Error(z(321))}
function ss(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!xt(e[n],t[n]))return!1;return!0}
function us(e,t,n,r,a,o){if(wn=o,Ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Za.current=e===null||e.memoizedState===null?mg:pg,e=n(r,a),Yr){o=0;do{if(Yr=!1,ia=0,25<=o)throw Error(z(301));o+=1,Be=ke=null,t.updateQueue=null,Za.current=gg,e=n(r,a)}while(Yr)}if(Za.current=Ai,t=ke!==null&&ke.next!==null,wn=0,Be=ke=Ae=null,gi=!1,t)throw Error(z(300));return e}
function cs(){var e=ia!==0;return ia=0,e}
function It(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?Ae.memoizedState=Be=e:Be=Be.next=e,Be}
function dt(){if(ke===null){var e=Ae.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var t=Be===null?Ae.memoizedState:Be.next;if(t!==null)Be=t,ke=e;else{if(e===null)throw Error(z(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},Be===null?Ae.memoizedState=Be=e:Be=Be.next=e}return Be}
function oa(e,t){return typeof t=="function"?t(e):t}
function go(e){var t=dt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=ke,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var l=a.next;a.next=o.next,o.next=l}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var s=l=null,c=null,u=o;do{var g=u.lane;if((wn&g)===g)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var y={lane:g,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(s=c=y,l=r):c=c.next=y,Ae.lanes|=g,jn|=g}u=u.next}while(u!==null&&u!==o);c===null?l=r:c.next=s,xt(r,t.memoizedState)||(We=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,Ae.lanes|=o,jn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}
function Ao(e){var t=dt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var l=a=a.next;do o=e(o,l.action),l=l.next;while(l!==a);xt(o,t.memoizedState)||(We=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}
function Dd(){}
function Yd(e,t){var n=Ae,r=dt(),a=t(),o=!xt(r.memoizedState,a);if(o&&(r.memoizedState=a,We=!0),r=r.queue,ds(Wd.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Be!==null&&Be.memoizedState.tag&1){if(n.flags|=2048,la(9,Td.bind(null,n,r,a,t),void 0,null),Ne===null)throw Error(z(349));wn&30||Kd(n,t,a)}return a}
function Kd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ae.updateQueue,t===null?(t={lastEffect:null,stores:null},Ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}
function Td(e,t,n,r){t.value=n,t.getSnapshot=r,Zd(t)&&Jd(e)}
function Wd(e,t,n){return n(function(){Zd(t)&&Jd(e)})}
function Zd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!xt(e,n)}catch{return!0}}
function Jd(e){var t=bt(e,1);t!==null&&yt(t,e,1,-1)}
function Iu(e){var t=It();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:e},t.queue=e,e=e.dispatch=fg.bind(null,Ae,e),[t.memoizedState,e]}
function la(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Ae.updateQueue,t===null?(t={lastEffect:null,stores:null},Ae.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}
function Od(){return dt().memoizedState}
function Ja(e,t,n,r){var a=It();Ae.flags|=e,a.memoizedState=la(1|t,n,void 0,r===void 0?null:r)}
function Mi(e,t,n,r){var a=dt();r=r===void 0?null:r;var o=void 0;if(ke!==null){var l=ke.memoizedState;if(o=l.destroy,r!==null&&ss(r,l.deps)){a.memoizedState=la(t,n,o,r);return}}Ae.flags|=e,a.memoizedState=la(1|t,n,o,r)}
function Cu(e,t){return Ja(8390656,8,e,t)}
function ds(e,t){return Mi(2048,8,e,t)}
function Ld(e,t){return Mi(4,2,e,t)}
function Pd(e,t){return Mi(4,4,e,t)}
function Xd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}
function Hd(e,t,n){return n=n!=null?n.concat([e]):null,Mi(4,4,Xd.bind(null,t,e),n)}
function fs(){}
function _d(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ss(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}
function $d(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ss(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}
function ef(e,t,n){return wn&21?(xt(n,t)||(n=id(),Ae.lanes|=n,jn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,We=!0),e.memoizedState=n)}
function cg(e,t){var n=oe;oe=n!==0&&4>n?n:4,e(!0);var r=po.transition;po.transition={};try{e(!1),t()}finally{oe=n,po.transition=r}}
function tf(){return dt().memoizedState}
function dg(e,t,n){var r=rn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},nf(e))rf(t,n);else if(n=Fd(e,t,n,r),n!==null){var a=be();yt(n,e,r,a),af(n,t,r)}}
function fg(e,t,n){var r=rn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(nf(e))rf(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var l=t.lastRenderedState,s=o(l,n);if(a.hasEagerState=!0,a.eagerState=s,xt(s,l)){var c=t.interleaved;c===null?(a.next=a,rs(t)):(a.next=c.next,c.next=a),t.interleaved=a;return}}catch{}finally{}n=Fd(e,t,a,r),n!==null&&(a=be(),yt(n,e,r,a),af(n,t,r))}}
function nf(e){var t=e.alternate;return e===Ae||t!==null&&t===Ae}
function rf(e,t){Yr=gi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}
function af(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tl(e,n)}}
var Ai={readContext:ct,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useInsertionEffect:Me,useLayoutEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useMutableSource:Me,useSyncExternalStore:Me,useId:Me,unstable_isNewReconciler:!1};
var mg={readContext:ct,useCallback:function(e,t){return It().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Cu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ja(4194308,4,Xd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ja(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ja(4,2,e,t)},useMemo:function(e,t){var n=It();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=It();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=dg.bind(null,Ae,e),[r.memoizedState,e]},useRef:function(e){var t=It();return e={current:e},t.memoizedState=e},useState:Iu,useDebugValue:fs,useDeferredValue:function(e){return It().memoizedState=e},useTransition:function(){var e=Iu(!1),t=e[0];return e=cg.bind(null,e[1]),It().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Ae,a=It();if(pe){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Ne===null)throw Error(z(349));wn&30||Kd(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Cu(Wd.bind(null,r,o,e),[e]),r.flags|=2048,la(9,Td.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=It(),t=Ne.identifierPrefix;if(pe){var n=Ut,r=Mt;n=(r&~(1<<32-vt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ia++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ug++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1};
var pg={readContext:ct,useCallback:_d,useContext:ct,useEffect:ds,useImperativeHandle:Hd,useInsertionEffect:Ld,useLayoutEffect:Pd,useMemo:$d,useReducer:go,useRef:Od,useState:function(){return go(oa)},useDebugValue:fs,useDeferredValue:function(e){var t=dt();return ef(t,ke.memoizedState,e)},useTransition:function(){var e=go(oa)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Dd,useSyncExternalStore:Yd,useId:tf,unstable_isNewReconciler:!1};
var gg={readContext:ct,useCallback:_d,useContext:ct,useEffect:ds,useImperativeHandle:Hd,useInsertionEffect:Ld,useLayoutEffect:Pd,useMemo:$d,useReducer:Ao,useRef:Od,useState:function(){return Ao(oa)},useDebugValue:fs,useDeferredValue:function(e){var t=dt();return ke===null?t.memoizedState=e:ef(t,ke.memoizedState,e)},useTransition:function(){var e=Ao(oa)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Dd,useSyncExternalStore:Yd,useId:tf,unstable_isNewReconciler:!1};
function pt(e,t){if(e&&e.defaultProps){t=he({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}
function il(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:he({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}
var Ui={isMounted:function(e){return(e=e._reactInternals)?zn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=be(),a=rn(e),o=Vt(r,a);o.payload=t,n!=null&&(o.callback=n),t=tn(e,o,a),t!==null&&(yt(t,e,a,r),Wa(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=be(),a=rn(e),o=Vt(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=tn(e,o,a),t!==null&&(yt(t,e,a,r),Wa(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=be(),r=rn(e),a=Vt(n,r);a.tag=2,t!=null&&(a.callback=t),t=tn(e,a,r),t!==null&&(yt(t,e,r,n),Wa(t,e,r))}};
function ku(e,t,n,r,a,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):t.prototype&&t.prototype.isPureReactComponent?!$r(n,r)||!$r(a,o):!0}
function of(e,t,n){var r=!1,a=sn,o=t.contextType;return typeof o=="object"&&o!==null?o=ct(o):(a=Je(t)?Sn:qe.current,r=t.contextTypes,o=(r=r!=null)?sr(e,a):sn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ui,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}
function Qu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ui.enqueueReplaceState(t,t.state,null)}
function ol(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},as(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=ct(o):(o=Je(t)?Sn:qe.current,a.context=sr(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(il(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Ui.enqueueReplaceState(a,a.state,null),mi(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}
function fr(e,t){try{var n="",r=t;do n+=Tm(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}
function ho(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}
function ll(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}
var Ag=typeof WeakMap=="function"?WeakMap:Map;
function lf(e,t,n){n=Vt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){vi||(vi=!0,hl=r),ll(e,t)},n}
function sf(e,t,n){n=Vt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){ll(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){ll(e,t),typeof r!="function"&&(nn===null?nn=new Set([this]):nn.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}
function Bu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ag;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=jg.bind(null,e,t,n),t.then(e,e))}
function Su(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}
function Nu(e,t,n,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Vt(-1,1),t.tag=2,tn(n,t,1))),n.lanes|=1),e)}
var hg=Dt.ReactCurrentOwner;
var We=!1;
function Fe(e,t,n,r){t.child=e===null?qd(t,null,n,r):cr(t,e.child,n,r)}
function wu(e,t,n,r,a){n=n.render;var o=t.ref;return rr(t,a),r=us(e,t,n,r,o,a),n=cs(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Gt(e,t,a)):(pe&&n&&Hl(t),t.flags|=1,Fe(e,t,r,a),t.child)}
function ju(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!xs(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,uf(e,t,o,r,a)):(e=Xa(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&a)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:$r,n(l,r)&&e.ref===t.ref)return Gt(e,t,a)}return t.flags|=1,e=an(o,r),e.ref=t.ref,e.return=t,t.child=e}
function uf(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if($r(o,r)&&e.ref===t.ref)if(We=!1,t.pendingProps=r=o,(e.lanes&a)!==0)e.flags&131072&&(We=!0);else return t.lanes=e.lanes,Gt(e,t,a)}return sl(e,t,n,r,a)}
function cf(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(Xn,Xe),Xe|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue(Xn,Xe),Xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,ue(Xn,Xe),Xe|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,ue(Xn,Xe),Xe|=r;return Fe(e,t,a,n),t.child}
function df(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}
function sl(e,t,n,r,a){var o=Je(n)?Sn:qe.current;return o=sr(t,o),rr(t,a),n=us(e,t,n,r,o,a),r=cs(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Gt(e,t,a)):(pe&&r&&Hl(t),t.flags|=1,Fe(e,t,n,a),t.child)}
function Ru(e,t,n,r,a){if(Je(n)){var o=!0;si(t)}else o=!1;if(rr(t,a),t.stateNode===null)Oa(e,t),of(t,n,r),ol(t,n,r,a),r=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var c=l.context,u=n.contextType;typeof u=="object"&&u!==null?u=ct(u):(u=Je(n)?Sn:qe.current,u=sr(t,u));var g=n.getDerivedStateFromProps,y=typeof g=="function"||typeof l.getSnapshotBeforeUpdate=="function";y||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==r||c!==u)&&Qu(t,l,r,u),Wt=!1;var f=t.memoizedState;l.state=f,mi(t,r,l,a),c=t.memoizedState,s!==r||f!==c||Ze.current||Wt?(typeof g=="function"&&(il(t,n,g,r),c=t.memoizedState),(s=Wt||ku(t,n,s,r,f,c,u))?(y||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),l.props=r,l.state=c,l.context=u,r=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,bd(e,t),s=t.memoizedProps,u=t.type===t.elementType?s:pt(t.type,s),l.props=u,y=t.pendingProps,f=l.context,c=n.contextType,typeof c=="object"&&c!==null?c=ct(c):(c=Je(n)?Sn:qe.current,c=sr(t,c));var v=n.getDerivedStateFromProps;(g=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==y||f!==c)&&Qu(t,l,r,c),Wt=!1,f=t.memoizedState,l.state=f,mi(t,r,l,a);var I=t.memoizedState;s!==y||f!==I||Ze.current||Wt?(typeof v=="function"&&(il(t,n,v,r),I=t.memoizedState),(u=Wt||ku(t,n,u,r,f,I,c)||!1)?(g||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,I,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,I,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=I),l.props=r,l.state=I,l.context=c,r=u):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return ul(e,t,n,r,o,a)}
function ul(e,t,n,r,a,o){df(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return a&&Au(t,n,!1),Gt(e,t,o);r=t.stateNode,hg.current=t;var s=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=cr(t,e.child,null,o),t.child=cr(t,null,s,o)):Fe(e,t,s,o),t.memoizedState=r.state,a&&Au(t,n,!0),t.child}
function ff(e){var t=e.stateNode;t.pendingContext?gu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&gu(e,t.context,!1),is(e,t.containerInfo)}
function Mu(e,t,n,r,a){return ur(),$l(a),t.flags|=256,Fe(e,t,n,r),t.child}
var cl={dehydrated:null,treeContext:null,retryLane:0};
function dl(e){return{baseLanes:e,cachePool:null,transitions:null}}
function mf(e,t,n){var r=t.pendingProps,a=ge.current,o=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(a&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),ue(ge,a&1),e===null)return rl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,o?(r=t.mode,o=t.child,l={mode:"hidden",children:l},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=l):o=qi(l,r,0,null),e=kn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=dl(n),t.memoizedState=cl,e):ms(t,l));if(a=e.memoizedState,a!==null&&(s=a.dehydrated,s!==null))return vg(e,t,l,r,s,a,n);if(o){o=r.fallback,l=t.mode,a=e.child,s=a.sibling;var c={mode:"hidden",children:r.children};return!(l&1)&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=an(a,c),r.subtreeFlags=a.subtreeFlags&14680064),s!==null?o=an(s,o):(o=kn(o,l,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,l=e.child.memoizedState,l=l===null?dl(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~n,t.memoizedState=cl,r}return o=e.child,e=o.sibling,r=an(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}
function ms(e,t){return t=qi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}
function Ra(e,t,n,r){return r!==null&&$l(r),cr(t,e.child,null,n),e=ms(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}
function vg(e,t,n,r,a,o,l){if(n)return t.flags&256?(t.flags&=-257,r=ho(Error(z(422))),Ra(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=qi({mode:"visible",children:r.children},a,0,null),o=kn(o,a,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&cr(t,e.child,null,l),t.child.memoizedState=dl(l),t.memoizedState=cl,o);if(!(t.mode&1))return Ra(e,t,l,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(z(419)),r=ho(o,r,void 0),Ra(e,t,l,r)}if(s=(l&e.childLanes)!==0,We||s){if(r=Ne,r!==null){switch(l&-l){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|l)?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,bt(e,a),yt(r,e,a,-1))}return ys(),r=ho(Error(z(421))),Ra(e,t,l,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Rg.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,He=en(a.nextSibling),_e=t,pe=!0,ht=null,e!==null&&(at[it++]=Mt,at[it++]=Ut,at[it++]=Nn,Mt=e.id,Ut=e.overflow,Nn=t),t=ms(t,r.children),t.flags|=4096,t)}
function Uu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),al(e.return,t,n)}
function vo(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}
function pf(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(Fe(e,t,r.children,n),r=ge.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Uu(e,n,t);else if(e.tag===19)Uu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ue(ge,r),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&pi(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),vo(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&pi(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}vo(t,!0,n,null,o);break;case"together":vo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}
function Oa(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}
function Gt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=an(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=an(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}
function yg(e,t,n){switch(t.tag){case 3:ff(t),ur();break;case 5:Gd(t);break;case 1:Je(t.type)&&si(t);break;case 4:is(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;ue(di,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ue(ge,ge.current&1),t.flags|=128,null):n&t.child.childLanes?mf(e,t,n):(ue(ge,ge.current&1),e=Gt(e,t,n),e!==null?e.sibling:null);ue(ge,ge.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return pf(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ue(ge,ge.current),r)break;return null;case 22:case 23:return t.lanes=0,cf(e,t,n)}return Gt(e,t,n)}
var gf;
var fl;
var Af;
var hf;
gf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};
fl=function(){};
Af=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,En(St.current);var o=null;switch(n){case"input":a=Vo(e,a),r=Vo(e,r),o=[];break;case"select":a=he({},a,{value:void 0}),r=he({},r,{value:void 0}),o=[];break;case"textarea":a=Fo(e,a),r=Fo(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=oi)}Go(n,r);var l;n=null;for(u in a)if(!r.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var s=a[u];for(l in s)s.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Jr.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in r){var c=r[u];if(s=a!=null?a[u]:void 0,r.hasOwnProperty(u)&&c!==s&&(c!=null||s!=null))if(u==="style")if(s){for(l in s)!s.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in c)c.hasOwnProperty(l)&&s[l]!==c[l]&&(n||(n={}),n[l]=c[l])}else n||(o||(o=[]),o.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(o=o||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(o=o||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Jr.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&fe("scroll",e),o||s===c||(o=[])):(o=o||[]).push(u,c))}n&&(o=o||[]).push("style",n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}};
hf=function(e,t,n,r){n!==r&&(t.flags|=4)};
function Br(e,t){if(!pe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}
function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}
function xg(e,t,n){var r=t.pendingProps;switch(_l(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Je(t.type)&&li(),Ue(t),null;case 3:return r=t.stateNode,dr(),me(Ze),me(qe),ls(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(wa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ht!==null&&(xl(ht),ht=null))),fl(e,t),Ue(t),null;case 5:os(t);var a=En(aa.current);if(n=t.type,e!==null&&t.stateNode!=null)Af(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(z(166));return Ue(t),null}if(e=En(St.current),wa(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Qt]=t,r[na]=o,e=(t.mode&1)!==0,n){case"dialog":fe("cancel",r),fe("close",r);break;case"iframe":case"object":case"embed":fe("load",r);break;case"video":case"audio":for(a=0;a<zr.length;a++)fe(zr[a],r);break;case"source":fe("error",r);break;case"img":case"image":case"link":fe("error",r),fe("load",r);break;case"details":fe("toggle",r);break;case"input":Ks(r,o),fe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},fe("invalid",r);break;case"textarea":Ws(r,o),fe("invalid",r)}Go(n,o),a=null;for(var l in o)if(o.hasOwnProperty(l)){var s=o[l];l==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&Na(r.textContent,s,e),a=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&Na(r.textContent,s,e),a=["children",""+s]):Jr.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&fe("scroll",r)}switch(n){case"input":xa(r),Ts(r,o,!0);break;case"textarea":xa(r),Zs(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=oi)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Wc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[Qt]=t,e[na]=r,gf(e,t,!1,!1),t.stateNode=e;e:{switch(l=Do(n,r),n){case"dialog":fe("cancel",e),fe("close",e),a=r;break;case"iframe":case"object":case"embed":fe("load",e),a=r;break;case"video":case"audio":for(a=0;a<zr.length;a++)fe(zr[a],e);a=r;break;case"source":fe("error",e),a=r;break;case"img":case"image":case"link":fe("error",e),fe("load",e),a=r;break;case"details":fe("toggle",e),a=r;break;case"input":Ks(e,r),a=Vo(e,r),fe("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=he({},r,{value:void 0}),fe("invalid",e);break;case"textarea":Ws(e,r),a=Fo(e,r),fe("invalid",e);break;default:a=r}Go(n,a),s=a;for(o in s)if(s.hasOwnProperty(o)){var c=s[o];o==="style"?Oc(e,c):o==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Zc(e,c)):o==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Or(e,c):typeof c=="number"&&Or(e,""+c):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Jr.hasOwnProperty(o)?c!=null&&o==="onScroll"&&fe("scroll",e):c!=null&&Fl(e,o,c,l))}switch(n){case"input":xa(e),Ts(e,r,!1);break;case"textarea":xa(e),Zs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ln(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?$n(e,!!r.multiple,o,!1):r.defaultValue!=null&&$n(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=oi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ue(t),null;case 6:if(e&&t.stateNode!=null)hf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(z(166));if(n=En(aa.current),En(St.current),wa(t)){if(r=t.stateNode,n=t.memoizedProps,r[Qt]=t,(o=r.nodeValue!==n)&&(e=_e,e!==null))switch(e.tag){case 3:Na(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Na(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qt]=t,t.stateNode=r}return Ue(t),null;case 13:if(me(ge),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(pe&&He!==null&&t.mode&1&&!(t.flags&128))Vd(),ur(),t.flags|=98560,o=!1;else if(o=wa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(z(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(z(317));o[Qt]=t}else ur(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ue(t),o=!1}else ht!==null&&(xl(ht),ht=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ge.current&1?Qe===0&&(Qe=3):ys())),t.updateQueue!==null&&(t.flags|=4),Ue(t),null);case 4:return dr(),fl(e,t),e===null&&ea(t.stateNode.containerInfo),Ue(t),null;case 10:return ns(t.type._context),Ue(t),null;case 17:return Je(t.type)&&li(),Ue(t),null;case 19:if(me(ge),o=t.memoizedState,o===null)return Ue(t),null;if(r=(t.flags&128)!==0,l=o.rendering,l===null)if(r)Br(o,!1);else{if(Qe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=pi(e),l!==null){for(t.flags|=128,Br(o,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ue(ge,ge.current&1|2),t.child}e=e.sibling}o.tail!==null&&xe()>mr&&(t.flags|=128,r=!0,Br(o,!1),t.lanes=4194304)}else{if(!r)if(e=pi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Br(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!pe)return Ue(t),null}else 2*xe()-o.renderingStartTime>mr&&n!==1073741824&&(t.flags|=128,r=!0,Br(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(n=o.last,n!==null?n.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=xe(),t.sibling=null,n=ge.current,ue(ge,r?n&1|2:n&1),t):(Ue(t),null);case 22:case 23:return vs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Xe&1073741824&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),null;case 24:return null;case 25:return null}throw Error(z(156,t.tag))}
function Eg(e,t){switch(_l(t),t.tag){case 1:return Je(t.type)&&li(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return dr(),me(Ze),me(qe),ls(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return os(t),null;case 13:if(me(ge),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(ge),null;case 4:return dr(),null;case 10:return ns(t.type._context),null;case 22:case 23:return vs(),null;case 24:return null;default:return null}}
var Ma=!1;
var Ve=!1;
var Ig=typeof WeakSet=="function"?WeakSet:Set;
var K=null;
function Pn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ve(e,t,r)}else n.current=null}
function ml(e,t,n){try{n()}catch(r){ve(e,t,r)}}
var Vu=!1;
function Cg(e,t){if(Xo=ri,e=Ed(),Xl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var l=0,s=-1,c=-1,u=0,g=0,y=e,f=null;t:for(;;){for(var v;y!==n||a!==0&&y.nodeType!==3||(s=l+a),y!==o||r!==0&&y.nodeType!==3||(c=l+r),y.nodeType===3&&(l+=y.nodeValue.length),(v=y.firstChild)!==null;)f=y,y=v;for(;;){if(y===e)break t;if(f===n&&++u===a&&(s=l),f===o&&++g===r&&(c=l),(v=y.nextSibling)!==null)break;y=f,f=y.parentNode}y=v}n=s===-1||c===-1?null:{start:s,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ho={focusedElem:e,selectionRange:n},ri=!1,K=t;K!==null;)if(t=K,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,K=e;else for(;K!==null;){t=K;try{var I=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(I!==null){var A=I.memoizedProps,j=I.memoizedState,p=t.stateNode,d=p.getSnapshotBeforeUpdate(t.elementType===t.type?A:pt(t.type,A),j);p.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(z(163))}}catch(x){ve(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,K=e;break}K=t.return}return I=Vu,Vu=!1,I}
function Kr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&ml(t,n,o)}a=a.next}while(a!==r)}}
function Vi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}
function pl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}
function vf(e){var t=e.alternate;t!==null&&(e.alternate=null,vf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qt],delete t[na],delete t[el],delete t[ig],delete t[og])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}
function yf(e){return e.tag===5||e.tag===3||e.tag===4}
function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||yf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}
function gl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=oi));else if(r!==4&&(e=e.child,e!==null))for(gl(e,t,n),e=e.sibling;e!==null;)gl(e,t,n),e=e.sibling}
function Al(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Al(e,t,n),e=e.sibling;e!==null;)Al(e,t,n),e=e.sibling}
var we=null;
var At=!1;
function Kt(e,t,n){for(n=n.child;n!==null;)xf(e,t,n),n=n.sibling}
function xf(e,t,n){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(Bi,n)}catch{}switch(n.tag){case 5:Ve||Pn(n,t);case 6:var r=we,a=At;we=null,Kt(e,t,n),we=r,At=a,we!==null&&(At?(e=we,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):we.removeChild(n.stateNode));break;case 18:we!==null&&(At?(e=we,n=n.stateNode,e.nodeType===8?co(e.parentNode,n):e.nodeType===1&&co(e,n),Hr(e)):co(we,n.stateNode));break;case 4:r=we,a=At,we=n.stateNode.containerInfo,At=!0,Kt(e,t,n),we=r,At=a;break;case 0:case 11:case 14:case 15:if(!Ve&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,l=o.destroy;o=o.tag,l!==void 0&&(o&2||o&4)&&ml(n,t,l),a=a.next}while(a!==r)}Kt(e,t,n);break;case 1:if(!Ve&&(Pn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ve(n,t,s)}Kt(e,t,n);break;case 21:Kt(e,t,n);break;case 22:n.mode&1?(Ve=(r=Ve)||n.memoizedState!==null,Kt(e,t,n),Ve=r):Kt(e,t,n);break;default:Kt(e,t,n)}}
function qu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ig),t.forEach(function(r){var a=Mg.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}
function mt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:we=s.stateNode,At=!1;break e;case 3:we=s.stateNode.containerInfo,At=!0;break e;case 4:we=s.stateNode.containerInfo,At=!0;break e}s=s.return}if(we===null)throw Error(z(160));xf(o,l,a),we=null,At=!1;var c=a.alternate;c!==null&&(c.return=null),a.return=null}catch(u){ve(a,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Ef(t,e),t=t.sibling}
function Ef(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(mt(t,e),Et(e),r&4){try{Kr(3,e,e.return),Vi(3,e)}catch(A){ve(e,e.return,A)}try{Kr(5,e,e.return)}catch(A){ve(e,e.return,A)}}break;case 1:mt(t,e),Et(e),r&512&&n!==null&&Pn(n,n.return);break;case 5:if(mt(t,e),Et(e),r&512&&n!==null&&Pn(n,n.return),e.flags&32){var a=e.stateNode;try{Or(a,"")}catch(A){ve(e,e.return,A)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,l=n!==null?n.memoizedProps:o,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&Kc(a,o),Do(s,l);var u=Do(s,o);for(l=0;l<c.length;l+=2){var g=c[l],y=c[l+1];g==="style"?Oc(a,y):g==="dangerouslySetInnerHTML"?Zc(a,y):g==="children"?Or(a,y):Fl(a,g,y,u)}switch(s){case"input":zo(a,o);break;case"textarea":Tc(a,o);break;case"select":var f=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?$n(a,!!o.multiple,v,!1):f!==!!o.multiple&&(o.defaultValue!=null?$n(a,!!o.multiple,o.defaultValue,!0):$n(a,!!o.multiple,o.multiple?[]:"",!1))}a[na]=o}catch(A){ve(e,e.return,A)}}break;case 6:if(mt(t,e),Et(e),r&4){if(e.stateNode===null)throw Error(z(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(A){ve(e,e.return,A)}}break;case 3:if(mt(t,e),Et(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Hr(t.containerInfo)}catch(A){ve(e,e.return,A)}break;case 4:mt(t,e),Et(e);break;case 13:mt(t,e),Et(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(As=xe())),r&4&&qu(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(Ve=(u=Ve)||g,mt(t,e),Ve=u):mt(t,e),Et(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!g&&e.mode&1)for(K=e,g=e.child;g!==null;){for(y=K=g;K!==null;){switch(f=K,v=f.child,f.tag){case 0:case 11:case 14:case 15:Kr(4,f,f.return);break;case 1:Pn(f,f.return);var I=f.stateNode;if(typeof I.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,I.props=t.memoizedProps,I.state=t.memoizedState,I.componentWillUnmount()}catch(A){ve(r,n,A)}}break;case 5:Pn(f,f.return);break;case 22:if(f.memoizedState!==null){bu(y);continue}}v!==null?(v.return=f,K=v):bu(y)}g=g.sibling}e:for(g=null,y=e;;){if(y.tag===5){if(g===null){g=y;try{a=y.stateNode,u?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=y.stateNode,c=y.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=Jc("display",l))}catch(A){ve(e,e.return,A)}}}else if(y.tag===6){if(g===null)try{y.stateNode.nodeValue=u?"":y.memoizedProps}catch(A){ve(e,e.return,A)}}else if((y.tag!==22&&y.tag!==23||y.memoizedState===null||y===e)&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===e)break e;for(;y.sibling===null;){if(y.return===null||y.return===e)break e;g===y&&(g=null),y=y.return}g===y&&(g=null),y.sibling.return=y.return,y=y.sibling}}break;case 19:mt(t,e),Et(e),r&4&&qu(e);break;case 21:break;default:mt(t,e),Et(e)}}
function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(yf(n)){var r=n;break e}n=n.return}throw Error(z(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Or(a,""),r.flags&=-33);var o=zu(e);Al(e,o,a);break;case 3:case 4:var l=r.stateNode.containerInfo,s=zu(e);gl(e,s,l);break;default:throw Error(z(161))}}catch(c){ve(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}
function kg(e,t,n){K=e,If(e)}
function If(e,t,n){for(var r=(e.mode&1)!==0;K!==null;){var a=K,o=a.child;if(a.tag===22&&r){var l=a.memoizedState!==null||Ma;if(!l){var s=a.alternate,c=s!==null&&s.memoizedState!==null||Ve;s=Ma;var u=Ve;if(Ma=l,(Ve=c)&&!u)for(K=a;K!==null;)l=K,c=l.child,l.tag===22&&l.memoizedState!==null?Gu(a):c!==null?(c.return=l,K=c):Gu(a);for(;o!==null;)K=o,If(o),o=o.sibling;K=a,Ma=s,Ve=u}Fu(e)}else a.subtreeFlags&8772&&o!==null?(o.return=a,K=o):Fu(e)}}
function Fu(e){for(;K!==null;){var t=K;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ve||Vi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ve)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:pt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Eu(t,o,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Eu(t,l,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var g=u.memoizedState;if(g!==null){var y=g.dehydrated;y!==null&&Hr(y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(z(163))}Ve||t.flags&512&&pl(t)}catch(f){ve(t,t.return,f)}}if(t===e){K=null;break}if(n=t.sibling,n!==null){n.return=t.return,K=n;break}K=t.return}}
function bu(e){for(;K!==null;){var t=K;if(t===e){K=null;break}var n=t.sibling;if(n!==null){n.return=t.return,K=n;break}K=t.return}}
function Gu(e){for(;K!==null;){var t=K;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Vi(4,t)}catch(c){ve(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(c){ve(t,a,c)}}var o=t.return;try{pl(t)}catch(c){ve(t,o,c)}break;case 5:var l=t.return;try{pl(t)}catch(c){ve(t,l,c)}}}catch(c){ve(t,t.return,c)}if(t===e){K=null;break}var s=t.sibling;if(s!==null){s.return=t.return,K=s;break}K=t.return}}
var Qg=Math.ceil;
var hi=Dt.ReactCurrentDispatcher;
var ps=Dt.ReactCurrentOwner;
var st=Dt.ReactCurrentBatchConfig;
var re=0;
var Ne=null;
var Ie=null;
var je=0;
var Xe=0;
var Xn=dn(0);
var Qe=0;
var sa=null;
var jn=0;
var zi=0;
var gs=0;
var Tr=null;
var Te=null;
var As=0;
var mr=1/0;
var jt=null;
var vi=!1;
var hl=null;
var nn=null;
var Ua=!1;
var Lt=null;
var yi=0;
var Wr=0;
var vl=null;
var La=-1;
var Pa=0;
function be(){return re&6?xe():La!==-1?La:La=xe()}
function rn(e){return e.mode&1?re&2&&je!==0?je&-je:sg.transition!==null?(Pa===0&&(Pa=id()),Pa):(e=oe,e!==0||(e=window.event,e=e===void 0?16:fd(e.type)),e):1}
function yt(e,t,n,r){if(50<Wr)throw Wr=0,vl=null,Error(z(185));fa(e,n,r),(!(re&2)||e!==Ne)&&(e===Ne&&(!(re&2)&&(zi|=n),Qe===4&&Jt(e,je)),Oe(e,r),n===1&&re===0&&!(t.mode&1)&&(mr=xe()+500,Ri&&fn()))}
function Oe(e,t){var n=e.callbackNode;sp(e,t);var r=ni(e,e===Ne?je:0);if(r===0)n!==null&&Ls(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ls(n),t===1)e.tag===0?lg(Du.bind(null,e)):Rd(Du.bind(null,e)),rg(function(){!(re&6)&&fn()}),n=null;else{switch(od(r)){case 1:n=Kl;break;case 4:n=rd;break;case 16:n=ti;break;case 536870912:n=ad;break;default:n=ti}n=jf(n,Cf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}
function Cf(e,t){if(La=-1,Pa=0,re&6)throw Error(z(327));var n=e.callbackNode;if(ar()&&e.callbackNode!==n)return null;var r=ni(e,e===Ne?je:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=xi(e,r);else{t=r;var a=re;re|=2;var o=Qf();(Ne!==e||je!==t)&&(jt=null,mr=xe()+500,Cn(e,t));do try{Ng();break}catch(s){kf(e,s)}while(!0);ts(),hi.current=o,re=a,Ie!==null?t=0:(Ne=null,je=0,t=Qe)}if(t!==0){if(t===2&&(a=Zo(e),a!==0&&(r=a,t=yl(e,a))),t===1)throw n=sa,Cn(e,0),Jt(e,r),Oe(e,xe()),n;if(t===6)Jt(e,r);else{if(a=e.current.alternate,!(r&30)&&!Bg(a)&&(t=xi(e,r),t===2&&(o=Zo(e),o!==0&&(r=o,t=yl(e,o))),t===1))throw n=sa,Cn(e,0),Jt(e,r),Oe(e,xe()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(z(345));case 2:hn(e,Te,jt);break;case 3:if(Jt(e,r),(r&130023424)===r&&(t=As+500-xe(),10<t)){if(ni(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){be(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=$o(hn.bind(null,e,Te,jt),t);break}hn(e,Te,jt);break;case 4:if(Jt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var l=31-vt(r);o=1<<l,l=t[l],l>a&&(a=l),r&=~o}if(r=a,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Qg(r/1960))-r,10<r){e.timeoutHandle=$o(hn.bind(null,e,Te,jt),r);break}hn(e,Te,jt);break;case 5:hn(e,Te,jt);break;default:throw Error(z(329))}}}return Oe(e,xe()),e.callbackNode===n?Cf.bind(null,e):null}
function yl(e,t){var n=Tr;return e.current.memoizedState.isDehydrated&&(Cn(e,t).flags|=256),e=xi(e,t),e!==2&&(t=Te,Te=n,t!==null&&xl(t)),e}
function xl(e){Te===null?Te=e:Te.push.apply(Te,e)}
function Bg(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!xt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}
function Jt(e,t){for(t&=~gs,t&=~zi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-vt(t),r=1<<n;e[n]=-1,t&=~r}}
function Du(e){if(re&6)throw Error(z(327));ar();var t=ni(e,0);if(!(t&1))return Oe(e,xe()),null;var n=xi(e,t);if(e.tag!==0&&n===2){var r=Zo(e);r!==0&&(t=r,n=yl(e,r))}if(n===1)throw n=sa,Cn(e,0),Jt(e,t),Oe(e,xe()),n;if(n===6)throw Error(z(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,hn(e,Te,jt),Oe(e,xe()),null}
function hs(e,t){var n=re;re|=1;try{return e(t)}finally{re=n,re===0&&(mr=xe()+500,Ri&&fn())}}
function Rn(e){Lt!==null&&Lt.tag===0&&!(re&6)&&ar();var t=re;re|=1;var n=st.transition,r=oe;try{if(st.transition=null,oe=1,e)return e()}finally{oe=r,st.transition=n,re=t,!(re&6)&&fn()}}
function vs(){Xe=Xn.current,me(Xn)}
function Cn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,ng(n)),Ie!==null)for(n=Ie.return;n!==null;){var r=n;switch(_l(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&li();break;case 3:dr(),me(Ze),me(qe),ls();break;case 5:os(r);break;case 4:dr();break;case 13:me(ge);break;case 19:me(ge);break;case 10:ns(r.type._context);break;case 22:case 23:vs()}n=n.return}if(Ne=e,Ie=e=an(e.current,null),je=Xe=t,Qe=0,sa=null,gs=zi=jn=0,Te=Tr=null,xn!==null){for(t=0;t<xn.length;t++)if(n=xn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var l=o.next;o.next=a,r.next=l}n.pending=r}xn=null}return e}
function kf(e,t){do{var n=Ie;try{if(ts(),Za.current=Ai,gi){for(var r=Ae.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}gi=!1}if(wn=0,Be=ke=Ae=null,Yr=!1,ia=0,ps.current=null,n===null||n.return===null){Qe=1,sa=t,Ie=null;break}e:{var o=e,l=n.return,s=n,c=t;if(t=je,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,g=s,y=g.tag;if(!(g.mode&1)&&(y===0||y===11||y===15)){var f=g.alternate;f?(g.updateQueue=f.updateQueue,g.memoizedState=f.memoizedState,g.lanes=f.lanes):(g.updateQueue=null,g.memoizedState=null)}var v=Su(l);if(v!==null){v.flags&=-257,Nu(v,l,s,o,t),v.mode&1&&Bu(o,u,t),t=v,c=u;var I=t.updateQueue;if(I===null){var A=new Set;A.add(c),t.updateQueue=A}else I.add(c);break e}else{if(!(t&1)){Bu(o,u,t),ys();break e}c=Error(z(426))}}else if(pe&&s.mode&1){var j=Su(l);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Nu(j,l,s,o,t),$l(fr(c,s));break e}}o=c=fr(c,s),Qe!==4&&(Qe=2),Tr===null?Tr=[o]:Tr.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var p=lf(o,c,t);xu(o,p);break e;case 1:s=c;var d=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof d.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(nn===null||!nn.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=sf(o,s,t);xu(o,x);break e}}o=o.return}while(o!==null)}Sf(n)}catch(C){t=C,Ie===n&&n!==null&&(Ie=n=n.return);continue}break}while(!0)}
function Qf(){var e=hi.current;return hi.current=Ai,e===null?Ai:e}
function ys(){(Qe===0||Qe===3||Qe===2)&&(Qe=4),Ne===null||!(jn&268435455)&&!(zi&268435455)||Jt(Ne,je)}
function xi(e,t){var n=re;re|=2;var r=Qf();(Ne!==e||je!==t)&&(jt=null,Cn(e,t));do try{Sg();break}catch(a){kf(e,a)}while(!0);if(ts(),re=n,hi.current=r,Ie!==null)throw Error(z(261));return Ne=null,je=0,Qe}
function Sg(){for(;Ie!==null;)Bf(Ie)}
function Ng(){for(;Ie!==null&&!$m();)Bf(Ie)}
function Bf(e){var t=wf(e.alternate,e,Xe);e.memoizedProps=e.pendingProps,t===null?Sf(e):Ie=t,ps.current=null}
function Sf(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Eg(n,t),n!==null){n.flags&=32767,Ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Qe=6,Ie=null;return}}else if(n=xg(n,t,Xe),n!==null){Ie=n;return}if(t=t.sibling,t!==null){Ie=t;return}Ie=t=e}while(t!==null);Qe===0&&(Qe=5)}
function hn(e,t,n){var r=oe,a=st.transition;try{st.transition=null,oe=1,wg(e,t,n,r)}finally{st.transition=a,oe=r}return null}
function wg(e,t,n,r){do ar();while(Lt!==null);if(re&6)throw Error(z(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(z(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(up(e,o),e===Ne&&(Ie=Ne=null,je=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ua||(Ua=!0,jf(ti,function(){return ar(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=st.transition,st.transition=null;var l=oe;oe=1;var s=re;re|=4,ps.current=null,Cg(e,n),Ef(n,e),Pp(Ho),ri=!!Xo,Ho=Xo=null,e.current=n,kg(n),ep(),re=s,oe=l,st.transition=o}else e.current=n;if(Ua&&(Ua=!1,Lt=e,yi=a),o=e.pendingLanes,o===0&&(nn=null),rp(n.stateNode),Oe(e,xe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(vi)throw vi=!1,e=hl,hl=null,e;return yi&1&&e.tag!==0&&ar(),o=e.pendingLanes,o&1?e===vl?Wr++:(Wr=0,vl=e):Wr=0,fn(),null}
function ar(){if(Lt!==null){var e=od(yi),t=st.transition,n=oe;try{if(st.transition=null,oe=16>e?16:e,Lt===null)var r=!1;else{if(e=Lt,Lt=null,yi=0,re&6)throw Error(z(331));var a=re;for(re|=4,K=e.current;K!==null;){var o=K,l=o.child;if(K.flags&16){var s=o.deletions;if(s!==null){for(var c=0;c<s.length;c++){var u=s[c];for(K=u;K!==null;){var g=K;switch(g.tag){case 0:case 11:case 15:Kr(8,g,o)}var y=g.child;if(y!==null)y.return=g,K=y;else for(;K!==null;){g=K;var f=g.sibling,v=g.return;if(vf(g),g===u){K=null;break}if(f!==null){f.return=v,K=f;break}K=v}}}var I=o.alternate;if(I!==null){var A=I.child;if(A!==null){I.child=null;do{var j=A.sibling;A.sibling=null,A=j}while(A!==null)}}K=o}}if(o.subtreeFlags&2064&&l!==null)l.return=o,K=l;else e:for(;K!==null;){if(o=K,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Kr(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,K=p;break e}K=o.return}}var d=e.current;for(K=d;K!==null;){l=K;var m=l.child;if(l.subtreeFlags&2064&&m!==null)m.return=l,K=m;else e:for(l=d;K!==null;){if(s=K,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Vi(9,s)}}catch(C){ve(s,s.return,C)}if(s===l){K=null;break e}var x=s.sibling;if(x!==null){x.return=s.return,K=x;break e}K=s.return}}if(re=a,fn(),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(Bi,e)}catch{}r=!0}return r}finally{oe=n,st.transition=t}}return!1}
function Yu(e,t,n){t=fr(n,t),t=lf(e,t,1),e=tn(e,t,1),t=be(),e!==null&&(fa(e,1,t),Oe(e,t))}
function ve(e,t,n){if(e.tag===3)Yu(e,e,n);else for(;t!==null;){if(t.tag===3){Yu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(nn===null||!nn.has(r))){e=fr(n,e),e=sf(t,e,1),t=tn(t,e,1),e=be(),t!==null&&(fa(t,1,e),Oe(t,e));break}}t=t.return}}
function jg(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=be(),e.pingedLanes|=e.suspendedLanes&n,Ne===e&&(je&n)===n&&(Qe===4||Qe===3&&(je&130023424)===je&&500>xe()-As?Cn(e,0):gs|=n),Oe(e,t)}
function Nf(e,t){t===0&&(e.mode&1?(t=Ca,Ca<<=1,!(Ca&130023424)&&(Ca=4194304)):t=1);var n=be();e=bt(e,t),e!==null&&(fa(e,t,n),Oe(e,n))}
function Rg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nf(e,n)}
function Mg(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(z(314))}r!==null&&r.delete(t),Nf(e,n)}
var wf;
wf=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ze.current)We=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return We=!1,yg(e,t,n);We=!!(e.flags&131072)}else We=!1,pe&&t.flags&1048576&&Md(t,ci,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Oa(e,t),e=t.pendingProps;var a=sr(t,qe.current);rr(t,n),a=us(null,t,r,e,a,n);var o=cs();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(r)?(o=!0,si(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,as(t),a.updater=Ui,t.stateNode=a,a._reactInternals=t,ol(t,r,e,n),t=ul(null,t,r,!0,o,n)):(t.tag=0,pe&&o&&Hl(t),Fe(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Oa(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=Vg(r),e=pt(r,e),a){case 0:t=sl(null,t,r,e,n);break e;case 1:t=Ru(null,t,r,e,n);break e;case 11:t=wu(null,t,r,e,n);break e;case 14:t=ju(null,t,r,pt(r.type,e),n);break e}throw Error(z(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),sl(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Ru(e,t,r,a,n);case 3:e:{if(ff(t),e===null)throw Error(z(387));r=t.pendingProps,o=t.memoizedState,a=o.element,bd(e,t),mi(t,r,null,n);var l=t.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=fr(Error(z(423)),t),t=Mu(e,t,r,n,a);break e}else if(r!==a){a=fr(Error(z(424)),t),t=Mu(e,t,r,n,a);break e}else for(He=en(t.stateNode.containerInfo.firstChild),_e=t,pe=!0,ht=null,n=qd(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ur(),r===a){t=Gt(e,t,n);break e}Fe(e,t,r,n)}t=t.child}return t;case 5:return Gd(t),e===null&&rl(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,l=a.children,_o(r,a)?l=null:o!==null&&_o(r,o)&&(t.flags|=32),df(e,t),Fe(e,t,l,n),t.child;case 6:return e===null&&rl(t),null;case 13:return mf(e,t,n);case 4:return is(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=cr(t,null,r,n):Fe(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),wu(e,t,r,a,n);case 7:return Fe(e,t,t.pendingProps,n),t.child;case 8:return Fe(e,t,t.pendingProps.children,n),t.child;case 12:return Fe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,l=a.value,ue(di,r._currentValue),r._currentValue=l,o!==null)if(xt(o.value,l)){if(o.children===a.children&&!Ze.current){t=Gt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){l=o.child;for(var c=s.firstContext;c!==null;){if(c.context===r){if(o.tag===1){c=Vt(-1,n&-n),c.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var g=u.pending;g===null?c.next=c:(c.next=g.next,g.next=c),u.pending=c}}o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),al(o.return,n,t),s.lanes|=n;break}c=c.next}}else if(o.tag===10)l=o.type===t.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(z(341));l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),al(l,n,t),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===t){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}Fe(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,rr(t,n),a=ct(a),r=r(a),t.flags|=1,Fe(e,t,r,n),t.child;case 14:return r=t.type,a=pt(r,t.pendingProps),a=pt(r.type,a),ju(e,t,r,a,n);case 15:return uf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Oa(e,t),t.tag=1,Je(r)?(e=!0,si(t)):e=!1,rr(t,n),of(t,r,a),ol(t,r,a,n),ul(null,t,r,!0,e,n);case 19:return pf(e,t,n);case 22:return cf(e,t,n)}throw Error(z(156,t.tag))};
function jf(e,t){return nd(e,t)}
function Ug(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}
function lt(e,t,n,r){return new Ug(e,t,n,r)}
function xs(e){return e=e.prototype,!(!e||!e.isReactComponent)}
function Vg(e){if(typeof e=="function")return xs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Gl)return 11;if(e===Dl)return 14}return 2}
function an(e,t){var n=e.alternate;return n===null?(n=lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}
function Xa(e,t,n,r,a,o){var l=2;if(r=e,typeof e=="function")xs(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Dn:return kn(n.children,a,o,t);case bl:l=8,a|=8;break;case jo:return e=lt(12,n,t,a|2),e.elementType=jo,e.lanes=o,e;case Ro:return e=lt(13,n,t,a),e.elementType=Ro,e.lanes=o,e;case Mo:return e=lt(19,n,t,a),e.elementType=Mo,e.lanes=o,e;case Gc:return qi(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Fc:l=10;break e;case bc:l=9;break e;case Gl:l=11;break e;case Dl:l=14;break e;case Tt:l=16,r=null;break e}throw Error(z(130,e==null?e:typeof e,""))}return t=lt(l,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}
function kn(e,t,n,r){return e=lt(7,e,r,t),e.lanes=n,e}
function qi(e,t,n,r){return e=lt(22,e,r,t),e.elementType=Gc,e.lanes=n,e.stateNode={isHidden:!1},e}
function yo(e,t,n){return e=lt(6,e,null,t),e.lanes=n,e}
function xo(e,t,n){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}
function zg(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$i(0),this.expirationTimes=$i(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$i(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}
function Es(e,t,n,r,a,o,l,s,c){return e=new zg(e,t,n,s,c),t===1?(t=1,o===!0&&(t|=8)):t=0,o=lt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},as(o),e}
function qg(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Gn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}
function Rf(e){if(!e)return sn;e=e._reactInternals;e:{if(zn(e)!==e||e.tag!==1)throw Error(z(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(z(171))}if(e.tag===1){var n=e.type;if(Je(n))return jd(e,n,t)}return t}
function Mf(e,t,n,r,a,o,l,s,c){return e=Es(n,r,!0,e,a,o,l,s,c),e.context=Rf(null),n=e.current,r=be(),a=rn(n),o=Vt(r,a),o.callback=t??null,tn(n,o,a),e.current.lanes=a,fa(e,a,r),Oe(e,r),e}
function Fi(e,t,n,r){var a=t.current,o=be(),l=rn(a);return n=Rf(n),t.context===null?t.context=n:t.pendingContext=n,t=Vt(o,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=tn(a,t,l),e!==null&&(yt(e,a,l,o),Wa(e,a,l)),l}
function Ei(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}
function Ku(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}
function Is(e,t){Ku(e,t),(e=e.alternate)&&Ku(e,t)}
function Fg(){return null}
var Uf=typeof reportError=="function"?reportError:function(e){console.error(e)};
function Cs(e){this._internalRoot=e}
bi.prototype.render=Cs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));Fi(e,t,null,null)};
bi.prototype.unmount=Cs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rn(function(){Fi(null,e,null,null)}),t[Ft]=null}};
function bi(e){this._internalRoot=e}
bi.prototype.unstable_scheduleHydration=function(e){if(e){var t=ud();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Zt.length&&t!==0&&t<Zt[n].priority;n++);Zt.splice(n,0,e),n===0&&dd(e)}};
function ks(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}
function Gi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}
function Tu(){}
function bg(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var u=Ei(l);o.call(u)}}var l=Mf(t,r,e,0,null,!1,!1,"",Tu);return e._reactRootContainer=l,e[Ft]=l.current,ea(e.nodeType===8?e.parentNode:e),Rn(),l}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var s=r;r=function(){var u=Ei(c);s.call(u)}}var c=Es(e,0,!1,null,null,!1,!1,"",Tu);return e._reactRootContainer=c,e[Ft]=c.current,ea(e.nodeType===8?e.parentNode:e),Rn(function(){Fi(t,c,n,r)}),c}
function Di(e,t,n,r,a){var o=n._reactRootContainer;if(o){var l=o;if(typeof a=="function"){var s=a;a=function(){var c=Ei(l);s.call(c)}}Fi(t,l,e,a)}else l=bg(n,t,e,a,r);return Ei(l)}
ld=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Vr(t.pendingLanes);n!==0&&(Tl(t,n|1),Oe(t,xe()),!(re&6)&&(mr=xe()+500,fn()))}break;case 13:Rn(function(){var r=bt(e,1);if(r!==null){var a=be();yt(r,e,1,a)}}),Is(e,1)}};
Wl=function(e){if(e.tag===13){var t=bt(e,134217728);if(t!==null){var n=be();yt(t,e,134217728,n)}Is(e,134217728)}};
sd=function(e){if(e.tag===13){var t=rn(e),n=bt(e,t);if(n!==null){var r=be();yt(n,e,t,r)}Is(e,t)}};
ud=function(){return oe};
cd=function(e,t){var n=oe;try{return oe=e,t()}finally{oe=n}};
Ko=function(e,t,n){switch(t){case"input":if(zo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=ji(r);if(!a)throw Error(z(90));Yc(r),zo(r,a)}}}break;case"textarea":Tc(e,n);break;case"select":t=n.value,t!=null&&$n(e,!!n.multiple,t,!1)}};
Xc=hs;
Hc=Rn;
var Gg={usingClientEntryPoint:!1,Events:[pa,Wn,ji,Lc,Pc,hs]};
var Sr={findFiberByHostInstance:yn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"};
var Dg={bundleType:Sr.bundleType,version:Sr.version,rendererPackageName:Sr.rendererPackageName,rendererConfig:Sr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Dt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ed(e),e===null?null:e.stateNode},findFiberByHostInstance:Sr.findFiberByHostInstance||Fg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};
if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Va=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Va.isDisabled&&Va.supportsFiber)try{Bi=Va.inject(Dg),Bt=Va}catch{}}
tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gg;
tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ks(t))throw Error(z(200));return qg(e,t,null,n)};
tt.createRoot=function(e,t){if(!ks(e))throw Error(z(299));var n=!1,r="",a=Uf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Es(e,1,!1,null,null,n,!1,r,a),e[Ft]=t.current,ea(e.nodeType===8?e.parentNode:e),new Cs(t)};
tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=ed(t),e=e===null?null:e.stateNode,e};
tt.flushSync=function(e){return Rn(e)};
tt.hydrate=function(e,t,n){if(!Gi(t))throw Error(z(200));return Di(null,e,t,!0,n)};
tt.hydrateRoot=function(e,t,n){if(!ks(e))throw Error(z(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",l=Uf;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=Mf(t,null,e,1,n??null,a,!1,o,l),e[Ft]=t.current,ea(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new bi(t)};
tt.render=function(e,t,n){if(!Gi(t))throw Error(z(200));return Di(null,e,t,!1,n)};
tt.unmountComponentAtNode=function(e){if(!Gi(e))throw Error(z(40));return e._reactRootContainer?(Rn(function(){Di(null,null,e,!1,function(){e._reactRootContainer=null,e[Ft]=null})}),!0):!1};
tt.unstable_batchedUpdates=hs;
tt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Gi(n))throw Error(z(200));if(e==null||e._reactInternals===void 0)throw Error(z(38));return Di(e,t,n,!1,r)};
tt.version="18.3.1-next-f1338f8080-20240426";
function Vf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vf)}catch(e){console.error(e)}}
Vf(),Uc.exports=tt;
var zf=Uc.exports;
var qf;
var Wu=zf;
qf=Wu.createRoot,Wu.hydrateRoot;
const Zu={home:i.jsx(i.Fragment,{children:i.jsx("path",{d:"m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"})}),tasks:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M13 5h8"}),i.jsx("path",{d:"M13 12h8"}),i.jsx("path",{d:"M13 19h8"}),i.jsx("path",{d:"m3 17 2 2 4-4"}),i.jsx("rect",{x:"3",y:"4",width:"6",height:"6",rx:"1"})]}),notes:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}),i.jsx("path",{d:"M8 2v20"}),i.jsx("path",{d:"m17 9 2 2-5 5h-2v-2z"})]}),info:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("path",{d:"M12 16v-4"}),i.jsx("path",{d:"M12 8h.01"})]}),settings:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9.67 4.14a2.34 2.34 0 0 1 4.66 0 2.34 2.34 0 0 0 3.32 1.92 2.34 2.34 0 0 1 2.33 4.03 2.34 2.34 0 0 0 0 3.83 2.34 2.34 0 0 1-2.33 4.03 2.34 2.34 0 0 0-3.32 1.92 2.34 2.34 0 0 1-4.66 0 2.34 2.34 0 0 0-3.32-1.92 2.34 2.34 0 0 1-2.33-4.03 2.34 2.34 0 0 0 0-3.83A2.34 2.34 0 0 1 6.35 6.06a2.34 2.34 0 0 0 3.32-1.92"}),i.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),database:i.jsxs(i.Fragment,{children:[i.jsx("ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}),i.jsx("path",{d:"M3 5v14a9 3 0 0 0 18 0V5"}),i.jsx("path",{d:"M3 12a9 3 0 0 0 18 0"})]}),user:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"8",r:"5"}),i.jsx("path",{d:"M20 21a8 8 0 0 0-16 0"})]}),plus:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M5 12h14"}),i.jsx("path",{d:"M12 5v14"})]}),printer:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M6 9V3h12v6"}),i.jsx("rect",{x:"3",y:"9",width:"18",height:"8",rx:"2"}),i.jsx("path",{d:"M6 17h12v4H6z"})]}),check:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M20 6 9 17l-5-5"})}),checkCircle:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("path",{d:"m9 12 2 2 4-4"})]}),cloud:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"})}),trash:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M3 6h18"}),i.jsx("path",{d:"M8 6V4h8v2"}),i.jsx("path",{d:"M6 6v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6"}),i.jsx("path",{d:"M10 11v6"}),i.jsx("path",{d:"M14 11v6"})]}),pencil:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M12 20h9"}),i.jsx("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"})]}),grip:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"9",cy:"6",r:"1"}),i.jsx("circle",{cx:"9",cy:"12",r:"1"}),i.jsx("circle",{cx:"9",cy:"18",r:"1"}),i.jsx("circle",{cx:"15",cy:"6",r:"1"}),i.jsx("circle",{cx:"15",cy:"12",r:"1"}),i.jsx("circle",{cx:"15",cy:"18",r:"1"})]}),chevronUp:i.jsx(i.Fragment,{children:i.jsx("path",{d:"m18 15-6-6-6 6"})}),chevronDown:i.jsx(i.Fragment,{children:i.jsx("path",{d:"m6 9 6 6 6-6"})}),chevronLeft:i.jsx(i.Fragment,{children:i.jsx("path",{d:"m15 18-6-6 6-6"})}),chevronRight:i.jsx(i.Fragment,{children:i.jsx("path",{d:"m9 18 6-6-6-6"})}),x:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M18 6 6 18"}),i.jsx("path",{d:"m6 6 12 12"})]}),share:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"}),i.jsx("path",{d:"M16 6l-4-4-4 4"}),i.jsx("path",{d:"M12 2v13"})]}),copy:i.jsxs(i.Fragment,{children:[i.jsx("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),i.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),sun:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"12",cy:"12",r:"4"}),i.jsx("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})]}),moon:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"})}),download:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),i.jsx("path",{d:"m7 10 5 5 5-5"}),i.jsx("path",{d:"M12 15V3"})]}),upload:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),i.jsx("path",{d:"m17 8-5-5-5 5"}),i.jsx("path",{d:"M12 3v12"})]}),history:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7"}),i.jsx("path",{d:"M3 3v5h5"}),i.jsx("path",{d:"M12 8v5l4 2"})]}),zap:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M13 2 4 14h7l-1 8 9-12h-7z"})}),mic:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"}),i.jsx("path",{d:"M19 10v1a7 7 0 0 1-14 0v-1"}),i.jsx("path",{d:"M12 18v4"})]}),shuffle:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M16 3h5v5"}),i.jsx("path",{d:"M4 20 21 3"}),i.jsx("path",{d:"M21 16v5h-5"}),i.jsx("path",{d:"m15 15 6 6"}),i.jsx("path",{d:"m4 4 5 5"})]}),search:i.jsxs(i.Fragment,{children:[i.jsx("circle",{cx:"11",cy:"11",r:"7"}),i.jsx("path",{d:"m20 20-3.5-3.5"})]}),calendar:i.jsxs(i.Fragment,{children:[i.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"2"}),i.jsx("path",{d:"M8 3v4M16 3v4M3 11h18"}),i.jsx("path",{d:"m9 16 2 2 4-4"})]}),back:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9 14 4 9l5-5"}),i.jsx("path",{d:"M4 9h10a6 6 0 0 1 0 12h-3"})]}),layers:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"m12 2 9 5-9 5-9-5z"}),i.jsx("path",{d:"m3 12 9 5 9-5"}),i.jsx("path",{d:"m3 17 9 5 9-5"})]}),file:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),i.jsx("path",{d:"M14 2v6h6"})]}),rotate:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M3 12a9 9 0 1 1 9 9"}),i.jsx("path",{d:"M3 3v6h6"})]}),list:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M8 6h13M8 12h13M8 18h13"}),i.jsx("path",{d:"M3 6h.01M3 12h.01M3 18h.01"})]}),hash:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"})}),heading:i.jsx(i.Fragment,{children:i.jsx("path",{d:"M6 4v16M18 4v16M6 12h12"})}),text:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M4 7V5h16v2"}),i.jsx("path",{d:"M12 5v14"}),i.jsx("path",{d:"M9 19h6"})]}),checkSquare:i.jsxs(i.Fragment,{children:[i.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),i.jsx("path",{d:"m8 12 3 3 5-6"})]}),cornerDown:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9 10l-5 5 5 5"}),i.jsx("path",{d:"M20 4v7a4 4 0 0 1-4 4H4"})]}),eye:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7"}),i.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),fileDown:i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M14 3v4a1 1 0 0 0 1 1h4"}),i.jsx("path",{d:"M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z"}),i.jsx("path",{d:"M12 12v5"}),i.jsx("path",{d:"m9.5 14.5 2.5 2.5 2.5-2.5"})]})};
function V({name:e,size:t=20,...n}){return i.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...n,children:Zu[e]??Zu.info})}
const Yg={primary:"bg-[color:var(--gold)] text-white hover:brightness-95 shadow-[0_6px_16px_-8px_rgba(160,125,20,0.75)]",accent:"bg-[color:var(--teal-btn)] text-[color:var(--teal-btn-foreground)] hover:brightness-110 shadow-[0_6px_16px_-10px_rgba(1,68,65,0.6)]",outline:"border border-border bg-card hover:bg-accent",ghost:"hover:bg-accent",destructive:"border border-border bg-card text-[color:var(--destructive)] hover:bg-accent",soft:"bg-secondary text-foreground hover:bg-accent"};
const Kg={sm:"h-9 px-3.5 text-sm rounded-full",md:"h-11 px-5 text-sm rounded-full",icon:"h-10 w-10 rounded-[13px]"};
function F({variant:e="outline",size:t="md",className:n="",children:r,...a}){return i.jsx("button",{type:"button",className:`inline-flex shrink-0 items-center justify-center gap-2 font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--teal)] disabled:pointer-events-none disabled:opacity-50 ${Yg[e]} ${Kg[t]} ${n}`,...a,children:r})}
function L({label:e,icon:t,variant:n="ghost",className:r="",...a}){return i.jsx(F,{variant:n,size:"icon",title:e,"aria-label":e,className:r,...a,children:i.jsx(V,{name:t})})}
function et({open:e,onClose:t,title:n,children:r,footer:a,variant:o="sheet",closeLabel:l="إغلاق"}){const s=E.useRef(null),c=E.useRef(null),[u,g]=E.useState(e),[y,f]=E.useState(!0),v=E.useCallback(()=>{const A=c.current;A&&f(A.scrollHeight-A.scrollTop-A.clientHeight<=4)},[]);if(E.useEffect(()=>{if(e){g(!0);return}if(!u)return;const A=window.setTimeout(()=>g(!1),190);return()=>window.clearTimeout(A)},[e,u]),E.useEffect(()=>{var d,m;if(!e)return;const A=x=>{x.key==="Escape"&&t()};document.addEventListener("keydown",A);const j=document.body.style.overflow;document.body.style.overflow="hidden";const p=(d=s.current)==null?void 0:d.querySelector("input, textarea, select");return p?p.focus():(m=s.current)==null||m.focus(),()=>{document.removeEventListener("keydown",A),document.body.style.overflow=j}},[e,t]),E.useEffect(()=>{if(!e)return;const A=requestAnimationFrame(v),j=window.setTimeout(v,120),p=c.current;if(!p||typeof ResizeObserver>"u")return()=>{cancelAnimationFrame(A),window.clearTimeout(j)};const d=new ResizeObserver(v);d.observe(p);const m=p.firstElementChild;return m&&d.observe(m),()=>{cancelAnimationFrame(A),window.clearTimeout(j),d.disconnect()}},[e,v]),E.useLayoutEffect(()=>{e&&v()}),!u)return null;const I=!e;return i.jsxs("div",{className:`fixed inset-0 z-50 flex justify-center ${o==="modal"?"items-center px-4":"items-end sm:items-center"} ${I?"pointer-events-none":""}`,children:[i.jsx("div",{className:"sheet-backdrop absolute inset-0 bg-[rgba(52,44,26,0.34)]","data-closing":I?"true":void 0,onClick:t,"aria-hidden":"true"}),i.jsxs("div",{ref:s,role:"dialog","aria-modal":"true",tabIndex:-1,"aria-label":n,"data-closing":I?"true":void 0,className:`sheet-surface relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden border border-border p-5 shadow-[0_24px_60px_-30px_rgba(52,44,26,0.55)] ${o==="modal"?"sheet-modal rounded-[26px] sm:max-w-sm":"sheet-panel rounded-t-[26px] sm:max-w-lg sm:rounded-[26px]"}`,children:[i.jsxs("div",{className:"mb-4 flex shrink-0 items-center justify-between gap-3",children:[i.jsx("h2",{className:"text-lg font-semibold",children:n}),i.jsx(L,{label:l,icon:"x",onClick:t})]}),i.jsxs("div",{className:"relative flex min-h-0 flex-1 flex-col",children:[i.jsx("div",{ref:c,onScroll:v,className:"sheet-scroll grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] gap-4 overflow-y-auto overscroll-contain pb-3",children:r}),i.jsx("div",{"aria-hidden":"true",className:`sheet-fade pointer-events-none absolute inset-x-0 bottom-0 h-7 transition-opacity duration-200 ${y?"opacity-0":"opacity-100"}`})]}),a?i.jsx("div",{className:"mt-4 grid shrink-0 grid-flow-col auto-cols-fr gap-2 [&>*]:h-12",children:a}):null]})]})}
function Se({label:e,children:t}){return i.jsxs("label",{className:"grid gap-1.5 text-sm",children:[i.jsx("span",{className:"font-medium text-muted-foreground",children:e}),t]})}
const Ff="w-full min-w-0 max-w-full min-h-12 rounded-[14px] border border-border bg-background px-3.5 py-2.5 text-base outline-none transition-colors focus-visible:border-[color:var(--teal)] focus-visible:ring-2 focus-visible:ring-[color:var(--ring-teal)]";
function Ge(e){const{className:t="",...n}=e;return i.jsx("input",{className:`${Ff} ${t}`,...n})}
function Aa(e){const{className:t="",...n}=e;return i.jsx("textarea",{className:`${Ff} min-h-24 resize-y ${t}`,...n})}
function bf({value:e,onChange:t,options:n,label:r,placeholder:a="اختر…",emptyText:o="لا توجد نتائج",searchPlaceholder:l="ابحث…",disabled:s=!1,className:c=""}){const[u,g]=E.useState(!1),[y,f]=E.useState(!1),[v,I]=E.useState(""),[A,j]=E.useState(0),[p,d]=E.useState(null),m=E.useRef(null),x=E.useRef(null),C=E.useRef(null),B=E.useId(),k=6,S=12,Q=n.length>8,N=E.useMemo(()=>{const R=v.trim().toLowerCase();return R?n.filter(D=>D.label.toLowerCase().includes(R)):n},[n,v]),W=n.find(R=>R.value===e);E.useLayoutEffect(()=>{if(!u)return;const R=()=>{const b=m.current;if(!b)return;const O=b.getBoundingClientRect(),$=(Q?45:0)+12,se=Math.min(280,Math.max(1,N.length)*44),ne=se+$;let de=window.innerHeight-O.bottom-k;const h=b.closest('[role="dialog"]');if(h){const Y=Math.min(...Array.from(h.querySelectorAll("button")).filter(T=>!b.contains(T)&&T.getBoundingClientRect().height>0).map(T=>T.getBoundingClientRect().top).filter(T=>T>O.bottom+4));Number.isFinite(Y)&&(de=Math.min(de,Y-O.bottom-k-4))}const U=O.top-k,G=de<ne+S&&(U>=ne+S||U>de),J=(G?U:de)-S,w=Math.max(44,Math.min(se,J-$)),Z=Math.min(Math.max(O.width,200),window.innerWidth-16),H=Math.min(Math.max(8,O.left),Math.max(8,window.innerWidth-Z-8));d({top:O.bottom+k,bottom:G?window.innerHeight-O.top+k:void 0,left:H,width:Z,above:G,maxList:w})};R();const D=requestAnimationFrame(()=>f(!0));return window.addEventListener("scroll",R,!0),window.addEventListener("resize",R),()=>{cancelAnimationFrame(D),window.removeEventListener("scroll",R,!0),window.removeEventListener("resize",R)}},[u,N.length,Q]),E.useEffect(()=>{if(!u){f(!1);return}const R=b=>{var $,se;const O=b.target;($=m.current)!=null&&$.contains(O)||(se=x.current)!=null&&se.contains(O)||g(!1)},D=b=>{var O,$;if(b.key==="Escape"){b.preventDefault(),g(!1),(O=m.current)==null||O.focus();return}if(b.key==="ArrowDown"||b.key==="ArrowUp"){b.preventDefault(),j(se=>{const ne=b.key==="ArrowDown"?se+1:se-1;return Math.min(Math.max(0,ne),Math.max(0,N.length-1))});return}if(b.key==="Enter"){const se=N[A];se&&(b.preventDefault(),t(se.value),g(!1),($=m.current)==null||$.focus())}};if(document.addEventListener("mousedown",R),document.addEventListener("keydown",D),Q){const b=requestAnimationFrame(()=>{var O;return(O=C.current)==null?void 0:O.focus()});return()=>{cancelAnimationFrame(b),document.removeEventListener("mousedown",R),document.removeEventListener("keydown",D)}}return()=>{document.removeEventListener("mousedown",R),document.removeEventListener("keydown",D)}},[u,N,A,t,Q]);const q=()=>{if(s)return;I("");const R=Math.max(0,n.findIndex(D=>D.value===e));j(R),d(null),f(!1),g(!0)},M=R=>{var D;t(R.value),g(!1),(D=m.current)==null||D.focus()},ae=(R,D)=>{const b=R.value===e;return i.jsxs("button",{type:"button",role:"option","aria-selected":b,id:`${B}-${D}`,onMouseEnter:()=>j(D),onClick:()=>M(R),className:`flex min-h-[44px] w-full items-center gap-2 rounded-[10px] px-3 text-start transition-colors ${b?"bg-primary/12 font-semibold text-foreground":D===A?"bg-primary/10 text-foreground":"text-foreground hover:bg-primary/10"}`,children:[i.jsx("span",{className:"min-w-0 flex-1 truncate text-[15px]",children:R.label}),b?i.jsx(V,{name:"check",size:16,className:"shrink-0 text-primary"}):null]},R.value||`empty-${D}`)},ce=i.jsxs("button",{ref:m,type:"button",disabled:s,role:"combobox","aria-haspopup":"listbox","aria-expanded":u,"aria-controls":B,"aria-label":r,onClick:()=>u?g(!1):q(),onKeyDown:R=>{(R.key==="Enter"||R.key===" "||R.key==="ArrowDown"||R.key==="ArrowUp")&&(u||(R.preventDefault(),q()))},className:`flex min-h-12 w-full items-center gap-2 rounded-[14px] border border-border bg-card px-3 text-start shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[color:var(--ring-teal)] disabled:cursor-not-allowed disabled:opacity-50 ${c}`,children:[i.jsx("svg",{className:"shrink-0 text-muted-foreground transition-transform duration-150",style:{transform:u?"rotate(180deg)":"none"},width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"m6 9 6 6 6-6"})}),i.jsxs("span",{className:"min-w-0 flex-1 py-1.5",children:[r?i.jsx("span",{className:"block text-[12px] leading-4 text-muted-foreground",children:r}):null,i.jsx("span",{className:`block truncate text-[15px] ${W?"":"text-muted-foreground"}`,children:W?W.label:a})]})]}),P=i.jsxs(i.Fragment,{children:[Q?i.jsxs("div",{className:"sticky top-0 z-10 -mx-[7px] -mt-[7px] mb-1 flex items-center gap-2 rounded-t-[15px] border-b border-border bg-card px-3",children:[i.jsx(V,{name:"search",size:15,className:"shrink-0 text-muted-foreground"}),i.jsx("input",{ref:C,value:v,onChange:R=>{I(R.target.value),j(0)},placeholder:l,className:"min-h-11 w-full bg-transparent text-[14px] outline-none placeholder:text-muted-foreground"})]}):null,i.jsx("div",{className:"overflow-y-auto overscroll-contain",style:{maxHeight:(p==null?void 0:p.maxList)??280},children:N.length===0?i.jsx("p",{className:"px-3 py-6 text-center text-sm text-muted-foreground",children:o}):N.map(ae)})]}),Ce=u?zf.createPortal(i.jsx("div",{ref:x,role:"listbox",id:B,"aria-activedescendant":N[A]?`${B}-${A}`:void 0,className:"fixed z-[70] rounded-[16px] border border-border bg-card p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)]",style:{top:p!=null&&p.above?void 0:(p==null?void 0:p.top)??-9999,bottom:p!=null&&p.above?p==null?void 0:p.bottom:void 0,left:(p==null?void 0:p.left)??-9999,width:p==null?void 0:p.width,opacity:y?1:0,transform:y?"scale(1)":"scale(0.98)",transformOrigin:p!=null&&p.above?"bottom center":"top center",transition:"opacity 140ms ease, transform 140ms ease"},children:P}),document.body):null;return i.jsxs(i.Fragment,{children:[ce,Ce]})}
function ut({active:e,children:t,onClick:n,icon:r}){return i.jsx("button",{type:"button",onClick:n,"data-active":e?"true":"false",className:`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors ${e?"border-transparent bg-[color:var(--gold)] font-medium text-white shadow-[0_6px_16px_-10px_rgba(160,125,20,0.8)]":"border-border bg-card hover:bg-accent"}`,children:t})}
function Gf({name:e,editLabel:t,earlierLabel:n,laterLabel:r,canEarlier:a,canLater:o,onEdit:l,onEarlier:s,onLater:c}){return i.jsxs("div",{className:"mt-3 flex items-center gap-2 rounded-[14px] border border-border bg-card px-3 py-2",children:[i.jsx("span",{className:"min-w-0 flex-1 truncate text-xs text-muted-foreground",children:e}),i.jsx(L,{label:t,icon:"pencil",variant:"outline",className:"icon-square-md tap-44",onClick:l}),i.jsx(L,{label:n,icon:"chevronRight",variant:"outline",className:"icon-square-md tap-44",disabled:!a,onClick:s}),i.jsx(L,{label:r,icon:"chevronLeft",variant:"outline",className:"icon-square-md tap-44",disabled:!o,onClick:c})]})}
function un({text:e,title:t,icon:n="layers",action:r,className:a=""}){return i.jsxs("div",{className:`card flex flex-col items-center px-6 py-8 text-center ${a}`,children:[i.jsx("span",{className:"tile tile-lg",children:i.jsx(V,{name:n,size:24})}),t?i.jsx("strong",{className:"mt-3 block text-base font-semibold",children:t}):null,i.jsx("p",{className:`max-w-[18rem] text-sm leading-6 text-muted-foreground ${t?"mt-1":"mt-3"}`,children:e}),r?i.jsx("div",{className:"mt-4",children:r}):null]})}
function Tg({text:e,action:t}){const[n,r]=E.useState(null),[a,o]=E.useState(!1);return E.useEffect(()=>{if(e){r({text:e,action:t}),o(!1);return}if(!n)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){r(null);return}o(!0);const l=window.setTimeout(()=>{r(null),o(!1)},170);return()=>window.clearTimeout(l)},[e,t]),n?i.jsxs("div",{role:"status","aria-live":"polite",className:`${a?"toast-out":"toast-in"} fixed inset-x-0 bottom-24 z-40 mx-auto flex w-fit max-w-[90vw] items-center gap-3 rounded-full bg-foreground/90 px-4 py-1.5 text-sm text-background shadow-lg ${n.action&&!a?"":"pointer-events-none"}`,children:[i.jsxs("span",{className:"inline-flex items-center gap-2",children:[i.jsx(V,{name:"checkCircle",size:14,className:"shrink-0 text-[color:var(--toast-accent)]"}),n.text]}),n.action&&!a?i.jsx("button",{type:"button",onClick:n.action.run,className:"shrink-0 rounded-full bg-background/20 px-3 py-1 text-sm font-semibold text-background transition-colors hover:bg-background/30",children:n.action.label}):null]}):null}
function Qs(e){const t=E.useRef(null),[n,r]=E.useState(void 0);return E.useEffect(()=>{const a=t.current;if(!a)return;const o=()=>{const c=a.scrollWidth-a.clientWidth;if(c<=4){r(void 0);return}const u=getComputedStyle(a).direction==="rtl",g=Math.abs(a.scrollLeft),y=g>2,f=g<c-2,v=22,I=y?v:0,A=f?v:0,j=u?A:I,p=u?I:A;r(j||p?`linear-gradient(to right, transparent 0, #000 ${j}px, #000 calc(100% - ${p}px), transparent 100%)`:void 0)};o(),a.addEventListener("scroll",o,{passive:!0});const l=new ResizeObserver(o);l.observe(a);const s=window.setTimeout(o,400);return()=>{a.removeEventListener("scroll",o),l.disconnect(),window.clearTimeout(s)}},[]),E.useEffect(()=>{const a=t.current;if(!a)return;const o=a.querySelector('[data-active="true"]');o==null||o.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},[e]),{ref:t,style:n?{maskImage:n,WebkitMaskImage:n}:void 0}}
const _={language:"daftari-language",theme:"daftari-theme",surface:"daftari-surface",itemsMirror:"daftari-items",deviceId:"daftari-device-id",account:"daftari-google-account",lastSync:"daftari-last-sync",lastUpload:"daftari-last-upload",lastDownload:"daftari-last-download",aiKey:"daftari-ai-key",activity:"daftari-activity",calendarSeen:"daftari-calendar-seen"};
const Df={token:"daftari-google-token",profile:"daftari-google-profile"};
const Wg={"ms-language":_.language,"ms-theme":_.theme,"ms-surface":_.surface,"mahmoud-samy-items":_.itemsMirror,"ms-device-id":_.deviceId,"ms-google-account":_.account,"ms-last-sync":_.lastSync};
function Zg(){try{for(const[e,t]of Object.entries(Wg)){const n=localStorage.getItem(e);n!==null&&(localStorage.getItem(t)===null&&localStorage.setItem(t,n),localStorage.removeItem(e))}for(const e of["ms-google-token","ms-google-profile"])localStorage.removeItem(e),sessionStorage.removeItem(e)}catch{}}
const Jg="gemini-2.0-flash";
const Og=`https://generativelanguage.googleapis.com/v1beta/models/${Jg}:generateContent`;
const Lg=`حوّل جملة المستخدم إلى أمر واحد من الأوامر دي، وأرجع JSON بس من غير أي كلام تاني:
{"type":"addTask","title":"...","daily":false}
{"type":"addNote","title":"..."}
{"type":"move","title":"...","direction":"up"}
{"type":"move","title":"...","direction":"down"}
{"type":"delete","title":"..."}
{"type":"duplicate","title":"..."}
{"type":"daily","title":"..."}
{"type":"search","query":"..."}
{"type":"unknown"}
قواعد: title لازم يكون اسم العنصر زي ما المستخدم قاله بالظبط من غير كلمات الأمر. ممنوع أي شرح.`;
function Bs(){try{return(localStorage.getItem(_.aiKey)??"").trim()}catch{return""}}
function Ju(e){try{const t=e.trim();t?localStorage.setItem(_.aiKey,t):localStorage.removeItem(_.aiKey)}catch{}}
function Ou(){return Bs().length>0}
async function Pg(e){var n,r,a,o,l;const t=Bs();if(!t)return null;try{const s=await fetch(`${Og}?key=${encodeURIComponent(t)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:`${Lg}

"${e}"`}]}],generationConfig:{temperature:0,maxOutputTokens:160}})});if(!s.ok)return null;const g=(l=(o=(a=(r=(n=(await s.json()).candidates)==null?void 0:n[0])==null?void 0:r.content)==null?void 0:a.parts)==null?void 0:o[0])==null?void 0:l.text;return typeof g=="string"?g:null}catch{return null}}
const X=(e,t)=>{var n;return String(((n=e.payload)==null?void 0:n[t])??"")};
function El(e){const t=e.payload;return Array.isArray(t.blocks)&&t.blocks.length?t.blocks.filter(n=>n&&typeof n.id=="string"):[{id:`${e.id}-legacy`,type:"text",text:t.content??""}]}
function Xg(e){return e.type==="list"?(e.items??[]).filter(n=>n.text.trim()).map((n,r)=>`${e.style==="number"?`${r+1}.`:e.style==="check"?n.checked?"✓":"☐":"•"} ${n.text}`).join(`
`):e.text??""}
function Mn(e){return El(e).map(Xg).filter(t=>t.trim()).join(`

`)}
function Hg(e,t){return[e,...t.map(n=>Mn(n).trim()?`— ${X(n,"title")||""}
${Mn(n)}`:"")].filter(Boolean).join(`

`)}
function Le(e){return[...e].sort((t,n)=>{var r,a;return Number(((r=t.payload)==null?void 0:r.order)??0)-Number(((a=n.payload)==null?void 0:a.order)??0)||t.id.localeCompare(n.id)})}
function ye(e,t){return e.toLocaleString(t==="ar"?"ar-EG-u-nu-latn":"en-US")}
function Hn(e,t){if(!e)return"";const n=new Date(e);return Number.isNaN(n.getTime())?"":n.toLocaleString(t==="ar"?"ar-EG-u-nu-latn":"en-US",{dateStyle:"medium",timeStyle:"short"})}
async function vr(e){try{return await navigator.clipboard.writeText(e),!0}catch{try{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}}
async function Yf(e,t){const n=navigator;if(n.share)try{return await n.share({title:e,text:t}),"shared"}catch(r){if((r==null?void 0:r.name)==="AbortError")return"failed"}return await vr(t)?"copied":"failed"}
const _g=["task-section","task","note-section","note","page","info","variable","event"];
const Ee=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36);
const $g=/[\u064B-\u0652\u0670\u0640]/g;
function Ct(e){return e.replace($g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و").replace(/ة/g,"ه").replace(/[^\p{L}\p{N}]/gu,"").toLowerCase()}
function _n(e){return e.split(/\s+/).map(Ct).filter(Boolean).join(" ")}
const eA=["اضف","ضيف","اضيف","اكتب","سجل","انشي","اعمل","حط","add"];
const Nr=["مهمه","تاسك","task","مهمة"];
const Lu=["مذكره","ملاحظه","نوته","note","مذكرة"];
const tA=["انقل","حرك","ارفع","انزل","طلع","نزل","ودي","move"];
const nA=["امسح","احذف","شيل","مسح","حذف","الغي","delete","remove"];
const rA=["انسخ","كرر","نسخ","copy","duplicate"];
const aA=["دور","ابحث","بحث","فتش","لاقي","search","find"];
const iA=["خلي","خلى","اجعل","خليها","make"];
const oA=["لي","لى","من","فضلك","بعنوان","اسمها","باسم","علي","على","عن","ال","يا"];
const Pu=["فوق","لاعلي","لفوق","الاول","up","اول"];
const Xu=["تحت","لتحت","لاسفل","الاخير","down","اخر"];
const Eo=["يوميه","يومي","daily","كل","يوم"];
const Pe=(e,t)=>e.includes(t);
const wt=(e,t)=>e.findIndex(n=>Pe(t,n));
function Fn(e){return e.filter(t=>!Pe(oA,Ct(t))).join(" ").replace(/^[\s:،.-]+|[\s:،.-]+$/g,"").trim()}
function lA(e){const t=e.trim().split(/\s+/).filter(Boolean),n=t.map(Ct);if(!n.length)return{type:"unknown"};const r=wt(n,Eo),a=wt(n,iA);if(a>=0&&r>=0&&r!==a){const f=Fn(t.slice(a+1).filter((v,I)=>a+1+I!==r));if(f)return{type:"daily",title:f}}const o=wt(n,tA),l=wt(n,Pu),s=wt(n,Xu);if(o>=0&&(l>=0||s>=0)){const f=l>=0?l:s,v=Fn(t.slice(o+1).filter((I,A)=>o+1+A!==f&&!Pe(Nr,Ct(I))&&!Pe(Xu,Ct(I))&&!Pe(Pu,Ct(I))));if(v)return{type:"move",title:v,direction:l>=0?"up":"down"}}const c=wt(n,rA);if(c>=0){const f=Fn(t.slice(c+1).filter(v=>!Pe(Nr,Ct(v))));if(f)return{type:"duplicate",title:f}}const u=wt(n,nA);if(u>=0){const f=Fn(t.slice(u+1).filter(v=>!Pe(Nr,Ct(v))));if(f)return{type:"delete",title:f}}const g=wt(n,aA);if(g>=0){const f=Fn(t.slice(g+1));if(f)return{type:"search",query:f}}const y=wt(n,eA);if(y>=0){const f=t.slice(y+1),v=f.map(Ct),I=v.slice(0,2).some(d=>Pe(Lu,d)),A=v.slice(0,2).some(d=>Pe(Nr,d)),j=v.some(d=>Pe(Eo,d)),p=Fn(f.filter(d=>{const m=Ct(d);return!Pe(Lu,m)&&!Pe(Nr,m)&&!Pe(Eo,m)}));if(p)return I&&!A?{type:"addNote",title:p}:{type:"addTask",title:p,daily:j}}return{type:"unknown"}}
const za=e=>Le(e.items.filter(t=>t.kind==="task"&&!t.payload.completed&&!t.payload.removed));
const Hu=e=>Le(e.items.filter(t=>t.kind==="note"&&!t.payload.status));
const kt=e=>String(e.payload.title??"");
function bn(e,t){const n=_n(t);if(!n)return null;const r=e.find(l=>_n(kt(l))===n);if(r)return r;const a=e.find(l=>_n(kt(l)).includes(n));return a||(e.find(l=>{const s=_n(kt(l));return s.length>2&&n.includes(s)})??null)}
const Io=(e,t)=>Math.max(0,...e.items.filter(n=>n.kind===t).map(n=>Number(n.payload.order??0)))+1;
async function sA(e,t){const{t:n,items:r,save:a,remove:o,toast:l}=e;if(t.type==="addTask"){const s=t.title.trim();return s?(await a("task",Ee(),{title:s,detail:"",sectionId:null,order:Io(e,"task"),daily:t.daily,completed:!1,createdAt:new Date().toISOString()}),{ok:!0,message:`${n.aiAddedTask} ${s}`}):{ok:!1,message:n.aiNeedTitle}}if(t.type==="addNote"){const s=t.title.trim();return s?(await a("note",Ee(),{title:s,sectionId:null,order:Io(e,"note"),status:!1}),{ok:!0,message:`${n.aiAddedNote} ${s}`}):{ok:!1,message:n.aiNeedTitle}}if(t.type==="move"){const s=za(e),c=bn(s,t.title);if(!c)return{ok:!1,message:n.aiNotFound};const u=s.findIndex(v=>v.id===c.id),g=t.direction==="up"?u-1:u+1;if(g<0||g>=s.length)return{ok:!1,message:n.aiNoMove};const y=[...s],[f]=y.splice(u,1);y.splice(g,0,f);for(const[v,I]of y.entries())Number(I.payload.order??0)!==v+1&&await a("task",I.id,{...I.payload,order:v+1});return{ok:!0,message:`${n.aiMoved} ${kt(c)}`}}if(t.type==="delete"){const s=bn(za(e),t.title)??bn(Hu(e),t.title);if(!s)return{ok:!1,message:n.aiNotFound};const c={...s.payload};return await o(s.id),l(n.deletedItem,{label:n.undo,run:()=>{a(s.kind,s.id,c)}}),{ok:!0,message:`${n.deletedItem}: ${kt(s)}`}}if(t.type==="duplicate"){const s=bn(za(e),t.title)??bn(Hu(e),t.title);if(!s)return{ok:!1,message:n.aiNotFound};const c=s.kind==="note"?"note":"task",u={...s.payload,title:`${kt(s)} (${n.aiCopySuffix})`,order:Io(e,c),completed:!1,removed:!1,status:!1,completedAt:null,createdAt:new Date().toISOString()};return await a(c,Ee(),u),{ok:!0,message:`${n.aiDuplicated} ${kt(s)}`}}if(t.type==="daily"){const s=bn(za(e),t.title);return s?(await a("task",s.id,{...s.payload,daily:!0}),{ok:!0,message:`${n.aiDailyOn} ${kt(s)}`}):{ok:!1,message:n.aiNotFound}}if(t.type==="search"){const s=_n(t.query),c=[...r].filter(u=>(u.kind==="task"||u.kind==="note")&&!u.payload.removed).filter(u=>_n(`${kt(u)} ${String(u.payload.detail??"")}`).includes(s)).slice(0,5);return c.length?{ok:!0,message:`${n.aiFound} ${c.map(kt).join(" · ")}`}:{ok:!1,message:n.aiNotFound}}return{ok:!1,message:n.aiUnknown}}
function uA(e){try{const t=e.indexOf("{"),n=e.lastIndexOf("}");if(t<0||n<=t)return{type:"unknown"};const r=JSON.parse(e.slice(t,n+1)),a=String(r.type??""),o=String(r.title??"").trim();return a==="addTask"&&o?{type:"addTask",title:o,daily:!!r.daily}:a==="addNote"&&o?{type:"addNote",title:o}:a==="move"&&o?{type:"move",title:o,direction:r.direction==="down"?"down":"up"}:a==="delete"&&o?{type:"delete",title:o}:a==="duplicate"&&o?{type:"duplicate",title:o}:a==="daily"&&o?{type:"daily",title:o}:a==="search"?{type:"search",query:String(r.query??o)}:{type:"unknown"}}catch{return{type:"unknown"}}}
function cA(){const e=window;return e.SpeechRecognition??e.webkitSpeechRecognition??null}
function dA({open:e,onClose:t,store:n}){const{t:r}=n,[a,o]=E.useState(""),[l,s]=E.useState([]),[c,u]=E.useState(!1),[g,y]=E.useState(!1),[f,v]=E.useState(!1),I=E.useRef(null);E.useEffect(()=>{var d;e||((d=I.current)==null||d.stop(),I.current=null,u(!1))},[e]),E.useEffect(()=>()=>{var d;return(d=I.current)==null?void 0:d.stop()},[]);const A=async d=>{const m=(d??a).trim();if(!m||g)return;o(""),y(!0);let x=lA(m);if(x.type==="unknown"&&Ou()){const B=await Pg(m);B&&(x=uA(B))}const C=await sA(n,x);s(B=>[{id:`${Date.now()}-${B.length}`,said:m,answer:C.message,ok:C.ok},...B].slice(0,6)),y(!1)},j=()=>{var x;if(c){(x=I.current)==null||x.stop(),u(!1);return}const d=cA();if(!d){v(!0);return}v(!1);const m=new d;m.lang="ar-EG",m.interimResults=!1,m.maxAlternatives=1,m.onresult=C=>{const B=C.results[0][0].transcript;u(!1),A(B)},m.onerror=()=>u(!1),m.onend=()=>u(!1),I.current=m;try{m.start(),u(!0)}catch{u(!1)}},p=Ou();return i.jsxs(et,{open:e,onClose:t,title:r.assistant,variant:"modal",closeLabel:r.close,footer:i.jsx(F,{variant:"outline",onClick:t,children:r.close}),children:[i.jsx("p",{className:"text-xs font-medium text-muted-foreground",children:r.assistantTry}),i.jsx("div",{className:"flex flex-wrap gap-1.5",children:[r.example1,r.example2,r.example3,r.example4,r.example5].map(d=>i.jsx("button",{type:"button",dir:"auto",onClick:()=>o(d),className:"chip-teal px-2.5 py-1 text-[11px] font-medium transition-transform active:scale-[0.98]",children:d},d))}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(Ge,{value:a,onChange:d=>o(d.target.value),onKeyDown:d=>{d.key==="Enter"&&A()},placeholder:r.assistantPlaceholder,"aria-label":r.assistant,dir:"auto"}),i.jsx(F,{variant:c?"primary":"outline",size:"icon","aria-label":c?r.assistantListening:r.assistantVoice,title:c?r.assistantListening:r.assistantVoice,className:c?"animate-pulse":"",onClick:j,children:i.jsx(V,{name:"mic"})}),i.jsx(F,{variant:"primary",size:"icon","aria-label":r.assistantRun,title:r.assistantRun,disabled:g||!a.trim(),onClick:()=>void A(),children:i.jsx(V,{name:"check"})})]}),c?i.jsx("p",{className:"text-xs font-medium text-[color:var(--teal-deep)]",children:r.assistantListening}):null,f?i.jsx("p",{className:"text-xs text-muted-foreground",children:r.assistantNoVoice}):null,l.length?i.jsx("ul",{className:"grid gap-2",children:l.map(d=>i.jsxs("li",{className:`info-box ${d.ok?"":"opacity-70"}`,children:[i.jsx("span",{dir:"auto",className:"block text-[11px] text-muted-foreground",children:d.said}),i.jsx("strong",{dir:"auto",className:"mt-0.5 block text-sm font-semibold",children:d.answer})]},d.id))}):null,i.jsx("p",{className:"text-[11px] leading-5 text-muted-foreground",children:p?r.assistantAiOn:r.assistantLocalNote})]})}
