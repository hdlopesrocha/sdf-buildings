(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ro(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const se={},En=[],We=()=>{},Ds=()=>!1,kt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ft=e=>e.startsWith("onUpdate:"),fe=Object.assign,So=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},ji=Object.prototype.hasOwnProperty,Y=(e,n)=>ji.call(e,n),z=Array.isArray,hn=e=>kn(e)==="[object Map]",Rt=e=>kn(e)==="[object Set]",Vo=e=>kn(e)==="[object Date]",F=e=>typeof e=="function",ie=e=>typeof e=="string",je=e=>typeof e=="symbol",X=e=>e!==null&&typeof e=="object",Ns=e=>(X(e)||F(e))&&F(e.then)&&F(e.catch),zs=Object.prototype.toString,kn=e=>zs.call(e),Xi=e=>kn(e).slice(8,-1),Is=e=>kn(e)==="[object Object]",Ao=e=>ie(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Xn=Ro(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Zi=1e4,Ht=e=>{let n=Object.create(null),t=0;return(o=>{const s=n[o];return s!==void 0?s:(++t>Zi&&(n=Object.create(null),t=1),n[o]=e(o))})},Ki=/-\w/g,qe=Ht(e=>e.replace(Ki,n=>n.slice(1).toUpperCase())),$i=/\B([A-Z])/g,Pn=Ht(e=>e.replace($i,"-$1").toLowerCase()),qs=Ht(e=>e.charAt(0).toUpperCase()+e.slice(1)),Kt=Ht(e=>e?`on${qs(e)}`:""),Ge=(e,n)=>!Object.is(e,n),$t=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},ks=(e,n,t,o=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:o,value:t})},Ji=e=>{const n=parseFloat(e);return isNaN(n)?e:n},Qi=e=>{const n=ie(e)?Number(e):NaN;return isNaN(n)?e:n};let Wo;const Mt=()=>Wo||(Wo=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Po(e){if(z(e)){const n={};for(let t=0;t<e.length;t++){const o=e[t],s=ie(o)?or(o):Po(o);if(s)for(const i in s)n[i]=s[i]}return n}else if(ie(e)||X(e))return e}const er=/;(?![^(]*\))/g,nr=/:([^]+)/,tr=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function or(e){const n={};return e.replace(tr,t=>t.startsWith("/*")?"":t).split(er).forEach(t=>{if(t){const o=t.split(nr);o.length>1&&(n[o[0].trim()]=o[1].trim())}}),n}function Pe(e){let n="";if(ie(e))n=e;else if(z(e))for(let t=0;t<e.length;t++){const o=Pe(e[t]);o&&(n+=o+" ")}else if(X(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}const sr="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",ir=Ro(sr);function Fs(e){return!!e||e===""}function rr(e,n,t){if(e.length!==n.length)return!1;let o=!0;for(let s=0;o&&s<e.length;s++)o=Bt(e[s],n[s],t);return o}function jo(e,n,t){if(e.size!==n.size)return!1;const o=Array.from(n),s=new Uint8Array(o.length);for(const i of e){let r=-1;for(let a=0;a<o.length;a++)if(!s[a]&&Bt(i,o[a],t)){r=a;break}if(r<0)return!1;s[r]=1}return!0}function ar(e,n,t){let o=hn(e),s=hn(n);if(o||s||(o=Rt(e),s=Rt(n),o||s))return o&&s?jo(e,n,t):!1;const i=Object.keys(e).length,r=Object.keys(n).length;if(i!==r)return!1;for(const a in e){const l=Y(e,a),p=Y(n,a);if(l&&!p||!l&&p||!Bt(e[a],n[a],t))return!1}return Zo(e)===Zo(n)}function Xo(e,n,t,o){t||(t=[new Map,new Map]);const[s,i]=t;if(s.has(e)||i.has(n))return s.get(e)===n&&i.get(n)===e;s.set(e,n),i.set(n,e);const r=o(e,n,t);return s.delete(e),i.delete(n),r}function Bt(e,n,t){if(e===n)return!0;let o=Vo(e),s=Vo(n);return o||s?o&&s?e.getTime()===n.getTime():!1:(o=je(e),s=je(n),o||s?e===n:(o=z(e),s=z(n),o||s?o&&s?Xo(e,n,t,rr):!1:(o=X(e),s=X(n),o||s?!o||!s?!1:Xo(e,n,t,ar):String(e)===String(n))))}function Zo(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?kn(e):String(e)}const Hs=e=>!!(e&&e.__v_isRef===!0),Z=e=>ie(e)?e:e==null?"":z(e)||X(e)&&(e.toString===zs||!F(e.toString))?Hs(e)?Z(e.value):JSON.stringify(e,Ms,2):String(e),Ms=(e,n)=>Hs(n)?Ms(e,n.value):hn(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[o,s],i)=>(t[Jt(o,i)+" =>"]=s,t),{})}:Rt(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>Jt(t))}:je(n)?Jt(n):X(n)&&!z(n)&&!Is(n)?String(n):n,Jt=(e,n="")=>{var t;return je(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pe;class lr{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!n&&pe&&(pe.active?(this.parent=pe,this.index=(pe.scopes||(pe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes){const o=this.scopes.slice();for(n=0,t=o.length;n<t;n++)o[n].pause()}for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes){const s=this.scopes.slice();for(n=0,t=s.length;n<t;n++)s[n].resume()}const o=this.effects.slice();for(n=0,t=o.length;n<t;n++)o[n].resume()}}run(n){if(this._active){const t=pe;try{return pe=this,n()}finally{pe=t}}}on(){++this._on===1&&(this.prevScope=pe,pe=this)}off(){if(this._on>0&&--this._on===0){if(pe===this)pe=this.prevScope;else{let n=pe;for(;n;){if(n.prevScope===this){n.prevScope=this.prevScope;break}n=n.prevScope}}this.prevScope=void 0}}stop(n){if(this._active){this._active=!1;let t,o;for(t=0,o=this.effects.length;t<o;t++)this.effects[t].stop();for(this.effects.length=0,t=0,o=this.cleanups.length;t<o;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(t=0,o=s.length;t<o;t++)s[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function cr(){return pe}let oe;const Qt=new WeakSet;class Bs{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,pe&&(pe.active?pe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Qt.has(this)&&(Qt.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ys(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ko(this),Gs(this);const n=oe,t=ke;oe=this,ke=!0;try{return this.fn()}finally{Vs(this),oe=n,ke=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)Do(n);this.deps=this.depsTail=void 0,Ko(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Qt.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ho(this)&&this.run()}get dirty(){return ho(this)}}let Us=0,Zn,Kn;function Ys(e,n=!1){if(e.flags|=8,n){e.next=Kn,Kn=e;return}e.next=Zn,Zn=e}function Oo(){Us++}function Lo(){if(--Us>0)return;if(Kn){let n=Kn;for(Kn=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;Zn;){let n=Zn;for(Zn=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(o){e||(e=o)}n=t}}if(e)throw e}function Gs(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function Vs(e){let n,t=e.depsTail,o=t;for(;o;){const s=o.prevDep;o.version===-1?(o===t&&(t=s),Do(o),fr(o)):n=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=s}e.deps=n,e.depsTail=t}function ho(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(Ws(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function Ws(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===nt)||(e.globalVersion=nt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ho(e))))return;e.flags|=2;const n=e.dep,t=oe,o=ke;oe=e,ke=!0;try{Gs(e);const s=e.fn(e._value);(n.version===0||Ge(s,e._value))&&(e.flags|=128,e._value=s,n.version++)}catch(s){throw n.version++,s}finally{oe=t,ke=o,Vs(e),e.flags&=-3}}function Do(e,n=!1){const{dep:t,prevSub:o,nextSub:s}=e;if(o&&(o.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=o,e.nextSub=void 0),t.subs===e&&(t.subs=o,!o&&t.computed)){t.computed.flags&=-5;for(let i=t.computed.deps;i;i=i.nextDep)Do(i,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function fr(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let ke=!0;const js=[];function Xe(){js.push(ke),ke=!1}function Ze(){const e=js.pop();ke=e===void 0?!0:e}function Ko(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=oe;oe=void 0;try{n()}finally{oe=t}}}let nt=0;class dr{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class No{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!oe||!ke||oe===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==oe)t=this.activeLink=new dr(oe,this),oe.deps?(t.prevDep=oe.depsTail,oe.depsTail.nextDep=t,oe.depsTail=t):oe.deps=oe.depsTail=t,Xs(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const o=t.nextDep;o.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=o),t.prevDep=oe.depsTail,t.nextDep=void 0,oe.depsTail.nextDep=t,oe.depsTail=t,oe.deps===t&&(oe.deps=o)}return t}trigger(n){this.version++,nt++,this.notify(n)}notify(n){Oo();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Lo()}}}function Xs(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let o=n.deps;o;o=o.nextDep)Xs(o)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const mo=new WeakMap,Rn=Symbol(""),vo=Symbol(""),tt=Symbol("");function me(e,n,t){if(ke&&oe){let o=mo.get(e);o||mo.set(e,o=new Map);let s=o.get(t);s||(o.set(t,s=new No),s.map=o,s.key=t),s.track()}}function rn(e,n,t,o,s,i){const r=mo.get(e);if(!r){nt++;return}const a=l=>{l&&l.trigger()};if(Oo(),n==="clear")r.forEach(a);else{const l=z(e),p=l&&Ao(t);if(l&&t==="length"){const d=Number(o);r.forEach((h,y)=>{(y==="length"||y===tt||!je(y)&&y>=d)&&a(h)})}else switch((t!==void 0||r.has(void 0))&&a(r.get(t)),p&&a(r.get(tt)),n){case"add":l?p&&a(r.get("length")):(a(r.get(Rn)),hn(e)&&a(r.get(vo)));break;case"delete":l||(a(r.get(Rn)),hn(e)&&a(r.get(vo)));break;case"set":hn(e)&&a(r.get(Rn));break}}Lo()}function Dn(e){const n=j(e);return n===e||(me(n,"iterate",tt),Oe(e))?n:Ke(e)?mn(e)?n.map(t=>vn(Le(t))):n.map(vn):n.map(Le)}function Ut(e){return me(e=j(e),"iterate",tt),e}function Be(e,n){return Ke(e)?vn(mn(e)?Le(n):n):Le(n)}const ur={__proto__:null,[Symbol.iterator](){return eo(this,Symbol.iterator,e=>Be(this,e))},concat(...e){return Dn(this).concat(...e.map(n=>z(n)?Dn(n):n))},entries(){return eo(this,"entries",e=>(e[1]=Be(this,e[1]),e))},every(e,n){return nn(this,"every",e,n,void 0,arguments)},filter(e,n){return nn(this,"filter",e,n,t=>t.map(o=>Be(this,o)),arguments)},find(e,n){return nn(this,"find",e,n,t=>Be(this,t),arguments)},findIndex(e,n){return nn(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return nn(this,"findLast",e,n,t=>Be(this,t),arguments)},findLastIndex(e,n){return nn(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return nn(this,"forEach",e,n,void 0,arguments)},includes(...e){return no(this,"includes",e)},indexOf(...e){return no(this,"indexOf",e)},join(e){return Dn(this).join(e)},lastIndexOf(...e){return no(this,"lastIndexOf",e)},map(e,n){return nn(this,"map",e,n,void 0,arguments)},pop(){return Hn(this,"pop")},push(...e){return Hn(this,"push",e)},reduce(e,...n){return Jo(this,"reduce",e,n)},reduceRight(e,...n){return Jo(this,"reduceRight",e,n)},shift(){return Hn(this,"shift")},some(e,n){return nn(this,"some",e,n,void 0,arguments)},splice(...e){return Hn(this,"splice",e)},toReversed(){return Dn(this).toReversed()},toSorted(e){return Dn(this).toSorted(e)},toSpliced(...e){return Dn(this).toSpliced(...e)},unshift(...e){return Hn(this,"unshift",e)},values(){return eo(this,"values",e=>Be(this,e))}};function eo(e,n,t){const o=Ut(e),s=o[n],i=s.call(o);if(o!==e&&!Oe(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const r=Object.create(Object.getPrototypeOf(i));return r.next=()=>$o(i.next(),t),s!==Zs[n]&&Object.defineProperties(r,{return:{get(){const a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){const a=i.throw;return typeof a=="function"?a.bind(i):a}}}),r}i._next=i.next,i.next=()=>$o(i._next(),t)}return i}function $o(e,n){return e.done||(e.value=n(e.value)),e}const Zs=Array.prototype;function nn(e,n,t,o,s,i){const r=Ut(e),a=r!==e&&!Oe(e),l=r[n];if(l!==Zs[n]){const h=l.apply(e,i);return a?Le(h):h}let p=t;r!==e&&(a?p=function(h,y){return t.call(this,Be(e,h),y,e)}:t.length>2&&(p=function(h,y){return t.call(this,h,y,e)}));const d=l.call(r,p,o);return a&&s?s(d):d}function Jo(e,n,t,o){const s=Ut(e),i=s!==e&&!Oe(e);let r=t,a=!1;s!==e&&(i?(a=o.length===0,r=function(p,d,h){return a&&(a=!1,p=Be(e,p)),t.call(this,p,Be(e,d),h,e)}):t.length>3&&(r=function(p,d,h){return t.call(this,p,d,h,e)}));const l=s[n](r,...o);return a?Be(e,l):l}function no(e,n,t){const o=j(e);me(o,"iterate",tt);const s=o[n](...t);return(s===-1||s===!1)&&ko(t[0])?(t[0]=j(t[0]),o[n](...t)):s}function Hn(e,n,t=[]){Xe(),Oo();const o=j(e)[n].apply(e,t);return Lo(),Ze(),o}const pr=Ro("__proto__,__v_isRef,__isVue"),Ks=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(je));function hr(e){je(e)||(e=String(e));const n=j(this);return me(n,"has",e),n.hasOwnProperty(e)}class $s{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,o){if(t==="__v_skip")return n.__v_skip;const s=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return i;if(t==="__v_raw")return o===(s?i?Er:ni:i?ei:Qs).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(o)?n:void 0;const r=z(n);if(!s){let l;if(r&&(l=ur[t]))return l;if(t==="hasOwnProperty")return hr}const a=Reflect.get(n,t,ge(n)?n:o);if((je(t)?Ks.has(t):pr(t))||(s||me(n,"get",t),i))return a;if(ge(a)){const l=r&&Ao(t)?a:a.value;return s&&X(l)?bo(l):l}return X(a)?s?bo(a):Io(a):a}}class Js extends $s{constructor(n=!1){super(!1,n)}set(n,t,o,s){let i=n[t];const r=z(n)&&Ao(t);if(!this._isShallow){const p=Ke(i);if(!Oe(o)&&!Ke(o)&&(i=j(i),o=j(o)),!r&&ge(i)&&!ge(o))return p||(i.value=o),!0}const a=r?Number(t)<n.length:Y(n,t),l=Reflect.set(n,t,o,ge(n)?n:s);return n===j(s)&&l&&(a?Ge(o,i)&&rn(n,"set",t,o):rn(n,"add",t,o)),l}deleteProperty(n,t){const o=Y(n,t);n[t];const s=Reflect.deleteProperty(n,t);return s&&o&&rn(n,"delete",t,void 0),s}has(n,t){const o=Reflect.has(n,t);return(!je(t)||!Ks.has(t))&&me(n,"has",t),o}ownKeys(n){return me(n,"iterate",z(n)?"length":Rn),Reflect.ownKeys(n)}}class mr extends $s{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const vr=new Js,gr=new mr,br=new Js(!0);const go=e=>e,vt=e=>Reflect.getPrototypeOf(e);function yr(e,n,t){return function(...o){const s=this.__v_raw,i=j(s),r=hn(i),a=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,p=s[e](...o),d=t?go:n?vn:Le;return!n&&me(i,"iterate",l?vo:Rn),fe(Object.create(p),{next(){const{value:h,done:y}=p.next();return y?{value:h,done:y}:{value:a?[d(h[0]),d(h[1])]:d(h),done:y}}})}}function gt(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function xr(e,n){const t={get(s){const i=this.__v_raw,r=j(i),a=j(s);e||(Ge(s,a)&&me(r,"get",s),me(r,"get",a));const{has:l}=vt(r),p=n?go:e?vn:Le;if(l.call(r,s))return p(i.get(s));if(l.call(r,a))return p(i.get(a));i!==r&&i.get(s)},get size(){const s=this.__v_raw;return!e&&me(j(s),"iterate",Rn),s.size},has(s){const i=this.__v_raw,r=j(i),a=j(s);return e||(Ge(s,a)&&me(r,"has",s),me(r,"has",a)),s===a?i.has(s):i.has(s)||i.has(a)},forEach(s,i){const r=this,a=r.__v_raw,l=j(a),p=n?go:e?vn:Le;return!e&&me(l,"iterate",Rn),a.forEach((d,h)=>s.call(i,p(d),p(h),r))}};return fe(t,e?{add:gt("add"),set:gt("set"),delete:gt("delete"),clear:gt("clear")}:{add(s){const i=j(this),r=vt(i),a=j(s),l=!n&&!Oe(s)&&!Ke(s)?a:s;return r.has.call(i,l)||Ge(s,l)&&r.has.call(i,s)||Ge(a,l)&&r.has.call(i,a)||(i.add(l),rn(i,"add",l,l)),this},set(s,i){!n&&!Oe(i)&&!Ke(i)&&(i=j(i));const r=j(this),{has:a,get:l}=vt(r);let p=a.call(r,s);p||(s=j(s),p=a.call(r,s));const d=l.call(r,s);return r.set(s,i),p?Ge(i,d)&&rn(r,"set",s,i):rn(r,"add",s,i),this},delete(s){const i=j(this),{has:r,get:a}=vt(i);let l=r.call(i,s);l||(s=j(s),l=r.call(i,s)),a&&a.call(i,s);const p=i.delete(s);return l&&rn(i,"delete",s,void 0),p},clear(){const s=j(this),i=s.size!==0,r=s.clear();return i&&rn(s,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=yr(s,e,n)}),t}function zo(e,n){const t=xr(e,n);return(o,s,i)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_isShallow"?n:s==="__v_raw"?o:Reflect.get(Y(t,s)&&s in o?t:o,s,i)}const _r={get:zo(!1,!1)},Cr={get:zo(!1,!0)},Tr={get:zo(!0,!1)};const Qs=new WeakMap,ei=new WeakMap,ni=new WeakMap,Er=new WeakMap;function wr(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Io(e){return Ke(e)?e:qo(e,!1,vr,_r,Qs)}function Rr(e){return qo(e,!1,br,Cr,ei)}function bo(e){return qo(e,!0,gr,Tr,ni)}function qo(e,n,t,o,s){if(!X(e)||e.__v_raw&&!(n&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=s.get(e);if(i)return i;const r=wr(Xi(e));if(r===0)return e;const a=new Proxy(e,r===2?o:t);return s.set(e,a),a}function mn(e){return Ke(e)?mn(e.__v_raw):!!(e&&e.__v_isReactive)}function Ke(e){return!!(e&&e.__v_isReadonly)}function Oe(e){return!!(e&&e.__v_isShallow)}function ko(e){return e?!!e.__v_raw:!1}function j(e){const n=e&&e.__v_raw;return n?j(n):e}function Sr(e){return!Y(e,"__v_skip")&&Object.isExtensible(e)&&ks(e,"__v_skip",!0),e}const Le=e=>X(e)?Io(e):e,vn=e=>X(e)?bo(e):e;function ge(e){return e?e.__v_isRef===!0:!1}function Ce(e){return ti(e,!1)}function Ar(e){return ti(e,!0)}function ti(e,n){return ge(e)?e:new Pr(e,n)}class Pr{constructor(n,t){this.dep=new No,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:j(n),this._value=t?n:Le(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,o=this.__v_isShallow||Oe(n)||Ke(n);n=o?n:j(n),Ge(n,t)&&(this._rawValue=n,this._value=o?n:Le(n),this.dep.trigger())}}function yo(e){return ge(e)?e.value:e}const Or={get:(e,n,t)=>n==="__v_raw"?e:yo(Reflect.get(e,n,t)),set:(e,n,t,o)=>{const s=e[n];return ge(s)&&!ge(t)?(s.value=t,!0):Reflect.set(e,n,t,o)}};function oi(e){return mn(e)?e:new Proxy(e,Or)}class Lr{constructor(n,t,o){this.fn=n,this.setter=t,this._value=void 0,this.dep=new No(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=nt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&oe!==this)return Ys(this,!0),!0}get value(){const n=this.dep.track();return Ws(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function Dr(e,n,t=!1){let o,s;return F(e)?o=e:(o=e.get,s=e.set),new Lr(o,s,t)}const bt={},St=new WeakMap;let Cn;function Nr(e,n=!1,t=Cn){if(t){let o=St.get(t);o||St.set(t,o=[]),o.push(e)}}function zr(e,n,t=se){const{immediate:o,deep:s,once:i,scheduler:r,augmentJob:a,call:l}=t,p=S=>s?S:Oe(S)||s===!1||s===0?pn(S,1):pn(S);let d,h,y,_,D=!1,A=!1;if(ge(e)?(h=()=>e.value,D=Oe(e)):mn(e)?(h=()=>p(e),D=!0):z(e)?(A=!0,D=e.some(S=>mn(S)||Oe(S)),h=()=>e.map(S=>{if(ge(S))return S.value;if(mn(S))return p(S);if(F(S))return l?l(S,2):S()})):F(e)?n?h=l?()=>l(e,2):e:h=()=>{if(y){Xe();try{y()}finally{Ze()}}const S=Cn;Cn=d;try{return l?l(e,3,[_]):e(_)}finally{Cn=S}}:h=We,n&&s){const S=h,H=s===!0?1/0:s;h=()=>pn(S(),H)}const B=cr(),I=()=>{d.stop(),B&&B.active&&So(B.effects,d)};if(i&&n){const S=n;n=(...H)=>{try{return S(...H)}finally{I()}}}let O=A?new Array(e.length).fill(bt):bt;const N=S=>{if(!(!(d.flags&1)||!d.dirty&&!S))if(n){const H=d.run();if(S||s||D||(A?H.some((ne,K)=>Ge(ne,O[K])):Ge(H,O))){const ne=Cn;Xe();try{y&&y(),Cn=d;const K=[H,O===bt?void 0:A&&O[0]===bt?[]:O,_];O=H,l?l(n,3,K):n(...K)}finally{Cn=ne,Ze()}}}else d.run()};return a&&a(N),d=new Bs(h),d.scheduler=r?()=>r(N,!1):N,_=S=>Nr(S,!1,d),y=d.onStop=()=>{const S=St.get(d);if(S){if(l)l(S,4);else for(const H of S)H();St.delete(d)}},n?o?N(!0):O=d.run():r?r(N.bind(null,!0),!0):d.run(),I.pause=d.pause.bind(d),I.resume=d.resume.bind(d),I.stop=I,I}function pn(e,n=1/0,t){if(n<=0||!X(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=n))return e;if(t.set(e,n),n--,ge(e))pn(e.value,n,t);else if(z(e))for(let o=0;o<e.length;o++)pn(e[o],n,t);else if(Rt(e)||hn(e))e.forEach(o=>{pn(o,n,t)});else if(Is(e)){for(const o in e)pn(e[o],n,t);for(const o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&pn(e[o],n,t)}return e}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function dt(e,n,t,o){try{return o?e(...o):e()}catch(s){Yt(s,n,t)}}function De(e,n,t,o){if(F(e)){const s=dt(e,n,t,o);return s&&Ns(s)&&s.catch(i=>{Yt(i,n,t,void 0,!0)}),s}if(z(e)){const s=[];for(let i=0;i<e.length;i++)s.push(De(e[i],n,t,o));return s}}function Yt(e,n,t,o=!0,s=!1){const i=n?n.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:a}=n&&n.appContext.config||se;if(n){let l=n.parent;const p=n.proxy,d=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!s||l.scope.active)){for(let y=0;y<h.length;y++)if(h[y](e,p,d)===!1)return}l=l.parent}if(r){Xe(),dt(r,null,10,[e,p,d]),Ze();return}}Ir(e,t,i,o,a)}function Ir(e,n,t,o=!0,s=!1){if(s)throw e;console.error(e)}const xe=[];let Ie=-1;const Ue=[];let un=null,zn=0;const si=Promise.resolve();let At=null;function ii(e){const n=At||si;return e?n.then(this?e.bind(this):e):n}function qr(e){let n=Ie+1,t=xe.length;for(;n<t;){const o=n+t>>>1,s=xe[o],i=ot(s);i<e||i===e&&s.flags&2?n=o+1:t=o}return n}function Gt(e){if(!(e.flags&1)){const n=ot(e),t=xe[xe.length-1];!t||!(e.flags&2)&&n>=ot(t)?xe.push(e):xe.splice(qr(n),0,e),e.flags|=1,ri()}}function ri(){At||(At=si.then(ci))}function kr(e){if(!z(e))un&&e.id===-1?un.splice(zn+1,0,e):e.flags&1||(Ue.push(e),e.flags|=1);else for(let n=0;n<e.length;n++)Ue.push(e[n]);ri()}function ai(e,n,t,o=Ie+1){for(;o<xe.length;o++){const s=xe[o];if(s&&s.flags&2){if(e&&s.id!==e.uid||n!==void 0&&!(s.id>=n))continue;xe.splice(o,1),o=e?o-1:Ie,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function li(e,n,t=0){if(Ue.length){let o=Ue,s=0;if(n){o=[];for(let r=0;r<Ue.length;r++){const a=Ue[r];(a.i!==void 0?!a.i||a.i.uid<t:n.has(a))?Ue[s++]=a:o.push(a)}}const i=[...new Set(o)].sort((r,a)=>ot(r)-ot(a));if(Ue.length=s,un){for(let r=0;r<i.length;r++)un.push(i[r]);return}for(un=i,zn=0;zn<un.length;zn++){const r=un[zn];r.flags&4&&(r.flags&=-2),r.flags&8||r(),r.flags&=-2}un=null,zn=0}}let to=!1;function Fr(e,n){if(to){e();return}const t=n===void 0?void 0:new Set(Ue);e(),to=!0;try{ai(void 0,n),li(void 0,t,n)}finally{to=!1}}const ot=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ci(e){try{for(Ie=0;Ie<xe.length;Ie++){const n=xe[Ie];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),dt(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Ie<xe.length;Ie++){const n=xe[Ie];n&&(n.flags&=-2)}Ie=-1,xe.length=0,li(),At=null,(xe.length||Ue.length)&&ci()}}let Ve=null,fi=null;function Pt(e){const n=Ve;return Ve=e,fi=e&&e.type.__scopeId||null,n}function Ct(e,n=Ve,t){if(!n||e._n)return e;const o=(...s)=>{o._d&&zt(-1);const i=Pt(n),r=An.length;let a;try{a=e(...s)}finally{for(let l=An.length;l>r;l--)qi();Pt(i),o._d&&zt(1)}return a};return o._n=!0,o._c=!0,o._d=!0,o}function bn(e,n,t,o){let s=e;if(o==="beforeMount")e._mount=e;else if(o==="beforeUpdate"){const a=n&&n._mount;a&&(a._latest=e,e._mount=a)}else if(o==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(s=a,a._mount=void 0)}const i=s.dirs,r=n&&n.dirs;for(let a=0;a<i.length;a++){let l=i[a];r?l.oldValue=r[a].value:o==="mounted"&&l.oldValue!==void 0&&(l=fe({},l,{oldValue:void 0}));let p=l.dir[o];p&&(Xe(),De(p,t,8,[e.el,l,s,n]),Ze())}}function Hr(e,n){if(_e){let t=_e.provides;const o=_e.parent&&_e.parent.provides;o===t&&(t=_e.provides=Object.create(o)),t[e]=n}}function Tt(e,n,t=!1){const o=Mi();if(o||qn){let s=qn?qn._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return t&&F(n)?n.call(o&&o.proxy):n}}const Mr=Symbol.for("v-scx"),Br=()=>Tt(Mr);function oo(e,n,t){return di(e,n,t)}function di(e,n,t=se){const{immediate:o,deep:s,flush:i,once:r}=t,a=fe({},t),l=n&&o||!n&&i!=="post";let p;if(ct){if(i==="sync"){const _=Br();p=_.__watcherHandles||(_.__watcherHandles=[])}else if(!l){const _=()=>{};return _.stop=We,_.resume=We,_.pause=We,_}}const d=_e;a.call=(_,D,A)=>De(_,d,D,A);let h=!1;i==="post"?a.scheduler=_=>{_.i=d,ye(_,d&&d.suspense)}:i!=="sync"&&(h=!0,a.scheduler=(_,D)=>{D?_():Gt(_)}),a.augmentJob=_=>{n&&(_.flags|=4),h&&(_.flags|=2,d&&(_.id=d.uid,_.i=d))};const y=zr(e,n,a);return ct&&(p?p.push(y):l&&y()),y}function Ur(e,n,t){const o=this.proxy,s=ie(e)?e.includes(".")?ui(o,e):()=>o[e]:e.bind(o,o);let i;F(n)?i=n:(i=n.handler,t=n);const r=ut(this),a=di(s,i.bind(o),t);return r(),a}function ui(e,n){const t=n.split(".");return()=>{let o=e;for(let s=0;s<t.length&&o;s++)o=o[t[s]];return o}}const Yr=Symbol("_vte"),Vt=e=>e.__isTeleport,we=Symbol("_leaveCb"),Mn=Symbol("_enterCb");function Gr(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Fo(()=>{e.isMounted=!0}),Dt(()=>{e.isUnmounting=!0}),e}const Se=[Function,Array],pi={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Se,onEnter:Se,onAfterEnter:Se,onEnterCancelled:Se,onBeforeLeave:Se,onLeave:Se,onAfterLeave:Se,onLeaveCancelled:Se,onBeforeAppear:Se,onAppear:Se,onAfterAppear:Se,onAppearCancelled:Se},Vr={name:"BaseTransition",props:pi,setup(e,{slots:n}){const t=Mi(),o=Gr();return()=>{const s=n.default&&vi(n.default(),!0),i=s&&s.length?hi(s):t.subTree?dn():void 0;if(!i)return;const r=j(e),{mode:a}=r;if(o.isLeaving)return so(i);const l=Ot(i);if(!l)return so(i);const p=xo(l,r,o,t);l.type!==ve&&Sn(l,p);let d=t.subTree&&Ot(t.subTree);if(d&&d.type!==ve&&!Tn(d,l)&&st(t.subTree)){let h=xo(d,r,o,t);if(Sn(d,h),a==="out-in"&&l.type!==ve)return o.isLeaving=!0,h.afterLeave=()=>{if(o.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const y=()=>{t.job.flags&8||t.update()};y.i=t,Gt(y)}else t.update();delete h.afterLeave,d=void 0},so(i);a==="in-out"&&l.type!==ve?h.delayLeave=(y,_,D)=>{const A=mi(o,d);A[String(d.key)]=d,y[we]=()=>{_(),y[we]=void 0,delete p.delayedLeave,d=void 0},p.delayedLeave=()=>{D(),delete p.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return i}}};function hi(e){let n=e[0];if(e.length>1){for(const t of e)if(t.type!==ve){n=t;break}}return n}const Wr=Vr;function mi(e,n){const{leavingVNodes:t}=e;let o=t.get(n.type);return o||(o=Object.create(null),t.set(n.type,o)),o}function xo(e,n,t,o){const{appear:s,mode:i,persisted:r=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:p,onEnterCancelled:d,onBeforeLeave:h,onLeave:y,onAfterLeave:_,onLeaveCancelled:D,onBeforeAppear:A,onAppear:B,onAfterAppear:I,onAppearCancelled:O}=n,N=String(e.key),S=mi(t,e),H=(k,W)=>{k&&De(k,o,9,W)},ne=(k,W)=>{const G=W[1];H(k,W),z(k)?k.every(Q=>Q.length<=1)&&G():k.length<=1&&G()},K={mode:i,persisted:r,beforeEnter(k){let W=a;if(!t.isMounted)if(s)W=A||a;else return;k[we]&&k[we](!0);const G=S[N];if(G&&Tn(e,G)){let Q=G.el[we];if(!Q){const R=st(G);Q=R&&R.el[we]}Q&&Q()}H(W,[k])},enter(k){if(k[we]){K.delayedLeave&&K.delayedLeave();return}let W=l,G=p,Q=d;if(!t.isMounted)if(s)W=B||l,G=I||p,Q=O||d;else return;let R=!1;k[Mn]=ae=>{R||(R=!0,ae?H(Q,[k]):H(G,[k]),K.delayedLeave&&K.delayedLeave(),k[Mn]=void 0)};const M=k[Mn].bind(null,!1);W?ne(W,[k,M]):M()},leave(k,W){const G=String(e.key);if(k[Mn]&&k[Mn](!0),t.isUnmounting)return W();H(h,[k]);let Q=!1;k[we]=M=>{Q||(Q=!0,W(),M?H(D,[k]):H(_,[k]),k[we]=void 0,S[G]===e&&delete S[G])};const R=k[we].bind(null,!1);S[G]=e,y?ne(y,[k,R]):R()},clone(k){const W=xo(k,n,t,o);return W.afterLeave=()=>{K.afterLeave&&K.afterLeave()},W.delayLeave=(G,Q,R)=>{K.delayLeave?K.delayLeave(G,Q,R):R()},W.delayedLeave=()=>{K.delayedLeave&&K.delayedLeave()},W}};return K}function so(e){if(Wt(e))return e=gn(e),e.children=null,e}function Ot(e){if(!Wt(e))return Vt(e.type)&&e.children?hi(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:n,children:t}=e;if(t){if(n&16)return t[0];if(n&32&&F(t.default))return t.default()}}function Sn(e,n){if(e.shapeFlag&6&&e.component){e.transition=n;const t=e.component.subTree;Sn(Vt(t.type)&&Ot(t)||t,n)}else if(e.shapeFlag&128){const t=e.suspense;if(t){const o=t.isHydrating?t.pendingBranch:t.activeBranch;o&&Sn(o,n.clone(o))}else e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)}else if(e.transition=n,e.type===de&&z(e.children)){const t=Ti(e.children,!1);t&&Sn(t,n)}}function vi(e,n=!1,t){let o=[],s=0;for(let i=0;i<e.length;i++){let r=e[i];const a=t==null?r.key:String(t)+String(r.key!=null?r.key:i);r.type===de?(r.patchFlag&128&&s++,o=o.concat(vi(r.children,n,a))):(n||r.type!==ve)&&o.push(a!=null?gn(r,{key:a}):r)}if(s>1)for(let i=0;i<o.length;i++)o[i].patchFlag=-2;return o}function st(e){if(e.component)return st(e.component.subTree);if(e.type===de){const n=z(e.children)&&Ti(e.children,!1);return n?st(n):void 0}if(e.type!==ve)return e}function gi(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Qo(e,n){let t;return!!((t=Object.getOwnPropertyDescriptor(e,n))&&!t.configurable)}const Lt=new WeakMap;function $n(e,n,t,o,s=!1){if(z(e)){e.forEach((A,B)=>$n(A,n&&(z(n)?n[B]:n),t,o,s));return}if(Jn(o)&&!s){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&$n(e,n,t,o.component.subTree);return}const i=o.shapeFlag&4?Bo(o.component):o.el,r=s?null:i,{i:a,r:l}=e,p=n&&n.r,d=a.refs===se?a.refs={}:a.refs,h=a.setupState,y=j(h),_=h===se?Ds:A=>Qo(d,A)?!1:Y(y,A),D=(A,B)=>!(B&&Qo(d,B));if(p!=null&&p!==l){if(es(n),ie(p))d[p]=null,_(p)&&(h[p]=null);else if(ge(p)){const A=n;D(p,A.k)&&(p.value=null),A.k&&(d[A.k]=null)}}if(F(l))dt(l,a,12,[r,d]);else{const A=ie(l),B=ge(l);if(A||B){const I=()=>{if(e.f){const O=A?_(l)?h[l]:d[l]:D()||!e.k?l.value:d[e.k];if(s)z(O)&&So(O,i);else if(z(O))O.includes(i)||O.push(i);else if(A)d[l]=[i],_(l)&&(h[l]=d[l]);else{const N=[i];D(l,e.k)&&(l.value=N),e.k&&(d[e.k]=N)}}else A?(d[l]=r,_(l)&&(h[l]=r)):B&&(D(l,e.k)&&(l.value=r),e.k&&(d[e.k]=r))};if(r){const O=()=>{I(),Lt.delete(e)};O.id=-1,Lt.set(e,O),ye(O,t)}else es(e),I()}}}function es(e){const n=Lt.get(e);n&&(n.flags|=8,Lt.delete(e))}Mt().requestIdleCallback;Mt().cancelIdleCallback;const Jn=e=>!!e.type.__asyncLoader,Wt=e=>e.type.__isKeepAlive;function jr(e,n){bi(e,"a",n)}function Xr(e,n){bi(e,"da",n)}function bi(e,n,t=_e){const o=e.__wdc||(e.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(it(n,o,t),t){let s=t.parent;for(;s&&s.parent;)Wt(s.parent.vnode)&&Zr(o,n,t,s),s=s.parent}}function Zr(e,n,t,o){const s=it(n,e,o,!0),i=it("um",()=>So(o[n],s),t);i.flags=16}function it(e,n,t=_e,o=!1){if(t){const s=t[e]||(t[e]=[]),i=n.__weh||(n.__weh=(...r)=>{Xe();const a=ut(t),l=De(n,t,e,r);return a(),Ze(),l});return o?s.unshift(i):s.push(i),i}}const an=e=>(n,t=_e)=>{(!ct||e==="sp")&&it(e,(...o)=>n(...o),t)},Kr=an("bm"),Fo=an("m"),$r=an("bu"),Jr=an("u"),Dt=an("bum"),Qr=an("um"),ea=an("sp"),na=an("rtg"),ta=an("rtc");function oa(e,n=_e){it("ec",e,n)}const sa=Symbol.for("v-ndc");function Nn(e,n,t,o){let s;const i=t,r=z(e);if(r||ie(e)){const a=r&&mn(e);let l=!1,p=!1;a&&(l=!Oe(e),p=Ke(e),e=Ut(e)),s=new Array(e.length);for(let d=0,h=e.length;d<h;d++)s[d]=n(l?p?vn(Le(e[d])):Le(e[d]):e[d],d,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)s=[];else{s=new Array(e);for(let a=0;a<e;a++)s[a]=n(a+1,a,void 0,i)}else if(X(e))if(e[Symbol.iterator])s=Array.from(e,(a,l)=>n(a,l,void 0,i));else{const a=Object.keys(e);s=new Array(a.length);for(let l=0,p=a.length;l<p;l++){const d=a[l];s[l]=n(e[d],d,l,i)}}else s=[];return s}const _o=e=>e?Bi(e)?Bo(e):_o(e.parent):null,Qn=fe(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>_o(e.parent),$root:e=>_o(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>xi(e),$forceUpdate:e=>e.f||(e.f=()=>{Gt(e.update)}),$nextTick:e=>e.n||(e.n=ii.bind(e.proxy)),$watch:e=>Ur.bind(e)}),io=(e,n)=>e!==se&&!e.__isScriptSetup&&Y(e,n),ia={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:o,data:s,props:i,accessCache:r,type:a,appContext:l}=e;if(n[0]!=="$"){const y=r[n];if(y!==void 0)switch(y){case 1:return o[n];case 2:return s[n];case 4:return t[n];case 3:return i[n]}else{if(io(o,n))return r[n]=1,o[n];if(s!==se&&Y(s,n))return r[n]=2,s[n];if(Y(i,n))return r[n]=3,i[n];if(t!==se&&Y(t,n))return r[n]=4,t[n];Co&&(r[n]=0)}}const p=Qn[n];let d,h;if(p)return n==="$attrs"&&me(e.attrs,"get",""),p(e);if((d=a.__cssModules)&&(d=d[n]))return d;if(t!==se&&Y(t,n))return r[n]=4,t[n];if(h=l.config.globalProperties,Y(h,n))return h[n]},set({_:e},n,t){const{data:o,setupState:s,ctx:i}=e;return io(s,n)?(s[n]=t,!0):o!==se&&Y(o,n)?(o[n]=t,!0):Y(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(i[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:o,appContext:s,props:i,type:r}},a){let l;return!!(t[a]||e!==se&&a[0]!=="$"&&Y(e,a)||io(n,a)||Y(i,a)||Y(o,a)||Y(Qn,a)||Y(s.config.globalProperties,a)||(l=r.__cssModules)&&l[a])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:Y(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function ns(e){return z(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let Co=!0;function ra(e){const n=xi(e),t=e.proxy,o=e.ctx;Co=!1,n.beforeCreate&&ts(n.beforeCreate,e,"bc");const{data:s,computed:i,methods:r,watch:a,provide:l,inject:p,created:d,beforeMount:h,mounted:y,beforeUpdate:_,updated:D,activated:A,deactivated:B,beforeDestroy:I,beforeUnmount:O,destroyed:N,unmounted:S,render:H,renderTracked:ne,renderTriggered:K,errorCaptured:k,serverPrefetch:W,expose:G,inheritAttrs:Q,components:R,directives:M,filters:ae}=n;if(p&&aa(p,o,null),r)for(const V in r){const $=r[V];F($)&&(o[V]=$.bind(t))}if(s){const V=s.call(t,t);X(V)&&(e.data=Io(V))}if(Co=!0,i)for(const V in i){const $=i[V],$e=F($)?$.bind(t,t):F($.get)?$.get.bind(t,t):We,On=!F($)&&F($.set)?$.set.bind(t):We,Je=Ae({get:$e,set:On});Object.defineProperty(o,V,{enumerable:!0,configurable:!0,get:()=>Je.value,set:Te=>Je.value=Te})}if(a)for(const V in a)yi(a[V],o,t,V);if(l){const V=F(l)?l.call(t):l;Reflect.ownKeys(V).forEach($=>{Hr($,V[$])})}d&&ts(d,e,"c");function te(V,$){z($)?$.forEach($e=>V($e.bind(t))):$&&V($.bind(t))}if(te(Kr,h),te(Fo,y),te($r,_),te(Jr,D),te(jr,A),te(Xr,B),te(oa,k),te(ta,ne),te(na,K),te(Dt,O),te(Qr,S),te(ea,W),z(G))if(G.length){const V=e.exposed||(e.exposed={});G.forEach($=>{Object.defineProperty(V,$,{get:()=>t[$],set:$e=>t[$]=$e,enumerable:!0})})}else e.exposed||(e.exposed={});H&&e.render===We&&(e.render=H),Q!=null&&(e.inheritAttrs=Q),R&&(e.components=R),M&&(e.directives=M),W&&gi(e)}function aa(e,n,t=We){z(e)&&(e=To(e));for(const o in e){const s=e[o];let i;X(s)?"default"in s?i=Tt(s.from||o,s.default,!0):i=Tt(s.from||o):i=Tt(s),ge(i)?Object.defineProperty(n,o,{enumerable:!0,configurable:!0,get:()=>i.value,set:r=>i.value=r}):n[o]=i}}function ts(e,n,t){De(z(e)?e.map(o=>o.bind(n.proxy)):e.bind(n.proxy),n,t)}function yi(e,n,t,o){let s=o.includes(".")?ui(t,o):()=>t[o];if(ie(e)){const i=n[e];F(i)&&oo(s,i)}else if(F(e))oo(s,e.bind(t));else if(X(e))if(z(e))e.forEach(i=>yi(i,n,t,o));else{const i=F(e.handler)?e.handler.bind(t):n[e.handler];F(i)&&oo(s,i,e)}}function xi(e){const n=e.type,{mixins:t,extends:o}=n,{mixins:s,optionsCache:i,config:{optionMergeStrategies:r}}=e.appContext,a=i.get(n);let l;return a?l=a:!s.length&&!t&&!o?l=n:(l={},s.length&&s.forEach(p=>Nt(l,p,r,!0)),Nt(l,n,r)),X(n)&&i.set(n,l),l}function Nt(e,n,t,o=!1){const{mixins:s,extends:i}=n;i&&Nt(e,i,t,!0),s&&s.forEach(r=>Nt(e,r,t,!0));for(const r in n)if(!(o&&r==="expose")){const a=la[r]||t&&t[r];e[r]=a?a(e[r],n[r]):n[r]}return e}const la={data:os,props:ss,emits:ss,methods:Vn,computed:Vn,beforeCreate:be,created:be,beforeMount:be,mounted:be,beforeUpdate:be,updated:be,beforeDestroy:be,beforeUnmount:be,destroyed:be,unmounted:be,activated:be,deactivated:be,errorCaptured:be,serverPrefetch:be,components:Vn,directives:Vn,watch:fa,provide:os,inject:ca};function os(e,n){return n?e?function(){return fe(F(e)?e.call(this,this):e,F(n)?n.call(this,this):n)}:n:e}function ca(e,n){return Vn(To(e),To(n))}function To(e){if(z(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function be(e,n){return e?[...new Set([].concat(e,n))]:n}function Vn(e,n){return e?fe(Object.create(null),e,n):n}function ss(e,n){return e?z(e)&&z(n)?[...new Set([...e,...n])]:fe(Object.create(null),ns(e),ns(n??{})):n}function fa(e,n){if(!e)return n;if(!n)return e;const t=fe(Object.create(null),e);for(const o in n)t[o]=be(e[o],n[o]);return t}function _i(){return{app:null,config:{isNativeTag:Ds,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let da=0;function ua(e,n){return function(o,s=null){F(o)||(o=fe({},o)),s!=null&&!X(s)&&(s=null);const i=_i(),r=new WeakSet,a=[];let l=!1;const p=i.app={_uid:da++,_component:o,_props:s,_container:null,_context:i,_instance:null,version:Wa,get config(){return i.config},set config(d){},use(d,...h){return r.has(d)||(d&&F(d.install)?(r.add(d),d.install(p,...h)):F(d)&&(r.add(d),d(p,...h))),p},mixin(d){return i.mixins.includes(d)||i.mixins.push(d),p},component(d,h){return h?(i.components[d]=h,p):i.components[d]},directive(d,h){return h?(i.directives[d]=h,p):i.directives[d]},mount(d,h,y){if(!l){const _=p._ceVNode||he(o,s);return _.appContext=i,y===!0?y="svg":y===!1&&(y=void 0),e(_,d,y),l=!0,p._container=d,d.__vue_app__=p,Bo(_.component)}},onUnmount(d){a.push(d)},unmount(){l&&(De(a,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(d,h){return i.provides[d]=h,p},runWithContext(d){const h=qn;qn=p;try{return d()}finally{qn=h}}};return p}}let qn=null;const pa=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${qe(n)}Modifiers`]||e[`${Pn(n)}Modifiers`];function ha(e,n,...t){if(e.isUnmounted)return;const o=e.vnode.props||se;let s=t;const i=n.startsWith("update:"),r=i&&pa(o,n.slice(7));r&&(r.trim&&(s=t.map(d=>ie(d)?d.trim():d)),r.number&&(s=s.map(Ji)));let a,l=o[a=Kt(n)]||o[a=Kt(qe(n))];!l&&i&&(l=o[a=Kt(Pn(n))]),l&&De(l,e,6,s);const p=o[a+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,De(p,e,6,s)}}const ma=new WeakMap;function Ci(e,n,t=!1){const o=t?ma:n.emitsCache,s=o.get(e);if(s!==void 0)return s;const i=e.emits;let r={},a=!1;if(!F(e)){const l=p=>{const d=Ci(p,n,!0);d&&(a=!0,fe(r,d))};!t&&n.mixins.length&&n.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!a?(X(e)&&o.set(e,null),null):(z(i)?i.forEach(l=>r[l]=null):fe(r,i),X(e)&&o.set(e,r),r)}function jt(e,n){return!e||!kt(n)?!1:(n=n.slice(2),n=n==="Once"?n:n.replace(/Once$/,""),Y(e,n[0].toLowerCase()+n.slice(1))||Y(e,Pn(n))||Y(e,n))}function is(e){const{type:n,vnode:t,proxy:o,withProxy:s,propsOptions:[i],slots:r,attrs:a,emit:l,render:p,renderCache:d,props:h,data:y,setupState:_,ctx:D,inheritAttrs:A}=e,B=Pt(e);let I,O;try{if(t.shapeFlag&4){const S=s||o,H=S;I=Ye(p.call(H,S,d,h,_,y,D)),O=a}else{const S=n;I=Ye(S.length>1?S(h,{attrs:a,slots:r,emit:l}):S(h,null)),O=n.props?a:va(a)}}catch(S){An.length=0,Yt(S,e,1),I=he(ve)}let N=I;if(O&&A!==!1){const S=Object.keys(O),{shapeFlag:H}=N;S.length&&H&7&&(i&&S.some(Ft)&&(O=ga(O,i)),N=gn(N,O,!1,!0))}if(t.dirs&&(N=gn(N,null,!1,!0),N.dirs=N.dirs?N.dirs.concat(t.dirs):t.dirs),t.transition){const S=Vt(N.type)&&Ot(N)||N;Sn(S,t.transition)}return I=N,Pt(B),I}function Ti(e,n=!0){let t;for(let o=0;o<e.length;o++){const s=e[o];if(at(s)){if(s.type!==ve||s.children==="v-if"){if(t)return;t=s}}else return}return t}const va=e=>{let n;for(const t in e)(t==="class"||t==="style"||kt(t))&&((n||(n={}))[t]=e[t]);return n},ga=(e,n)=>{const t={};for(const o in e)(!Ft(o)||!(o.slice(9)in n))&&(t[o]=e[o]);return t};function ba(e,n,t){const{props:o,children:s,component:i}=e,{props:r,children:a,patchFlag:l}=n,p=i.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return o?rs(o,r,p):!!r;if(l&8){const d=n.dynamicProps;for(let h=0;h<d.length;h++){const y=d[h];if(Ei(r,o,y)&&!jt(p,y))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:o===r?!1:o?r?rs(o,r,p):!0:!!r;return!1}function rs(e,n,t){const o=Object.keys(n);if(o.length!==Object.keys(e).length)return!0;for(let s=0;s<o.length;s++){const i=o[s];if(!Y(e,i)||Ei(n,e,i)&&!jt(t,i))return!0}return!1}function Ei(e,n,t){const o=e[t],s=n[t];return t==="style"&&X(o)&&X(s)?!Bt(o,s):o!==s}function ya({vnode:e,parent:n,suspense:t},o){for(;n;){const s=n.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=o,e=s),s===e)(e=n.vnode).el=o,n=n.parent;else break}t&&t.activeBranch===e&&(t.vnode.el=o)}const wi={},Ri=()=>Object.create(wi),Si=e=>Object.getPrototypeOf(e)===wi;function xa(e,n,t,o=!1){const s={},i=Ri();e.propsDefaults=Object.create(null),Ai(e,n,s,i);for(const r in e.propsOptions[0])r in s||(s[r]=void 0);t?e.props=o?s:Rr(s):e.type.props?e.props=s:e.props=i,e.attrs=i}function _a(e,n,t,o){const{props:s,attrs:i,vnode:{patchFlag:r}}=e,a=j(s),[l]=e.propsOptions;let p=!1;if((o||r>0)&&!(r&16)){if(r&8){const d=e.vnode.dynamicProps;for(let h=0;h<d.length;h++){let y=d[h];if(jt(e.emitsOptions,y))continue;const _=n[y];if(l)if(Y(i,y))_!==i[y]&&(i[y]=_,p=!0);else{const D=qe(y);s[D]=Eo(l,a,D,_,e,!1)}else _!==i[y]&&(i[y]=_,p=!0)}}}else{Ai(e,n,s,i)&&(p=!0);let d;for(const h in a)(!n||!Y(n,h)&&((d=Pn(h))===h||!Y(n,d)))&&(l?t&&(t[h]!==void 0||t[d]!==void 0)&&(s[h]=Eo(l,a,h,void 0,e,!0)):delete s[h]);if(i!==a)for(const h in i)(!n||!Y(n,h))&&(delete i[h],p=!0)}p&&rn(e.attrs,"set","")}function Ai(e,n,t,o){const[s,i]=e.propsOptions;let r=!1,a;if(n)for(let l in n){if(Xn(l))continue;const p=n[l];let d;s&&Y(s,d=qe(l))?!i||!i.includes(d)?t[d]=p:(a||(a={}))[d]=p:jt(e.emitsOptions,l)||(!(l in o)||p!==o[l])&&(o[l]=p,r=!0)}if(i){const l=j(t),p=a||se;for(let d=0;d<i.length;d++){const h=i[d];t[h]=Eo(s,l,h,p[h],e,!Y(p,h))}}return r}function Eo(e,n,t,o,s,i){const r=e[t];if(r!=null){const a=Y(r,"default");if(a&&o===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&F(l)){const{propsDefaults:p}=s;if(t in p)o=p[t];else{const d=ut(s);o=p[t]=l.call(null,n),d()}}else o=l;s.ce&&s.ce._setProp(t,o)}r[0]&&(i&&!a?o=!1:r[1]&&(o===""||o===Pn(t))&&(o=!0))}return o}const Ca=new WeakMap;function Pi(e,n,t=!1){const o=t?Ca:n.propsCache,s=o.get(e);if(s)return s;const i=e.props,r={},a=[];let l=!1;if(!F(e)){const d=h=>{l=!0;const[y,_]=Pi(h,n,!0);fe(r,y),_&&a.push(..._)};!t&&n.mixins.length&&n.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!i&&!l)return X(e)&&o.set(e,En),En;if(z(i))for(let d=0;d<i.length;d++){const h=qe(i[d]);as(h)&&(r[h]=se)}else if(i)for(const d in i){const h=qe(d);if(as(h)){const y=i[d],_=r[h]=z(y)||F(y)?{type:y}:fe({},y),D=_.type;let A=!1,B=!0;if(z(D))for(let I=0;I<D.length;++I){const O=D[I],N=F(O)&&O.name;if(N==="Boolean"){A=!0;break}else N==="String"&&(B=!1)}else A=F(D)&&D.name==="Boolean";_[0]=A,_[1]=B,(A||Y(_,"default"))&&a.push(h)}}const p=[r,a];return X(e)&&o.set(e,p),p}function as(e){return e[0]!=="$"&&!Xn(e)}const Ho=e=>e==="_"||e==="_ctx"||e==="$stable",Mo=e=>z(e)?e.map(Ye):[Ye(e)],Ta=(e,n,t)=>{if(n._n)return n;const o=Ct((...s)=>Mo(n(...s)),t);return o._c=!1,o},Oi=(e,n,t)=>{const o=e._ctx;for(const s in e){if(Ho(s))continue;const i=e[s];if(F(i))n[s]=Ta(s,i,o);else if(i!=null){const r=Mo(i);n[s]=()=>r}}},Li=(e,n)=>{const t=Mo(n);e.slots.default=()=>t},Di=(e,n,t)=>{for(const o in n)(t||!Ho(o))&&(e[o]=n[o])},Ea=(e,n,t)=>{const o=e.slots=Ri();if(e.vnode.shapeFlag&32){const s=n._;s?(Di(o,n,t),t&&ks(o,"_",s,!0)):Oi(n,o)}else n&&Li(e,n)},wa=(e,n,t)=>{const{vnode:o,slots:s}=e;let i=!0,r=se;if(o.shapeFlag&32){const a=n._;a?t&&a===1?i=!1:Di(s,n,t):(i=!n.$stable,Oi(n,s)),r=n}else n&&(Li(e,n),r={default:1});if(i)for(const a in s)!Ho(a)&&r[a]==null&&delete s[a]},ye=La;function Ra(e){return Sa(e)}function Sa(e,n){const t=Mt();t.__VUE__=!0;const{insert:o,remove:s,patchProp:i,createElement:r,createText:a,createComment:l,setText:p,setElementText:d,parentNode:h,nextSibling:y,setScopeId:_=We,insertStaticContent:D}=e,A=(c,f,u,m=null,v=null,g=null,E=void 0,T=null,C=!!f.dynamicChildren)=>{if(c===f)return;c&&!Tn(c,f)&&(m=Ln(c),Te(c,v,g,!0),c=null),f.patchFlag===-2&&(C=!1,f.dynamicChildren=null),f.dynamicChildren&&c&&c.dynamicChildren&&c.dynamicChildren.hasOnce&&(f.dynamicChildren===En&&(f.dynamicChildren=[]),f.dynamicChildren.hasOnce=!0);const{type:b,ref:P,shapeFlag:w}=f;switch(b){case Xt:B(c,f,u,m);break;case ve:I(c,f,u,m);break;case Et:c==null&&O(f,u,m,E);break;case de:R(c,f,u,m,v,g,E,T,C);break;default:w&1?H(c,f,u,m,v,g,E,T,C):w&6?M(c,f,u,m,v,g,E,T,C):(w&64||w&128)&&b.process(c,f,u,m,v,g,E,T,C,ln)}P!=null&&v?$n(P,c&&c.ref,g,f||c,!f):P==null&&c&&c.ref!=null&&$n(c.ref,null,g,c,!0)},B=(c,f,u,m)=>{if(c==null)o(f.el=a(f.children),u,m);else{const v=f.el=c.el;f.children!==c.children&&p(v,f.children)}},I=(c,f,u,m)=>{c==null?o(f.el=l(f.children||""),u,m):f.el=c.el},O=(c,f,u,m)=>{[c.el,c.anchor]=D(c.children,f,u,m,c.el,c.anchor)},N=({el:c,anchor:f},u,m)=>{let v;for(;c&&c!==f;)v=y(c),o(c,u,m),c=v;o(f,u,m)},S=({el:c,anchor:f})=>{let u;for(;c&&c!==f;)u=y(c),s(c),c=u;s(f)},H=(c,f,u,m,v,g,E,T,C)=>{if(f.type==="svg"?E="svg":f.type==="math"&&(E="mathml"),c==null)ne(f,u,m,v,g,E,T,C);else{const b=c.el&&c.el._isVueCE?c.el:null;try{b&&b._beginPatch(),W(c,f,v,g,E,T,C)}finally{b&&b._endPatch()}}},ne=(c,f,u,m,v,g,E,T)=>{let C,b;const{props:P,shapeFlag:w,transition:L,dirs:q}=c;if(C=c.el=r(c.type,g,P&&P.is,P),w&8?d(C,c.children):w&16&&k(c.children,C,null,m,v,ro(c,g),E,T),q&&bn(c,null,m,"created"),K(C,c,c.scopeId,E,m),P){for(const ee in P)ee!=="value"&&!Xn(ee)&&i(C,ee,null,P[ee],g,m);"value"in P&&i(C,"value",null,P.value,g),(b=P.onVnodeBeforeMount)&&Me(b,m,c)}q&&bn(c,null,m,"beforeMount");const U=Aa(v,L);U?L.beforeEnter(C):L&&!L.persisted&&(C[Oa]=!0),o(C,f,u),((b=P&&P.onVnodeMounted)||U||q)&&ye(()=>{try{b&&Me(b,m,c),U&&L.enter(C),q&&bn(c,null,m,"mounted")}finally{}},v)},K=(c,f,u,m,v)=>{if(u&&_(c,u),m)for(let g=0;g<m.length;g++)_(c,m[g]);if(v){let g=v.subTree;if(f===g||Ii(g.type)&&(g.ssContent===f||g.ssFallback===f)){const E=v.vnode;K(c,E,E.scopeId,E.slotScopeIds,v.parent)}}},k=(c,f,u,m,v,g,E,T,C=0)=>{for(let b=C;b<c.length;b++){const P=c[b]=T?sn(c[b]):Ye(c[b]);A(null,P,f,u,m,v,g,E,T)}},W=(c,f,u,m,v,g,E)=>{const T=f.el=c.el;let{patchFlag:C,dynamicChildren:b,dirs:P}=f;C|=c.patchFlag&16;const w=c.props||se,L=f.props||se;let q;if(u&&yn(u,!1),(q=L.onVnodeBeforeUpdate)&&Me(q,u,f,c),P&&bn(f,c,u,"beforeUpdate"),u&&yn(u,!0),b&&(!c.dynamicChildren||c.dynamicChildren.length!==b.length)&&(C=0,E=!1,b=null),(w.innerHTML&&L.innerHTML==null||w.textContent&&L.textContent==null)&&d(T,""),b?G(c.dynamicChildren,b,T,u,m,ro(f,v),g):E||$(c,f,T,null,u,m,ro(f,v),g,!1),C>0){if(C&16)Q(T,w,L,u,v);else if(C&2&&w.class!==L.class&&i(T,"class",null,L.class,v),C&4&&i(T,"style",w.style,L.style,v),C&8){const U=f.dynamicProps;for(let ee=0;ee<U.length;ee++){const J=U[ee],ce=w[J],ue=L[J];(ue!==ce||J==="value")&&i(T,J,ce,ue,v,u)}}C&1&&c.children!==f.children&&d(T,f.children)}else!E&&b==null&&Q(T,w,L,u,v);((q=L.onVnodeUpdated)||P)&&ye(()=>{q&&Me(q,u,f,c),P&&bn(f,c,u,"updated")},m)},G=(c,f,u,m,v,g,E)=>{for(let T=0;T<f.length;T++){const C=c[T],b=f[T],P=C.el||et(C),w=P&&(C.type===de||!Tn(C,b)||C.shapeFlag&198)?h(P):u;A(C,b,w,null,m,v,g,E,!0)}},Q=(c,f,u,m,v)=>{if(f!==u){if(f!==se)for(const g in f)!Xn(g)&&!(g in u)&&i(c,g,f[g],null,v,m);for(const g in u){if(Xn(g))continue;const E=u[g],T=f[g];E!==T&&g!=="value"&&i(c,g,T,E,v,m)}"value"in u&&i(c,"value",f.value,u.value,v)}},R=(c,f,u,m,v,g,E,T,C)=>{const b=f.el=c?c.el:a(""),P=f.anchor=c?c.anchor:a("");let{patchFlag:w,dynamicChildren:L,slotScopeIds:q}=f;q&&(T=T?T.concat(q):q),c==null?(o(b,u,m),o(P,u,m),k(f.children||[],u,P,v,g,E,T,C)):w>0&&w&64&&L&&c.dynamicChildren&&c.dynamicChildren.length===L.length?(G(c.dynamicChildren,L,u,v,g,E,T),(f.key!=null||v&&f===v.subTree)&&Ni(c,f,!0)):$(c,f,u,P,v,g,E,T,C)},M=(c,f,u,m,v,g,E,T,C)=>{f.slotScopeIds=T,c==null?f.shapeFlag&512?v.ctx.activate(f,u,m,E,C):ae(f,u,m,v,g,E,C):Ne(c,f,C)},ae=(c,f,u,m,v,g,E)=>{const T=c.component=Ha(c,m,v);if(Wt(c)&&(T.ctx.renderer=ln),Ma(T,!1,E),T.asyncDep){if(v&&v.registerDep(T,te,E,g),!c.el){const C=T.subTree=he(ve);I(null,C,f,u),c.placeholder=C.el}}else te(T,c,f,u,v,g,E)},Ne=(c,f,u)=>{const m=f.component=c.component;if(ba(c,f,u))if(m.asyncDep&&!m.asyncResolved){f.el=c.el,f.placeholder=c.placeholder,V(m,f,u);return}else m.next=f,m.update();else f.el=c.el,f.placeholder=c.placeholder,m.vnode=f},te=(c,f,u,m,v,g,E)=>{const T=()=>{if(c.isMounted){let{next:w,bu:L,u:q,parent:U,vnode:ee}=c;{const Fe=zi(c);if(Fe){w&&(w.el=ee.el,V(c,w,E)),Fe.asyncDep.then(()=>{const en=()=>{c.job.flags&8||(v&&v.pendingBranch?ye(en,v):b())};en.flags=48,ye(en,v)});return}}let J=w,ce;yn(c,!1),w?(w.el=ee.el,V(c,w,E)):w=ee,L&&$t(L),(ce=w.props&&w.props.onVnodeBeforeUpdate)&&Me(ce,U,w,ee),yn(c,!0);const ue=is(c),ze=c.subTree;c.subTree=ue,A(ze,ue,h(ze.el||et(ze)),Ln(ze),c,v,g),w.el=ue.el,J===null&&ya(c,ue.el),q&&ye(q,v),(ce=w.props&&w.props.onVnodeUpdated)&&ye(()=>Me(ce,U,w,ee),v)}else{let w;const{el:L,props:q}=f,{bm:U,m:ee,parent:J,root:ce,type:ue}=c,ze=Jn(f);yn(c,!1),U&&$t(U),!ze&&(w=q&&q.onVnodeBeforeMount)&&Me(w,J,f),yn(c,!0);{ce.ce&&ce.ce._hasShadowRoot()&&ce.ce._injectChildStyle(ue,c.parent?c.parent.type:void 0);const Fe=c.subTree=is(c);A(null,Fe,u,m,c,v,g),f.el=Fe.el}if(ee&&ye(ee,v),!ze&&(w=q&&q.onVnodeMounted)){const Fe=f;ye(()=>Me(w,J,Fe),v)}(f.shapeFlag&256||J&&Jn(J.vnode)&&J.vnode.shapeFlag&256)&&c.a&&ye(c.a,v),c.isMounted=!0,f=u=m=null}};c.scope.on();const C=c.effect=new Bs(T);c.scope.off();const b=c.update=C.run.bind(C),P=c.job=C.runIfDirty.bind(C);P.i=c,P.id=c.uid,C.scheduler=()=>Gt(P),yn(c,!0),b()},V=(c,f,u)=>{f.component=c;const m=c.vnode.props;c.vnode=f,c.next=null,_a(c,f.props,m,u),wa(c,f.children,u),Xe(),ai(c),Ze()},$=(c,f,u,m,v,g,E,T,C=!1)=>{const b=c&&c.children,P=c?c.shapeFlag:0,w=f.children,{patchFlag:L,shapeFlag:q}=f;if(L>0){if(L&128){On(b,w,u,m,v,g,E,T,C);return}else if(L&256){$e(b,w,u,m,v,g,E,T,C);return}}q&8?(P&16&&Qe(b,v,g),w!==b&&d(u,w)):P&16?q&16?On(b,w,u,m,v,g,E,T,C):Qe(b,v,g,!0):(P&8&&d(u,""),q&16&&k(w,u,m,v,g,E,T,C))},$e=(c,f,u,m,v,g,E,T,C)=>{c=c||En,f=f||En;const b=c.length,P=f.length,w=Math.min(b,P);let L;for(L=0;L<w;L++){const q=f[L]=C?sn(f[L]):Ye(f[L]);A(c[L],q,u,null,v,g,E,T,C)}b>P?Qe(c,v,g,!0,!1,w):k(f,u,m,v,g,E,T,C,w)},On=(c,f,u,m,v,g,E,T,C)=>{let b=0;const P=f.length;let w=c.length-1,L=P-1;for(;b<=w&&b<=L;){const q=c[b],U=f[b]=C?sn(f[b]):Ye(f[b]);if(Tn(q,U))A(q,U,u,null,v,g,E,T,C);else break;b++}for(;b<=w&&b<=L;){const q=c[w],U=f[L]=C?sn(f[L]):Ye(f[L]);if(Tn(q,U))A(q,U,u,null,v,g,E,T,C);else break;w--,L--}if(b>w){if(b<=L){const q=L+1,U=q<P?f[q].el:m;for(;b<=L;)A(null,f[b]=C?sn(f[b]):Ye(f[b]),u,U,v,g,E,T,C),b++}}else if(b>L)for(;b<=w;)Te(c[b],v,g,!0),b++;else{const q=b,U=b,ee=new Map;for(b=U;b<=L;b++){const Ee=f[b]=C?sn(f[b]):Ye(f[b]);Ee.key!=null&&ee.set(Ee.key,b)}let J,ce=0;const ue=L-U+1;let ze=!1,Fe=0;const en=new Array(ue);for(b=0;b<ue;b++)en[b]=0;for(b=q;b<=w;b++){const Ee=c[b];if(ce>=ue){Te(Ee,v,g,!0);continue}let He;if(Ee.key!=null)He=ee.get(Ee.key);else for(J=U;J<=L;J++)if(en[J-U]===0&&Tn(Ee,f[J])){He=J;break}He===void 0?Te(Ee,v,g,!0):(en[He-U]=b+1,He>=Fe?Fe=He:ze=!0,A(Ee,f[He],u,null,v,g,E,T,C),ce++)}const Uo=ze?Pa(en):En;for(J=Uo.length-1,b=ue-1;b>=0;b--){const Ee=U+b,He=f[Ee],Yo=f[Ee+1],Go=Ee+1<P?Yo.el||et(Yo):m;en[b]===0?A(null,He,u,Go,v,g,E,T,C):ze&&(J<0||b!==Uo[J]?Je(He,u,Go,2):J--)}}},Je=(c,f,u,m,v=null)=>{const{el:g,type:E,transition:T,children:C,shapeFlag:b}=c;if(b&6){Je(c.component.subTree,f,u,m);return}if(b&128){c.suspense.move(f,u,m);return}if(b&64){E.move(c,f,u,ln);return}if(E===de){o(g,f,u);for(let w=0;w<C.length;w++)Je(C[w],f,u,m);o(c.anchor,f,u);return}if(E===Et){N(c,f,u);return}if(m!==2&&b&1&&T)if(m===0)T.persisted&&!g[we]?o(g,f,u):(T.beforeEnter(g),o(g,f,u),ye(()=>T.enter(g),v));else{const{leave:w,delayLeave:L,afterLeave:q}=T,U=()=>{c.ctx.isUnmounted?s(g):o(g,f,u)},ee=()=>{const J=g._isLeaving||!!g[we];g._isLeaving&&g[we](!0),T.persisted&&!J?U():w(g,()=>{U(),q&&q()})};L?L(g,U,ee):ee()}else o(g,f,u)},Te=(c,f,u,m=!1,v=!1)=>{const{type:g,props:E,ref:T,children:C,dynamicChildren:b,shapeFlag:P,patchFlag:w,dirs:L,cacheIndex:q,memo:U}=c;if((w===-2||b&&b.hasOnce)&&(v=!1),T!=null&&(Xe(),$n(T,null,u,c,!0),Ze()),q!=null&&(!c.ctx||c.ctx===f)&&(f.renderCache[q]=void 0),P&256&&f.ctx.deactivate(c))return;const ee=P&1&&L,J=!Jn(c);let ce;if(J&&(ce=E&&E.onVnodeBeforeUnmount)&&Me(ce,f,c),P&6)Zt(c.component,u,m);else{if(P&128){c.suspense.unmount(u,m);return}ee&&bn(c,null,f,"beforeUnmount"),P&64?c.type.remove(c,f,u,ln,m):b&&!b.hasOnce&&(g!==de||w>0&&w&64)?Qe(b,f,u,!1,!0):(g===de&&w&384||!v&&P&16)&&Qe(C,f,u),m&&pt(c)}const ue=U!=null&&q==null;(J&&(ce=E&&E.onVnodeUnmounted)||ee||ue)&&ye(()=>{ce&&Me(ce,f,c),ee&&bn(c,null,f,"unmounted"),ue&&(c.el=null)},u)},pt=c=>{const{type:f,el:u,anchor:m,transition:v}=c,g=f===de;if(g&&!v){ht(u,m);return}if(f===Et){S(c),v&&!v.persisted&&v.afterLeave&&v.afterLeave();return}const E=g?st(c):c,T=()=>{g?h(u)&&ht(u,m):s(u),v&&!v.persisted&&v.afterLeave&&v.afterLeave()};if(E&&E.shapeFlag&1&&v&&!v.persisted){const{leave:C,delayLeave:b}=v,P=E.el,w=()=>C(P,T);b?b(P,T,w):w()}else T()},ht=(c,f)=>{let u;for(;c!==f;)u=y(c),s(c),c=u;s(f)},Zt=(c,f,u)=>{const{bum:m,scope:v,job:g,subTree:E,um:T,m:C,a:b}=c;ls(C),ls(b),m&&$t(m),v.stop(),g?(g.flags|=8,Te(E,c,f,u)):E&&(E.transition=c.vnode.transition,Te(E,c,f,u)),T&&ye(T,f);const P=()=>{c.isUnmounted=!0};P.flags=16,ye(P,f)},Qe=(c,f,u,m=!1,v=!1,g=0)=>{for(let E=g;E<c.length;E++)Te(c[E],f,u,m,v)},Ln=c=>{if(c.shapeFlag&6)return Ln(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();const f=y(c.anchor||c.el),u=f&&f[Yr];return u?y(u):f},Fn=(c,f,u)=>{const m=c&&f._vnode?void 0:c&&c.component?c.component.uid:Fa();Fr(()=>{c==null?f._vnode&&Te(f._vnode,null,null,!0):A(f._vnode||null,c,f,null,null,null,u),f._vnode=c},m)},ln={p:A,um:Te,m:Je,r:pt,mt:ae,mc:k,pc:$,pbc:G,n:Ln,o:e};return{render:Fn,hydrate:void 0,createApp:ua(Fn)}}function ro({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function yn({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function Aa(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function Ni(e,n,t=!1){const o=e.children,s=n.children;if(z(o)&&z(s))for(let i=0;i<o.length;i++){const r=o[i];let a=s[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[i]=sn(s[i]),a.el=r.el),!t&&a.patchFlag!==-2&&Ni(r,a)),a.type===Xt&&(a.patchFlag===-1&&(a=s[i]=sn(a)),a.el=r.el),a.type===ve&&!a.el&&(a.el=r.el)}}function Pa(e){const n=e.slice(),t=[0];let o,s,i,r,a;const l=e.length;for(o=0;o<l;o++){const p=e[o];if(p!==0){if(s=t[t.length-1],e[s]<p){n[o]=s,t.push(o);continue}for(i=0,r=t.length-1;i<r;)a=i+r>>1,e[t[a]]<p?i=a+1:r=a;p<e[t[i]]&&(i>0&&(n[o]=t[i-1]),t[i]=o)}}for(i=t.length,r=t[i-1];i-- >0;)t[i]=r,r=n[r];return t}function zi(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:zi(n)}function ls(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}function et(e){if(e.placeholder)return e.placeholder;const n=e.component;if(n)return et(n.subTree);const t=e.suspense;return t&&t.activeBranch?et(t.activeBranch):null}const Ii=e=>e.__isSuspense,Oa=Symbol("_deferredEnter");function La(e,n){n&&n.pendingBranch?z(e)?n.effects.push(...e):n.effects.push(e):kr(e)}const de=Symbol.for("v-fgt"),Xt=Symbol.for("v-txt"),ve=Symbol.for("v-cmt"),Et=Symbol.for("v-stc"),An=[];let Re=null;function re(e=!1){An.push(Re=e?null:[])}function qi(){An.pop(),Re=An[An.length-1]||null}let rt=1;function zt(e,n=!1){rt+=e,e<0&&Re&&n&&(Re.hasOnce=!0)}function ki(e){return e.dynamicChildren=rt>0?Re||En:null,qi(),rt>0&&Re&&Re.push(e),e}function le(e,n,t,o,s,i){return ki(x(e,n,t,o,s,i,!0))}function Da(e,n,t,o,s){return ki(he(e,n,t,o,s,!0))}function at(e){return e?e.__v_isVNode===!0:!1}function Tn(e,n){return e.type===n.type&&e.key===n.key}const Fi=({key:e})=>e??null,wt=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?ie(e)||ge(e)||F(e)?{i:Ve,r:e,k:n,f:!!t}:e:null);function x(e,n=null,t=null,o=0,s=null,i=e===de?0:1,r=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&Fi(n),ref:n&&wt(n),scopeId:fi,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:o,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Ve};return a?(It(l,t),i&128&&e.normalize(l)):t&&(l.shapeFlag|=ie(t)?8:16),rt>0&&!r&&Re&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&Re.push(l),l}const he=Na;function Na(e,n=null,t=null,o=0,s=null,i=!1){if((!e||e===sa)&&(e=ve),at(e)){const a=gn(e,n,!0);return t&&It(a,t),rt>0&&!i&&Re&&(a.shapeFlag&6?Re[Re.indexOf(e)]=a:Re.push(a)),a.patchFlag=-2,a}if(Ga(e)&&(e=e.__vccOpts),n){n=za(n);let{class:a,style:l}=n;a&&!ie(a)&&(n.class=Pe(a)),X(l)&&(ko(l)&&!z(l)&&(l=fe({},l)),n.style=Po(l))}const r=ie(e)?1:Ii(e)?128:Vt(e)?64:X(e)?4:F(e)?2:0;return x(e,n,t,o,s,r,i,!0)}function za(e){return e?ko(e)?fe({},e):Si(e)?fe({},e[Yi]||e):e:null}function gn(e,n,t=!1,o=!1){const{props:s,ref:i,patchFlag:r,children:a,transition:l}=e,p=n?qa(s||{},n):s,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&Fi(p),ref:n&&n.ref?t&&i?z(i)?i.concat(wt(n)):[i,wt(n)]:wt(n):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==de?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&gn(e.ssContent),ssFallback:e.ssFallback&&gn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&o&&Sn(d,l.clone(d)),d}function fn(e=" ",n=0){return he(Xt,null,e,n)}function Ia(e,n){const t=he(Et,null,e);return t.staticCount=n,t}function dn(e="",n=!1){return n?(re(),Da(ve,null,e)):he(ve,null,e)}function Ye(e){return e==null||typeof e=="boolean"?he(ve):z(e)?he(de,null,e.slice()):at(e)?sn(e):he(Xt,null,String(e))}function sn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:gn(e)}function It(e,n){let t=0;const{shapeFlag:o}=e;if(n==null)n=null;else if(z(n))t=16;else if(typeof n=="object")if(o&65){const s=n.default;s&&(s._c&&(s._d=!1),It(e,s()),s._c&&(s._d=!0));return}else{t=32;const s=n._;!s&&!Si(n)?n._ctx=Ve:s===3&&Ve&&(Ve.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else if(F(n)){if(o&65){It(e,{default:n});return}n={default:n,_ctx:Ve},t=32}else n=String(n),o&64?(t=16,n=[fn(n)]):t=8;e.children=n,e.shapeFlag|=t}function qa(...e){const n={};for(let t=0;t<e.length;t++){const o=e[t];for(const s in o)if(s==="class")n.class!==o.class&&(n.class=Pe([n.class,o.class]));else if(s==="style")n.style=Po([n.style,o.style]);else if(kt(s)){const i=n[s],r=o[s];r&&i!==r&&!(z(i)&&i.includes(r))?n[s]=i?[].concat(i,r):r:r==null&&i==null&&!Ft(s)&&(n[s]=r)}else s!==""&&(n[s]=o[s])}return n}function Me(e,n,t,o=null){De(e,n,7,[t,o])}const ka=_i();let Hi=0;function Fa(){return Hi}function Ha(e,n,t){const o=e.type,s=(n?n.appContext:e.appContext)||ka,i={uid:Hi++,vnode:e,type:o,parent:n,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new lr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(s.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Pi(o,s),emitsOptions:Ci(o,s),emit:null,emitted:null,propsDefaults:se,inheritAttrs:o.inheritAttrs,ctx:se,data:se,props:se,attrs:se,slots:se,refs:se,setupState:se,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=n?n.root:i,i.emit=ha.bind(null,i),e.ce&&e.ce(i),i}let _e=null;const Mi=()=>_e||Ve;let qt,lt;{const e=Mt(),n=(t,o)=>{let s;return(s=e[t])||(s=e[t]=[]),s.push(o),i=>{s.length>1?s.forEach(r=>r(i)):s[0](i)}};qt=n("__VUE_INSTANCE_SETTERS__",t=>_e=t),lt=n("__VUE_SSR_SETTERS__",t=>ct=t)}const ut=e=>{const n=_e;return qt(e),e.scope.on(),()=>{e.scope.off(),qt(n)}},cs=()=>{_e&&_e.scope.off(),qt(null)};function Bi(e){return e.vnode.shapeFlag&4}let ct=!1;function Ma(e,n=!1,t=!1){n&&lt(n);const{props:o,children:s}=e.vnode,i=Bi(e);xa(e,o,i,n),Ea(e,s,t||n);const r=i?Ba(e,n):void 0;return n&&lt(!1),r}function Ba(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ia);const{setup:o}=t;if(o){Xe();const s=e.setupContext=o.length>1?Ya(e):null,i=ut(e),r=dt(o,e,0,[e.props,s]),a=Ns(r);if(Ze(),i(),(a||e.sp)&&!Jn(e)&&gi(e),a){if(r.then(cs,cs),n)return r.then(l=>{lt(!0);try{fs(e,l,n)}finally{lt(!1)}}).catch(l=>{Yt(l,e,0,void 0,!0),e.ssrRender=(p,d)=>d("<!---->")});e.asyncDep=r}else fs(e,r)}else Ui(e)}function fs(e,n,t){F(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:X(n)&&(e.setupState=oi(n)),Ui(e)}function Ui(e,n,t){const o=e.type;e.render||(e.render=o.render||We);{const s=ut(e);Xe();try{ra(e)}finally{Ze(),s()}}}const Yi=Symbol(),Ua={get(e,n){return me(e,"get",""),n===Yi?e:e[n]}};function Ya(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Ua),slots:e.slots,emit:e.emit,expose:n}}function Bo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(oi(Sr(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in Qn)return Qn[t](e)},has(n,t){return t in n||t in Qn}})):e.proxy}function Ga(e){return F(e)&&"__vccOpts"in e}const Ae=(e,n)=>Dr(e,n,ct);function Va(e,n,t){try{zt(-1);const o=arguments.length;return o===2?X(n)&&!z(n)?at(n)?he(e,null,[n]):he(e,n):he(e,null,n):(o>3?t=Array.prototype.slice.call(arguments,2):o===3&&at(t)&&(t=[t]),he(e,n,t))}finally{zt(1)}}const Wa="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let wo;const ds=typeof window<"u"&&window.trustedTypes;if(ds)try{wo=ds.createPolicy("vue",{createHTML:e=>e})}catch{}const Gi=wo?e=>wo.createHTML(e):e=>e,ja="http://www.w3.org/2000/svg",Xa="http://www.w3.org/1998/Math/MathML",on=typeof document<"u"?document:null,us=on&&on.createElement("template"),Za={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,o)=>{const s=n==="svg"?on.createElementNS(ja,e):n==="mathml"?on.createElementNS(Xa,e):t?on.createElement(e,{is:t}):on.createElement(e);return e==="select"&&o&&o.multiple!=null&&s.setAttribute("multiple",o.multiple),s},createText:e=>on.createTextNode(e),createComment:e=>on.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>on.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,o,s,i){const r=t?t.previousSibling:n.lastChild;if(s&&(s===i||s.nextSibling))for(;n.insertBefore(s.cloneNode(!0),t),!(s===i||!(s=s.nextSibling)););else{us.innerHTML=Gi(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);const a=us.content;if(o==="svg"||o==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}n.insertBefore(a,t)}return[r?r.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},cn="transition",Bn="animation",ft=Symbol("_vtc"),Vi={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Ka=fe({},pi,Vi),$a=e=>(e.displayName="Transition",e.props=Ka,e),ao=$a((e,{slots:n})=>Va(Wr,Ja(e),n)),xn=(e,n=[])=>{z(e)?e.forEach(t=>t(...n)):e&&e(...n)},ps=e=>e?z(e)?e.some(n=>n.length>1):e.length>1:!1;function Ja(e){const n={};for(const R in e)R in Vi||(n[R]=e[R]);if(e.css===!1)return n;const{name:t="v",type:o,duration:s,enterFromClass:i=`${t}-enter-from`,enterActiveClass:r=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=i,appearActiveClass:p=r,appearToClass:d=a,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:y=`${t}-leave-active`,leaveToClass:_=`${t}-leave-to`}=e,D=Qa(s),A=D&&D[0],B=D&&D[1],{onBeforeEnter:I,onEnter:O,onEnterCancelled:N,onLeave:S,onLeaveCancelled:H,onBeforeAppear:ne=I,onAppear:K=O,onAppearCancelled:k=N}=n,W=(R,M,ae,Ne)=>{R._enterResolve=void 0,R._enterCancelled=Ne,_n(R,M?d:a),_n(R,M?p:r),ae&&ae()},G=(R,M)=>{R._leaveResolve=void 0,R._isLeaving=!1,_n(R,h),_n(R,_),_n(R,y),M&&M()},Q=R=>(M,ae)=>{const Ne=R?K:O,te=()=>{M._enterResolve===te&&W(M,R,ae)};M._enterResolve=te,xn(Ne,[M,te]),hs(()=>{_n(M,R?l:i),M._enterResolve===te&&(tn(M,R?d:a),ps(Ne)||ms(M,o,A,te))})};return fe(n,{onBeforeEnter(R){xn(I,[R]),tn(R,i),tn(R,r)},onBeforeAppear(R){xn(ne,[R]),tn(R,l),tn(R,p)},onEnter:Q(!1),onAppear:Q(!0),onLeave(R,M){R._isLeaving=!0;const ae=()=>{R._leaveResolve===ae&&G(R,M)};R._leaveResolve=ae,tn(R,h),R._enterCancelled?(tn(R,y),bs(R)):(bs(R),tn(R,y)),hs(()=>{R._leaveResolve===ae&&(_n(R,h),tn(R,_),ps(S)||ms(R,o,B,ae))}),xn(S,[R,ae])},onEnterCancelled(R){W(R,!1,void 0,!0),xn(N,[R])},onAppearCancelled(R){W(R,!0,void 0,!0),xn(k,[R])},onLeaveCancelled(R){G(R),xn(H,[R])}})}function Qa(e){if(e==null)return null;if(X(e))return[lo(e.enter),lo(e.leave)];{const n=lo(e);return[n,n]}}function lo(e){return Qi(e)}function tn(e,n){n.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[ft]||(e[ft]=new Set)).add(n)}function _n(e,n){n.split(/\s+/).forEach(o=>o&&e.classList.remove(o));const t=e[ft];t&&(t.delete(n),t.size||(e[ft]=void 0))}function hs(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let e0=0;function ms(e,n,t,o){const s=e._endId=++e0,i=()=>{s===e._endId&&o()};if(t!=null)return setTimeout(i,t);const{type:r,timeout:a,propCount:l}=n0(e,n);if(!r)return o();const p=r+"end";let d=0;const h=()=>{e.removeEventListener(p,y),i()},y=_=>{_.target===e&&++d>=l&&h()};setTimeout(()=>{d<l&&h()},a+1),e.addEventListener(p,y)}function n0(e,n){const t=window.getComputedStyle(e),o=D=>(t[D]||"").split(", "),s=o(`${cn}Delay`),i=o(`${cn}Duration`),r=vs(s,i),a=o(`${Bn}Delay`),l=o(`${Bn}Duration`),p=vs(a,l);let d=null,h=0,y=0;n===cn?r>0&&(d=cn,h=r,y=i.length):n===Bn?p>0&&(d=Bn,h=p,y=l.length):(h=Math.max(r,p),d=h>0?r>p?cn:Bn:null,y=d?d===cn?i.length:l.length:0);const _=d===cn&&/\b(?:transform|all)(?:,|$)/.test(o(`${cn}Property`).toString());return{type:d,timeout:h,propCount:y,hasTransform:_}}function vs(e,n){for(;e.length<n.length;)e=e.concat(e);return Math.max(...n.map((t,o)=>gs(t)+gs(e[o])))}function gs(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function bs(e){return(e?e.ownerDocument:document).body.offsetHeight}function t0(e,n,t){const o=e[ft];o&&(n=(n?[n,...o]:[...o]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const ys=Symbol("_vod"),o0=Symbol("_vsh"),s0=Symbol(""),i0=/(?:^|;)\s*display\s*:/;function r0(e,n,t){const o=e.style,s=ie(t);let i=!1;if(t&&!s){if(n)if(ie(n))for(const r of n.split(";")){const a=r.slice(0,r.indexOf(":")).trim();t[a]==null&&Wn(o,a,"")}else for(const r in n)t[r]==null&&Wn(o,r,"");for(const r in t){r==="display"&&(i=!0);const a=t[r];a!=null?l0(e,r,!ie(n)&&n?n[r]:void 0,a)||Wn(o,r,a):Wn(o,r,"")}}else if(s){if(n!==t){const r=o[s0];r&&(t+=";"+r),o.cssText=t,i=i0.test(t)}}else n&&e.removeAttribute("style");ys in e&&((!s||n!==t)&&(e[ys]=i?o.display:""),e[o0]&&(o.display="none"))}const yt=/\s*!important$/;function Wn(e,n,t){if(z(t))t.forEach(o=>Wn(e,n,o));else if(t==null&&(t=""),n.startsWith("--"))yt.test(t)?e.setProperty(n,t.replace(yt,""),"important"):e.setProperty(n,t);else{const o=a0(e,n);yt.test(t)?e.setProperty(Pn(o),t.replace(yt,""),"important"):e[o]=t}}const xs=["Webkit","Moz","ms"],co={};function a0(e,n){const t=co[n];if(t)return t;let o=qe(n);if(o!=="filter"&&o in e)return co[n]=o;o=qs(o);for(let s=0;s<xs.length;s++){const i=xs[s]+o;if(i in e)return co[n]=i}return n}function l0(e,n,t,o){return e.tagName==="TEXTAREA"&&(n==="width"||n==="height")&&ie(o)&&t===o}const _s="http://www.w3.org/1999/xlink";function Cs(e,n,t,o,s,i=ir(n)){o&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(_s,n.slice(6,n.length)):e.setAttributeNS(_s,n,t):t==null||i&&!Fs(t)?e.removeAttribute(n):e.setAttribute(n,i?"":je(t)?String(t):t)}function Ts(e,n,t,o,s){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?Gi(t):t);return}const i=e.tagName;if(n==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(n),e._value=t;return}let r=!1;if(t===""||t==null){const a=typeof e[n];a==="boolean"?t=Fs(t):t==null&&a==="string"?(t="",r=!0):a==="number"&&(t=0,r=!0)}try{e[n]=t}catch{}r&&e.removeAttribute(s||n)}function c0(e,n,t,o){e.addEventListener(n,t,o)}function f0(e,n,t,o){e.removeEventListener(n,t,o)}const Es=Symbol("_vei");function d0(e,n,t,o,s=null){const i=e[Es]||(e[Es]={}),r=i[n];if(o&&r)r.value=o;else{const[a,l]=h0(n);if(o){const p=i[n]=g0(o,s);c0(e,a,p,l)}else r&&(f0(e,a,r,l),i[n]=void 0)}}const u0=/(Once|Passive|Capture)$/,p0=/^on:?(?:Once|Passive|Capture)$/;function h0(e){let n,t;for(;(t=e.match(u0))&&!p0.test(e);)n||(n={}),e=e.slice(0,e.length-t[1].length),n[t[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Pn(e.slice(2)),n]}let fo=0;const m0=Promise.resolve(),v0=()=>fo||(m0.then(()=>fo=0),fo=Date.now());function g0(e,n){const t=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=t.attached)return;const s=t.value;if(z(s)){const i=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{i.call(o),o._stopped=!0};const r=s.slice(),a=[o];for(let l=0;l<r.length&&!o._stopped;l++){const p=r[l];p&&De(p,n,5,a)}}else De(s,n,5,[o])};return t.value=e,t.attached=v0(),t}const ws=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,b0=(e,n,t,o,s,i)=>{const r=s==="svg";n==="class"?t0(e,o,r):n==="style"?r0(e,t,o):kt(n)?Ft(n)||d0(e,n,t,o,i):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):y0(e,n,o,r))?(Ts(e,n,o),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&Cs(e,n,o,r,i,n!=="value")):e._isVueCE&&(x0(e,n)||e._def.__asyncLoader&&(/[A-Z]/.test(n)||!ie(o)))?Ts(e,qe(n),o,i,n):(n==="true-value"?e._trueValue=o:n==="false-value"&&(e._falseValue=o),Cs(e,n,o,r))};function y0(e,n,t,o){if(o)return!!(n==="innerHTML"||n==="textContent"||n in e&&ws(n)&&F(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="sandbox"&&e.tagName==="IFRAME"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return ws(n)&&ie(t)?!1:n in e}function x0(e,n){const t=e._def.props;if(!t)return!1;const o=qe(n);return Array.isArray(t)?t.some(s=>qe(s)===o):Object.keys(t).some(s=>qe(s)===o)}const _0=fe({patchProp:b0},Za);let Rs;function C0(){return Rs||(Rs=Ra(_0))}const T0=((...e)=>{const n=C0().createApp(...e),{mount:t}=n;return n.mount=o=>{const s=w0(o);if(!s)return;const i=n._component;!F(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const r=t(s,!1,E0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),r},n});function E0(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function w0(e){return ie(e)?document.querySelector(e):e}const Wi=[{id:"facade",number:"01",name:"Facade",detail:"The north portico",interior:!1,eye:[0,3.6,-91],target:[0,12.4,-25],fov:49},{id:"piazza",number:"02",name:"Piazza",detail:"The rotunda & portico",interior:!1,eye:[47,22,-80],target:[0,19,-8],fov:43},{id:"aerial",number:"03",name:"Aerial",detail:"The whole composition",interior:!1,eye:[58,57,-82],target:[0,10,0],fov:38},{id:"portico",number:"04",name:"Portico",detail:"The granite colonnade",interior:!1,eye:[26,4.6,-58],target:[0,8.8,-30.5],fov:42},{id:"columns",number:"05",name:"Columns",detail:"Acanthus & granite",interior:!1,eye:[20,8.6,-55],target:[7,10.9,-39],fov:39},{id:"rotunda",number:"06",name:"Rotunda",detail:"A sphere of light",interior:!0,eye:[0,1.7,-17.8],target:[0,13,5.2],fov:82},{id:"apse",number:"07",name:"Apse",detail:"The high altar",interior:!0,eye:[0,1.72,-9],target:[0,5.2,20.5],fov:60},{id:"oculus",number:"08",name:"Oculus",detail:"The eye of the dome",interior:!0,eye:[-1.8,1.72,-2.5],target:[1,27,3.4],fov:76}];Object.fromEntries(Wi.map(e=>[e.id,e]));const R0=[{id:"east",number:"01",name:"East Front",detail:"The birthplace of Athena",interior:!1,eye:[-30,7.5,-78],target:[0,9.9,-32],fov:40},{id:"west",number:"02",name:"West Front",detail:"The contest for Attica",interior:!1,eye:[30,7.5,78],target:[0,9.9,32],fov:40},{id:"corner",number:"03",name:"Corner",detail:"The Doric order in three dimensions",interior:!1,eye:[-64,16,-72],target:[-6,10,-16],fov:42},{id:"colonnade",number:"04",name:"Colonnade",detail:"Twenty flutes, entasis and painted triglyphs",interior:!1,eye:[-35,2.8,-46],target:[-6,8.4,-24],fov:48},{id:"pediment",number:"05",name:"Pediment",detail:"The birth of Athena in marble",interior:!1,eye:[0,4,-68],target:[0,14.2,-35],fov:32},{id:"metopes",number:"06",name:"Metopes",detail:"Centaurs, Amazons and the Trojan War",interior:!1,eye:[32,5.5,-12],target:[15.9,11.8,-8],fov:38},{id:"cella",number:"07",name:"Cella",detail:"The house of the Parthenos",interior:!0,eye:[0,1.75,-33],target:[0,6.4,-23],fov:48},{id:"athena",number:"08",name:"Athena",detail:"Gold, ivory and the aegis",interior:!0,eye:[0,1.9,-27.2],target:[0,7.2,-23.2],fov:52}],In={pantheon:{id:"pantheon",name:"Pantheon",year:"AD 126",scaleLabel:"43.3 M",eyebrow:["PIAZZA DELLA ROTONDA","ROMA"],subtitle:"An architectural study in signed distance fields.",defaultView:"piazza",views:Wi,info:{heading:["One sphere,","carved in light."],intro:"Built under Hadrian c. AD 113–126, the Pantheon remains the world’s largest unreinforced concrete dome. Its interior height and diameter are famously equal: 43.3 metres.",dimensions:[{label:"Interior diameter",value:"43.3",unit:"m"},{label:"Height to oculus",value:"43.3",unit:"m"},{label:"Oculus diameter",value:"8.9",unit:"m"},{label:"Drum thickness",value:"6.4",unit:"m"},{label:"Portico width",value:"33.1",unit:"m"},{label:"Dome coffers",value:"5 × 28"}],facts:[["Dome shell","6.4 m at the haunch → 1.2 m at the oculus"],["Portico","16 Egyptian granite columns with fluted shafts and acanthus capitals"],["Paving","Basalt sampietrini setts with irregular, worn relief"],["Materials","Procedural granite, travertine, marble, porphyry and weathered brick"],["Doors","Original Roman bronze, 4.45 × 7.53 m"],["Interior","Seven exedrae, four rectangular and three half-domed"]],footnote:"An interpretive real-time reconstruction drawn entirely with signed distance functions. Architectural dimensions are metric. Stone grain, warm travertine bedding, acanthus relief and the pitted cobbles are procedural approximations of the real materials.",actionLabel:"Enter the rotunda",actionView:"rotunda"}},parthenon:{id:"parthenon",name:"Parthenon",year:"447–432 BC",scaleLabel:"69.5 M",eyebrow:["ACROPOLIS","ATHENS"],subtitle:"A Doric temple in Pentelic marble.",defaultView:"corner",views:R0,info:{heading:["A temple,","measured in light."],intro:"Raised on the Acropolis between 447 and 432 BC, the Parthenon was the sanctuary of Athena Parthenos: an octastyle Doric temple of Pentelic marble, 69.5 × 30.9 metres, and the centrepiece of the Athenian Acropolis.",dimensions:[{label:"Stylobate",value:"69.5 × 30.9",unit:"m"},{label:"Column height",value:"10.43",unit:"m"},{label:"Colonnade",value:"8 × 17"},{label:"Outer columns",value:"46"},{label:"Metopes",value:"92"},{label:"Ionic frieze",value:"160",unit:"m"}],facts:[["Order","Doric, peripteral, octastyle: eight columns across the fronts"],["Marble","Pentelic marble with iron-oxide weathering and faint blue-grey veining"],["Sculpture","Pediment groups, 92 metopes and the Panathenaic frieze"],["Cult statue","Athena Parthenos, chryselephantine, c. 11.5 m"],["Colour","Blue triglyphs, red taenia and gilded rosettes and acroteria"],["Architects","Iktinos and Kallikrates; sculpture directed by Pheidias"]],footnote:"An interpretive reconstruction of the temple as it stood when newly completed, before the loss of its roof, sculpture and painted decoration. The carving is suggested procedurally from the surviving evidence and the Parthenon’s recorded proportions.",actionLabel:"Enter the cella",actionView:"cella"}}},S0=Object.values(In),Un=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,A0=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

const float R_IN = 21.65;
const float WALL_OUT = 28.05;
const float SPRING = 21.65;
const float DOME_APEX = 43.30;
const float DOME_OUTER_APEX = 44.80;
const float OCULUS_R = 4.45;
const float GROUND_Y = -1.30;
const float FLOOR_Y = 0.0;
const float DOOR_H = 7.53;
const float DOOR_HW = 2.225;
const float RING_R = 4.55;

const vec3 DOME_C = vec3(0.0, SPRING, 0.0);
const vec3 OCULUS_C = vec3(0.0, DOME_APEX, 0.0);

const float PORCH_HALF_W = 16.9;
const float PORCH_FRONT = -41.55;
const float PORCH_BACK = -27.75;
const float COL_H = 13.05;
const float ENT_Y0 = 13.05;
const float ENT_Y1 = 15.45;
const float PED_TOP = 19.85;
const float REAR_Z = -33.35;

const vec2 PORCH_COLUMNS[16] = vec2[16](
  vec2(-15.10, -40.55), vec2(-10.95, -40.55), vec2(-6.75, -40.55), vec2(-2.65, -40.55),
  vec2(  2.65, -40.55), vec2(  6.75, -40.55), vec2( 10.95, -40.55), vec2( 15.10, -40.55),
  vec2(-15.10, REAR_Z), vec2(-10.95, REAR_Z), vec2(-6.75, REAR_Z), vec2(-2.25, REAR_Z),
  vec2(  2.25, REAR_Z), vec2(  6.75, REAR_Z), vec2( 10.95, REAR_Z), vec2( 15.10, REAR_Z)
);

const float NICHE_ANGLE[7] = float[7](
  0.0, PI * 0.25, PI * 0.5, PI * 0.75, -PI * 0.75, -PI * 0.5, -PI * 0.25
);
const float NICHE_HALF[7] = float[7](4.05, 2.00, 2.48, 2.00, 2.00, 2.48, 2.00);
const float NICHE_SPRING[7] = float[7](7.45, 5.10, 5.95, 5.10, 5.10, 5.95, 5.10);
const float NICHE_SEMI[7] = float[7](1.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0);

const vec3 PORPHYRY = vec3(0.245, 0.090, 0.075);
const vec3 SERPENTINE = vec3(0.095, 0.145, 0.105);
const vec3 GIALLO = vec3(0.475, 0.315, 0.125);
const vec3 PAVONAZZETTO = vec3(0.285, 0.230, 0.245);

// -----------------------------------------------------------------------------
// Distance helpers
// -----------------------------------------------------------------------------

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

// Procedural height field used to add weathering and stone grain to otherwise
// perfectly smooth SDF surfaces. The gradient is projected into the tangent
// plane so the result remains a valid surface normal.
float detailHeight(vec3 p, float frequency) {
  return vnoise(p * frequency);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.018;
  float h0 = detailHeight(p, frequency);
  vec3 gradient = vec3(
    detailHeight(p + vec3(e, 0.0, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, e, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, 0.0, e), frequency) - h0
  ) / e;
  gradient -= n * dot(gradient, n);
  return normalize(n - gradient * strength);
}

float pavingHeight(vec3 p) {
  const float tile = 0.38;
  const float c = 0.966;
  const float s = 0.259;
  vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
  vec2 cell = floor(paved / tile);
  vec2 local = fract(paved / tile) - 0.5;
  float worn = hash12(cell);
  // Hand-set sampietrini: each sett rocks slightly out of true.
  local -= (vec2(hash12(cell + 3.3), hash12(cell + 9.1)) - 0.5) * 0.15;
  local = mat2(0.992, -0.126, 0.126, 0.992) * local;
  float radius = 0.43 + 0.065 * worn;
  float dome = sqrt(max(0.0, radius * radius - dot(local, local)));
  float chips = vnoise(p * 44.0) * 0.16;
  float wear = smoothstep(0.20, 0.50, vnoise(p * 15.0 + 3.0)) * 0.08;
  return dome * 0.021 + chips * 0.004 - wear;
}

vec3 pavingNormal(vec3 p) {
  const float e = 0.009;
  float h0 = pavingHeight(p);
  float hx = pavingHeight(p + vec3(e, 0.0, 0.0));
  float hz = pavingHeight(p + vec3(0.0, 0.0, e));
  return normalize(vec3(-(hx - h0) / e * 1.6, 1.0, -(hz - h0) / e * 1.6));
}

float acanthusField(float angle, float t) {
  float lower = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
  float upper = pow(max(0.0, cos(angle * 8.0 + 1.1427)), 0.50);
  float lowerWindow = smoothstep(0.02, 0.14, t) * (1.0 - smoothstep(0.48, 0.64, t));
  float upperWindow = smoothstep(0.38, 0.54, t) * (1.0 - smoothstep(0.88, 1.0, t));
  float veins = 0.56 + 0.44 * sin(angle * 32.0 + t * 10.0);
  return (lower * lowerWindow + upper * upperWindow) * veins;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdTriangle2D(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
  vec2 e0 = p1 - p0;
  vec2 e1 = p2 - p1;
  vec2 e2 = p0 - p2;
  vec2 v0 = p - p0;
  vec2 v1 = p - p1;
  vec2 v2 = p - p2;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(
    min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
        vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
    vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
  );
  return -sqrt(d.x) * sign(d.y);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdFrustumY(vec3 p, float rBottom, float rTop, float y0, float y1) {
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdBoxRotY(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xz = vec2(cs * q.x + sn * q.z, -sn * q.x + cs * q.z);
  return sdBox(q, halfSize);
}

float outerDomeRadius(float y) {
  float dy = clamp(y - SPRING, 0.0, DOME_OUTER_APEX - SPRING);
  float b = DOME_OUTER_APEX - SPRING;
  return WALL_OUT * sqrt(max(0.0, 1.0 - (dy * dy) / (b * b)));
}

float sdColumn(vec3 p, vec2 xz, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;

  float angle = atan(q.z, q.x);
  float shaftTop = height - 1.55;
  float shaftT = clamp((q.y - 0.7) / shaftTop, 0.0, 1.0);
  float entasis = radius * (0.94 + 0.12 * pow(1.0 - shaftT, 2.0));
  float shaftBody = length(q.xz) - entasis;
  float shaftCaps = max(0.82 - q.y, q.y - shaftTop);
  float d = max(shaftBody, shaftCaps);

  // Base mouldings are only relevant for low samples; skip them higher up.
  if (q.y < 1.15) {
    d = min(d, sdBox(q - vec3(0.0, 0.26, 0.0), vec3(radius * 1.23, 0.26, radius * 1.23)));
    d = min(d, sdCappedCylinderY(q, radius * 1.12, 0.48, 0.68));
    d = min(d, sdCappedCylinderY(q, radius * 1.02, 0.68, 0.88));
    d = min(d, sdTorusY(q - vec3(0.0, 0.57, 0.0), vec2(radius * 1.07, radius * 0.045)));
    d = min(d, sdTorusY(q - vec3(0.0, 0.80, 0.0), vec2(radius * 0.98, radius * 0.035)));
  }

  // The capital and its volutes are expensive; only evaluate them near the top.
  if (q.y > shaftTop - 0.8) {
    float capY0 = shaftTop + 0.035;
    float capY1 = height - 0.37;
    float capT = clamp((q.y - capY0) / (capY1 - capY0), 0.0, 1.0);
    float lowerLeaves = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
    float upperLeaves = pow(max(0.0, cos(angle * 8.0 + 0.75 + 0.3927)), 0.50);
    float capR = radius * (0.98 + 0.44 * pow(capT, 1.45));
    capR += radius * 0.105 * lowerLeaves * smoothstep(0.02, 0.35, capT) * (1.0 - smoothstep(0.58, 0.82, capT));
    capR += radius * 0.115 * upperLeaves * smoothstep(0.45, 0.82, capT);
    float lowerTip = smoothstep(0.36, 0.49, capT) * (1.0 - smoothstep(0.57, 0.67, capT));
    float upperTip = smoothstep(0.77, 0.89, capT) * (1.0 - smoothstep(0.96, 1.0, capT));
    capR += radius * 0.040 * (lowerTip * lowerLeaves + upperTip * upperLeaves);
    capR -= radius * 0.021 * (0.5 + 0.5 * cos(angle * 16.0 + 0.9)) * smoothstep(0.18, 0.9, capT);
    float capital = max(length(q.xz) - capR, max(capY0 - q.y, q.y - capY1));
    d = min(d, capital);

    d = min(d, sdTorusY(q - vec3(0.0, capY0 - 0.015, 0.0), vec2(radius * 1.01, radius * 0.030)));
    d = min(d, sdTorusY(q - vec3(0.0, capY1 - 0.06, 0.0), vec2(radius * 1.31, radius * 0.054)));
    d = min(d, sdBox(q - vec3(0.0, height - 0.19, 0.0), vec3(radius * 1.50, 0.20, radius * 1.50)));

    // Four corner scrolls: a torus seen obliquely plus a small central boss.
    for (int i = 0; i < 4; i++) {
      float va = 0.785398 + float(i) * 1.570796;
      float co = cos(va);
      float si = sin(va);
      vec3 center = vec3(co * radius * 1.42, height - 0.43, si * radius * 1.42);
      vec3 qv = q - center;
      float radialPart = qv.x * co + qv.z * si;
      float tangentPart = -qv.x * si + qv.z * co;
      float volute = length(vec2(length(vec2(radialPart, qv.y)) - radius * 0.14, tangentPart)) - radius * 0.048;
      d = min(d, volute);
      d = min(d, length(qv) - radius * 0.085);
    }
  }

  return d;
}

// -----------------------------------------------------------------------------
// Architectural field
// -----------------------------------------------------------------------------

float cofferMask(vec3 p) {
  vec3 q = p - DOME_C;
  float r = length(q);
  if (r < 1.0 || p.y < SPRING + 0.15) return 0.0;

  float theta = acos(clamp(q.y / r, -1.0, 1.0));
  const float t0 = 0.34;
  const float t1 = 1.445;
  if (theta < t0 || theta > t1) return 0.0;

  float radialCell = (theta - t0) / (t1 - t0) * 5.0;
  float ring = floor(radialCell);
  float ringF = fract(radialCell);
  if (ring < 0.0 || ring > 4.0) return 0.0;

  float phi = atan(q.z, q.x);
  float angularCell = (phi / TAU + 0.5) * 28.0;
  float angularF = fract(angularCell);

  float edgeRing = min(ringF, 1.0 - ringF);
  float edgeAng = min(angularF, 1.0 - angularF);

  // The outer frame of each coffer is broad and stepped. This second, inner
  // chamfer gives the carved panels their characteristic deep shadow line.
  float frame = smoothstep(0.105, 0.135, min(edgeRing, edgeAng));
  float inner = smoothstep(0.155, 0.185, min(edgeRing, edgeAng));
  return frame * (0.80 + 0.20 * inner);
}

float nicheCavity(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;

  if (NICHE_SEMI[index] > 0.5) {
    float radius = NICHE_HALF[index];
    float springY = NICHE_SPRING[index];
    vec3 q = vec3(tangent, p.y, radial - (R_IN - 0.10));
    float body = sdCappedCylinderY(q, radius, -0.05, springY);
    float vault = length(vec3(tangent, p.y - springY, radial - (R_IN - 0.10))) - radius;
    vault = max(vault, springY - p.y);
    return min(body, vault);
  }

  float halfW = NICHE_HALF[index];
  float springY = NICHE_SPRING[index];
  float depth = index == 0 ? 2.05 : 1.55;
  float centerR = R_IN + depth * 0.5 - 0.30;

  float lower = sdBox2(vec2(tangent, p.y - springY * 0.5), vec2(halfW, springY * 0.5));
  float arch = length(vec2(tangent, p.y - springY)) - halfW;
  float opening = min(lower, arch);
  return max(opening, abs(radial - centerR) - depth * 0.5);
}

float aedicula(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;
  float halfW = NICHE_HALF[index];
  float r = R_IN - 0.52;

  if (p.y > 10.6 || radial < R_IN - 2.1) return 10.0;

  float d = 10.0;
  float columnHeight = 7.20 + (index == 0 ? 0.55 : 0.0);
  float offset = halfW + 0.46;

  for (int s = -1; s <= 1; s += 2) {
    float u = float(s) * offset;
    vec3 q = vec3(tangent - u, p.y, radial - r);
    float plinth = sdBox(q - vec3(0.0, 0.34, 0.0), vec3(0.36, 0.34, 0.28));
    float pedestal = sdBox(q - vec3(0.0, 0.82, 0.0), vec3(0.28, 0.48, 0.24));
    float shaft = sdCappedCylinderY(q, 0.185, 1.28, columnHeight * 0.79);
    float bell = sdFrustumY(q, 0.195, 0.30, columnHeight * 0.79, columnHeight * 0.90);
    float abacus = sdBox(q - vec3(0.0, columnHeight * 0.935, 0.0), vec3(0.31, 0.065, 0.28));
    d = min(d, min(plinth, min(pedestal, min(shaft, min(bell, abacus)))));
  }

  float entY0 = columnHeight * 1.0;
  float entY1 = entY0 + 0.46;
  vec3 eq = vec3(tangent, p.y, radial - r);
  d = min(d, sdBox(eq - vec3(0.0, entY0 + 0.14, 0.0), vec3(halfW + 1.04, 0.14, 0.32)));
  d = min(d, sdBox(eq - vec3(0.0, entY1 - 0.08, 0.0), vec3(halfW + 1.16, 0.10, 0.38)));

  float pedBase = entY1;
  float tri = sdTriangle2D(
    vec2(tangent, p.y - pedBase),
    vec2(-(halfW + 1.08), 0.0),
    vec2( (halfW + 1.08), 0.0),
    vec2(0.0, 1.12)
  );
  tri = max(tri, abs(radial - (r - 0.03)) - 0.18);
  d = min(d, tri);

  // a shallow tympanum behind the pediment face
  float triInner = sdTriangle2D(
    vec2(tangent, p.y - (pedBase + 0.10)),
    vec2(-(halfW + 0.82), 0.0),
    vec2( (halfW + 0.82), 0.0),
    vec2(0.0, 0.84)
  );
  triInner = max(triInner, abs(radial - (r + 0.10)) - 0.12);
  d = min(d, triInner);

  return d;
}

float sideAltars(vec3 p) {
  if (p.y < 0.05 || p.y > 2.15) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.2) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.115) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    vec3 q = vec3(tangent, p.y, r - centerR);

    float step0 = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.88, 0.08, 0.55));
    float body = sdBox(q - vec3(0.0, 0.48, 0.0), vec3(0.62, 0.38, 0.36));
    float top = sdBox(q - vec3(0.0, 0.93, 0.0), vec3(0.72, 0.07, 0.43));
    float altar = min(step0, min(body, top));
    d = min(d, altar);

    // Two slim candlesticks and a small cross.
    vec3 cq = vec3(tangent, p.y, r - centerR);
    d = min(d, sdCappedCylinderY(cq - vec3(-0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdCappedCylinderY(cq - vec3( 0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdBox(cq - vec3(0.0, 1.42, -0.18), vec3(0.045, 0.34, 0.045)));
    d = min(d, sdBox(cq - vec3(0.0, 1.56, -0.18), vec3(0.20, 0.045, 0.045)));
  }
  return d;
}

float atticRecess(vec3 p) {
  if (p.y < 13.4 || p.y > 18.7) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.1) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 0; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    float localY = p.y - 13.85;
    float shape = sdBox2(vec2(tangent, localY - 1.85), vec2(1.08, 1.85));
    float arch = length(vec2(tangent, localY - 3.70)) - 1.08;
    shape = min(shape, arch);
    float radialCut = max(R_IN - r, r - (R_IN + 0.33));
    d = min(d, max(shape, radialCut));
  }
  return d;
}

float interiorPilasters(vec3 p) {
  if (p.y < 0.25 || p.y > 20.75) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.82) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;

  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.105) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    // lower order pilaster, from the marble dado to the main cornice
    vec3 q = vec3(tangent, p.y, r - (R_IN - 0.07));
    float lower = sdBox(q - vec3(0.0, 6.15, 0.0), vec3(0.53, 5.35, 0.22));
    float base = sdBox(q - vec3(0.0, 0.58, 0.0), vec3(0.66, 0.32, 0.30));
    float cap = sdBox(q - vec3(0.0, 11.42, 0.0), vec3(0.67, 0.28, 0.28));
    d = min(d, min(lower, min(base, cap)));

    // slimmer attic pilaster above the string course
    vec3 qu = vec3(tangent, p.y, r - (R_IN - 0.035));
    if (p.y > 12.5) {
      float attic = sdBox(qu - vec3(0.0, 16.58, 0.0), vec3(0.43, 4.06, 0.17));
      float atticCap = sdBox(qu - vec3(0.0, 20.48, 0.0), vec3(0.54, 0.20, 0.23));
      d = min(d, min(attic, atticCap));
    }
  }

  return d;
}

float altar(vec3 p) {
  if (p.z < 15.5 || p.z > 20.0 || abs(p.x) > 4.0 || p.y > 3.8) return 10.0;
  float d = sdBox(p - vec3(0.0, 0.19, 18.15), vec3(3.15, 0.19, 1.55));
  d = min(d, sdBox(p - vec3(0.0, 0.77, 18.15), vec3(1.55, 0.43, 0.78)));
  d = min(d, sdBox(p - vec3(0.0, 1.42, 18.15), vec3(1.70, 0.10, 0.92)));
  d = min(d, sdBox(p - vec3(0.0, 2.05, 18.0), vec3(0.09, 0.62, 0.09)));
  d = min(d, sdBox(p - vec3(0.0, 2.28, 18.0), vec3(0.42, 0.09, 0.09)));
  d = min(d, sdCappedCylinderY(p - vec3(-2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  d = min(d, sdCappedCylinderY(p - vec3( 2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  return d;
}

float porticoStructure(vec3 p) {
  // Conservative envelope: returning a large constant just outside a tight box
  // breaks the field's lower-bound property and can let a step jump over thin
  // portico detail. Outside the box, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, 9.5, -36.9), vec3(19.0, 11.8, 10.3));
  if (env > 0.4) return env;

  float d = 100.0;

  // podium
  if (p.y < 0.3) {
    d = min(d, sdBox(p - vec3(0.0, -0.65, -34.68), vec3(17.45, 0.65, 7.18)));
    for (int i = 0; i < 7; i++) {
      float top = GROUND_Y + float(i + 1) * 0.185714;
      float front = -42.15 - float(7 - i) * 0.48;
      d = min(d, sdBox(p - vec3(0.0, (top + GROUND_Y) * 0.5, (front - 42.05) * 0.5),
                       vec3(17.55, (top - GROUND_Y) * 0.5, abs(front + 42.05) * 0.5)));
    }
  }

  // colonnade
  if (p.y > 0.0 && p.y < COL_H + 0.2) {
    for (int i = 0; i < 16; i++) {
      d = min(d, sdColumn(p, PORCH_COLUMNS[i], COL_H, 0.74));
    }
  }

  // entablature
  if (p.y > ENT_Y0 - 0.2) {
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, (PORCH_FRONT + PORCH_BACK) * 0.5),
                     vec3(PORCH_HALF_W, (ENT_Y1 - ENT_Y0) * 0.5, 6.92)));
    d = min(d, sdBox(p - vec3(0.0, 15.40, -34.66), vec3(17.62, 0.22, 7.04)));

    // Projecting architrave fascias and a heavy corona with a deep drip edge.
    d = min(d, sdBox(p - vec3(0.0, 13.20, -41.62), vec3(17.14, 0.09, 0.16)));
    d = min(d, sdBox(p - vec3(0.0, 13.66, -41.64), vec3(17.24, 0.11, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 15.12, -41.66), vec3(17.35, 0.10, 0.22)));
    d = min(d, sdBox(p - vec3(0.0, 15.35, -41.70), vec3(17.52, 0.11, 0.28)));

    // A single, watertight triangular prism forms the pediment and roof.
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    float prism = max(tri, abs(p.z + 34.65) - 6.90);
    d = min(d, prism);

    d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.02, -34.65), vec3(0.20, 0.15, 7.0)));

    // Raised raking cornices give the tympanum a true shadow line.
    const float rake = 0.25113;
    d = min(d, sdBoxRotZ(p, vec3( 8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16), -rake));
    d = min(d, sdBoxRotZ(p, vec3(-8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16),  rake));

    // Gilded wreath mounted in front of the tympanum face.
    if (p.z < -40.9 && p.z > -41.9 && abs(p.x) < 2.2 && p.y > 16.2 && p.y < 19.3) {
      float ring = length(vec2(length(vec2(p.x, p.y - 17.78)) - 1.30, p.z + 41.63)) - 0.13;
      d = min(d, ring);
    }
  }
  return d;
}

float mapScene(vec3 p) {
  // Early out against the monument envelope.
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  if (bounds > 1.0) {
    return min(p.y - GROUND_Y, bounds);
  }

  float ground = p.y - GROUND_Y;
  float d = ground;
  float radial = length(p.xz);

  // Interior floor: a solid disc just above the ancient foundation.
  if (p.y < 0.15 && radial < R_IN + 4.2) {
    d = min(d, sdCappedCylinderY(p, R_IN + 4.0, -0.55, 0.0));
  }

  // Rotunda: massive drum + shallow outer dome, hollowed by the room itself.
  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  // Cornice bands survive subtraction because they belong to the outer mass.
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.34, 20.86, 21.48));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.27, 12.02, 12.55));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.22, -1.30, 0.42));

  // The lead dome is banded by shallow masonry steps. Each collar follows the
  // real ellipsoidal profile, producing the stepped silhouette seen from the
  // piazza rather than a single smooth hemisphere.
  if (p.y > 23.0 && p.y < 41.4) {
    float y0 = 23.55;
    float step = 3.05;
    if (p.y > y0) {
      float ledgeY = y0 + floor((p.y - y0) / step) * step;
      if (ledgeY < 41.0) {
        float ledgeR = outerDomeRadius(ledgeY) + 0.10;
        outer = min(outer, sdCappedCylinderY(p, ledgeR, ledgeY - 0.06, ledgeY + 0.08));
      }
    }
  }

  // Intermediate block: the rectangular vestibule that joins porch and rotunda.
  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  // Interior void: cylinder, coffered hemisphere and the open oculus.
  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDomeRadius = R_IN + cofferMask(p) * 0.46;
  float innerDome = length(p - DOME_C) - innerDomeRadius;
  float interior = min(innerCyl, innerDome);

  float rotor = max(outer, -interior);

  // Oculus aperture.
  float oculus = sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0);
  rotor = max(rotor, -oculus);

  // The great bronze doorway, cut all the way through the thick front wall.
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    float doorway = sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25));
    rotor = max(rotor, -doorway);
  }

  // The two porch statue niches are painted in the material pass; this keeps
  // their thin arched relief from tearing the raymarched wall into speckles.

  // Seven great exedrae, four rectangular and three half-domed.
  if (p.y < 12.0 && radial > R_IN - 2.2) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.80) {
        rotor = max(rotor, -nicheCavity(p, i));
      }
    }
  }

  // Blind aedicular recesses articulate the attic storey.
  if (p.y > 13.2 && p.y < 18.9 && radial > R_IN - 0.2) {
    rotor = max(rotor, -atticRecess(p));
  }

  d = min(d, rotor);

  d = min(d, porticoStructure(p));

  // Interior order: cornice rings, aediculae, altar.
  if (p.y < 22.2 && p.y > 0.0 && radial < R_IN + 1.0) {
    d = min(d, sdTorusY(p - vec3(0.0, 11.86, 0.0), vec2(21.49, 0.28)));
    d = min(d, sdTorusY(p - vec3(0.0, 20.88, 0.0), vec2(21.53, 0.33)));
  }

  if (p.y > 0.0 && p.y < 10.5 && radial > 17.0 && radial < R_IN - 0.05) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.77) {
        d = min(d, aedicula(p, i));
      }
    }
  }

  if (p.y > 0.2 && p.y < 20.8 && radial > R_IN - 0.9 && radial < R_IN + 0.4) {
    d = min(d, interiorPilasters(p));
  }

  d = min(d, altar(p));
  if (p.y < 2.2 && radial > R_IN + 0.2) {
    d = min(d, sideAltars(p));
  }

  // The aedicular frames around the porch niches are handled in the material
  // pass together with the painted recess.

  // Door surround and the two monumental bronze leaves, opened inward.
  if (p.z > -28.5 && p.z < -25.4 && p.y < 8.1 && abs(p.x) < 3.4) {
    d = min(d, sdBox(p - vec3(-DOOR_HW - 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3( DOOR_HW + 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 7.58, -27.72), vec3(DOOR_HW + 0.26, 0.16, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 0.09, -26.4), vec3(DOOR_HW, 0.09, 1.3)));

    const float openLeft = 1.22173;
    const float openRight = 1.91986;
    float leftLeaf = sdBoxRotY(
      p,
      vec3(-1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openLeft
    );
    float rightLeaf = sdBoxRotY(
      p,
      vec3(1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openRight
    );
    d = min(d, min(leftLeaf, rightLeaf));
  }

  return d * 0.88;
}

// -----------------------------------------------------------------------------
// Shadow field
// -----------------------------------------------------------------------------

// Shadow rays use a simplified, watertight massing of the monument. Evaluating
// the highly detailed ornamental field here was both expensive and fragile:
// thin flutes, cornices and capitals could cause divergent penumbrae. The
// primary rays still use the full field.
float mapShadow(vec3 p) {
  float ground = p.y - GROUND_Y;
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  if (bounds > 0.8) {
    return min(ground, bounds);
  }

  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDome = length(p - DOME_C) - R_IN;
  float interior = min(innerCyl, innerDome);
  float building = max(outer, -interior);

  building = max(building, -sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0));
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    building = max(building, -sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25)));
  }

  float d = min(ground, building);

  if (p.z < -26.4 && p.z > -47.0 && abs(p.x) < 19.0 && p.y < 21.5) {
    // Portico podium and the massive entablature/gable.
    d = min(d, sdBox(p - vec3(0.0, GROUND_Y + 0.65, -34.7), vec3(17.45, 0.65, 7.2)));
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, -34.65),
                     vec3(16.9, (ENT_Y1 - ENT_Y0) * 0.5, 6.9)));
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    d = min(d, max(tri, abs(p.z + 34.65) - 6.9));

    // Unfluted columns for clean, stable column shadows. The capitals and bases
    // are represented by slightly wider coaxial cylinders.
    if (p.y < COL_H + 1.0) {
      for (int i = 0; i < 16; i++) {
        vec3 q = p;
        q.x -= PORCH_COLUMNS[i].x;
        q.z -= PORCH_COLUMNS[i].y;
        float shaft = sdCappedCylinderY(q, 0.78, 0.0, COL_H);
        float capital = sdCappedCylinderY(q, 1.10, COL_H - 1.15, COL_H);
        float base = sdCappedCylinderY(q, 1.02, 0.0, 1.0);
        d = min(d, min(shaft, min(capital, base)));
      }
    }
  }

  return d * 0.88;
}

// -----------------------------------------------------------------------------
// Space, atmosphere, materials
// -----------------------------------------------------------------------------

vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.52));

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 12.0) * 0.11;
  col += uSunColor * pow(sunAmount, 380.0) * 1.7;

  // Faint high cirrus, kept subordinate to the architecture.
  if (rd.y > 0.02) {
    vec2 skyUv = rd.xz / (rd.y + 0.24);
    float cloud = fbm(vec3(skyUv * 1.6, 2.7), 4);
    cloud = smoothstep(0.58, 0.78, cloud) * smoothstep(0.02, 0.22, rd.y);
    col = mix(col, vec3(0.62, 0.64, 0.64) + uSunColor * 0.07, cloud * 0.28);
  }
  return col;
}

float cofferPanel(vec3 p) {
  return cofferMask(p);
}

vec3 floorMarble(vec3 p) {
  vec2 q = p.xz;
  float r = length(q);
  float angle = atan(q.y, q.x);
  float a01 = angle / TAU + 0.5;

  vec3 cream = vec3(0.435, 0.365, 0.275);
  vec3 creamLight = vec3(0.575, 0.490, 0.375);
  vec3 color = cream;

  float ringA = abs(r - 3.25);
  float ringB = abs(r - 7.65);
  float ringC = abs(r - 12.75);
  float ringD = abs(r - 18.15);
  float rings = min(min(ringA, ringB), min(ringC, ringD));

  color = mix(color, creamLight, 0.22);

  float sector = floor(a01 * 16.0);
  float band = floor(r / 4.1);
  float h = hash12(vec2(floor(sector * 0.5), band));

  vec3 panelColor = cream;
  if (h > 0.92) panelColor = vec3(0.195, 0.055, 0.043);
  else if (h > 0.83) panelColor = vec3(0.058, 0.088, 0.064);
  else if (h > 0.77) panelColor = vec3(0.320, 0.205, 0.070);
  else if (h > 0.72) panelColor = mix(cream, vec3(0.25, 0.20, 0.195), 0.60);

  float sectorEdge = abs(fract(a01 * 16.0) - 0.5) * 2.0;
  float panel = 1.0 - smoothstep(0.78, 0.93, sectorEdge);
  color = mix(color, panelColor, panel * 0.80);

  // concentric bands of red and green porphyry
  color = mix(color, vec3(0.20, 0.095, 0.080), smoothstep(0.15, 0.0, abs(r - 4.95)) * 0.86);
  color = mix(color, vec3(0.46, 0.39, 0.28), smoothstep(0.075, 0.0, abs(r - 5.27)) * 0.8);
  color = mix(color, vec3(0.075, 0.115, 0.085), smoothstep(0.11, 0.0, abs(r - 11.2)) * 0.8);
  color = mix(color, vec3(0.50, 0.42, 0.31), smoothstep(0.085, 0.0, abs(r - 11.56)) * 0.74);
  color = mix(color, vec3(0.18, 0.125, 0.095), smoothstep(0.11, 0.0, abs(r - 17.35)) * 0.72);
  color = mix(color, vec3(0.46, 0.38, 0.28), smoothstep(0.09, 0.0, abs(r - 17.68)) * 0.6);

  // central porphyry rosette and giallo eye
  color = mix(color, vec3(0.180, 0.056, 0.045), smoothstep(3.05, 2.90, r) * 0.9);
  float rosette = smoothstep(0.10, 0.0, abs(r - 1.55));
  color = mix(color, vec3(0.34, 0.225, 0.080), rosette * 0.8);
  float innerEye = smoothstep(0.42, 0.25, r);
  color = mix(color, vec3(0.16, 0.048, 0.040), innerEye * 0.55);

  // grout and radial seams
  float grout = 1.0 - smoothstep(0.015, 0.050, rings);
  color *= 1.0 - grout * 0.42;
  color *= 1.0 - smoothstep(0.90, 0.985, sectorEdge) * 0.34;
  float goldThread = smoothstep(0.035, 0.0, abs(r - 5.48)) + smoothstep(0.035, 0.0, abs(r - 11.80));
  color = mix(color, vec3(0.40, 0.28, 0.12), min(goldThread, 1.0) * 0.5);

  float veins = fbm(vec3(q * 2.0, 1.0), 3);
  color = mix(color, color * 0.78 + vec3(0.055), smoothstep(0.54, 0.74, veins) * 0.36);
  color *= 0.92;
  return color;
}

vec3 wallMarble(vec3 p) {
  float y = p.y;
  float r = length(p.xz);
  float a = atan(p.z, p.x) / TAU + 0.5;
  float sectors = 28.0;
  float cell = floor(a * sectors);
  float edgeA = abs(fract(a * sectors) - 0.5) * 2.0;

  vec3 cream = vec3(0.520, 0.445, 0.335);
  vec3 warm = vec3(0.610, 0.505, 0.365);
  vec3 color = cream;

  if (y < 0.32) {
    color = vec3(0.155, 0.125, 0.105);
  } else if (y < 1.45) {
    color = mix(vec3(0.245, 0.205, 0.170), vec3(0.39, 0.32, 0.25), fbm(p * 1.7, 3));
    float grain = smoothstep(0.64, 0.80, fbm(p * 4.0 + 2.0, 2));
    color = mix(color, vec3(0.50, 0.41, 0.30), grain * 0.28);
  } else if (y < 11.9) {
    float row = floor((y - 1.45) / 2.70);
    float pair = floor(cell * 0.5);
    float h = hash12(vec2(pair, row));
    vec3 panel = cream;
    if (h > 0.84) panel = vec3(0.195, 0.058, 0.045);
    else if (h > 0.72) panel = vec3(0.060, 0.094, 0.070);
    else if (h > 0.63) panel = vec3(0.345, 0.222, 0.076);
    else panel = mix(cream, vec3(0.27, 0.23, 0.22), 0.35);

    // Exedra interiors have a quieter, slightly warmer marble.
    if (r > R_IN + 0.22) {
      float nicheH = hash12(vec2(floor(a * 14.0), 11.0));
      panel = mix(vec3(0.33, 0.275, 0.215), panel, 0.38);
      if (nicheH > 0.72) panel = mix(panel, vec3(0.18, 0.06, 0.05), 0.4);
    }

    float rowEdge = abs(fract((y - 1.45) / 2.70) - 0.5) * 2.0;
    float panelMask = (1.0 - smoothstep(0.70, 0.88, edgeA)) * (1.0 - smoothstep(0.77, 0.92, rowEdge));
    color = mix(warm, panel, panelMask * 0.94);

    // pale stone frame, then a fine dark reveal
    float frame = max(smoothstep(0.72, 0.90, edgeA), smoothstep(0.80, 0.92, rowEdge));
    color = mix(color, vec3(0.56, 0.49, 0.39), frame * 0.58);
    float seam = max(smoothstep(0.975, 1.0, edgeA), smoothstep(0.965, 1.0, rowEdge));
    color *= 1.0 - seam * 0.34;

    // book-matched veins
    float vein = smoothstep(0.55, 0.74, fbm(p * vec3(2.7, 1.1, 2.7) + vec3(pair * 1.3, 0.0, 0.0), 3));
    color = mix(color, color * 1.22 + vec3(0.045, 0.035, 0.025), vein * 0.26);

    // gilded string courses
    float goldLine = smoothstep(0.052, 0.0, abs(y - 3.05)) +
                     smoothstep(0.052, 0.0, abs(y - 8.30)) +
                     smoothstep(0.065, 0.0, abs(y - 11.28));
    color = mix(color, vec3(0.39, 0.255, 0.095), min(goldLine, 1.0) * 0.72);
    color = mix(color, vec3(0.22, 0.17, 0.13), smoothstep(0.05, 0.0, abs(y - 1.48)) * 0.55);
  } else {
    // attic: cream stucco with framed blind panels
    color = mix(vec3(0.50, 0.445, 0.355), vec3(0.61, 0.54, 0.435), fbm(p * 1.2, 3));
    float edge = smoothstep(0.84, 0.94, edgeA);
    float band = smoothstep(0.085, 0.0, abs(y - 13.15)) + smoothstep(0.10, 0.0, abs(y - 19.95));
    color = mix(color, vec3(0.43, 0.37, 0.285), edge * 0.4 + min(band, 1.0) * 0.38);

    // deep blind windows at the seven principal axes
    if (y > 13.35 && y < 18.42 && r > R_IN + 0.035) {
      float recessNoise = fbm(p * 2.1, 3);
      color = mix(vec3(0.20, 0.175, 0.145), vec3(0.30, 0.25, 0.20), recessNoise);
      float windowEdge = smoothstep(0.07, 0.0, abs(r - (R_IN + 0.36)));
      color = mix(color, vec3(0.48, 0.40, 0.30), windowEdge * 0.26);
    }
  }

  color = mix(color, color * 0.70 + vec3(0.045), smoothstep(0.55, 0.78, fbm(p * 2.4, 3)) * 0.35);
  return color;
}

vec3 brickColor(vec3 p) {
  float angle = atan(p.z, p.x);
  float u = angle * WALL_OUT;
  float v = p.y;
  float rowH = 0.38;
  float colW = 0.76;
  float row = floor(v / rowH);
  float uu = u / colW + mod(row, 2.0) * 0.5;
  vec2 brickCoord = vec2(uu, v / rowH);
  vec2 f = fract(brickCoord);
  // At grazing angles the courses collapse to a few pixels; fade the joint and
  // per-brick contrast instead of letting them sparkle.
  vec2 brickFw = fwidth(brickCoord);
  float brickAA = 1.0 - smoothstep(0.25, 0.60, max(brickFw.x, brickFw.y));
  float mortar = 1.0 - smoothstep(0.025, 0.075, min(f.x, f.y) * 1.8);
  mortar *= brickAA;
  float h = mix(0.5, hash12(vec2(floor(uu), row)), brickAA);
  vec3 brick = mix(vec3(0.30, 0.205, 0.135), vec3(0.46, 0.325, 0.215), h);

  // Much of the antique facing has weathered to a continuous, warm patina.
  vec3 plaster = mix(vec3(0.34, 0.26, 0.19), vec3(0.50, 0.40, 0.29), fbm(p * 0.8, 4));
  brick = mix(plaster, brick, 0.35 + 0.25 * smoothstep(0.45, 0.7, fbm(p * 0.34 + 8.0, 3)));
  brick = mix(brick, vec3(0.56, 0.47, 0.35), mortar * 0.32);

  // Faint broad courses and shallow blind arcading.
  float course = 1.0 - smoothstep(0.02, 0.07, abs(fract(v / 2.9) - 0.5));
  brick *= 1.0 - course * 0.05 * brickAA;

  float archAngle = abs(fract((angle / TAU + 0.5) * 8.0) - 0.5) * 2.0;
  float arch = smoothstep(0.08, 0.0, abs(v - (10.2 - archAngle * 7.2)));
  brick *= 1.0 - smoothstep(0.0, 0.12, arch) * 0.04 * brickAA;

  // Vertical rain streaks.
  float streak = smoothstep(0.54, 0.76, fbm(vec3(angle * 9.0, v * 0.12, 0.0), 4));
  brick *= 1.0 - streak * 0.14;
  return brick;
}

float sideAltarMaterial(vec3 p) {
  if (p.y < 0.08 || p.y > 1.95) return 0.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.1) return 0.0;
  float a = atan(p.x, p.z);
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;
    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    if (abs(tangent) < 0.80 && abs(r - centerR) < 0.50) {
      bool gold = (abs(tangent) < 0.045 && p.y > 1.05 && p.y < 1.80) ||
                  (abs(tangent) < 0.25 && abs(p.y - 1.56) < 0.06) ||
                  (abs(abs(tangent) - 0.46) < 0.055 && p.y > 0.98 && p.y < 1.42);
      return gold ? 2.0 : 1.0;
    }
  }
  return 0.0;
}

vec3 leadColor(vec3 p) {
  float angle = atan(p.z, p.x) / TAU + 0.5;
  float seams = smoothstep(0.475, 0.5, abs(fract(angle * 28.0) - 0.5));
  float patina = fbm(vec3(p.xz * 0.23, p.y * 0.14), 4);
  vec3 lead = mix(vec3(0.145, 0.155, 0.145), vec3(0.29, 0.30, 0.27), patina);
  lead = mix(lead, vec3(0.12, 0.14, 0.13), seams * 0.42);
  lead = mix(lead, vec3(0.25, 0.25, 0.22), smoothstep(0.6, 0.8, fbm(p * 0.55 + 5.0, 3)) * 0.25);
  return lead;
}

vec3 stoneColor(vec3 p) {
  float n = fbm(vec3(p.xz * 1.4, p.y * 0.8), 4);
  vec3 c = mix(vec3(0.455, 0.425, 0.365), vec3(0.65, 0.595, 0.505), n);
  c *= 0.92 + 0.12 * fbm(p * 6.0, 2);

  // Travertine bedding and the small solution pits characteristic of the stone.
  float bedding = 0.5 + 0.5 * sin(p.y * 11.0 + fbm(p * 1.2, 2) * 3.6);
  c *= 0.95 + bedding * 0.06;
  float pore = smoothstep(0.77, 0.89, vnoise(p * 42.0 + 7.0));
  c = mix(c, c * 0.42 + vec3(0.015), pore * 0.32);

  float blocks = 1.0 - smoothstep(0.02, 0.07, abs(fract(p.y / 0.92) - 0.5));
  c *= 1.0 - blocks * 0.08;
  return c;
}

vec3 graniteColor(vec3 p) {
  float broad = fbm(p * 4.0, 3);
  float grain = fbm(p * 25.0, 3);
  float crystals = fbm(p * 58.0, 2);
  float sparkle = hash12(floor(p.xz * 90.0 + p.y * 37.0));
  vec3 c = mix(vec3(0.155, 0.155, 0.150), vec3(0.285, 0.280, 0.267), broad * 0.65 + 0.2);
  c = mix(c, vec3(0.105, 0.108, 0.106), smoothstep(0.54, 0.78, grain) * 0.46);
  c += vec3(0.10, 0.094, 0.078) * smoothstep(0.68, 0.93, crystals) * 0.58;
  c += vec3(0.12, 0.115, 0.10) * smoothstep(0.92, 0.985, sparkle) * 0.5;
  float weathered = smoothstep(0.56, 0.82, fbm(vec3(p.x * 1.7, p.y * 0.18, p.z * 1.7), 4));
  c = mix(c, c * 0.68, weathered * 0.24);
  return c;
}

vec3 plasterColor(vec3 p) {
  float n = fbm(p * 1.1, 4);
  vec3 c = mix(vec3(0.55, 0.51, 0.43), vec3(0.71, 0.66, 0.55), n);
  c *= 1.0 - smoothstep(0.56, 0.82, fbm(p * 0.42 + 3.0, 3)) * 0.15;
  return c;
}

bool porchColumnAt(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.z > -26.8 || p.z < -42.2 || p.y > 14.4 || p.y < 0.0) return false;
  float best = 1e5;
  for (int i = 0; i < 16; i++) {
    float d = length(p.xz - PORCH_COLUMNS[i]);
    if (d < best) {
      best = d;
      center = PORCH_COLUMNS[i];
    }
  }
  return best < 1.18;
}

bool nearPorchColumn(vec3 p) {
  vec2 center;
  return porchColumnAt(p, center);
}

bool nearAedicula(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.25 || p.y > 10.7 || r < R_IN - 1.35 || r > R_IN - 0.02) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 7; i++) {
    float d = abs(atan(sin(a - NICHE_ANGLE[i]), cos(a - NICHE_ANGLE[i])));
    if (d < (NICHE_HALF[i] + 1.5) / R_IN) return true;
  }
  return false;
}

bool nearInteriorPilaster(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.2 || p.y > 20.8 || r < R_IN - 0.72 || r > R_IN - 0.025) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float d = abs(atan(sin(a - ang), cos(a - ang)));
    if (d < 0.062) return true;
  }
  return false;
}

bool insideInterior(vec3 p, vec3 n) {
  float r = length(p.xz);
  if (p.y < 0.30 && n.y > 0.55 && r < R_IN + 4.2) return true;
  if (p.y < 12.2 && r < R_IN + 4.45) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    if (nRadial < 0.28) return true;
  }
  if (p.y >= 12.2 && p.y < DOME_APEX + 0.7 && r < R_IN + 0.8) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    // The dome cap turns almost vertical in normal; do not mistake the outer
    // lead roof for the inward-facing plaster of the interior.
    if (nRadial < -0.04 || n.y < -0.14) return true;
  }
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.74;
  metalness = 0.0;

  // The cobbled piazza.
  if (p.y < GROUND_Y + 0.10) {
    const float tile = 0.38;
    const float c = 0.966;
    const float s = 0.259;
    vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
    vec2 cell = floor(paved / tile);
    float h = hash12(cell);
    float wear = hash12(cell + 17.4);
    vec3 stone = mix(vec3(0.125, 0.129, 0.130), vec3(0.245, 0.238, 0.224), h);
    stone = mix(stone, stone * 1.10 + vec3(0.024, 0.020, 0.012), wear * 0.30);
    float jx = smoothstep(0.052, 0.14, fract(paved.x / tile));
    float jz = smoothstep(0.052, 0.14, fract(paved.y / tile));
    float joint = jx * jz;
    stone = mix(stone * 0.46, stone, joint);
    stone *= 0.84 + 0.16 * fbm(p * 1.8, 3);
    stone = mix(stone, vec3(0.25, 0.242, 0.224), smoothstep(0.62, 0.86, fbm(p * 0.42, 4)) * 0.18);
    stone *= 0.91 + 0.13 * fbm(p * 0.22 + 5.0, 3);
    float damp = smoothstep(0.67, 0.83, fbm(p * 0.35 + 8.0, 3));
    stone = mix(stone, stone * 0.70 + vec3(0.012, 0.014, 0.012), damp * 0.24);
    albedo = stone;
    // Foot-polished and slightly damp setts throw a weak, broken highlight.
    float polish = smoothstep(0.40, 0.78, fbm(p * 0.55 + 11.0, 3));
    roughness = mix(0.95, 0.46, max(damp * 0.55, polish * 0.22));
    return;
  }

  // Marble pavement of the rotunda and porch.
  if (p.y < 0.12 && n.y > 0.45) {
    if (r < R_IN + 0.4) {
      albedo = floorMarble(p);
      interior = true;
      roughness = 0.27;
      return;
    }
    if (p.z < PORCH_BACK && p.z > PORCH_FRONT - 4.7) {
      vec2 cell = floor(vec2(p.x / 1.55, p.z / 1.18));
      float h = hash12(cell);
      albedo = mix(vec3(0.34, 0.30, 0.24), vec3(0.52, 0.45, 0.35), h);
      albedo *= 0.83 + 0.17 * fbm(p * 2.2, 2);
      roughness = 0.55;
      return;
    }
  }

  // Bronze door surround. Only the frame and leaf faces are metal; the
  // plastered wall around the opening stays stone.
  bool inDoorVolume = p.z > -28.5 && p.z < -25.2 && p.y < 8.1 && abs(p.x) < 2.68;
  bool isDoorFrontWall = p.z < -27.95 && n.z < -0.35;
  if (inDoorVolume && !isDoorFrontWall) {
    float leafDepth = smoothstep(-26.9, -26.2, p.z);
    albedo = mix(vec3(0.095, 0.080, 0.055), vec3(0.155, 0.130, 0.086), leafDepth);
    float panelLine = smoothstep(0.025, 0.0, abs(fract((p.y - 0.6) / 1.8) - 0.5));
    albedo *= 1.0 - panelLine * 0.24;
    float patina = fbm(p * 4.0, 3);
    albedo = mix(albedo, vec3(0.10, 0.135, 0.105), smoothstep(0.60, 0.82, patina) * 0.30);
    roughness = 0.48;
    metalness = 0.48;
    return;
  }

  // The porch-pavement, steps, columns and attic.
  if (p.z < -27.0 && p.z > -46.2 && abs(p.x) < 18.8 && p.y < 20.15) {
    vec2 porchCenter;
    if (porchColumnAt(p, porchCenter)) {
      float colAngle = atan(p.z - porchCenter.y, p.x - porchCenter.x);
      if (p.y > 11.35) {
        // The Corinthian capital: pale marble with leaves cut by deep shadows.
        albedo = mix(vec3(0.47, 0.455, 0.42), vec3(0.66, 0.63, 0.565), fbm(p * 3.2, 3));
        float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
        float relief = acanthusField(colAngle, capT);
        float groove = clamp(1.0 - relief, 0.0, 1.0);
        albedo *= 1.0 - groove * 0.46;
        albedo = mix(albedo, vec3(0.335, 0.285, 0.195), groove * smoothstep(0.10, 0.82, capT) * 0.38);
        float veins = pow(max(0.0, sin(colAngle * 64.0 + capT * 18.0)), 5.0);
        albedo = mix(albedo, albedo * 1.12 + vec3(0.035), veins * 0.18);
        float veining = fbm(vec3(colAngle * 3.2, p.y * 7.5, 4.0), 3);
        albedo = mix(albedo, albedo * 0.82 + vec3(0.035), smoothstep(0.55, 0.78, veining) * 0.25);
        if (p.y > 12.72) {
          // abacus, slightly darker under the entablature
          albedo = mix(vec3(0.48, 0.455, 0.405), vec3(0.66, 0.62, 0.54), fbm(p * 2.5, 3));
          albedo *= 0.94;
        }
        roughness = 0.54;
      } else if (p.y < 0.98) {
        albedo = mix(vec3(0.44, 0.425, 0.39), vec3(0.61, 0.58, 0.51), fbm(p * 3.0, 3));
        albedo *= 0.90 + 0.12 * fbm(p * 5.0, 2);
        roughness = 0.58;
      } else {
        albedo = graniteColor(p);
        float flutePhase = colAngle * 24.0;
        float flute = 0.5 + 0.5 * cos(flutePhase);
        // Each flute is only a few pixels wide near the silhouette; fade the
        // carved profile there instead of letting it break into moire.
        float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(flutePhase));
        albedo *= mix(0.90 + 0.10 * flute, 0.66 + 0.34 * flute, fluteAA);
        albedo = mix(albedo, albedo * 1.16 + vec3(0.045),
                     smoothstep(0.68, 1.0, flute) * 0.28 * fluteAA);
        // Long rain-washed grime following the vertical shafts.
        float streak = smoothstep(0.48, 0.78, fbm(vec3(p.x * 3.5, p.y * 0.22, p.z * 3.5), 4));
        albedo = mix(albedo, albedo * 0.62, streak * 0.22);
        roughness = 0.46;
      }
      return;
    }

    // Entablature: architrave, inscribed frieze and dentiled cornice.
    bool facadeFace = p.z > -42.05 && p.z < -41.30 && p.y > ENT_Y0 - 0.2 && p.y < ENT_Y1 + 0.32 && abs(p.x) < 17.6;
    if (facadeFace) {
      vec3 stone = stoneColor(p);
      if (p.y < 13.68) {
        albedo = stone * 0.92;
        float fascia = smoothstep(0.035, 0.0, abs(p.y - 13.25)) + smoothstep(0.035, 0.0, abs(p.y - 13.52));
        albedo = mix(albedo, stone * 0.68, min(fascia, 1.0) * 0.7);
      } else if (p.y < 14.98) {
        vec2 uv = vec2(1.0 - (p.x + 16.7) / 33.4, (p.y - 13.62) / 1.38);
        vec4 ink = texture(uInscription, uv);
        albedo = mix(stone * 1.08, vec3(0.035, 0.027, 0.018), ink.a * 0.98);
        float friezeEdge = smoothstep(0.05, 0.0, abs(p.y - 14.95));
        albedo *= 1.0 - friezeEdge * 0.15;
      } else {
        float dentil = smoothstep(0.12, 0.24, abs(fract(p.x / 0.46) - 0.5) * 2.0);
        albedo = mix(stone * 0.56, stone * 1.02, dentil * 0.62);
        albedo = mix(albedo, stone * 0.9, smoothstep(0.12, 0.0, abs(p.y - 15.32)) * 0.5);
      }
      roughness = 0.72;
      return;
    }

    // The shadowed coffers under the porch roof, done in material only.
    if (n.y < -0.4 && p.y < ENT_Y0 + 0.4 && p.y > ENT_Y0 - 0.4) {
      vec2 grid = fract(vec2(p.x / 3.15, p.z / 2.95));
      float coffer = smoothstep(0.035, 0.17, min(grid.x, min(1.0 - grid.x, min(grid.y, 1.0 - grid.y))));
      albedo = mix(vec3(0.235, 0.195, 0.145), vec3(0.40, 0.34, 0.255), coffer);
      roughness = 0.8;
      return;
    }

    // Gilded wreath in the pediment.
    if (p.z < -41.35 && p.y > 16.15 && p.y < 19.35) {
      float ringD = abs(length(vec2(p.x, p.y - 17.78)) - 1.30);
      float tubeD = length(vec2(ringD, p.z + 41.66));
      if (tubeD < 0.26) {
        albedo = vec3(0.30, 0.255, 0.13);
        metalness = 0.72;
        roughness = 0.38;
        return;
      }
    }

    // Porch roof is warm terracotta with shallow pantile ribs.
    if (n.y > 0.35 && p.y > ENT_Y1 + 0.22 && p.z > -41.3) {
      float ribs = 0.5 + 0.5 * cos(p.x * 6.4 + p.z * 0.15);
      float courses = smoothstep(0.82, 1.0, fract((p.y + p.z * 0.251) / 1.1));
      albedo = mix(vec3(0.255, 0.135, 0.080), vec3(0.43, 0.255, 0.140), fbm(p * 1.9, 3));
      albedo *= 0.90 + 0.10 * ribs;
      albedo *= 1.0 - courses * 0.10;
      roughness = 0.86;
      return;
    }

    // The tympanum is painted as a shallow, shadowed recess in the solid gable.
    if (p.z < -41.1 && p.y > ENT_Y1 + 0.35) {
      float innerTri = sdTriangle2D(
        vec2(p.x, p.y - (ENT_Y1 + 0.58)),
        vec2(-14.95, 0.0),
        vec2( 14.95, 0.0),
        vec2(0.0, 3.15)
      );
      // The painted tympanum is a frontal plane. The underside of the
      // projecting raking cornice passes through the same screen region but is
      // real stone, so keep downward-facing surfaces out of the dark recess.
      if (innerTri < 0.0 && abs(n.y) < 0.35) {
        albedo = mix(vec3(0.225, 0.195, 0.155), vec3(0.33, 0.28, 0.215), fbm(p * 1.7, 3));
        roughness = 0.84;
      } else {
        albedo = stoneColor(p) * 1.03;
        roughness = 0.6;
      }
      return;
    }

    if (p.y < 0.2) {
      // Treads catch the light; risers and the stylobate face sit in shade.
      albedo = stoneColor(p) * (n.y < 0.4 ? 0.68 : 0.94);
      albedo *= 0.92 + 0.14 * fbm(vec3(p.x * 2.2, p.y * 1.5, p.z * 2.2) + 2.0, 3);
      float riserGrain = smoothstep(0.55, 0.8, fbm(p * 6.0, 3));
      albedo *= 1.0 - riserGrain * 0.10;
      roughness = 0.78;
      return;
    }

    // The two porch statue niches are painted into the flat wall. Their real
    // recess is only a few centimetres deep and previously tore into speckles;
    // a shallow painted arch keeps the detail without the raymarch noise.
    float nicheU = abs(p.x) - 9.25;
    if (abs(nicheU) < 1.55 && p.y > 0.95 && p.y < 6.15) {
      float nicheOpen = min(
        sdBox2(vec2(nicheU, p.y - 3.15), vec2(1.08, 1.80)),
        length(vec2(nicheU, p.y - 4.95)) - 1.08
      );
      float nicheFrame = min(
        sdBox2(vec2(nicheU, p.y - 3.05), vec2(1.32, 1.92)),
        length(vec2(nicheU, p.y - 4.75)) - 1.32
      );
      if (nicheOpen < 0.0) {
        albedo = stoneColor(p) * 0.50;
        roughness = 0.82;
        return;
      }
      if (nicheFrame < 0.0) {
        albedo = stoneColor(p) * 1.06 + vec3(0.015);
        roughness = 0.70;
        return;
      }
    }

    // The vestibule wall is built from large, irregular travertine ashlar.
    if (p.z < -27.55 && p.z > -29.0 && p.y < 12.8 && abs(p.x) < 16.6) {
      float row = floor(p.y / 0.86);
      float u = (p.x + p.z * 0.24) / 1.7 + 0.5 * mod(row, 2.0);
      vec2 blockCoord = vec2(u, p.y / 0.86);
      vec2 block = fract(blockCoord);
      // Fade the joints and per-block tint as the courses compress towards the
      // grazing edge; otherwise the periodic grid turns into dark speckles.
      vec2 blockFootprint = fwidth(blockCoord);
      float blockAA = 1.0 - smoothstep(0.22, 0.55, max(blockFootprint.x, blockFootprint.y));
      float seam = max(smoothstep(0.90, 0.985, block.x), smoothstep(0.92, 0.99, block.y));
      seam *= blockAA;
      float h = mix(0.5, hash12(vec2(floor(u), row)), blockAA);
      vec3 blockStone = stoneColor(p) * (0.91 + 0.11 * h);
      blockStone = mix(blockStone, blockStone * 0.74, seam * 0.45);
      albedo = blockStone;
      roughness = 0.76;
      return;
    }

    albedo = stoneColor(p);
    roughness = 0.68;
    return;
  }

  // Small chapel altars tucked into the six side exedrae.
  float sideAltar = sideAltarMaterial(p);
  if (sideAltar > 0.5) {
    interior = true;
    if (sideAltar > 1.5) {
      albedo = vec3(0.54, 0.37, 0.12);
      metalness = 0.80;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.55, 0.51, 0.43), vec3(0.72, 0.66, 0.55), fbm(p * 2.4, 3));
      roughness = 0.36;
    }
    return;
  }

  // The altar is a later, pale marble insertion.
  if (p.z > 15.5 && p.z < 20.2 && abs(p.x) < 4.1 && p.y < 3.9) {
    interior = true;
    bool gold = (abs(p.x) < 0.5 && p.y > 1.35 && p.y < 2.8) ||
                (abs(p.x - 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8) ||
                (abs(p.x + 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8);
    if (gold) {
      albedo = vec3(0.53, 0.35, 0.12);
      metalness = 0.85;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.60, 0.56, 0.49), vec3(0.78, 0.72, 0.61), fbm(p * 2.2, 3));
      roughness = 0.34;
    }
    return;
  }

  // The giant pilasters that divide the wall into seven bays.
  if (nearInteriorPilaster(p)) {
    interior = true;
    float warmth = smoothstep(0.4, 11.8, p.y) * (1.0 - smoothstep(12.2, 13.0, p.y));
    albedo = mix(
      mix(vec3(0.51, 0.46, 0.38), vec3(0.63, 0.56, 0.46), fbm(p * 2.1, 3)),
      GIALLO * 0.95,
      warmth * 0.30
    );
    float edge = smoothstep(0.70, 0.86, fbm(vec3(p.xz * 2.8, p.y * 0.4), 3));
    albedo = mix(albedo, albedo * 0.76, edge * 0.3);
    if (p.y < 1.0 || (p.y > 11.0 && p.y < 11.8) || p.y > 20.2) {
      albedo = mix(GIALLO * 0.90, vec3(0.52, 0.41, 0.24), fbm(p * 3.0, 2));
    }
    roughness = 0.38;
    return;
  }

  // Aedicular colonnettes and their pediments: giallo shafts under pale stone.
  if (nearAedicula(p)) {
    interior = true;
    float r = length(p.xz);
    if (p.y < 6.55) {
      albedo = GIALLO * 1.10 + vec3(0.06, 0.035, 0.012);
      float flute = 0.5 + 0.5 * cos(atan(p.z, p.x) * 44.0);
      albedo *= 0.80 + 0.20 * flute;
      albedo = mix(albedo, albedo * 0.68, smoothstep(0.55, 0.78, fbm(p * 3.4, 3)) * 0.4);
      if (p.y > 5.75) albedo = mix(albedo, vec3(0.48, 0.40, 0.27), smoothstep(5.75, 6.4, p.y));
      roughness = 0.35;
    } else {
      albedo = mix(vec3(0.52, 0.46, 0.36), vec3(0.66, 0.58, 0.45), fbm(p * 2.0, 3));
      float gilded = smoothstep(0.14, 0.0, abs(p.y - 6.9)) + smoothstep(0.12, 0.0, abs(p.y - 7.85));
      albedo = mix(albedo, GIALLO * 0.95, min(gilded, 1.0) * 0.55);
      roughness = 0.4;
    }
    return;
  }

  if (insideInterior(p, n)) {
    interior = true;
    if (p.y < 0.16) {
      albedo = floorMarble(p);
      roughness = 0.3;
      return;
    }

    // strong cornice rings
    if ((abs(p.y - 11.86) < 0.38 || abs(p.y - 20.88) < 0.42) && r > R_IN - 0.8) {
      albedo = stoneColor(p) * 1.05;
      roughness = 0.55;
      return;
    }

    // The golden conch of the principal apse.
    float apseAngle = atan(p.x, p.z);
    if (p.y > 5.9 && p.y < 12.2 && r > R_IN + 0.38 && abs(apseAngle) < 0.28) {
      float ribs = 0.5 + 0.5 * cos(apseAngle * 72.0 + sin(p.y * 0.8) * 0.7);
      float motes = hash12(floor(vec2(apseAngle * 110.0, p.y * 22.0)));
      vec3 gold = mix(vec3(0.25, 0.16, 0.055), vec3(0.53, 0.375, 0.145), ribs * 0.48);
      gold = mix(gold, vec3(0.64, 0.48, 0.21), smoothstep(0.86, 0.98, motes) * 0.28);
      gold *= 0.86 + 0.14 * smoothstep(6.0, 11.0, p.y);
      albedo = gold;
      roughness = 0.44;
      metalness = 0.20;
      return;
    }

    if (p.y < 21.5) {
      albedo = wallMarble(p);
      roughness = 0.34;
      return;
    }

    // the coffered shell
    vec3 q = p - DOME_C;
    float theta = acos(clamp(q.y / max(length(q), 0.001), -1.0, 1.0));
    float deep = cofferPanel(p);
    albedo = plasterColor(p);
    albedo *= 0.84 + 0.16 * deep;
    if (deep < 0.35) {
      albedo = mix(albedo, vec3(0.43, 0.39, 0.32), 0.28);
    }
    roughness = 0.67;
    return;
  }

  // Exterior rotunda.
  if (p.y > SPRING + 0.35) {
    albedo = leadColor(p);
    roughness = 0.9;
    metalness = 0.0;
    return;
  }

  // Stone cornices and socle interrupt the brick drum.
  if (p.y < 0.72 || abs(p.y - 12.28) < 0.40 || abs(p.y - 21.16) < 0.50) {
    albedo = stoneColor(p) * 0.96;
    roughness = 0.74;
    return;
  }

  albedo = brickColor(p);
  roughness = 0.9;
}

// -----------------------------------------------------------------------------
// Lighting and marching
// -----------------------------------------------------------------------------

float oculusSunGate(vec3 p) {
  if (uSunDir.y < 0.03) return 0.0;
  float t = (DOME_APEX - p.y) / uSunDir.y;
  if (t < 0.0) return 0.0;
  vec3 aperture = p + uSunDir * t;
  return 1.0 - smoothstep(OCULUS_R * 0.86, OCULUS_R * 1.02, length(aperture.xz));
}

float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 38; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.76, 0.018, 0.85);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.02 + 0.16 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.70;
  }
  return clamp(1.0 - 1.65 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  // Keep the normal sample footprint larger than the ray hit tolerance. At
  // grazing distances this is essential: undersized normal stencils produce
  // the speckled "chewed" edges previously visible on the columns and wall.
  float e = max(0.0028, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

vec3 beamEmission(vec3 ro, vec3 rd, float tmax, float insideCamera) {
  if (insideCamera < 0.5) return vec3(0.0);

  const int samples = 14;
  float travel = min(tmax, 58.0);
  float dt = travel / float(samples);
  vec3 acc = vec3(0.0);
  vec3 beamDir = -normalize(uSunDir);
  vec3 origin = OCULUS_C - vec3(0.0, 0.35, 0.0);

  for (int i = 0; i < samples; i++) {
    float t = (float(i) + 0.45) * dt;
    vec3 p = ro + rd * t;
    if (p.y < -0.1 || p.y > DOME_APEX || length(p.xz) > R_IN - 0.25) continue;

    vec3 w = p - origin;
    float along = dot(w, beamDir);
    if (along < 0.0) continue;
    float dist = length(w - beamDir * along);
    float wid = 1.8 + along * 0.011;
    float core = exp(-(dist * dist) / (2.0 * wid * wid));
    float halo = exp(-(dist * dist) / (2.0 * (wid * 2.9) * (wid * 2.9))) * 0.075;
    float depthFade = exp(-along * 0.038);
    float dust = 0.70 + 0.30 * fbm(p * 3.2, 3);
    acc += (core + halo) * depthFade * dust * dt * 0.018;
  }

  return acc * uSunColor * uSunStrength * smoothstep(0.06, 0.42, uSunDir.y);
}

void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 220.0;

  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0008 + t * 0.00024;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    // Slow down close to a surface so grazing silhouettes and thin cornices
    // are not skipped, while keeping the far field fast.
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.82, 0.50, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  bool exposedRoofPlane = !interior && p.z < -27.6 && p.z > -41.3 &&
                          p.y > ENT_Y1 + 0.22 && n.y > 0.22;
  if (exposedRoofPlane) {
    // Both pitched faces are true planes. Use their analytic normal instead of
    // the SDF gradient (which becomes unstable along the ridge and eaves).
    n = normalize(vec3((p.x >= 0.0 ? 1.0 : -1.0) * 0.251, 0.968, 0.0));
  }

  // Fade the finest paving detail out in the distance, where it would only
  // alias. The near piazza still shows individual worn setts.
  if (!interior && p.y < GROUND_Y + 0.11) {
    float distanceToCamera = length(p - uCameraPos);
    float far = smoothstep(30.0, 90.0, distanceToCamera);
    float broad = fbm(p * 0.075 + 2.0, 3);
    vec3 averagedStone = vec3(0.155, 0.153, 0.147) * (0.78 + 0.34 * broad);
    albedo = mix(albedo, averagedStone, far * 0.58);
  }

  // Shadows must start from the clean geometric normal. Using the bump-mapped
  // normal here makes the bias jitter and produces speckled dappled light.
  vec3 geometricNormal = n;

  // The SDF gradient is noisy where large simple volumes are composed by hard
  // CSG. Snap the shading normals of the big architectural planes and colonnade
  // shafts to their exact analytic normals; ornament still uses the SDF normal.
  if (!interior) {
    vec2 shaftCenter;
    if (p.y > 0.9 && p.y < COL_H - 1.55 && porchColumnAt(p, shaftCenter)) {
      n = normalize(vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y));
    }

    if (p.y > 0.6 && p.y < SPRING && p.z > -26.0 && abs(length(p.xz) - WALL_OUT) < 0.9) {
      n = normalize(vec3(p.x, 0.0, p.z));
    }

    if (p.z > -28.65 && p.z < -27.75 && abs(p.x) < 15.9 && p.y > 0.6 && p.y < 12.9) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The frieze, pediment and projecting cornice faces are large frontal
    // planes. Snapping them removes the dark, chewed-looking bands that the
    // SDF gradient produces along the many shallow steps of the entablature.
    if (p.z > -42.15 && p.z < -41.30 && abs(p.x) < 17.75 &&
        p.y > ENT_Y0 - 0.40 && p.y < PED_TOP + 1.0 && n.z < -0.35) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The flat coffer ceiling under the porch roof.
    if (abs(p.y - ENT_Y0) < 0.08 && p.z > -42.0 && p.z < -27.6 &&
        abs(p.x) < 17.4 && n.y < -0.35) {
      n = vec3(0.0, -1.0, 0.0);
    }
  }

  // Add procedural stone relief. Positions are in metres, so frequencies are
  // chosen from the real grain size of granite, travertine, brick and plaster.
  // Fade the high-frequency normals out with distance to avoid shimmering.
  if (metalness < 0.5) {
    float viewDistance = length(p - uCameraPos);
    float bumpFade = interior
      ? 1.0 - smoothstep(26.0, 75.0, viewDistance)
      : 1.0 - smoothstep(14.0, 42.0, viewDistance);

    if (!interior && p.y < GROUND_Y + 0.11) {
      float detailWeight = mix(0.26, 1.0, 1.0 - smoothstep(9.0, 42.0, viewDistance));
      n = normalize(mix(n, pavingNormal(p), detailWeight));
      n = detailNormal(n, p, 46.0, 0.00045 * detailWeight);
    } else if (bumpFade > 0.01) {
      vec2 porchColumnCenter;
      bool graniteShaft = !interior && porchColumnAt(p, porchColumnCenter);
      float bumpFrequency = 18.0;
      float bumpStrength = 0.0015;

      if (graniteShaft) {
        bumpFrequency = 58.0;
        bumpStrength = 0.0016;
      } else if (interior) {
        if (p.y < 0.18) {
          bumpFrequency = 11.0;
          bumpStrength = 0.00065;
        } else if (roughness > 0.52) {
          bumpFrequency = 17.0;
          bumpStrength = 0.00125;
        } else {
          bumpFrequency = 9.0;
          bumpStrength = 0.00085;
        }
      } else if (p.y > SPRING + 0.4) {
        bumpFrequency = 27.0;
        bumpStrength = 0.00105;
      } else if (p.y < 21.2) {
        bumpFrequency = 19.0;
        bumpStrength = 0.0024;
      }

      n = normalize(mix(n, detailNormal(n, p, bumpFrequency, bumpStrength), bumpFade));
    }

    vec2 capitalCenter;
    if (!interior && bumpFade > 0.01 && p.y > 11.4 && p.y < 12.78 && porchColumnAt(p, capitalCenter)) {
      float cAngle = atan(p.z - capitalCenter.y, p.x - capitalCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
      float deltaAngle = 0.035;
      float deltaT = 0.018;
      float h0 = acanthusField(cAngle, capT);
      float hAngle = acanthusField(cAngle + deltaAngle, capT);
      float hHeight = acanthusField(cAngle, capT + deltaT);
      vec3 reliefNormal = normalize(
        n
        - tangent * ((hAngle - h0) / deltaAngle) * 0.060
        - vec3(0.0, 1.0, 0.0) * ((hHeight - h0) / deltaT) * 0.090
      );
      n = normalize(mix(n, reliefNormal,
        smoothstep(11.5, 11.8, p.y) * (1.0 - smoothstep(12.55, 12.72, p.y)) * bumpFade));
    }

    // The shaft is kept as a clean cylinder for a stable distance field; the
    // 24 flutes are represented as a small tangential normal perturbation.
    vec2 fluteCenter;
    if (!interior && bumpFade > 0.01 && p.y > 1.0 && p.y < COL_H - 1.55 &&
        porchColumnAt(p, fluteCenter)) {
      float cAngle = atan(p.z - fluteCenter.y, p.x - fluteCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float fluteRelief = cos(cAngle * 24.0);
      float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(cAngle * 24.0));
      n = normalize(n + tangent * fluteRelief * 0.20 * bumpFade * fluteAA);
    }

    float grain = vnoise(p * 9.0 + vec3(3.0, 0.0, 1.0));
    roughness = clamp(roughness + (grain - 0.5) * 0.16, 0.08, 0.97);

    // Rain-washed grime, lichen and handling patina at the public base.
    if (!interior) {
      float grime = smoothstep(2.8, 0.0, p.y) * fbm(p * 1.9 + 4.0, 3);
      albedo *= 1.0 - grime * 0.13;
      float lichen = smoothstep(0.80, 0.92, fbm(p * 0.75 + 1.5, 4)) * smoothstep(6.0, 0.4, p.y);
      albedo = mix(albedo, vec3(0.21, 0.225, 0.17), lichen * 0.13);
    }
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  // The porch is shaded by its own deep entablature. Tracing that narrow,
  // highly layered shadow volume produced noisy dapple and distracting hard
  // slivers across the frieze. Use a smooth, depth-based shade for the covered
  // order instead, while the floor and the open exterior keep true cast shadows.
  // Roof-facing surfaces are excluded so the tiled roof still catches full sun.
  bool roofFacing = p.y > ENT_Y1 - 0.20 && n.y > 0.30;
  // Do not paint the open side returns of the porch, nor the attic block and
  // rotunda shell that happen to sit inside the same bounding box.
  bool porchSideFace = abs(n.x) > 0.55 && abs(p.x) > 16.3;
  // Keep the smooth shade on the colonnade and the porch back wall only. Above
  // the roof line (attic, dome and drum) the monument keeps real sun.
  bool underPorch = p.y < ENT_Y0 + 0.05;
  bool porchFacade = p.z < -40.9;
  bool coveredFacade = !interior &&
                       p.z < -26.7 && p.z > -42.1 &&
                       abs(p.x) < 17.8 &&
                       p.y > 0.02 && p.y < 26.0 &&
                       (underPorch || porchFacade) &&
                       !porchSideFace &&
                       !roofFacing;

  float shadow = 0.0;
  if (NdotL > 0.001) {
    if (coveredFacade) {
      float depthShade = smoothstep(-41.4, -27.8, p.z);
      shadow = mix(1.0, 0.34, depthShade);
    } else {
      shadow = softShadow(p + geometricNormal * 0.085 + L * 0.020, L, 0.020, 52.0, 5.5);
      if (interior) shadow *= oculusSunGate(p);
      if (exposedRoofPlane) shadow = 1.0;
    }
  }

  // The exterior is lit almost entirely by direct sun and open sky; the SDF
  // occlusion probe is noisy on large flat surfaces, so keep it for interiors
  // only and apply it gently.
  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.62, 1.0, ao);
  }

  // Direct sunlight.
  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(180.0, 6.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.055 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.82, 0.26, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.5 * specularWeight;

  // Sky and bounced light. The interior receives a much smaller, warmer
  // ambient dose, with the oculus acting as an enormous softbox.
  vec3 skyAmbient = mix(uGroundColor * 0.38, mix(uSkyHorizon, uSkyZenith, 0.52), clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  float ambStrength = uAmbientStrength * (interior ? 1.04 : 1.0);
  vec3 ambient = albedo * skyAmbient * ao * ambStrength;

  if (interior) {
    float upward = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 bounce = mix(vec3(0.26, 0.18, 0.115), vec3(0.12, 0.15, 0.18), upward);
    ambient += albedo * bounce * ao * (0.70 + 0.22 * NdotL);

    // Diffuse sky through the oculus falls mainly on upward-facing surfaces.
    float overhead = clamp(n.y, 0.0, 1.0);
    ambient += albedo * vec3(0.085, 0.105, 0.13) * overhead * ao * 0.42;

    // A broad, unshadowed fill from the open entrance.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.095, 0.078, 0.060) * fromDoor * ao * 0.30;

    // Chapels and the apse received additional indirect light from the nave.
    float niche = smoothstep(R_IN + 0.08, R_IN + 0.72, length(p.xz)) *
                  smoothstep(12.2, 9.8, p.y);
    ambient += albedo * vec3(0.22, 0.16, 0.10) * niche * ao;
  }

  vec3 color = diffuse + specular + ambient;

  // A breath of copper-red bounce from the brick drum, exterior only.
  if (!interior) {
    color += albedo * vec3(0.11, 0.055, 0.025) * ao * 0.16;
  }

  // The porch is a deep, open-air shade; bounced light from the piazza keeps
  // its coffers, frieze and back wall legible. Roof-facing planes are excluded
  // because they already receive the full sun.
  if (!interior && p.z < -27.2 && p.z > -46.0 && abs(p.x) < 18.8 && p.y < 20.4) {
    float openSky = max(dot(n, normalize(vec3(0.0, 0.24, -1.0))), 0.0);
    float facingDownOrIn = 1.0 - smoothstep(0.35, 0.75, n.y);
    color += albedo * vec3(0.26, 0.215, 0.17) * ao * facingDownOrIn * (0.62 + 0.74 * openSky);
    // Bounce from the piazza lights the soffits and undersides of the porch.
    if (n.y < -0.1) {
      color += albedo * vec3(0.20, 0.16, 0.115) * ao;
    }
  }

  // Slight environment reflection for bronze and gold. Broad sky reflections
  // on stone and the exterior dome read as accidental highlights.
  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.32 + fresnel * 0.08) * ao;
  }

  // Atmospheric depth outside only.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0062, 2.1));
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.15) * 0.85;
    color = mix(color, haze, clamp(fog, 0.0, 0.52));
  }

  // In-scattered sunlight in the rotunda, visible as a dusty shaft.
  vec3 beam = beamEmission(ro, rd, t, insideCamera);
  color += beam * (interior ? 1.0 : 0.35);

  return color;
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;

  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(length(ro.xz), R_IN - 0.6) * step(0.5, ro.y) * step(ro.y, DOME_APEX - 0.5);

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p, t);
    color = shadeSurface(p, n, ro, rd, t, insideCamera);
  } else {
    color = skyColor(rd);
    color += beamEmission(ro, rd, t, insideCamera);
  }

  // very gentle exposure lift for the interior to preserve the shadow detail
  if (any(isnan(color)) || any(isinf(color))) {
    color = vec3(0.22, 0.20, 0.17);
  }
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,P0=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

// -----------------------------------------------------------------------------
// Parthenon dimensions (metres, after the recorded Attic foot)
// -----------------------------------------------------------------------------
const float GROUND_Y = -1.35;
const float STYLO_Y = 0.0;
const float COL_H = 10.43;
const float COL_R = 0.92;
const float COL_RTOP = 0.72;
const float COL_SPACING = 4.16;
const float COL_XSIDE = 14.56;
const float COL_Z0 = 33.28;

const float ENT_Y = COL_H;
const float ARCH_Y1 = 11.71;
const float FRIEZE_Y1 = 13.03;
const float ENT_TOP = 13.67;
const float PED_TOP = 17.09;
const float PED_H = PED_TOP - ENT_TOP;
const float PED_Z = 35.30;          // tympanum plane / gable end
const float PED_CORNICE_Z = 35.62;  // raking cornice centre

const float STYLO_HX = 15.55;
const float STYLO_HZ = 35.15;
const float ENT_HX = 15.95;
const float ENT_HZ = 34.62;
const float CELLA_HX = 9.75;
const float CELLA_HZ = 29.60;
const float CELLA_TOP = 12.85;

const float TYMPANUM_HALF = 15.90;

const vec3 GOLD = vec3(0.66, 0.47, 0.16);
const vec3 IVORY = vec3(0.78, 0.69, 0.54);
const vec3 BRONZE = vec3(0.085, 0.065, 0.040);
const vec3 PAINT_BLUE = vec3(0.045, 0.105, 0.235);
const vec3 PAINT_RED = vec3(0.235, 0.058, 0.038);

// -----------------------------------------------------------------------------
// Distance helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

float detailHeight(vec3 p, float frequency) {
  return vnoise(p * frequency);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.018;
  float h0 = detailHeight(p, frequency);
  vec3 gradient = vec3(
    detailHeight(p + vec3(e, 0.0, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, e, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, 0.0, e), frequency) - h0
  ) / e;
  gradient -= n * dot(gradient, n);
  return normalize(n - gradient * strength);
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdTriangle2D(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
  vec2 e0 = p1 - p0;
  vec2 e1 = p2 - p1;
  vec2 e2 = p0 - p2;
  vec2 v0 = p - p0;
  vec2 v1 = p - p1;
  vec2 v2 = p - p2;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(
    min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
        vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
    vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
  );
  return -sqrt(d.x) * sign(d.y);
}

float sdGable2D(vec2 p, float halfWidth, float height) {
  // Solid isosceles gable: y = 0 at the base, y = height at the apex.
  float base = -p.y;
  float top = p.y - height;
  float side = abs(p.x) - halfWidth * (1.0 - p.y / max(height, 0.0001));
  return max(max(base, top), side);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdFrustumY(vec3 p, float rBottom, float rTop, float y0, float y1) {
  // Exact capped-cone distance. The old horizontal-radius formulation
  // overestimated the distance near the sloped side and caused the marcher to
  // skip thin silhouettes (the same class of bug that cut up the Doric shafts).
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdEllipse2D(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

vec3 rotZ(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.y, -sn * p.x + cs * p.y, p.z);
}

float ringBox(vec3 p, float hx, float hz, float y0, float y1, float thickness) {
  vec3 c = vec3(0.0, (y0 + y1) * 0.5, 0.0);
  vec3 b = vec3(hx, (y1 - y0) * 0.5, hz);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(max(hx - thickness, 0.1), b.y, max(hz - thickness, 0.1)));
  return max(outer, -inner);
}

// -----------------------------------------------------------------------------
// Doric order
// -----------------------------------------------------------------------------
float sdDoricColumn(vec3 p, vec2 xz, float baseY, float height, float rBase, float rTop) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;

  // A conservative bounding cylinder keeps far evaluations cheap. The column
  // and its widest moulding are entirely enclosed by it.
  float bound = sdCappedCylinderY(q, rBase * 1.45, -0.12, height + 0.18);
  if (bound > 0.35) return bound;

  float capBase = height - 0.58;
  float capTop = height - 0.17;

  // Exact truncated-cone distances keep the SDF conservative along the taper.
  float d = sdCappedConeY(q, 0.0, capBase, rBase, rTop);

  // Shallow apophyge at the foot, and the echinus cushion under the abacus.
  d = min(d, sdTorusY(q - vec3(0.0, 0.055, 0.0), vec2(rBase * 0.988, 0.032)));
  d = min(d, sdCappedConeY(q, capBase, capTop, rTop * 0.99, rTop * 1.20));
  d = min(d, sdTorusY(q - vec3(0.0, capBase - 0.055, 0.0), vec2(rTop * 1.02, 0.026)));
  d = min(d, sdBox(q - vec3(0.0, height - 0.075, 0.0),
                   vec3(rTop * 1.08, 0.115, rTop * 1.08)));
  return d;
}

float sdIonicColumn(vec3 p, vec2 xz, float baseY, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;
  float envelope = max(max(-q.y - 0.2, q.y - height - 0.4), length(q.xz) - radius * 2.0);
  if (envelope > 0.25) return envelope;

  float d = sdCappedCylinderY(q, radius, 0.0, height - 0.42);
  d = min(d, sdTorusY(q - vec3(0.0, 0.10, 0.0), vec2(radius * 1.10, 0.04)));
  d = min(d, sdCappedCylinderY(q, radius * 1.10, 0.02, 0.14));
  // Pillow capital and two volutes.
  d = min(d, sdBox(q - vec3(0.0, height - 0.22, 0.0), vec3(radius * 1.42, 0.14, radius * 1.20)));
  for (int s = -1; s <= 1; s += 2) {
    vec3 v = q - vec3(float(s) * radius * 1.16, height - 0.25, 0.0);
    float spiral = length(vec2(length(v.xy) - radius * 0.20, length(v.z) - radius * 0.12)) - 0.035;
    d = min(d, spiral);
  }
  d = min(d, sdBox(q - vec3(0.0, height - 0.07, 0.0), vec3(radius * 1.30, 0.07, radius * 1.10)));
  return d;
}

// 46 exterior columns: 8 east, 8 west, 15 on each flank between the corners.
float exteriorColumns(vec3 p) {
  // Conservative envelope. Never return a large constant just outside a tight
  // box: that breaks the lower-bound property of the field, so a step sized by
  // a distant wall can jump clean over a shaft (the columns then break into
  // drum-like wedges). Outside the envelope, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, (COL_H + 0.30) * 0.5, 0.0),
                    vec3(16.0, (COL_H + 0.85) * 0.5, 34.45));
  if (env > 0.4) return env;

  float d = 100.0;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(x, -COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2(x,  COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(-COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2( COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
  }
  return d;
}

float pronaosColumns(vec3 p) {
  // Two conservative envelopes, one per porch. The old version returned 100
  // outside a tight slab, which could swallow one of these inner columns as
  // well and produce the same cut-shaft artifacts as the peristyle.
  float eastEnv = sdBox(p - vec3(0.0, COL_H * 0.5, -31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float westEnv = sdBox(p - vec3(0.0, COL_H * 0.5,  31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  float d = 100.0;
  if (eastEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, -31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  if (westEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, 31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Temple platform, steps and ground
// -----------------------------------------------------------------------------
float platform(vec3 p) {
  float d = p.y - GROUND_Y;

  // Wide Acropolis terrace, with a shallow weathered lip.
  float terrace = sdBox(p - vec3(0.0, GROUND_Y - 1.5, 0.0), vec3(48.0, 1.5, 62.0));
  terrace = max(terrace, p.y - GROUND_Y);
  d = min(d, terrace);

  // Three steps to the stylobate.
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.10, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.90)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));
  d = min(d, sdBox(p - vec3(0.0, -0.045, 0.0), vec3(15.55, 0.045, 36.78)));
  return d;
}

// -----------------------------------------------------------------------------
// Entablature, frieze and cornice
// -----------------------------------------------------------------------------
float entablature(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_Y + ENT_TOP) * 0.5 + 0.1, 0.0),
                    vec3(17.0, (ENT_TOP - ENT_Y) * 0.5 + 0.35, 35.8));
  if (env > 0.4) return env;
  float d = ringBox(p, ENT_HX, ENT_HZ, ENT_Y, ARCH_Y1, 0.82);
  d = min(d, ringBox(p, ENT_HX + 0.03, ENT_HZ + 0.02, ARCH_Y1, FRIEZE_Y1, 0.62));
  d = min(d, ringBox(p, 16.62, 35.22, FRIEZE_Y1, ENT_TOP, 0.95));

  // The horizontal geison under the pediment, and the projecting roof edge.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10, -35.02), vec3(16.62, 0.14, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10,  35.02), vec3(16.62, 0.14, 0.30)));
  return d;
}

// -----------------------------------------------------------------------------
// Cella, doors and interior order
// -----------------------------------------------------------------------------
float cellaShell(vec3 p) {
  float env = sdBox(p - vec3(0.0, (CELLA_TOP + 0.1) * 0.5, 0.0),
                    vec3(CELLA_HX + 0.6, (CELLA_TOP + 0.3) * 0.5, CELLA_HZ + 0.6));
  if (env > 0.4) return env;
  vec3 c = vec3(0.0, CELLA_TOP * 0.5, 0.0);
  vec3 b = vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(CELLA_HX - 1.05, CELLA_TOP * 0.5 + 0.1, CELLA_HZ - 1.05));
  float d = max(outer, -inner);

  // The great east door and the smaller west door.
  d = max(d, -sdBox(p - vec3(0.0, 3.65, -CELLA_HZ + 0.10), vec3(2.10, 3.65, 1.55)));
  d = max(d, -sdBox(p - vec3(0.0, 3.35,  CELLA_HZ - 0.10), vec3(1.65, 3.35, 1.55)));

  // Interior cross-wall with its door. Keep this as a continuous box field:
  // gating it to a thin z slab made the distance discontinuous and let rays
  // tunnel through it at different depths, terracing the naos walls.
  float cross = sdBox(p - vec3(0.0, 6.35, 2.2), vec3(8.70, 6.35, 0.32));
  cross = max(cross, -sdBox(p - vec3(0.0, 2.90, 2.2), vec3(1.35, 2.90, 0.8)));
  d = min(d, cross);

  // Marble floor and the coffered ceiling.
  d = min(d, sdBox(p - vec3(0.0, 0.02, 0.0), vec3(8.70, 0.10, 28.55)));
  d = min(d, sdBox(p - vec3(0.0, 12.72, 0.0), vec3(9.55, 0.55, 29.35)));
  return d;
}

float interiorOrder(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.975, -12.95),
                    vec3(8.4, 5.825, 15.55));
  if (env > 0.4) return env;
  float d = 100.0;
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 0.0, 5.05, 0.46, 0.39));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 0.0, 5.05, 0.46, 0.39));
  }
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 5.56, 5.15, 0.42, 0.36));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 5.56, 5.15, 0.42, 0.36));
  }
  d = min(d, sdBox(p - vec3(-7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));
  d = min(d, sdBox(p - vec3( 7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));

  // Four Ionic columns in the western chamber.
  if (p.z > 5.5 && p.z < 24.0) {
    d = min(d, sdIonicColumn(p, vec2(-2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2(-2.60, 18.2), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 18.2), 0.0, 10.25, 0.34));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Roof and pediments
// -----------------------------------------------------------------------------
float roofAndPediment(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_TOP - 0.45 + PED_TOP + 1.2) * 0.5, 0.0),
                    vec3(18.2, (PED_TOP + 1.2 - ENT_TOP + 0.45) * 0.5, 40.0));
  if (env > 0.5) return env;
  float d = 100.0;

  // One solid gable prism. Its triangular end faces are the tympana, sitting
  // directly above the entablature instead of hanging in front of the roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.60, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Ridge tile along the apex.
  d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.035, 0.0),
                   vec3(0.20, 0.14, PED_Z - 0.15)));

  // Horizontal geison at the foot of the tympanum, continuous with the
  // entablature cornice below.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01, -35.45), vec3(16.62, 0.16, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01,  35.45), vec3(16.62, 0.16, 0.30)));

  // Raking cornices follow the gable edge and project only far enough to frame
  // the sculpture. They previously sat 2.8 m proud of the roof.
  float slope = atan(PED_H / 16.60);
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  return d;
}

// -----------------------------------------------------------------------------
// Sculpture: a reusable draped figure and horses for the pediments
// -----------------------------------------------------------------------------

float sdFigure(vec3 p, vec3 c, float scale, float yaw, float pose, float female) {
  vec3 q = rotY(p - c, yaw) / scale;
  bool reclining = pose > 2.5;
  bool reclineRight = pose > 3.5;
  if (reclining) q = rotZ(q, reclineRight ? -1.18 : 1.18);

  bool seated = pose > 0.5 && pose < 1.5;
  bool striding = pose > 1.5 && pose < 2.5;

  // Bare feet, with a suggestion of sandal straps.
  float d = sdEllipsoid(q - vec3(-0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115));
  d = smin(d, sdEllipsoid(q - vec3(0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115)), 0.028);
  d = smin(d, sdBox(q - vec3(-0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);
  d = smin(d, sdBox(q - vec3( 0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);

  // Heroic male legs. A peplos covers the female legs.
  if (female < 0.5) {
    vec3 hipL = vec3(-0.10, 0.55, 0.00);
    vec3 hipR = vec3( 0.10, 0.55, 0.00);
    vec3 kneeL, kneeR, ankleL, ankleR;
    if (seated) {
      kneeL = vec3(-0.11, 0.50, -0.28); kneeR = vec3(0.11, 0.50, -0.28);
      ankleL = vec3(-0.11, 0.08, -0.30); ankleR = vec3(0.11, 0.08, -0.30);
    } else if (striding) {
      kneeL = vec3(-0.12, 0.29, -0.13); kneeR = vec3(0.12, 0.30, 0.11);
      ankleL = vec3(-0.12, 0.05, -0.22); ankleR = vec3(0.12, 0.05, 0.16);
    } else {
      kneeL = vec3(-0.11, 0.29, -0.015); kneeR = vec3(0.11, 0.29, 0.015);
      ankleL = vec3(-0.10, 0.05, -0.02); ankleR = vec3(0.10, 0.05, 0.02);
    }
    d = smin(d, sdCapsule(q, hipL, kneeL, 0.055), 0.028);
    d = smin(d, sdCapsule(q, hipR, kneeR, 0.055), 0.028);
    d = smin(d, sdCapsule(q, kneeL, ankleL, 0.038), 0.028);
    d = smin(d, sdCapsule(q, kneeR, ankleR, 0.038), 0.028);
    d = smin(d, sdEllipsoid(q - kneeL, vec3(0.052, 0.052, 0.052)), 0.028);
    d = smin(d, sdEllipsoid(q - kneeR, vec3(0.052, 0.052, 0.052)), 0.028);
  } else {
    // Chiton: a flared skirt with soft vertical folds and an overfold.
    d = smin(d, sdFrustumY(q, 0.19, 0.125, 0.07, 0.58), 0.028);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * TAU / 8.0;
      vec3 a0 = vec3(cos(a) * 0.180, 0.075, sin(a) * 0.180);
      vec3 a1 = vec3(cos(a) * 0.122, 0.565, sin(a) * 0.122);
      d = smin(d, sdCapsule(q, a0, a1, 0.010), 0.028);
    }
    d = smin(d, sdFrustumY(q, 0.166, 0.142, 0.46, 0.64), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.475, 0.0), vec2(0.162, 0.012)), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.575, 0.0), vec2(0.130, 0.013)), 0.028);
  }

  // Pelvis and torso. Male chests are broader and flatter; the female torso is
  // belted high under the overfold.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.58, 0.0), vec3(0.130, 0.115, 0.100)), 0.028);
  if (female > 0.5) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.0), vec3(0.128, 0.145, 0.095)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.825, 0.0), vec3(0.168, 0.140, 0.098)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(-0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3( 0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    // The overfold hangs over the belt.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.700, 0.015), vec3(0.160, 0.115, 0.112)), 0.028);
  } else {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.71, 0.0), vec3(0.142, 0.170, 0.100)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.835, 0.0), vec3(0.185, 0.120, 0.102)), 0.028);
    // A himation over the left shoulder and around the hips.
    d = smin(d, sdEllipsoid(q - vec3(-0.075, 0.655, 0.015), vec3(0.170, 0.180, 0.095)), 0.028);
  }
  d = smin(d, sdEllipsoid(q - vec3(-0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3( 0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.925, 0.0), vec3(0.0, 1.015, 0.0), 0.045), 0.028);

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.075, -0.012), vec3(0.076, 0.096, 0.078)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.140, 0.022), vec3(0.086, 0.055, 0.078)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 1.070, -0.078), vec3(0.0, 1.042, -0.105), 0.012), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.020, -0.075), vec3(0.052, 0.032, 0.040)), 0.028);
  if (seated && female < 0.5) {
    // Zeus's beard and long hair.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.995, -0.070), vec3(0.060, 0.065, 0.048)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.090, 0.075), vec3(0.085, 0.070, 0.065)), 0.028);
  }
  if (striding && female > 0.5) {
    // Athena's low helmet and crest.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.100, 0.015), vec3(0.095, 0.080, 0.090)), 0.028);
    d = smin(d, sdCapsule(q, vec3(0.0, 1.145, 0.035), vec3(0.0, 1.235, 0.115), 0.025), 0.028);
    d = smin(d, sdBox(q - vec3(0.0, 1.125, -0.070), vec3(0.060, 0.050, 0.020)), 0.028);
  }

  // Arms, with readable elbows and hands.
  vec3 shoulderL = vec3(-0.180, 0.885, 0.0);
  vec3 shoulderR = vec3( 0.180, 0.885, 0.0);
  vec3 elbowL, elbowR, handL, handR;
  if (seated) {
    elbowL = vec3(-0.245, 0.740, -0.10); elbowR = vec3(0.245, 0.740, -0.10);
    handL  = vec3(-0.205, 0.610, -0.255); handR  = vec3(0.205, 0.610, -0.255);
  } else if (striding) {
    elbowL = vec3(-0.285, 0.735, 0.055); elbowR = vec3(0.270, 0.780, -0.16);
    handL  = vec3(-0.270, 0.620, 0.120); handR  = vec3(0.235, 0.900, -0.300);
  } else if (reclining) {
    elbowL = vec3(-0.255, 0.760, 0.040); elbowR = vec3(0.250, 0.800, -0.060);
    handL  = vec3(-0.245, 0.660, 0.105); handR  = vec3(0.280, 0.700, -0.150);
  } else {
    elbowL = vec3(-0.245, 0.720, 0.0); elbowR = vec3(0.250, 0.720, -0.08);
    handL  = vec3(-0.235, 0.585, 0.02); handR  = vec3(0.230, 0.600, -0.18);
  }
  d = smin(d, sdCapsule(q, shoulderL, elbowL, 0.048), 0.028);
  d = smin(d, sdCapsule(q, shoulderR, elbowR, 0.048), 0.028);
  d = smin(d, sdCapsule(q, elbowL, handL, 0.037), 0.028);
  d = smin(d, sdCapsule(q, elbowR, handR, 0.037), 0.028);
  d = smin(d, sdEllipsoid(q - handL, vec3(0.045, 0.055, 0.040)), 0.028);
  d = smin(d, sdEllipsoid(q - handR, vec3(0.045, 0.055, 0.040)), 0.028);

  // Seated figures sit on a stone bench; a seated Zeus carries a scepter.
  if (seated) d = min(d, sdBox(q - vec3(0.0, 0.30, 0.075), vec3(0.235, 0.055, 0.195)));
  if (seated && female < 0.5) {
    d = smin(d, sdCapsule(q, vec3(0.285, 0.02, 0.045), vec3(0.175, 1.180, 0.025), 0.012), 0.028);
  }
  return d * scale;
}

float sdHorse(vec3 p, vec3 c, float scale, float yaw, float rearing) {
  vec3 q = rotY(p - c, yaw) / scale;

  float d = sdEllipsoid(q - vec3(0.0, 0.66, 0.0), vec3(0.25, 0.24, 0.46));
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.68, -0.33), vec3(0.24, 0.22, 0.24)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.31), vec3(0.23, 0.23, 0.24)), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, -0.34), vec3(0.0, 1.04, -0.64), 0.135), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.08, -0.71), vec3(0.105, 0.135, 0.190)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.045, -0.865), vec3(0.085, 0.090, 0.120)), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.055, 1.17, -0.67), vec3(-0.075, 1.255, -0.655), 0.022), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.055, 1.17, -0.67), vec3( 0.075, 1.255, -0.655), 0.022), 0.045);
  // Mane along the neck.
  d = smin(d, sdCapsule(q, vec3(0.0, 1.11, -0.56), vec3(0.0, 0.84, -0.42), 0.040), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, 0.55), vec3(0.0, 0.48, 0.78), 0.032), 0.045);

  float lift = rearing > 0.5 ? 1.0 : 0.0;
  // Front legs.
  vec3 fKneeL = vec3(-0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fKneeR = vec3( 0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fHoofL = vec3(-0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  vec3 fHoofR = vec3( 0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  d = smin(d, sdCapsule(q, vec3(-0.13, 0.58, -0.32), fKneeL, 0.052), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.13, 0.58, -0.32), fKneeR, 0.052), 0.045);
  d = smin(d, sdCapsule(q, fKneeL, fHoofL, 0.036), 0.045);
  d = smin(d, sdCapsule(q, fKneeR, fHoofR, 0.036), 0.045);
  // Hind legs, always planted.
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.60, 0.30), vec3(-0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.60, 0.30), vec3( 0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.34, 0.36), vec3(-0.14, 0.03, 0.40), 0.038), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.34, 0.36), vec3( 0.14, 0.03, 0.40), 0.038), 0.045);
  // Hooves.
  d = smin(d, sdBox(q - fHoofL, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - fHoofR, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3(-0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3( 0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  return d * scale;
}

float pedimentSculpture(vec3 p) {
  // Conservative envelopes for the two tympana. The sculpture group protrudes
  // from the painted face, so a hard "return 100" at the slab boundary used to
  // punch faceted holes along the pediment edge.
  float eastEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15, -35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float westEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15,  35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  bool east = p.z < 0.0;

  float d = 100.0;
  if (east) {
    // Birth of Athena. Zeus enthroned at the centre, Athena springing forward,
    // flanked by seated and standing deities, with reclining figures and the
    // horses of Helios and Selene compressed into the corners.
    d = min(d, sdFigure(p, vec3(-2.25, 13.78, -35.58), 2.70, 0.16, 1.0, 0.0));
    d = min(d, sdFigure(p, vec3( 1.80, 13.78, -35.58), 2.82, -0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3(-6.15, 13.78, -35.54), 2.02, 0.38, 1.0, 1.0));
    d = min(d, sdFigure(p, vec3( 5.75, 13.78, -35.54), 2.00, -0.42, 2.0, 0.0));
    d = min(d, sdFigure(p, vec3(-9.35, 13.77, -35.50), 1.55, 0.50, 3.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.10, 13.77, -35.50), 1.50, -0.55, 4.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.20, 13.76, -35.48), 1.12, 0.62, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3( 12.00, 13.76, -35.48), 1.08, -0.65, 4.0, 1.0));
    d = min(d, sdHorse(p, vec3(-14.10, 13.76, -35.46), 0.72, 0.95, 0.0));
    d = min(d, sdHorse(p, vec3( 14.00, 13.76, -35.46), 0.70, -0.95, 0.0));
  } else {
    // The contest of Athena and Poseidon, with rearing horses and the river
    // gods reclining in the corners.
    d = min(d, sdFigure(p, vec3(-1.85, 13.78, 35.58), 2.68, PI - 0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3( 1.85, 13.78, 35.58), 2.68, PI + 0.20, 2.0, 0.0));
    d = min(d, sdHorse(p, vec3(-6.80, 13.78, 35.52), 1.55, 0.35, 1.0));
    d = min(d, sdHorse(p, vec3( 6.90, 13.78, 35.52), 1.55, -0.35, 1.0));
    d = min(d, sdFigure(p, vec3(-9.70, 13.77, 35.49), 1.55, PI + 0.45, 4.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.60, 13.77, 35.49), 1.50, PI - 0.45, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.60, 13.76, 35.47), 1.05, PI + 0.60, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(12.40, 13.76, 35.47), 1.02, PI - 0.60, 4.0, 1.0));
  }

  // Carve the group to the raking line of the tympanum. Otherwise tall heads
  // and helmets pierce the cornice and read as detached white specks above the
  // roof. The factor is cos(rake angle), so the cut remains a conservative
  // distance field rather than a bare vertical clip.
  float rakeY = ENT_TOP + PED_H * (1.0 - abs(p.x) / 16.6);
  d = max(d, (p.y - rakeY) * 0.979);
  return d;
}

float metopeSculpture(vec3 p) {
  float eastEnv = sdBox(p - vec3(0.0, 12.37, -34.98), vec3(15.2, 0.80, 0.62));
  float westEnv = sdBox(p - vec3(0.0, 12.37,  34.98), vec3(15.2, 0.80, 0.62));
  float env = min(eastEnv, westEnv);
  if (env > 0.35) return env;

  bool east = p.z < 0.0;
  bool west = !east;

  float side = east ? 1.0 : 2.0;
  float cell = (p.x + COL_XSIDE) / (COL_SPACING * 0.5);
  float k = floor(cell);
  float center = -COL_XSIDE + (k + 0.5) * (COL_SPACING * 0.5);

  // Conservative per-panel envelope: a hard cut at the metope edge let the
  // marcher step over the protruding warrior and hit the flat frieze behind.
  float panelEnv = sdBox(p - vec3(center, 12.37, east ? -34.95 : 34.95),
                         vec3(0.70, 0.75, 0.62));
  if (panelEnv > 0.28) return panelEnv;

  float h = hash12(vec2(k, side));
  float female = west ? 1.0 : step(0.45, h);
  float yaw = east ? -0.10 + 0.20 * h : PI + 0.10 - 0.20 * h;
  float z = east ? -34.92 : 34.92;
  float d = sdFigure(p, vec3(center, 11.77, z), 0.92, yaw, 2.0, female);
  // A round shield and spear give the battle metopes their martial silhouette.
  vec3 shieldCenter = vec3(center - 0.24, 12.12, z - 0.10);
  d = min(d, sdEllipsoid(p - shieldCenter, vec3(0.22, 0.24, 0.035)));
  d = min(d, sdCapsule(p, vec3(center + 0.30, 11.78, z - 0.04), vec3(center + 0.24, 12.94, z - 0.04), 0.012));
  return d;
}

float acroteria(vec3 p) {
  float env = min(
    sdBox(p - vec3(0.0, PED_TOP + 0.62, -PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)),
    sdBox(p - vec3(0.0, PED_TOP + 0.62,  PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)));
  if (env > 0.3) return env;
  float d = 100.0;
  // Gilded anthemion at the apex and the lower corners.
  for (int end = -1; end <= 1; end += 2) {
    float ze = float(end) * PED_CORNICE_Z;
    if (abs(p.z - ze) < 1.0) {
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.55, ze), vec3(0.20, 0.52, 0.16)));
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.95, ze), vec3(0.12, 0.28, 0.10)));
      d = min(d, sdEllipsoid(p - vec3(-0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
      d = min(d, sdEllipsoid(p - vec3( 0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Athena Parthenos
// -----------------------------------------------------------------------------
float sdTorusXY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xy) - t.x, p.z);
  return length(q) - t.y;
}

float athenaParthenos(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.85, -23.1), vec3(2.9, 5.95, 2.8));
  if (env > 0.4) return env;
  vec3 q = p - vec3(0.0, 0.0, -23.15);
  float d = 100.0;

  // Gilded base with a marble step and the dark reflecting basin in front.
  d = smin(d, sdCappedCylinderY(q, 2.16, 0.00, 0.42), 0.055);
  d = smin(d, sdCappedCylinderY(q, 2.28, 0.38, 0.54), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 0.52, 0.0), vec2(2.22, 0.055)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 0.0, -1.55), 1.75, 0.0, 0.035), 0.055);

  // Bare feet on the plinth.
  d = smin(d, sdEllipsoid(q - vec3(-0.38, 0.62, -0.30), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.38, 0.62, -0.24), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.38, 0.70, -0.42), vec3(0.30, 0.025, 0.10)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.38, 0.70, -0.36), vec3(0.30, 0.025, 0.10)), 0.055);

  // Long peplos with vertical folds and a high overfold at the waist.
  d = smin(d, sdFrustumY(q, 1.02, 0.73, 0.66, 5.75), 0.055);
  for (int i = 0; i < 14; i++) {
    float a = float(i) * TAU / 14.0;
    vec3 a0 = vec3(cos(a) * 1.01, 0.72, sin(a) * 1.01);
    vec3 a1 = vec3(cos(a) * 0.735, 5.65, sin(a) * 0.735);
    d = smin(d, sdCapsule(q, a0, a1, 0.035), 0.055);
  }
  d = smin(d, sdFrustumY(q, 0.84, 0.72, 5.05, 6.16), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 5.06, 0.0), vec2(0.825, 0.040)), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 6.13, 0.0), vec2(0.725, 0.045)), 0.055);

  // Torso and shoulders. The overfold and belt keep the figure close to the
  // Pheidian, column-like silhouette.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 6.55, 0.0), vec3(0.70, 0.76, 0.42)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.45, 0.0), vec3(0.80, 0.72, 0.44)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 8.15, 0.0), 0.23, 8.0, 8.60), 0.055);

  // The aegis, a rounded gilded mantle over the chest with the gorgoneion.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.62, -0.38), vec3(0.88, 0.82, 0.16)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.56, -0.53), vec3(0.23, 0.23, 0.06)), 0.055);
  d = smin(d, sdTorusXY(q - vec3(0.0, 7.56, -0.54), vec2(0.23, 0.025)), 0.055);
  for (int i = 0; i < 6; i++) {
    float a = float(i) * TAU / 6.0;
    d = min(d, sdCapsule(q, vec3(cos(a) * 0.82, 7.0 + sin(a) * 0.55, -0.42),
                         vec3(cos(a) * 0.92, 6.82 + sin(a) * 0.62, -0.40), 0.018));
  }

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.95, -0.02), vec3(0.42, 0.50, 0.40)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.02, 0.10), vec3(0.47, 0.48, 0.38)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 8.92, -0.36), vec3(0.0, 8.83, -0.48), 0.045), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.72, -0.35), vec3(0.22, 0.14, 0.16)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.20, 8.98, -0.32), vec3(-0.20, 8.95, -0.38), 0.035), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.20, 8.98, -0.32), vec3( 0.20, 8.95, -0.38), 0.035), 0.055);

  // Attic helmet: dome, cheek guards, tall crest, sphinx and side griffins.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.31, 0.02), vec3(0.55, 0.36, 0.49)), 0.055);
  // Brow band and cheek guards, leaving the ivory face exposed.
  d = smin(d, sdBox(q - vec3(0.0, 9.22, -0.35), vec3(0.42, 0.075, 0.075)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.58, 0.10), vec3(0.10, 0.60, 0.34)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 9.55, -0.10), vec3(0.0, 9.32, 0.40), 0.075), 0.055);
  // Tall front-to-back crest and a fan at the crown.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.40, -0.38), vec3(0.0, 10.14, 0.20), 0.090), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 10.08, 0.04), vec3(0.11, 0.48, 0.34)), 0.055);
  // Simple facial planes: nose, lips and brow.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.00, -0.36), vec3(0.0, 8.88, -0.43), 0.032), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.83, -0.37), vec3(0.11, 0.035, 0.045)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.18, 9.03, -0.33), vec3(-0.05, 9.03, -0.37), 0.022), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.18, 9.03, -0.33), vec3( 0.05, 9.03, -0.37), 0.022), 0.055);
  // Sphinx at the crest.
  vec3 sph = q - vec3(0.0, 10.05, 0.02);
  d = smin(d, sdEllipsoid(sph, vec3(0.18, 0.22, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(0.0, 0.18, -0.20), vec3(0.10, 0.11, 0.10)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(-0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3( 0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  // Griffin heads on the bowl of the helmet.
  d = smin(d, sdEllipsoid(q - vec3(-0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);

  // Right arm extended, holding Nike. Left arm lowered with the spear.
  d = smin(d, sdCapsule(q, vec3(0.73, 7.92, 0.0), vec3(1.18, 7.62, -0.34), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(1.18, 7.62, -0.34), vec3(1.36, 8.02, -0.78), 0.135), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.73, 7.92, 0.0), vec3(-1.14, 6.72, -0.10), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(-1.14, 6.72, -0.10), vec3(-1.30, 5.82, -0.22), 0.13), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.40, 8.10, -0.86), vec3(0.13, 0.16, 0.12)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.34, 5.72, -0.24), vec3(0.12, 0.16, 0.12)), 0.055);

  // Nike in the right hand: a small winged victory in a chiton.
  d = smin(d, sdFrustumY(q - vec3(1.42, 8.0, -1.02), 0.18, 0.10, 0.0, 0.55), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.50, -1.07), vec3(0.17, 0.19, 0.14)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.78, -1.10), vec3(0.09, 0.10, 0.09)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.24, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.60, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);

  // The great shield at her left, with a raised rim and central boss.
  vec3 sc = q - vec3(-1.38, 2.72, -0.12);
  d = smin(d, sdEllipsoid(sc, vec3(1.34, 1.44, 0.13)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(1.34, 0.075)), 0.055);
  d = smin(d, sdEllipsoid(sc - vec3(0.0, 0.0, -0.10), vec3(0.25, 0.27, 0.08)), 0.055);
  // Painted/relief rings of the Amazonomachy.
  d = smin(d, sdTorusXY(sc, vec2(0.82, 0.025)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(0.46, 0.020)), 0.055);

  // Spear and serpents.
  d = smin(d, sdCapsule(q, vec3(-1.62, 0.66, -0.18), vec3(-1.58, 10.25, -0.18), 0.026), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.58, 10.40, -0.18), vec3(0.055, 0.25, 0.055)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.62, 0.065)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.42, 0.055)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.92, 1.30, 0.10), vec3(0.12, 0.16, 0.12)), 0.055);
  return d;
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
float mapScene(vec3 p) {
  float d = p.y - GROUND_Y;

  // The architecture only needs evaluation inside a generous envelope.
  // Must contain all architecture, including the raking cornices (z ~ +/-39.1)
  // and the apex acroteria (y ~ 18.3). A too-tight envelope let rays skip the
  // cornice and roof edges, which showed up as dotted, jagged outlines.
  float envelope = sdBox(p - vec3(0.0, 8.4, 0.0), vec3(18.0, 10.2, 39.4));
  if (envelope > 2.0) {
    return min(d, envelope);
  }

  d = min(d, platform(p));
  d = min(d, cellaShell(p));
  d = min(d, entablature(p));
  d = min(d, roofAndPediment(p));
  d = min(d, exteriorColumns(p));
  d = min(d, pronaosColumns(p));

  if (p.y < 12.9 && abs(p.x) < 8.9 && p.z > -28.8 && p.z < 2.8) {
    d = min(d, interiorOrder(p));
    d = min(d, athenaParthenos(p));
    // The east chamber's rear wall gives the cult image an architectural
    // backdrop and closes the long view through the naos. Keep it continuous
    // for the same reason as the cross-wall.
    d = min(d, sdBox(p - vec3(0.0, 6.25, -20.6), vec3(8.65, 6.25, 0.35)));
    // A solid, plain ceiling closes the visible top of the east chamber and
    // stops stray views into the roof/cella voids.
    d = min(d, sdBox(p - vec3(0.0, 11.88, -13.0), vec3(9.35, 0.42, 15.80)));
    // A dark ceremonial aedicula frames the cult image and gives the close
    // statue views a clean architectural backdrop.
    d = min(d, sdBox(p - vec3(0.0, 5.55, -21.25), vec3(3.55, 5.55, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 10.92, -23.60), vec3(3.65, 0.22, 2.55)));
    d = min(d, sdBox(p - vec3(-3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
    d = min(d, sdBox(p - vec3( 3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
  }
  d = min(d, metopeSculpture(p));
  d = min(d, pedimentSculpture(p));
  d = min(d, acroteria(p));
  return d * 0.65;
}

float mapShadow(vec3 p) {
  float d = p.y - GROUND_Y;
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.1, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.9)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));

  // Cella massing.
  d = min(d, sdBox(p - vec3(0.0, CELLA_TOP * 0.5, 0.0), vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ)));

  // Entablature and roof as solid architectural masses.
  d = min(d, sdBox(p - vec3(0.0, (ENT_Y + ARCH_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (ARCH_Y1 - ENT_Y) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (ARCH_Y1 + FRIEZE_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (FRIEZE_Y1 - ARCH_Y1) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (FRIEZE_Y1 + ENT_TOP) * 0.5, 0.0),
                   vec3(16.6, (ENT_TOP - FRIEZE_Y1) * 0.5, 35.2)));

  // Solid gable roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.55, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Outer columns: unfluted massing with a slight capital.
  if (p.y < COL_H + 0.5 && abs(p.x) < 16.0 && abs(p.z) < 34.4) {
    for (int i = 0; i < 8; i++) {
      float x = (float(i) - 3.5) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -COL_Z0), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  COL_Z0), 0.95, 0.0, COL_H - 0.25));
    }
    for (int j = 1; j < 16; j++) {
      float z = -COL_Z0 + float(j) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(-COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3( COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
    }
  }

  // The front and rear porches have their own inner order.
  if (p.y < COL_H && abs(p.x) < 9.2) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -31.4), 0.76, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  31.4), 0.76, 0.0, COL_H - 0.25));
    }
  }
  return d * 0.88;
}

// -----------------------------------------------------------------------------
// Sky, atmosphere and materials
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.48));

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 12.0) * 0.10;
  col += uSunColor * pow(sunAmount, 420.0) * 1.7;

  // Fine Mediterranean cirrus.
  if (rd.y > 0.025) {
    vec2 skyUv = rd.xz / (rd.y + 0.24);
    float cloud = fbm(vec3(skyUv * 1.5, 2.4), 4);
    cloud = smoothstep(0.58, 0.80, cloud) * smoothstep(0.025, 0.20, rd.y);
    col = mix(col, vec3(0.64, 0.68, 0.70) + uSunColor * 0.07, cloud * 0.24);
  }

  // A low, hazy Attic ridge just above the horizon.
  if (rd.y > -0.01 && rd.y < 0.20) {
    float azimuth = atan(rd.z, rd.x);
    float ridge = 0.035 + 0.018 * sin(azimuth * 2.1) + 0.010 * sin(azimuth * 5.3 + 1.2)
                + 0.008 * vnoise(vec3(azimuth * 3.0, 1.7, 0.0));
    float mask = smoothstep(ridge, ridge + 0.018, rd.y);
    vec3 hill = mix(uSkyHorizon * 0.82, vec3(0.31, 0.34, 0.30), 0.45);
    col = mix(hill, col, mask);
  }
  return col;
}

vec3 pentelic(vec3 p) {
  float broad = fbm(vec3(p.x * 0.9, p.y * 1.1, p.z * 0.9), 4);
  float grain = fbm(p * 18.0, 3);
  float vein = smoothstep(0.55, 0.78, fbm(vec3(p.x * 2.2, p.y * 0.55, p.z * 2.2) + 4.0, 4));
  vec3 c = mix(vec3(0.67, 0.645, 0.585), vec3(0.55, 0.545, 0.515), broad * 0.52);
  c = mix(c, vec3(0.49, 0.505, 0.50), vein * 0.20);
  c *= 0.95 + 0.075 * grain;
  // Warm iron-oxide weathering, weak at first but visible in the sun.
  float stain = smoothstep(0.60, 0.82, fbm(vec3(p.x * 1.1, p.y * 0.22, p.z * 1.1) + 8.0, 4));
  c = mix(c, c * vec3(1.08, 0.92, 0.78), stain * 0.12);
  return c;
}

vec3 limestoneGround(vec3 p) {
  float n = fbm(p * 0.22, 4);
  vec3 c = mix(vec3(0.315, 0.285, 0.235), vec3(0.48, 0.44, 0.36), n);
  c = mix(c, vec3(0.28, 0.31, 0.22), smoothstep(0.55, 0.78, fbm(p * 0.55 + 5.0, 3)) * 0.35);
  c *= 0.88 + 0.20 * vnoise(p * 3.5);
  return c;
}

vec3 goldColor(vec3 p) {
  return GOLD * (0.84 + 0.16 * fbm(p * 3.0, 2));
}

vec3 ivoryColor(vec3 p) {
  return mix(IVORY * 0.84, IVORY * 1.08, fbm(p * 4.0 + 3.0, 3));
}

// Frieze panel coordinates: triglyphs centred over columns and intercolumniations.
float friezeDistanceToTriglyph(vec3 p, vec3 n, out float panelIndex) {
  bool frontFace = abs(n.z) >= abs(n.x);
  float u = frontFace ? p.x : p.z;
  float origin = frontFace ? COL_XSIDE : COL_Z0;
  float cell = (u + origin) / (COL_SPACING * 0.5);
  float nearest = floor(cell + 0.5);
  panelIndex = floor(cell);
  return abs(cell - nearest) * (COL_SPACING * 0.5);
}

vec3 metopeFigure(vec2 uv, float motif) {
  // UV is the panel interior in [-1,1]. A small repertory of carved bodies:
  // centaurs, Amazon warriors, and fallen Greeks.
  float d = 100.0;
  float head = length(uv - vec2(-0.10, 0.28)) - 0.13;
  float torso = sdEllipse2D(uv - vec2(-0.10, -0.02), vec2(0.18, 0.30));
  float shield = length(uv - vec2(0.38, 0.02)) - 0.28;
  float spear = abs(uv.x - 0.62) - 0.025;
  d = min(head, min(torso, min(shield, spear)));

  if (motif > 1.5) {
    // Horse-bodied centaur: a heavier barrel and four legs.
    float barrel = sdEllipse2D(uv - vec2(0.12, -0.20), vec2(0.42, 0.18));
    float neck = sdCapsule(vec3(uv, 0.0), vec3(0.28, 0.05, 0.0), vec3(0.38, 0.42, 0.0), 0.08);
    float legA = sdCapsule(vec3(uv, 0.0), vec3(-0.12, -0.18, 0.0), vec3(-0.22, -0.58, 0.0), 0.055);
    float legB = sdCapsule(vec3(uv, 0.0), vec3(0.24, -0.18, 0.0), vec3(0.34, -0.58, 0.0), 0.055);
    d = min(d, min(barrel, min(neck, min(legA, legB))));
  } else if (motif > 0.5) {
    // Amazon with a bow and a crescent shield.
    float bow = abs(length(uv - vec2(-0.26, 0.02)) - 0.30) - 0.023;
    float limb = sdCapsule(vec3(uv, 0.0), vec3(-0.22, -0.06, 0.0), vec3(-0.52, 0.24, 0.0), 0.045);
    d = min(d, min(bow, limb));
  } else {
    // Fallen warrior: one arm thrown back, a round shield on the ground.
    float arm = sdCapsule(vec3(uv, 0.0), vec3(-0.18, -0.10, 0.0), vec3(-0.50, -0.34, 0.0), 0.05);
    float leg = sdCapsule(vec3(uv, 0.0), vec3(0.04, -0.32, 0.0), vec3(-0.16, -0.64, 0.0), 0.06);
    d = min(d, min(arm, leg));
  }
  return vec3(d, d, d);
}

vec3 friezeColor(vec3 p, vec3 n, out bool isMetope, out float relief) {
  float panelIndex;
  float dist = friezeDistanceToTriglyph(p, n, panelIndex);
  float v = clamp((p.y - ARCH_Y1) / (FRIEZE_Y1 - ARCH_Y1), 0.0, 1.0);
  isMetope = false;
  relief = 0.0;
  if (dist < 0.32) {
    // The blue triglyph, with three dark channels cut into it.
    float groove = smoothstep(0.045, 0.0, abs(fract((dist + 0.32) / 0.213) - 0.5) * 0.213 - 0.025);
    return mix(PAINT_BLUE * 0.70, PAINT_BLUE * 1.25, groove);
  }

  bool frontFace = abs(n.z) >= abs(n.x);
  float panelWidth = COL_SPACING * 0.5 - 0.66;
  float u = (frontFace ? p.x : p.z);
  float cell = (u + (frontFace ? COL_XSIDE : COL_Z0)) / (COL_SPACING * 0.5);
  float panelU = (fract(cell + 0.5) - 0.5) * (COL_SPACING * 0.5) / max(panelWidth * 0.5, 0.1);
  vec2 uv = vec2(panelU * 1.45, (v - 0.5) * 2.55);
  float motif = hash12(vec2(panelIndex, frontFace ? 3.0 : 7.0)) * 3.0;
  vec3 figure = metopeFigure(uv, motif);
  float body = figure.x;
  // A shallow recessed background with a white marble body.
  float fig = smoothstep(0.025, -0.035, body);
  isMetope = true;
  relief = fig;
  vec3 bg = mix(PAINT_RED * 0.72, PAINT_RED * 0.95, v) * (0.78 + 0.12 * fbm(p * 5.0, 2));
  return mix(bg, pentelic(p) * 1.02, fig);
}

float metopeRelief(vec3 p, vec3 n) {
  float panelIndex;
  float dist = friezeDistanceToTriglyph(p, n, panelIndex);
  float v = clamp((p.y - ARCH_Y1) / (FRIEZE_Y1 - ARCH_Y1), 0.0, 1.0);
  if (dist < 0.32) {
    float g = abs(fract((dist + 0.32) / 0.213) - 0.5);
    return 0.035 + 0.006 * smoothstep(0.18, 0.48, g);
  }
  bool frontFace = abs(n.z) >= abs(n.x);
  float panelWidth = COL_SPACING * 0.5 - 0.66;
  float u = frontFace ? p.x : p.z;
  float cell = (u + (frontFace ? COL_XSIDE : COL_Z0)) / (COL_SPACING * 0.5);
  float panelU = (fract(cell + 0.5) - 0.5) * (COL_SPACING * 0.5) / max(panelWidth * 0.5, 0.1);
  vec2 uv = vec2(panelU * 1.45, (v - 0.5) * 2.55);
  float motif = hash12(vec2(panelIndex, frontFace ? 3.0 : 7.0)) * 3.0;
  float body = metopeFigure(uv, motif).x;
  return 0.008 + smoothstep(0.055, -0.02, body) * 0.055;
}

// -----------------------------------------------------------------------------
// Lighting and shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 32; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.78, 0.018, 0.95);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.03 + 0.18 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.55 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  float e = max(0.0030, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

bool nearExteriorColumn(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.y < -0.1 || p.y > COL_H + 0.45 || abs(p.x) > 16.2 || abs(p.z) > 34.3) return false;
  float best = 1e5;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    float d = length(p.xz - vec2(x, -COL_Z0));
    if (d < best) { best = d; center = vec2(x, -COL_Z0); }
    d = length(p.xz - vec2(x, COL_Z0));
    if (d < best) { best = d; center = vec2(x, COL_Z0); }
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    float d = length(p.xz - vec2(-COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(-COL_XSIDE, z); }
    d = length(p.xz - vec2(COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(COL_XSIDE, z); }
  }
  return best < COL_R * 1.32;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.66;
  metalness = 0.0;

  bool insideCella = p.y > 0.0 && p.y < 12.9 &&
                     abs(p.x) < CELLA_HX - 0.9 && abs(p.z) < CELLA_HZ - 0.9;

  if (p.y > ENT_TOP && p.y < PED_TOP + 0.3 && abs(abs(p.z) - PED_Z) < 0.07) {
    albedo = mix(vec3(0.012, 0.030, 0.095), vec3(0.035, 0.065, 0.145), fbm(p * 2.2, 3));
    roughness = 0.8;
    return;
  }

  // Gilded apex acroterion, sitting on the raking cornice.
  if (p.y > PED_TOP + 0.28 && abs(p.x) < 1.1 &&
      abs(abs(p.z) - PED_CORNICE_Z) < 0.55) {
    albedo = goldColor(p);
    metalness = 0.72;
    roughness = 0.32;
    return;
  }

  // The peristyle soffits are painted ceilings, not black voids. Keep the
  // paint low-frequency so the grazing view does not alias into moiré.
  if ((abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.4 && n.y < -0.15) ||
      (abs(p.y - ENT_Y) < 0.26 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.15)) {
    albedo = mix(vec3(0.075, 0.105, 0.170), vec3(0.135, 0.125, 0.100),
                 0.35 + 0.30 * fbm(p * 0.16, 2));
    roughness = 0.88;
    return;
  }

  if (p.z > -21.2 && p.z < -20.0 && abs(p.x) < 8.8 && p.y > 0.4 && p.y < 12.6) {
    albedo = mix(vec3(0.34, 0.31, 0.255), vec3(0.47, 0.43, 0.36),
                 0.30 + 0.25 * fbm(p * 0.32, 2));
    roughness = 0.64;
    return;
  }

  // The Panathenaic frieze runs around the top of the cella wall.
  bool cellaBand = p.y > 10.10 && p.y < 11.42 &&
    ((abs(p.x) > 9.20 && abs(p.x) < 10.20 && abs(p.z) < 29.9) ||
     (abs(p.z) > 29.05 && abs(p.z) < 30.20 && abs(p.x) < 10.2));
  if (cellaBand) {
    float along = abs(p.x) > 9.20 ? p.z : p.x;
    float meander = smoothstep(0.86, 0.97, 0.5 + 0.5 * sin(along * 12.0));
    albedo = mix(pentelic(p) * 0.96, vec3(0.045, 0.10, 0.22), 0.36);
    albedo = mix(albedo, vec3(0.34, 0.24, 0.10), meander * 0.25);
    roughness = 0.64;
    return;
  }

  if (p.y > 11.40 && p.y < 12.35 && abs(p.x) < 9.6 && p.z > -29.0 && p.z < 3.0) {
    albedo = mix(vec3(0.105, 0.120, 0.145), vec3(0.18, 0.16, 0.13),
                 0.30 + 0.20 * fbm(p * 0.20, 2));
    roughness = 0.88;
    return;
  }

  bool shrineBack = p.z > -21.55 && p.z < -20.95 && abs(p.x) < 3.8 && p.y > 0.3 && p.y < 11.2;
  bool shrineCeil = p.y > 10.55 && p.y < 11.30 && abs(p.x) < 3.9 && p.z > -25.9 && p.z < -20.9;
  bool shrineSide = abs(p.x) > 3.15 && abs(p.x) < 3.95 && p.y > 0.3 && p.y < 11.2 && p.z > -25.9 && p.z < -20.9;
  if (shrineBack || shrineCeil || shrineSide) {
    albedo = mix(vec3(0.075, 0.115, 0.185), vec3(0.20, 0.155, 0.085),
                 0.28 + 0.25 * fbm(p * 0.35, 2));
    float trim = smoothstep(0.075, 0.0, abs(p.y - 0.55)) +
                 smoothstep(0.075, 0.0, abs(p.y - 10.35)) +
                 smoothstep(0.075, 0.0, abs(abs(p.x) - 3.28));
    albedo = mix(albedo, goldColor(p) * 0.52, min(trim, 1.0) * 0.45);
    roughness = 0.78;
    metalness = min(trim, 1.0) * 0.30;
    return;
  }

  // Ground and steps.
  if (p.y < 0.08) {
    albedo = p.y > -0.12 ? pentelic(p) : limestoneGround(p);
    roughness = p.y > -0.12 ? 0.55 : 0.92;
    return;
  }

  // Athena and the bronze doors.
  if (p.z > -25.9 && p.z < -20.3 && abs(p.x) < 2.9 && p.y < 11.6) {
    interior = true;
    vec3 q = p - vec3(0.0, 0.0, -23.15);

    // Gilded plinth and marble step.
    if (q.y < 0.62) {
      albedo = mix(vec3(0.30, 0.255, 0.18), goldColor(p) * 0.55,
                   smoothstep(0.10, 0.55, q.y));
      roughness = 0.40;
      metalness = 0.28;
      return;
    }

    // Ivory flesh: face, neck, forearms, hands, feet and the tiny Nike.
    float skin = 0.0;
    if (q.y > 8.35 && q.y < 9.62 && abs(q.x) < 0.58 && q.z < 0.16) skin = 1.0;
    if (q.y > 8.05 && q.y < 8.55 && abs(q.x) < 0.30) skin = 1.0;
    if (q.y > 6.05 && q.y < 8.25 && abs(q.x) > 0.66 && abs(q.x) < 1.52 && q.z < 0.22) skin = 0.8;
    if (q.y < 0.97 && q.z < 0.18) skin = 1.0;
    if (q.x > 1.15 && q.y > 8.15 && q.y < 8.95 && q.z < -0.82) skin = 0.8;

    if (skin > 0.5) {
      albedo = vec3(0.57, 0.46, 0.33) * (0.92 + 0.08 * fbm(p * 4.0, 2));
      roughness = 0.40;
      metalness = 0.0;
      return;
    }

    // The shield is bronze with gilded and ivory relief.
    if (q.x < -0.15 && q.y > 1.2 && q.y < 4.35) {
      vec2 sh = q.xy - vec2(-1.38, 2.72);
      float radius = length(sh);
      float ring = smoothstep(0.10, 0.0, abs(radius - 1.05)) +
                   smoothstep(0.08, 0.0, abs(radius - 0.62));
      float angle = atan(sh.y, sh.x);
      float figures = smoothstep(0.42, 0.62, 0.5 + 0.5 * sin(angle * 9.0 + 1.3)) *
                      smoothstep(0.20, 0.08, abs(radius - 0.78));
      albedo = mix(vec3(0.18, 0.115, 0.055), vec3(0.50, 0.40, 0.28), min(ring, 1.0) * 0.55);
      albedo = mix(albedo, vec3(0.42, 0.34, 0.24), figures * 0.35);
      albedo = mix(albedo, goldColor(p) * 0.38, 0.25);
      if (radius < 0.22) albedo = vec3(0.47, 0.39, 0.28);
      roughness = 0.34;
      metalness = 0.48;
      return;
    }

    // Gorgoneion on the aegis, and the dark painted eyes of the ivory face.
    if (length(q - vec3(0.0, 7.56, -0.58)) < 0.23) {
      albedo = vec3(0.53, 0.44, 0.32);
      roughness = 0.38;
      metalness = 0.0;
      return;
    }
    if (q.y > 8.93 && q.y < 9.035 && abs(q.x) > 0.115 && abs(q.x) < 0.245 && q.z < -0.33) {
      albedo = vec3(0.16, 0.12, 0.085);
      roughness = 0.48;
      return;
    }

    // Gold drapery, helmet, aegis and attributes, broken up by soft patina.
    float goldPatina = 0.78 + 0.22 * fbm(p * 1.7 + 2.0, 3);
    albedo = goldColor(p) * (q.y > 9.15 ? 0.78 : 0.68) * goldPatina;
    roughness = q.y > 9.15 ? 0.30 : (0.34 + 0.08 * fbm(p * 2.4, 2));
    metalness = 0.30;
    return;
  }

  bool inDoorVolume = p.z > -CELLA_HZ && p.z < -CELLA_HZ + 1.8 &&
                      p.y < 7.35 && abs(p.x) < 2.2;
  if (inDoorVolume) {
    albedo = BRONZE;
    roughness = 0.48;
    metalness = 0.42;
    return;
  }

  // Interior floor, ceiling, walls and painted frieze.
  if (insideCella) {
    interior = true;
    if (p.y < 0.22) {
      albedo = pentelic(p) * 0.82;
      albedo = mix(albedo, vec3(0.38, 0.35, 0.30), smoothstep(0.0, 0.16, p.y) * 0.35);
      roughness = 0.34;
      return;
    }
    if (p.y > 12.25) {
      albedo = mix(vec3(0.040, 0.060, 0.095), vec3(0.075, 0.070, 0.055),
                   0.35 + 0.30 * fbm(p * 0.22, 2));
      roughness = 0.88;
      metalness = 0.0;
      return;
    }
    if (p.y > 5.3 && p.y < 6.0 && abs(p.x) > 5.8 && abs(p.x) < 8.3) {
      albedo = pentelic(p) * 0.86;
      roughness = 0.6;
      return;
    }
    albedo = mix(vec3(0.43, 0.40, 0.34), vec3(0.54, 0.50, 0.42),
                 0.35 + 0.25 * fbm(p * 0.45, 2));
    roughness = 0.52;
    return;
  }

  // Entablature, frieze and tympanum.
  bool outerEntablature = abs(p.z) > 34.20 || abs(p.x) > 15.25;
  if (p.y > ARCH_Y1 - 0.2 && p.y < ENT_TOP + 0.3 && abs(p.x) < 17.0 && abs(p.z) < 35.7) {
    if (outerEntablature && p.y > ARCH_Y1 - 0.02 && p.y < FRIEZE_Y1) {
      if (abs(p.z) > 34.74 && abs(p.x) < 15.0) {
        albedo = pentelic(p) * 1.04;
        roughness = 0.62;
        return;
      }
      bool isMetope;
      float relief;
      albedo = friezeColor(p, n, isMetope, relief);
      roughness = isMetope ? 0.68 : 0.56;
      return;
    }
    albedo = pentelic(p) * 0.93;
    roughness = 0.54;
    return;
  }

  // Pediment sculpture, gable and roof.
  if (p.y > ENT_TOP - 0.1) {
    if (abs(p.z) > 34.6 && p.y < PED_TOP + 0.2) {
      // Pale marble sculpture and raking cornice in front of the dark tympanum.
      if (p.y > PED_TOP - 0.35 && n.y > 0.4) {
        albedo = goldColor(p);
        metalness = 0.72;
        roughness = 0.32;
        return;
      }
      albedo = pentelic(p) * 1.02;
      roughness = 0.62;
      return;
    }
    // Marble roof tiles, with shallow joints and a quiet warm patina.
    // Keep the roof to broad marble mottling only. A 1.18 m tile grid
    // aliased into a spray of bright/dark specks when the low roof was seen
    // at a grazing angle, which read as ray-marching noise above the pediment.
    albedo = mix(pentelic(p) * 0.86, vec3(0.46, 0.44, 0.40), 0.25);
    roughness = 0.64;
    return;
  }

  // Columns, porches, cella and walls.
  albedo = pentelic(p);
  vec2 fluteCenterMat;
  if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, fluteCenterMat)) {
    float fa = atan(p.z - fluteCenterMat.y, p.x - fluteCenterMat.x);
    float phase = fa * 20.0;
    float aa = 1.0 - smoothstep(0.8, 1.9, fwidth(phase));
    float flute = 0.5 + 0.5 * cos(phase);
    albedo *= mix(1.0, 0.94 + 0.06 * flute, aa);
  }
  roughness = 0.54;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  vec3 geometricNormal = n;

  // Snap the large planar orders to exact normals.
  if (!interior) {
    if (abs(p.z) > 34.40 && abs(p.z) < 34.78 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (abs(p.x) > 15.7 && abs(p.x) < 16.1 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    // Entablature faces, cornice soffits and the cella walls are planar.
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.z) > 34.20 && abs(p.z) < 35.60 && abs(n.z) > 0.30) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.x) > 15.25 && abs(p.x) < 16.65 && abs(n.x) > 0.30) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    if (abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.5 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (abs(p.y - ENT_Y) < 0.24 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (p.y > 0.2 && p.y < CELLA_TOP - 0.1) {
      if (abs(abs(p.z) - CELLA_HZ) < 0.35 && abs(p.x) < CELLA_HX) {
        n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
      }
      if (abs(abs(p.x) - CELLA_HX) < 0.35 && abs(p.z) < CELLA_HZ) {
        n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
      }
    }

    // The tympanum is the flat painted gable end between the raking cornices.
    if (p.y > ENT_TOP && p.y < PED_TOP && abs(abs(p.z) - PED_Z) < 0.08 &&
        abs(p.x) < 15.9) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }

    // Exterior colonnade shafts: snap the radial normal, then add the shallow
    // twenty-flute relief tangentially. fwidth fades the pattern before it can
    // alias into fan-shaped moiré at the silhouettes.
    vec2 shaftCenter;
    if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, shaftCenter)) {
      vec3 radial = vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y);
      n = normalize(radial);
      float fa = atan(radial.z, radial.x);
      float phase = fa * 20.0;
      float aa = 1.0 - smoothstep(0.9, 2.0, fwidth(phase));
      vec3 tangent = normalize(vec3(-radial.z, 0.0, radial.x));
      n = normalize(n + tangent * cos(phase) * 0.095 * aa);
    }
  }

  float viewDistance = length(p - uCameraPos);
  float bumpFade = 1.0 - smoothstep(30.0, 90.0, viewDistance);
  // Keep the order's planar marble calm; only the distant ground and the
  // statue receive high-frequency surface detail.
  if (metalness < 0.5 && p.y < 0.25) {
    n = detailNormal(n, p, 22.0, 0.0018 * bumpFade);
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  float shadow;
  if (NdotL > 0.001) {
    // The open peristyle is kept as a smooth, sunlit order. Tracing its dense
    // roof and colonnade produced a black facade at low sun; the ground still
    // receives true raymarched shadows.
    bool peristyle = !interior && p.y > 0.2 && p.y < ENT_TOP &&
                     abs(p.x) < 16.4 && abs(p.z) < 35.2;
    bool highOrder = !interior && p.y >= ENT_TOP;
    if (peristyle) {
      float depthShade = smoothstep(-34.7, -25.0, p.z);
      shadow = mix(1.0, 0.20, depthShade);
      if (abs(p.x) < 10.3 && abs(p.z) < 30.2) shadow *= 0.46;
      if (abs(p.z) < 32.2 && abs(p.x) < 9.8) shadow *= 0.55;
    } else if (highOrder) {
      shadow = 1.0;
    } else {
      shadow = softShadow(p + geometricNormal * 0.055 + L * 0.018, L, 0.02, 58.0, 5.5);
      if (interior) shadow *= smoothstep(0.0, 0.6, max(dot(n, normalize(vec3(0.0, 0.1, -1.0))), 0.0));
    }
  } else {
    shadow = 0.0;
  }

  vec2 fillColumn;
  bool columnFill = !interior && nearExteriorColumn(p, fillColumn);
  float columnDepth = smoothstep(-34.2, -10.0, p.z);
  if (columnFill) shadow = mix(1.0, 0.24, columnDepth);

  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.58, 1.0, ao);
  }

  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(220.0, 8.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.05 + 0.40 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.80, 0.24, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.6 * specularWeight;

  vec3 skyAmbient = mix(uGroundColor * 0.38,
                        mix(uSkyHorizon, uSkyZenith, 0.52),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength;

  if (interior) {
    // Cool daylight from the doors, a warm bounce from the marble floor.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.30, 0.26, 0.20) * ao * 0.80;
    ambient += albedo * vec3(0.20, 0.17, 0.12) * fromDoor * ao * 0.70;
    ambient += albedo * vec3(0.055, 0.075, 0.10) * clamp(n.y, 0.0, 1.0) * ao;
  } else {
    // The white marble takes a slight warm bounce from the Acropolis rock.
    ambient += albedo * vec3(0.10, 0.075, 0.045) * ao * 0.10;
    // The deep cornice and pediment soffits catch strong bounce from the
    // stylobate; without it they read as black gaps between the orders.
    if (n.y < -0.08 && p.y > ENT_Y - 0.4 && p.y < PED_TOP + 1.2 && abs(p.z) > 33.8) {
      ambient += albedo * vec3(0.36, 0.33, 0.27) * ao * 0.45;
    }
  }

  vec3 color = diffuse + specular + ambient;

  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.28 + fresnel * 0.06) * ao;
  }

  if (columnFill) color += albedo * vec3(0.26, 0.225, 0.185) * ao * (1.0 - 0.55 * columnDepth);

  // Atmospheric haze outside.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0048, 2.1));
    vec3 haze = mix(uSkyHorizon, vec3(0.61, 0.68, 0.74), 0.35) * 0.85;
    color = mix(color, haze, clamp(fog, 0.0, 0.42));
  }

  return color;
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 240.0;

  for (int i = 0; i < 330; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0009 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.74, 0.46, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(abs(ro.x), CELLA_HX - 0.6) *
                       step(abs(ro.z), CELLA_HZ - 0.6) *
                       step(0.4, ro.y) * step(ro.y, CELLA_TOP - 0.4);

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p, t);
    color = shadeSurface(p, n, ro, rd, t, insideCamera);
  } else {
    color = skyColor(rd);
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.19, 0.16);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
`,O0=`#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uPrevious;
uniform float uWeight;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 scene = texture(uScene, vUv).rgb;
  vec3 previous = texture(uPrevious, vUv).rgb;
  fragColor = vec4(mix(previous, scene, uWeight), 1.0);
}
`,L0=`#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 a = texture(uSource, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  vec3 b = texture(uSource, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  vec3 c = texture(uSource, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  vec3 d = texture(uSource, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  vec3 color = (a + b + c + d) * 0.25;
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  float contribution = smoothstep(uThreshold, uThreshold + 0.7, luma);
  fragColor = vec4(color * contribution, 1.0);
}
`,D0=`#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform vec2 uDirection;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 sum = texture(uSource, vUv).rgb * 0.2270270270;
  sum += texture(uSource, vUv + uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv - uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv + uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  sum += texture(uSource, vUv - uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  fragColor = vec4(sum, 1.0);
}
`,N0=`#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform vec2 uSceneTexel;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uTime;
uniform float uInside;
uniform float uLetterbox;

in vec2 vUv;
out vec4 fragColor;

vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;
  float aberration = dot(centered, centered) * 0.0012;
  vec3 color;
  color.r = texture(uScene, uv + centered * aberration).r;
  color.g = texture(uScene, uv).g;
  color.b = texture(uScene, uv - centered * aberration).b;

  // Light unsharp mask to recover the snap lost by rendering at a lower
  // internal resolution and upscaling.
  vec3 blur = (
    texture(uScene, uv + vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv - vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv + vec2(0.0, uSceneTexel.y)).rgb +
    texture(uScene, uv - vec2(0.0, uSceneTexel.y)).rgb
  ) * 0.25;
  // Keep this light: a stronger mask makes one-pixel silhouette steps read as
  // dotted edges along cornices and pediments.
  color += (color - blur) * 0.07;

  vec3 bloom = texture(uBloom, uv).rgb;
  color += bloom * uBloomStrength;

  color *= uExposure;
  color = aces(color);

  float shadows = smoothstep(0.0, 0.32, dot(color, vec3(0.333)));
  color = mix(color * vec3(0.94, 0.96, 1.02), color, shadows);

  // Interiors get a touch more warmth and shadow lift to hold the marble detail.
  color = mix(color, color * vec3(1.045, 1.005, 0.945) + vec3(0.005, 0.003, 0.001), uInside);

  vec3 curved = smoothstep(0.02, 0.97, color);
  color = mix(color, curved, 0.16);
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(vec3(luma), color, 1.055);

  float vignette = smoothstep(0.9, 0.16, length(centered * vec2(1.0, 0.94)));
  color *= mix(0.55, 1.0, vignette);

  float grain = hash(uv * uResolution + uTime) - 0.5;
  float grainScale = mix(1.0, 0.30, uInside);
  color += grain * (0.012 + 0.012 * (1.0 - shadows)) * grainScale;

  color = pow(max(color, 0.0), vec3(1.0 / 2.2));

  // thin cinematic top and bottom framing
  float bar = uLetterbox * 0.035;
  float inFrame = step(bar, uv.y) * step(uv.y, 1.0 - bar);
  color *= mix(0.93, 1.0, inFrame);

  fragColor = vec4(color, 1.0);
}
`,z0=24,Ss=21e5,I0=[0,1,0],q0={pantheon:A0,parthenon:P0},wn={speed:{label:"Quick",scale:.54},balanced:{label:"Balanced",scale:.72},fine:{label:"Fine",scale:.9}};function As(e,n,t){const o=e.createShader(n);if(e.shaderSource(o,t),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const s=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Shader compilation failed:
${s}`)}return o}function Yn(e,n,t){const o=As(e,e.VERTEX_SHADER,n),s=As(e,e.FRAGMENT_SHADER,t),i=e.createProgram();if(e.attachShader(i,o),e.attachShader(i,s),e.linkProgram(i),e.deleteShader(o),e.deleteShader(s),!e.getProgramParameter(i,e.LINK_STATUS)){const r=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Program link failed:
${r}`)}return i}function Gn(e,n){const t=new Map;return o=>(t.has(o)||t.set(o,e.getUniformLocation(n,o)),t.get(o))}function xt(e){const n=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/n,e[1]/n,e[2]/n]}function Ps(e,n){return[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]}function uo(e){return Math.hypot(e[0],e[2])<20.7&&e[1]>.5&&e[1]<43}function Os(e,n){let t=1,o=0,s=e;for(;s>0;)t/=n,o+=t*(s%n),s=Math.floor(s/n);return o}function jn(e,n,t){return Math.min(t,Math.max(n,e))}function Ls(e,n,t){const o=jn((t-e)/(n-e),0,1);return o*o*(3-2*o)}function _t([e,n,t]){const o=s=>s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);return[o(e),o(n),o(t)]}function po(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}class k0{constructor(n,t={}){if(this.canvas=n,this.options=t,this.gl=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,desynchronized:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),!this.gl)throw new Error("WebGL2 is not available in this browser. The Pantheon needs WebGL2 to render its signed distance field.");this.gl.getExtension("OES_texture_float_linear"),this.anisotropy=null;const o=this.gl.getExtension("EXT_texture_filter_anisotropic");o&&(this.anisotropy={extension:o,max:this.gl.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}),this.hasHdr=!!(this.gl.getExtension("EXT_color_buffer_float")||this.gl.getExtension("EXT_color_buffer_half_float")),this.sceneKey="pantheon",this.qualityKey="balanced",this.qualityScale=wn[this.qualityKey].scale,this.exposure=1,this.readyNotified=!1,this.disposed=!1,this.running=!0,this.needsRender=!0,this.resetAccum=!0,this.sample=0,this.accumLatest=0,this.inscriptionTexture=null,this.renderTargets=null,this.resizeObserver=null,this.raf=0,this.lastFrameTime=0,this.lastTickTime=0,this.dragging=!1,this.activePointer=null,this.pointers=new Map,this.pointerMoved=!1,this.pinchDistance=0,this.lastPointer={x:0,y:0},this.keys=new Set,this.sunValue=.34,this.sun=null,this.eye=[0,3,-58],this.yaw=0,this.pitch=0,this.fov=45,this.width=1,this.height=1,this.isInteriorView=!1,this.internalPixelRatio=1,this._createResources(),this._bindEvents(),this._updateSun(this.sunValue),this.resize(),this._startLoop()}_createResources(){const n=this.gl;n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),this.scenePrograms={},this.sceneUniforms={};for(const[o,s]of Object.entries(q0)){const i=Yn(n,Un,s);this.scenePrograms[o]=i,this.sceneUniforms[o]=Gn(n,i)}this.sceneProgram=this.scenePrograms[this.sceneKey],this.sceneUniform=this.sceneUniforms[this.sceneKey],this.accumulateProgram=Yn(n,Un,O0),this.brightProgram=Yn(n,Un,L0),this.bloomProgram=Yn(n,Un,D0),this.postProgram=Yn(n,Un,N0),this.accumulateUniform=Gn(n,this.accumulateProgram),this.brightUniform=Gn(n,this.brightProgram),this.bloomUniform=Gn(n,this.bloomProgram),this.postUniform=Gn(n,this.postProgram),this.vao=n.createVertexArray(),n.bindVertexArray(this.vao);const t=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,t),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),this.inscriptionTexture=this._createInscriptionTexture(),n.useProgram(this.sceneProgram),n.uniform1i(this.sceneUniform("uInscription"),0)}_createInscriptionTexture(){const n=this.gl,t=document.createElement("canvas");t.width=4096,t.height=1024;const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height);const s=(r,a,l,p,d)=>{const h=[...r];let y=l,_=p;const D=()=>{o.font=`600 ${y}px Georgia, "Times New Roman", serif`;const N=h.map(H=>o.measureText(H).width),S=N.reduce((H,ne)=>H+ne,0)+_*(h.length-1);return{widths:N,total:S}};let{widths:A,total:B}=D();const I=t.width-160;if(B>I){const N=I/B;y*=N,_*=N,{widths:A,total:B}=D()}o.textBaseline="middle",o.fillStyle=`rgba(35, 23, 12, ${d})`;let O=t.width/2-B/2;h.forEach((N,S)=>{o.fillText(N,O,a),O+=A[S]+_})};s("M·AGRIPPA·L·F·COS·TERTIVM·FECIT",436,344,20,.99),s("PANTHEVM·VETVSTATE·CORRVPTVM·RESTITVERVNT",746,96,10,.7);const i=n.createTexture();return n.bindTexture(n.TEXTURE_2D,i),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.anisotropy&&n.texParameterf(n.TEXTURE_2D,this.anisotropy.extension.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,this.anisotropy.max)),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,null),i}_createTexture(n,t){const o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),this.hasHdr?o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,n,t,0,o.RGBA,o.HALF_FLOAT,null):o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,n,t,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindTexture(o.TEXTURE_2D,null),s}_createTarget(n,t){const o=this.gl,s=this._createTexture(n,t),i=o.createFramebuffer();if(o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,s,0),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE){if(o.deleteFramebuffer(i),o.deleteTexture(s),this.hasHdr)return this.hasHdr=!1,this._createTarget(n,t);throw new Error("Could not create a complete WebGL render target.")}return o.bindFramebuffer(o.FRAMEBUFFER,null),{texture:s,framebuffer:i,width:n,height:t}}_disposeTargets(){if(!this.renderTargets)return;const n=this.gl;for(const t of this.renderTargets.all)n.deleteFramebuffer(t.framebuffer),n.deleteTexture(t.texture);this.renderTargets=null}_createTargets(n,t){const o=this.gl,s=this._createTarget(n,t),i=this._createTarget(n,t),r=this._createTarget(n,t),a=Math.max(1,Math.ceil(n/3)),l=Math.max(1,Math.ceil(t/3)),p=this._createTarget(a,l),d=this._createTarget(a,l);o.bindFramebuffer(o.FRAMEBUFFER,null),this.renderTargets={scene:s,accum:[i,r],bloom:[p,d],bloomWidth:a,bloomHeight:l,all:[s,i,r,p,d]},this.accumLatest=0}resize(){if(this.disposed)return;const n=this.canvas.getBoundingClientRect(),t=Math.max(320,Math.floor(n.width||window.innerWidth)),o=Math.max(240,Math.floor(n.height||window.innerHeight)),s=Math.min(window.devicePixelRatio||1,1.25);let i=Math.max(320,Math.floor(t*s*this.qualityScale)),r=Math.max(240,Math.floor(o*s*this.qualityScale));const a=i*r;if(a>Ss){const l=Math.sqrt(Ss/a);i=Math.floor(i*l),r=Math.floor(r*l)}i===this.width&&r===this.height&&this.renderTargets||(this.width=i,this.height=r,this.canvas.width=i,this.canvas.height=r,this.internalPixelRatio=i/t,this._disposeTargets(),this._createTargets(i,r),this._markDirty(!0))}setScene(n){var t;!((t=this.scenePrograms)!=null&&t[n])||n===this.sceneKey||(this.sceneKey=n,this.sceneProgram=this.scenePrograms[n],this.sceneUniform=this.sceneUniforms[n],this._markDirty(!0))}setQuality(n){!wn[n]||n===this.qualityKey||(this.qualityKey=n,this.qualityScale=wn[n].scale,this.width=0,this.height=0,this.resize())}setView(n,t=!0){this.eye=[...n.eye];const o=n.target[0]-n.eye[0],s=n.target[1]-n.eye[1],i=n.target[2]-n.eye[2],r=Math.hypot(o,i);this.yaw=Math.atan2(o,i),this.pitch=Math.atan2(s,Math.max(r,1e-5)),this.fov=n.fov||50,this.isInteriorView=!!n.interior,this.keys.clear(),this.lastTickTime=0,this._markDirty(!0)}setSun(n){this._updateSun(n),this._markDirty(!0)}setExposure(n){this.exposure=jn(n,.4,2.5),this._markDirty(!1)}_updateSun(n){const t=jn(n,0,1);this.sunValue=t;const o=.2+Math.sin(Math.PI*t)*.55,s=(t-.5)*1.55,i=Math.cos(o),r=xt([Math.sin(s)*i,Math.sin(o),-Math.cos(s)*i]),a=1-Ls(.28,.95,o),l=Ls(.15,.78,o),p=po([1,.67,.38],[1,.95,.86],l),d=2+l*.72,h=_t(po([.15,.26,.43],[.16,.38,.63],l)),y=_t(po([.96,.68,.39],[.72,.82,.9],l)),_=_t([.16,.145,.13]);this.sun={direction:r,color:_t(p),strength:d,skyZenith:h,skyHorizon:y,ground:_,ambient:.31+l*.12,lowSun:a},this.isInteriorView=uo(this.eye),this._markDirty(!0)}_markDirty(n=!0){this.disposed||(n&&(this.resetAccum=!0,this.sample=0),this.needsRender=!0)}_startLoop(){const n=t=>{this.disposed||(this.raf=requestAnimationFrame(n),!(!this.running||document.hidden)&&(this._advanceMovement(t),(this.needsRender||this.resetAccum||this.sample<z0)&&(this.needsRender=!1,this._draw(t))))};this.raf=requestAnimationFrame(n)}_advanceMovement(n){const t=Math.min(.05,Math.max(0,(n-(this.lastTickTime||n))*.001));if(this.lastTickTime=n,!this.keys.has("w")&&!this.keys.has("a")&&!this.keys.has("s")&&!this.keys.has("d"))return;let o=0,s=0;this.keys.has("w")&&(o+=1),this.keys.has("s")&&(o-=1),this.keys.has("d")&&(s+=1),this.keys.has("a")&&(s-=1);const i=Math.hypot(o,s);if(i<1e-4)return;o/=i,s/=i;const r=uo(this.eye),a=this.keys.has("shift")?2.15:1,l=(r?4.8:9)*a*t,p=[Math.sin(this.yaw),0,Math.cos(this.yaw)],d=[-Math.cos(this.yaw),0,Math.sin(this.yaw)];this.eye=[this.eye[0]+(p[0]*o+d[0]*s)*l,this.eye[1]+(p[1]*o+d[1]*s)*l,this.eye[2]+(p[2]*o+d[2]*s)*l],this.eye[1]=Math.max(this.eye[1],.18),this._markDirty(!0)}_cameraBasis(){const n=Math.cos(this.pitch),t=xt([Math.sin(this.yaw)*n,Math.sin(this.pitch),Math.cos(this.yaw)*n]);let o=Ps(t,I0);Math.hypot(o[0],o[1],o[2])<1e-4&&(o=[1,0,0]),o=xt(o);const s=xt(Ps(o,t));return{forward:t,right:o,up:s}}_moveAlongView(n){if(Math.abs(n)<1e-4)return;const{forward:t}=this._cameraBasis();this.eye=[this.eye[0]+t[0]*n,this.eye[1]+t[1]*n,this.eye[2]+t[2]*n],this.eye[1]=Math.max(this.eye[1],.18),this._markDirty(!0),this._notifyCameraBreak()}_isInteriorView(){if(this.sceneKey==="parthenon"){const[n,t,o]=this.eye;return Math.abs(n)<6&&o<-18&&o>-40&&t<8}return uo(this.eye)}_draw(n){var O,N;if(!this.renderTargets)return;const t=this.gl,o=this.resetAccum;o&&(this.sample=0);const s=this.sample,i=s===0?0:Os(s+1,2)-.5,r=s===0?0:Os(s+1,3)-.5,{forward:a,right:l,up:p}=this._cameraBasis(),d=this.width/Math.max(this.height,1),h=Math.min(2.2,Math.max(1,1.35/Math.max(d,.3))),y=Math.tan(this.fov*Math.PI/360)*h,_=this.sun||this._updateSun(this.sunValue)||this.sun;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.scene.framebuffer),t.viewport(0,0,this.width,this.height),t.useProgram(this.sceneProgram),t.bindVertexArray(this.vao),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.inscriptionTexture),t.uniform1i(this.sceneUniform("uInscription"),0),t.uniform2f(this.sceneUniform("uResolution"),this.width,this.height),t.uniform2f(this.sceneUniform("uJitter"),i,r),t.uniform3fv(this.sceneUniform("uCameraPos"),this.eye),t.uniform3fv(this.sceneUniform("uCameraRight"),l),t.uniform3fv(this.sceneUniform("uCameraUp"),p),t.uniform3fv(this.sceneUniform("uCameraForward"),a),t.uniform1f(this.sceneUniform("uTanHalfFov"),y),t.uniform3fv(this.sceneUniform("uSunDir"),_.direction),t.uniform3fv(this.sceneUniform("uSunColor"),_.color),t.uniform3fv(this.sceneUniform("uSkyZenith"),_.skyZenith),t.uniform3fv(this.sceneUniform("uSkyHorizon"),_.skyHorizon),t.uniform3fv(this.sceneUniform("uGroundColor"),_.ground),t.uniform1f(this.sceneUniform("uSunStrength"),_.strength),t.uniform1f(this.sceneUniform("uAmbientStrength"),_.ambient),t.drawArrays(t.TRIANGLES,0,3);const D=this.renderTargets.accum[this.accumLatest],A=1-this.accumLatest,B=this.renderTargets.accum[A];t.bindFramebuffer(t.FRAMEBUFFER,B.framebuffer),t.viewport(0,0,this.width,this.height),t.useProgram(this.accumulateProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.scene.texture),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,D.texture),t.uniform1i(this.accumulateUniform("uScene"),0),t.uniform1i(this.accumulateUniform("uPrevious"),1),t.uniform1f(this.accumulateUniform("uWeight"),o?1:1/(this.sample+1)),t.drawArrays(t.TRIANGLES,0,3),this.accumLatest=A;const I=this.renderTargets.accum[this.accumLatest];t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[0].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.useProgram(this.brightProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,I.texture),t.uniform1i(this.brightUniform("uSource"),0),t.uniform2f(this.brightUniform("uTexel"),1/this.width,1/this.height),t.uniform1f(this.brightUniform("uThreshold"),2.15),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[1].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.useProgram(this.bloomProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[0].texture),t.uniform1i(this.bloomUniform("uSource"),0),t.uniform2f(this.bloomUniform("uTexel"),1/this.renderTargets.bloomWidth,1/this.renderTargets.bloomHeight),t.uniform2f(this.bloomUniform("uDirection"),1,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,this.renderTargets.bloom[0].framebuffer),t.viewport(0,0,this.renderTargets.bloomWidth,this.renderTargets.bloomHeight),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[1].texture),t.uniform2f(this.bloomUniform("uDirection"),0,1),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.width,this.height),t.useProgram(this.postProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,I.texture),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.renderTargets.bloom[0].texture),t.uniform1i(this.postUniform("uScene"),0),t.uniform1i(this.postUniform("uBloom"),1),t.uniform2f(this.postUniform("uResolution"),this.width,this.height),t.uniform2f(this.postUniform("uSceneTexel"),1/this.width,1/this.height),t.uniform1f(this.postUniform("uExposure"),this.exposure*(this._isInteriorView()?1.16:.86)),t.uniform1f(this.postUniform("uBloomStrength"),.22),t.uniform1f(this.postUniform("uTime"),n*.001),t.uniform1f(this.postUniform("uInside"),this._isInteriorView()?1:0),t.uniform1f(this.postUniform("uLetterbox"),0),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null),this.resetAccum=!1,this.sample=o?1:this.sample+1,this.lastFrameTime=n,this.readyNotified||(this.readyNotified=!0,(N=(O=this.options).onReady)==null||N.call(O))}_bindEvents(){this.onPointerDown=this._onPointerDown.bind(this),this.onPointerMove=this._onPointerMove.bind(this),this.onPointerUp=this._onPointerUp.bind(this),this.onWheel=this._onWheel.bind(this),this.onKeyDown=this._onKeyDown.bind(this),this.onKeyUp=this._onKeyUp.bind(this),this.onWindowBlur=()=>this.keys.clear(),this.onContextMenu=n=>n.preventDefault(),this.onVisibility=()=>{document.hidden?this.keys.clear():this._markDirty(!1)},this.onResize=()=>this.resize(),this.canvas.addEventListener("pointerdown",this.onPointerDown),this.canvas.addEventListener("pointermove",this.onPointerMove),this.canvas.addEventListener("pointerup",this.onPointerUp),this.canvas.addEventListener("pointercancel",this.onPointerUp),this.canvas.addEventListener("wheel",this.onWheel,{passive:!1}),this.canvas.addEventListener("contextmenu",this.onContextMenu),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),"ResizeObserver"in window?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.canvas)):window.addEventListener("resize",this.onResize),this.canvas.style.touchAction="none",this.canvas.style.cursor="grab"}_notifyCameraBreak(){var n,t;(t=(n=this.options).onCameraBreak)==null||t.call(n)}_pointerPair(){return[...this.pointers.values()]}_isTypingTarget(n){if(!(n instanceof HTMLElement))return!1;if(n.isContentEditable)return!0;const t=n.tagName;if(t==="TEXTAREA"||t==="SELECT")return!0;if(t!=="INPUT")return!1;const o=n.type;return!["range","checkbox","radio","button","submit","reset","color","file"].includes(o)}_onKeyDown(n){if(n.metaKey||n.ctrlKey||n.altKey||this._isTypingTarget(n.target))return;const t=n.key.toLowerCase();["w","a","s","d","shift"].includes(t)&&(t!=="shift"&&n.preventDefault(),this.keys.has(t)||(this.keys.add(t),t!=="shift"&&this._notifyCameraBreak()))}_onKeyUp(n){this.keys.delete(n.key.toLowerCase())}_onPointerDown(n){var t,o;if(!(n.button!==0&&n.button!==2)){n.preventDefault();try{this.canvas.setPointerCapture(n.pointerId)}catch{}if(this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointerMoved=!1,this.pointers.size===2){const[s,i]=this._pointerPair();this.pinchDistance=Math.hypot(s.x-i.x,s.y-i.y),this.dragging=!1,this.activePointer=null,(o=(t=this.options).onCameraBreak)==null||o.call(t);return}this.pointers.size===1&&(this.activePointer=n.pointerId,this.dragging=!0,this.pinchDistance=0,this.lastPointer={x:n.clientX,y:n.clientY},this.canvas.style.cursor="grabbing")}}_onPointerMove(n){if(this.pointers.has(n.pointerId)&&this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size>=2){const[i,r]=this._pointerPair(),a=Math.hypot(i.x-r.x,i.y-r.y);if(this.pinchDistance>0&&a>1){const l=(a-this.pinchDistance)*.075;this._moveAlongView(l)}this.pinchDistance=a;return}if(!this.dragging||n.pointerId!==this.activePointer)return;const t=n.clientX-this.lastPointer.x,o=n.clientY-this.lastPointer.y;if(this.lastPointer={x:n.clientX,y:n.clientY},t===0&&o===0)return;this.pointerMoved||(this.pointerMoved=!0,this._notifyCameraBreak());const s=.0042;this.yaw-=t*s,this.pitch=jn(this.pitch-o*s,-1.45,1.45),this._markDirty(!0)}_onPointerUp(n){if(this.pointers.has(n.pointerId)){this.pointers.delete(n.pointerId);try{this.canvas.releasePointerCapture(n.pointerId)}catch{}if(this.pointers.size===1){const[t]=[...this.pointers.keys()],o=this.pointers.get(t);this.activePointer=t,this.dragging=!0,this.lastPointer={x:o.x,y:o.y},this.pinchDistance=0,this.pointerMoved=!1}else this.pointers.size===0&&(this.dragging=!1,this.activePointer=null,this.pinchDistance=0,this.canvas.style.cursor="grab",this._markDirty(!1))}}_onWheel(n){n.preventDefault();const t=n.deltaMode===1?n.deltaY*33:n.deltaMode===2?n.deltaY*400:n.deltaY,o=-jn(t,-180,180)*.02;this._moveAlongView(o)}dispose(){if(this.disposed)return;this.disposed=!0,cancelAnimationFrame(this.raf),this.resizeObserver?this.resizeObserver.disconnect():window.removeEventListener("resize",this.onResize),this.canvas.removeEventListener("pointerdown",this.onPointerDown),this.canvas.removeEventListener("pointermove",this.onPointerMove),this.canvas.removeEventListener("pointerup",this.onPointerUp),this.canvas.removeEventListener("pointercancel",this.onPointerUp),this.canvas.removeEventListener("wheel",this.onWheel),this.canvas.removeEventListener("contextmenu",this.onContextMenu),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),this._disposeTargets();const n=this.gl;n.deleteTexture(this.inscriptionTexture);for(const t of Object.values(this.scenePrograms||{}))n.deleteProgram(t);n.deleteProgram(this.accumulateProgram),n.deleteProgram(this.brightProgram),n.deleteProgram(this.bloomProgram),n.deleteProgram(this.postProgram),n.deleteVertexArray(this.vao)}}const F0=["aria-hidden","inert"],H0={class:"masthead"},M0={class:"eyebrow"},B0={class:"title-row"},U0={class:"title-year"},Y0={class:"masthead-meta"},G0={class:"scene-tabs",role:"tablist","aria-label":"Choose a monument"},V0={key:0,class:"scene-tab-separator","aria-hidden":"true"},W0=["aria-selected","onClick"],j0={class:"top-tools"},X0={class:"tool-wrap"},Z0=["aria-expanded"],K0={key:0,class:"quality-menu"},$0=["onClick"],J0={class:"quality-dots","aria-hidden":"true"},Q0={class:"info-topline"},el={class:"info-intro"},nl={class:"dimension-grid"},tl={key:0},ol={class:"detail-list"},sl={class:"info-footnote"},il={class:"info-actions"},rl={class:"place-label","aria-live":"polite"},al={class:"place-kicker"},ll={class:"place-detail"},cl={class:"sun-panel"},fl={class:"sun-heading"},dl={class:"sun-value"},ul=["value"],pl={class:"view-dock","aria-label":"Camera views"},hl=["onClick"],ml={class:"view-number"},vl={class:"view-name"},gl={class:"footer"},bl={key:0,class:"free-view-note"},yl={key:0,class:"loading-screen"},xl={class:"loading-mark"},_l={class:"loading-eyebrow"},Cl={class:"loading-corner loading-corner-left"},Tl={key:0,class:"error-screen"},El={class:"error-inner"},wl={__name:"App",setup(e){const n=new URLSearchParams(window.location.search),t=n.get("scene"),o=t&&In[t]?t:"pantheon",s=In[o],i=n.get("view"),r=i&&s.views.some(f=>f.id===i)?i:s.defaultView,a=Number.parseFloat(n.get("sun")??""),l=Number.isFinite(a)?Math.min(1,Math.max(0,a)):.34,p=Ce(null),d=Ar(null),h=Ce(!1),y=Ce(!0),_=Ce(""),D=Ce(o),A=Ce(r),B=Ce(!1),I=Ce(!1),O=Ce(!1),N=Ce("balanced"),S=Ce(l),H=Ce(!1),ne=Ce(!1),K=Ce(!0);let k=null,W=null,G=null,Q=null,R=0;const M=Ae(()=>In[D.value]),ae=Ae(()=>M.value.views),Ne=Ae(()=>Object.fromEntries(ae.value.map(f=>[f.id,f]))),te=Ae(()=>A.value?Ne.value[A.value]:null),V=Ae(()=>M.value.info),$=Ae(()=>D.value==="parthenon"?"ATHENS · 447 BC":"ROMA · AD CXXVI"),$e=Ae(()=>D.value==="parthenon"?"Composing the Doric order":"Composing the coffered vault"),On=Ae(()=>te.value?te.value.interior?"INTERIOR":"EXTERIOR":"FREE VIEW"),Je=Ae(()=>te.value?te.value.detail:"A free camera"),Te=Ae(()=>S.value<.3?"Morning":S.value>.7?"Evening":"Noon"),pt=Ae(()=>{var f;return((f=wn[N.value])==null?void 0:f.label)||"Balanced"}),ht=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;Fo(async()=>{R=performance.now(),document.title=`${M.value.name} — An SDF Study`,W=window.setTimeout(()=>{K.value=!1},9e3),await ii();try{d.value=new k0(p.value,{onReady:()=>{const u=Math.max(0,(ht?80:650)-(performance.now()-R));k=window.setTimeout(()=>{h.value=!0,y.value=!1},u)},onCameraBreak:()=>{A.value&&(A.value=null,B.value=!0,K.value=!1)}}),d.value.setScene(D.value),d.value.setView(Ne.value[A.value]||ae.value[0],!0),d.value.setSun(S.value),d.value.setQuality(N.value)}catch(f){_.value=f instanceof Error?f.message:String(f),y.value=!1}}),Dt(()=>{var f;window.clearTimeout(k),window.clearTimeout(W),window.clearTimeout(G),window.clearTimeout(Q),(f=d.value)==null||f.dispose()});function Zt(f){if(ne.value||!d.value||f===D.value||!In[f])return;const u=In[f];ne.value=!0,I.value=!1,O.value=!1,G=window.setTimeout(()=>{D.value=f,document.title=`${u.name} — An SDF Study`;const m=u.views.find(v=>v.id===u.defaultView)||u.views[0];A.value=m.id,d.value.setScene(f),d.value.setView(m,!0),B.value=!1,Q=window.setTimeout(()=>{ne.value=!1},120)},210)}function Qe(f){if(ne.value||!d.value)return;const u=Ne.value[f];if(u){if(A.value===f){ne.value=!0,G=window.setTimeout(()=>{d.value.setView(u,!0),ne.value=!1},180);return}ne.value=!0,I.value=!1,O.value=!1,G=window.setTimeout(()=>{d.value.setView(u,!0),A.value=f,B.value=!1,Q=window.setTimeout(()=>{ne.value=!1},120)},210)}}function Ln(f){var m;const u=Number(f.target.value);S.value=u,(m=d.value)==null||m.setSun(u)}function Fn(f){var u;wn[f]&&(N.value=f,O.value=!1,(u=d.value)==null||u.setQuality(f))}function ln(){I.value=!I.value,O.value=!1}function mt(){H.value=!H.value,I.value=!1,O.value=!1}function c(f){const u=f.target;if(u instanceof HTMLElement&&["INPUT","TEXTAREA","SELECT"].includes(u.tagName)){f.key==="Escape"&&(I.value=!1,O.value=!1);return}if(f.key>="1"&&f.key<="8"){const m=ae.value[Number(f.key)-1];m&&Qe(m.id);return}if(f.key.toLowerCase()==="h"){mt();return}if(f.key.toLowerCase()==="i"){ln();return}if(f.key==="Escape"&&(I.value=!1,O.value=!1),f.key.toLowerCase()==="q"){const m=Object.keys(wn),v=m.indexOf(N.value);Fn(m[(v+1)%m.length])}}return window.addEventListener("keydown",c),Dt(()=>window.removeEventListener("keydown",c)),(f,u)=>(re(),le("div",{class:Pe(["experience",{"is-ready":h.value,"ui-hidden":H.value,"is-wiping":ne.value,"is-loading":y.value}])},[x("canvas",{ref_key:"canvas",ref:p,class:"canvas","aria-label":"Real-time ray-marched model of the Pantheon in Rome"},null,512),u[27]||(u[27]=x("div",{class:"cinematic-falloff","aria-hidden":"true"},null,-1)),u[28]||(u[28]=x("div",{class:"grain","aria-hidden":"true"},null,-1)),x("div",{class:"ui","aria-hidden":H.value,inert:H.value?"":null},[x("header",H0,[x("div",M0,[u[3]||(u[3]=x("span",{class:"eyebrow-dot"},null,-1)),x("span",null,Z(M.value.eyebrow[0]),1),u[4]||(u[4]=x("span",{class:"eyebrow-slash"},"/",-1)),x("span",null,Z(M.value.eyebrow[1]),1)]),x("div",B0,[x("h1",null,Z(M.value.name),1),x("span",U0,Z(M.value.year),1)]),x("div",Y0,[u[5]||(u[5]=x("span",{class:"rule"},null,-1)),x("p",null,Z(M.value.subtitle),1)]),x("div",G0,[(re(!0),le(de,null,Nn(yo(S0),(m,v)=>(re(),le(de,{key:m.id},[v>0?(re(),le("span",V0,"/")):dn("",!0),x("button",{class:Pe(["scene-tab",{active:D.value===m.id}]),type:"button",role:"tab","aria-selected":D.value===m.id,onClick:g=>Zt(m.id)},Z(m.name),11,W0)],64))),128))])]),x("div",j0,[u[10]||(u[10]=x("div",{class:"render-badge"},[x("span",{class:"pulse-dot"}),x("span",null,"WebGL2"),x("span",{class:"badge-divider"}),x("span",null,"SDF")],-1)),x("div",X0,[x("button",{class:"tool-button quality-button",type:"button","aria-expanded":O.value,"aria-label":"Choose render quality",onClick:u[0]||(u[0]=m=>{O.value=!O.value,I.value=!1})},[u[7]||(u[7]=x("span",{class:"tool-caption"},"Render",-1)),x("span",null,Z(pt.value),1),(re(),le("svg",{class:Pe(["chevron",{open:O.value}]),viewBox:"0 0 12 8","aria-hidden":"true"},[...u[6]||(u[6]=[x("path",{d:"M1 1.5 6 6l5-4.5",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],2))],8,Z0),he(ao,{name:"small-fade"},{default:Ct(()=>[O.value?(re(),le("div",K0,[(re(!0),le(de,null,Nn(yo(wn),(m,v)=>(re(),le("button",{key:v,type:"button",class:Pe(["quality-option",{active:N.value===v}]),onClick:g=>Fn(v)},[x("span",null,Z(m.label),1),x("span",J0,[(re(!0),le(de,null,Nn(v==="speed"?1:v==="balanced"?2:3,g=>(re(),le("i",{key:g}))),128))])],10,$0))),128)),u[8]||(u[8]=x("p",{class:"quality-note"},"Progressive samples refine when still.",-1))])):dn("",!0)]),_:1})]),x("button",{class:Pe(["tool-button icon-button",{active:I.value}]),type:"button","aria-label":"About the model and its dimensions",onClick:ln},[...u[9]||(u[9]=[x("svg",{viewBox:"0 0 20 20","aria-hidden":"true"},[x("circle",{cx:"10",cy:"10",r:"7.2",fill:"none",stroke:"currentColor","stroke-width":"1.3"}),x("circle",{cx:"10",cy:"6.4",r:"0.9",fill:"currentColor"}),x("path",{d:"M10 9.1v5",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round"})],-1)])],2)]),x("aside",{class:Pe(["info-drawer",{open:I.value}]),"aria-label":"Model information"},[x("div",Q0,[u[12]||(u[12]=x("span",null,"Measured model",-1)),x("button",{class:"close-button",type:"button","aria-label":"Close information",onClick:u[1]||(u[1]=m=>I.value=!1)},[...u[11]||(u[11]=[x("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[x("path",{d:"M2.5 2.5l11 11M13.5 2.5l-11 11",fill:"none",stroke:"currentColor","stroke-width":"1.2"})],-1)])])]),x("h2",null,[fn(Z(V.value.heading[0]),1),u[13]||(u[13]=x("br",null,null,-1)),fn(Z(V.value.heading[1]),1)]),x("p",el,Z(V.value.intro),1),x("div",nl,[(re(!0),le(de,null,Nn(V.value.dimensions,m=>(re(),le("div",{class:"dimension",key:m.label},[x("span",null,Z(m.label),1),x("strong",null,[fn(Z(m.value)+" ",1),m.unit?(re(),le("em",tl,Z(m.unit),1)):dn("",!0)])]))),128))]),x("ul",ol,[(re(!0),le(de,null,Nn(V.value.facts,m=>(re(),le("li",{key:m[0]},[x("span",null,Z(m[0]),1),x("span",null,Z(m[1]),1)]))),128))]),x("p",sl,Z(V.value.footnote),1),x("div",il,[x("button",{type:"button",class:"text-link",onClick:u[2]||(u[2]=m=>{I.value=!1,Qe(V.value.actionView)})},[fn(Z(V.value.actionLabel)+" ",1),u[14]||(u[14]=x("span",{"aria-hidden":"true"},"↗",-1))])])],2),x("div",rl,[x("span",al,Z(On.value),1),x("span",ll,Z(Je.value),1)]),x("div",cl,[x("div",fl,[u[15]||(u[15]=Ia('<span class="sun-icon" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.1" fill="none" stroke="currentColor" stroke-width="1.2"></circle><path d="M10 1v2.2M10 16.8V19M1 10h2.2M16.8 10H19M3.6 3.6l1.6 1.6M14.8 14.8l1.6 1.6M16.4 3.6l-1.6 1.6M5.2 14.8l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"></path></svg></span><span class="sun-label">Sunlight</span>',2)),x("span",dl,Z(Te.value),1)]),x("input",{class:"sun-range",type:"range",min:"0",max:"1",step:"0.001",value:S.value,"aria-label":"Sunlight angle",onInput:Ln},null,40,ul),u[16]||(u[16]=x("div",{class:"sun-scale","aria-hidden":"true"},[x("span",null,"MORNING"),x("span",null,"NOON"),x("span",null,"EVENING")],-1))]),x("nav",pl,[(re(!0),le(de,null,Nn(ae.value,m=>(re(),le("button",{key:m.id,type:"button",class:Pe(["view-button",{active:A.value===m.id}]),onClick:v=>Qe(m.id)},[x("span",ml,Z(m.number),1),x("span",vl,Z(m.name),1),u[17]||(u[17]=x("span",{class:"view-active-line"},null,-1))],10,hl))),128))]),x("footer",gl,[x("div",{class:Pe(["interaction-hint",{"soft-hide":!K.value||I.value}])},[...u[18]||(u[18]=[x("span",{class:"mouse-glyph","aria-hidden":"true"},[x("span")],-1),x("span",null,"WASD to walk  ·  Drag to look  ·  Scroll or pinch to move",-1)])],2),x("button",{class:"hide-ui-button",type:"button",onClick:mt},[...u[19]||(u[19]=[fn(" Hide interface ",-1),x("kbd",null,"H",-1)])])]),B.value?(re(),le("div",bl,[...u[20]||(u[20]=[x("span",null,null,-1),fn(" Free camera ",-1)])])):dn("",!0)],8,F0),H.value?(re(),le("button",{key:0,class:"ui-restore",type:"button",onClick:mt},[...u[21]||(u[21]=[fn(" Show interface ",-1),x("kbd",null,"H",-1)])])):dn("",!0),he(ao,{name:"veil-fade"},{default:Ct(()=>[y.value&&!_.value?(re(),le("div",yl,[x("div",xl,[x("span",_l,Z($.value),1),x("h1",null,Z(M.value.name),1),u[22]||(u[22]=x("div",{class:"loading-rule"},[x("span")],-1)),x("p",null,Z($e.value),1)]),x("div",Cl,"SDF / "+Z(M.value.scaleLabel),1),u[23]||(u[23]=x("div",{class:"loading-corner loading-corner-right"},"WEBGL2",-1))])):dn("",!0)]),_:1}),x("div",{class:Pe(["wipe",{active:ne.value}]),"aria-hidden":"true"},null,2),he(ao,{name:"error-fade"},{default:Ct(()=>[_.value?(re(),le("div",Tl,[x("div",El,[u[24]||(u[24]=x("span",{class:"loading-eyebrow"},"UNABLE TO RENDER",-1)),u[25]||(u[25]=x("h1",null,"The light did not enter.",-1)),u[26]||(u[26]=x("p",null,"This model needs WebGL2 and hardware acceleration. Try a current Chrome, Edge, Firefox or Safari build with acceleration enabled.",-1)),x("pre",null,Z(_.value),1)])])):dn("",!0)]),_:1})],2))}};T0(wl).mount("#app");
