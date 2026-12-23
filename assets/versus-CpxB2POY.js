var Jm=Object.defineProperty;var Qm=(t,e,n)=>e in t?Jm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var q=(t,e,n)=>Qm(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vf="170",e0=0,pu=1,t0=2,Nh=1,n0=2,ci=3,Yi=0,an=1,On=2,Gi=0,Qr=1,mu=2,_u=3,gu=4,i0=5,lr=100,r0=101,s0=102,o0=103,a0=104,c0=200,l0=201,f0=202,u0=203,sl=204,ol=205,d0=206,h0=207,p0=208,m0=209,_0=210,g0=211,v0=212,x0=213,b0=214,al=0,cl=1,ll=2,ls=3,fl=4,ul=5,dl=6,hl=7,kh=0,y0=1,M0=2,Wi=0,S0=1,w0=2,E0=3,T0=4,A0=5,R0=6,C0=7,Fh=300,fs=301,us=302,pl=303,ml=304,Va=306,ba=1e3,ur=1001,_l=1002,bn=1003,P0=1004,Eo=1005,zn=1006,rc=1007,dr=1008,gi=1009,Oh=1010,Bh=1011,no=1012,xf=1013,vr=1014,jn=1015,po=1016,bf=1017,yf=1018,ds=1020,zh=35902,Hh=1021,Vh=1022,Hn=1023,Gh=1024,Wh=1025,es=1026,hs=1027,Mf=1028,Sf=1029,Xh=1030,wf=1031,Ef=1033,oa=33776,aa=33777,ca=33778,la=33779,gl=35840,vl=35841,xl=35842,bl=35843,yl=36196,Ml=37492,Sl=37496,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,kl=37820,Fl=37821,fa=36492,Ol=36494,Bl=36495,$h=36283,zl=36284,Hl=36285,Vl=36286,I0=3200,L0=3201,D0=0,U0=1,Oi="",jt="srgb",vs="srgb-linear",Ga="linear",ut="srgb",Er=7680,vu=519,N0=512,k0=513,F0=514,qh=515,O0=516,B0=517,z0=518,H0=519,xu=35044,bu="300 es",hi=2e3,ya=2001;class xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yu=1234567;const Ys=Math.PI/180,io=180/Math.PI;function bs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function rn(t,e,n){return Math.max(e,Math.min(n,t))}function Tf(t,e){return(t%e+e)%e}function V0(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function G0(t,e,n){return t!==e?(n-t)/(e-t):0}function js(t,e,n){return(1-n)*t+n*e}function W0(t,e,n,i){return js(t,e,1-Math.exp(-n*i))}function X0(t,e=1){return e-Math.abs(Tf(t,e*2)-e)}function $0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function q0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Y0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function j0(t,e){return t+Math.random()*(e-t)}function K0(t){return t*(.5-Math.random())}function Z0(t){t!==void 0&&(yu=t);let e=yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J0(t){return t*Ys}function Q0(t){return t*io}function e_(t){return(t&t-1)===0&&t!==0}function t_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function n_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function i_(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),c=o(n/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),p=o((e-i)/2),m=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*f,c*u,c*p,a*l);break;case"YZY":t.set(c*p,a*f,c*u,a*l);break;case"ZXZ":t.set(c*u,c*p,a*f,a*l);break;case"XZX":t.set(a*f,c*_,c*m,a*l);break;case"YXY":t.set(c*m,a*f,c*_,a*l);break;case"ZYZ":t.set(c*_,c*m,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function en(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Mu={DEG2RAD:Ys,RAD2DEG:io,generateUUID:bs,clamp:rn,euclideanModulo:Tf,mapLinear:V0,inverseLerp:G0,lerp:js,damp:W0,pingpong:X0,smoothstep:$0,smootherstep:q0,randInt:Y0,randFloat:j0,randFloatSpread:K0,seededRandom:Z0,degToRad:J0,radToDeg:Q0,isPowerOfTwo:e_,ceilPowerOfTwo:t_,floorPowerOfTwo:n_,setQuaternionFromProperEuler:i_,normalize:en,denormalize:Wr};class pt{constructor(e=0,n=0){pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,n,i,r,s,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l)}set(e,n,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],p=i[2],m=i[5],_=i[8],y=r[0],h=r[3],d=r[6],R=r[1],C=r[4],A=r[7],x=r[2],S=r[5],b=r[8];return s[0]=o*y+a*R+c*x,s[3]=o*h+a*C+c*S,s[6]=o*d+a*A+c*b,s[1]=l*y+f*R+u*x,s[4]=l*h+f*C+u*S,s[7]=l*d+f*A+u*b,s[2]=p*y+m*R+_*x,s[5]=p*h+m*C+_*S,s[8]=p*d+m*A+_*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return n*o*f-n*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,p=a*c-f*s,m=l*s-o*c,_=n*u+i*p+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=u*y,e[1]=(r*l-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=p*y,e[4]=(f*n-r*c)*y,e[5]=(r*s-a*n)*y,e[6]=m*y,e[7]=(i*c-l*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(sc.makeScale(e,n)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,n){return this.premultiply(sc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new Ke;function Yh(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ma(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function r_(){const t=Ma("canvas");return t.style.display="block",t}const Su={};function Hs(t){t in Su||(Su[t]=!0,console.warn(t))}function s_(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function o_(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function a_(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===ut&&(t.r=_i(t.r),t.g=_i(t.g),t.b=_i(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ut&&(t.r=ts(t.r),t.g=ts(t.g),t.b=ts(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Oi?Ga:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function _i(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ts(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const wu=[.64,.33,.3,.6,.15,.06],Eu=[.2126,.7152,.0722],Tu=[.3127,.329],Au=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[vs]:{primaries:wu,whitePoint:Tu,transfer:Ga,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Eu,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:wu,whitePoint:Tu,transfer:ut,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Eu,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let Tr;class c_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Ma("canvas")),Tr.width=e.width,Tr.height=e.height;const i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ma("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_i(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_i(n[i]/255)*255):n[i]=_i(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let l_=0;class jh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(oc(r[o].image)):s.push(oc(r[o]))}else s=oc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function oc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?c_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f_=0;class Jt extends xs{constructor(e=Jt.DEFAULT_IMAGE,n=Jt.DEFAULT_MAPPING,i=ur,r=ur,s=zn,o=dr,a=Hn,c=gi,l=Jt.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=bs(),this.name="",this.source=new jh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Fh;Jt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,n=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],p=c[1],m=c[5],_=c[9],y=c[2],h=c[6],d=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-y)<.01&&Math.abs(_-h)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+y)<.1&&Math.abs(_+h)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const C=(l+1)/2,A=(m+1)/2,x=(d+1)/2,S=(f+p)/4,b=(u+y)/4,w=(_+h)/4;return C>A&&C>x?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=S/i,s=b/i):A>x?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=S/r,s=w/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=b/s,r=w/s),this.set(i,r,s,n),this}let R=Math.sqrt((h-_)*(h-_)+(u-y)*(u-y)+(p-f)*(p-f));return Math.abs(R)<.001&&(R=1),this.x=(h-_)/R,this.y=(u-y)/R,this.z=(p-f)/R,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u_ extends xs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new jh(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xr extends u_{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Kh extends Jt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class d_ extends Jt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const p=s[o+0],m=s[o+1],_=s[o+2],y=s[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u;return}if(a===1){e[n+0]=p,e[n+1]=m,e[n+2]=_,e[n+3]=y;return}if(u!==y||c!==p||l!==m||f!==_){let h=1-a;const d=c*p+l*m+f*_+u*y,R=d>=0?1:-1,C=1-d*d;if(C>Number.EPSILON){const x=Math.sqrt(C),S=Math.atan2(x,d*R);h=Math.sin(h*S)/x,a=Math.sin(a*S)/x}const A=a*R;if(c=c*h+p*A,l=l*h+m*A,f=f*h+_*A,u=u*h+y*A,h===1-a){const x=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=x,l*=x,f*=x,u*=x}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],p=s[o+1],m=s[o+2],_=s[o+3];return e[n]=a*_+f*u+c*m-l*p,e[n+1]=c*_+f*p+l*u-a*m,e[n+2]=l*_+f*m+a*p-c*u,e[n+3]=f*_-a*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),p=c(i/2),m=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=p*f*u+l*m*_,this._y=l*m*u-p*f*_,this._z=l*f*_+p*m*u,this._w=l*f*u-p*m*_;break;case"YXZ":this._x=p*f*u+l*m*_,this._y=l*m*u-p*f*_,this._z=l*f*_-p*m*u,this._w=l*f*u+p*m*_;break;case"ZXY":this._x=p*f*u-l*m*_,this._y=l*m*u+p*f*_,this._z=l*f*_+p*m*u,this._w=l*f*u-p*m*_;break;case"ZYX":this._x=p*f*u-l*m*_,this._y=l*m*u+p*f*_,this._z=l*f*_-p*m*u,this._w=l*f*u+p*m*_;break;case"YZX":this._x=p*f*u+l*m*_,this._y=l*m*u+p*f*_,this._z=l*f*_-p*m*u,this._w=l*f*u-p*m*_;break;case"XZY":this._x=p*f*u-l*m*_,this._y=l*m*u-p*f*_,this._z=l*f*_+p*m*u,this._w=l*f*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],c=n[9],l=n[2],f=n[6],u=n[10],p=i+a+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>u){const m=2*Math.sqrt(1+i-a-u);this._w=(f-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>u){const m=2*Math.sqrt(1+a-i-u);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+f)/m}else{const m=2*Math.sqrt(1+u-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-n)*f)/l,p=Math.sin(n*f)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Cu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,c=n.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new J,Cu=new mo;class yr{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Nn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Nn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Nn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Ao.subVectors(this.max,As),Ar.subVectors(e.a,As),Rr.subVectors(e.b,As),Cr.subVectors(e.c,As),wi.subVectors(Rr,Ar),Ei.subVectors(Cr,Rr),er.subVectors(Ar,Cr);let n=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-er.z,er.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,er.z,0,-er.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-er.y,er.x,0];return!cc(n,Ar,Rr,Cr,Ao)||(n=[1,0,0,0,1,0,0,0,1],!cc(n,Ar,Rr,Cr,Ao))?!1:(Ro.crossVectors(wi,Ei),n=[Ro.x,Ro.y,Ro.z],cc(n,Ar,Rr,Cr,Ao))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new J,new J,new J,new J,new J,new J,new J,new J],Nn=new J,To=new yr,Ar=new J,Rr=new J,Cr=new J,wi=new J,Ei=new J,er=new J,As=new J,Ao=new J,Ro=new J,tr=new J;function cc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){tr.fromArray(t,s);const a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),c=e.dot(tr),l=n.dot(tr),f=i.dot(tr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const h_=new yr,Rs=new J,lc=new J;class ys{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):h_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const n=Rs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Rs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(lc)),this.expandByPoint(Rs.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new J,fc=new J,Co=new J,Ti=new J,uc=new J,Po=new J,dc=new J;class p_{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ti.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,n),ti.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){fc.copy(e).add(n).multiplyScalar(.5),Co.copy(n).sub(e).normalize(),Ti.copy(this.origin).sub(fc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Co),a=Ti.dot(this.direction),c=-Ti.dot(Co),l=Ti.lengthSq(),f=Math.abs(1-o*o);let u,p,m,_;if(f>0)if(u=o*c-a,p=o*a-c,_=s*f,u>=0)if(p>=-_)if(p<=_){const y=1/f;u*=y,p*=y,m=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p<=-_?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),m=-u*u+p*(p+2*c)+l):p<=_?(u=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),m=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fc).addScaledVector(Co,p),m}intersectSphere(e,n){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),r=ti.dot(ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),f>=0?(s=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(s=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,n,i,r,s){uc.subVectors(n,e),Po.subVectors(i,e),dc.crossVectors(uc,Po);let o=this.direction.dot(dc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);const c=a*this.direction.dot(Po.crossVectors(Ti,Po));if(c<0)return null;const l=a*this.direction.dot(uc.cross(Ti));if(l<0||c+l>o)return null;const f=-a*Ti.dot(dc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,n,i,r,s,o,a,c,l,f,u,p,m,_,y,h){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l,f,u,p,m,_,y,h)}set(e,n,i,r,s,o,a,c,l,f,u,p,m,_,y,h){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=p,d[3]=m,d[7]=_,d[11]=y,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const p=o*f,m=o*u,_=a*f,y=a*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=m+_*l,n[5]=p-y*l,n[9]=-a*c,n[2]=y-p*l,n[6]=_+m*l,n[10]=o*c}else if(e.order==="YXZ"){const p=c*f,m=c*u,_=l*f,y=l*u;n[0]=p+y*a,n[4]=_*a-m,n[8]=o*l,n[1]=o*u,n[5]=o*f,n[9]=-a,n[2]=m*a-_,n[6]=y+p*a,n[10]=o*c}else if(e.order==="ZXY"){const p=c*f,m=c*u,_=l*f,y=l*u;n[0]=p-y*a,n[4]=-o*u,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*f,n[9]=y-p*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const p=o*f,m=o*u,_=a*f,y=a*u;n[0]=c*f,n[4]=_*l-m,n[8]=p*l+y,n[1]=c*u,n[5]=y*l+p,n[9]=m*l-_,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const p=o*c,m=o*l,_=a*c,y=a*l;n[0]=c*f,n[4]=y-p*u,n[8]=_*u+m,n[1]=u,n[5]=o*f,n[9]=-a*f,n[2]=-l*f,n[6]=m*u+_,n[10]=p-y*u}else if(e.order==="XZY"){const p=o*c,m=o*l,_=a*c,y=a*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=p*u+y,n[5]=o*f,n[9]=m*u-_,n[2]=_*u-m,n[6]=a*f,n[10]=y*u+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m_,e,__)}lookAt(e,n,i){const r=this.elements;return mn.subVectors(e,n),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ai.crossVectors(i,mn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ai.crossVectors(i,mn)),Ai.normalize(),Io.crossVectors(mn,Ai),r[0]=Ai.x,r[4]=Io.x,r[8]=mn.x,r[1]=Ai.y,r[5]=Io.y,r[9]=mn.y,r[2]=Ai.z,r[6]=Io.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],p=i[9],m=i[13],_=i[2],y=i[6],h=i[10],d=i[14],R=i[3],C=i[7],A=i[11],x=i[15],S=r[0],b=r[4],w=r[8],g=r[12],v=r[1],M=r[5],E=r[9],D=r[13],k=r[2],I=r[6],N=r[10],re=r[14],j=r[3],ee=r[7],ie=r[11],B=r[15];return s[0]=o*S+a*v+c*k+l*j,s[4]=o*b+a*M+c*I+l*ee,s[8]=o*w+a*E+c*N+l*ie,s[12]=o*g+a*D+c*re+l*B,s[1]=f*S+u*v+p*k+m*j,s[5]=f*b+u*M+p*I+m*ee,s[9]=f*w+u*E+p*N+m*ie,s[13]=f*g+u*D+p*re+m*B,s[2]=_*S+y*v+h*k+d*j,s[6]=_*b+y*M+h*I+d*ee,s[10]=_*w+y*E+h*N+d*ie,s[14]=_*g+y*D+h*re+d*B,s[3]=R*S+C*v+A*k+x*j,s[7]=R*b+C*M+A*I+x*ee,s[11]=R*w+C*E+A*N+x*ie,s[15]=R*g+C*D+A*re+x*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],p=e[10],m=e[14],_=e[3],y=e[7],h=e[11],d=e[15];return _*(+s*c*u-r*l*u-s*a*p+i*l*p+r*a*m-i*c*m)+y*(+n*c*m-n*l*p+s*o*p-r*o*m+r*l*f-s*c*f)+h*(+n*l*u-n*a*m-s*o*u+i*o*m+s*a*f-i*l*f)+d*(-r*a*f-n*c*u+n*a*p+r*o*u-i*o*p+i*c*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],p=e[10],m=e[11],_=e[12],y=e[13],h=e[14],d=e[15],R=u*h*l-y*p*l+y*c*m-a*h*m-u*c*d+a*p*d,C=_*p*l-f*h*l-_*c*m+o*h*m+f*c*d-o*p*d,A=f*y*l-_*u*l+_*a*m-o*y*m-f*a*d+o*u*d,x=_*u*c-f*y*c-_*a*p+o*y*p+f*a*h-o*u*h,S=n*R+i*C+r*A+s*x;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return e[0]=R*b,e[1]=(y*p*s-u*h*s-y*r*m+i*h*m+u*r*d-i*p*d)*b,e[2]=(a*h*s-y*c*s+y*r*l-i*h*l-a*r*d+i*c*d)*b,e[3]=(u*c*s-a*p*s-u*r*l+i*p*l+a*r*m-i*c*m)*b,e[4]=C*b,e[5]=(f*h*s-_*p*s+_*r*m-n*h*m-f*r*d+n*p*d)*b,e[6]=(_*c*s-o*h*s-_*r*l+n*h*l+o*r*d-n*c*d)*b,e[7]=(o*p*s-f*c*s+f*r*l-n*p*l-o*r*m+n*c*m)*b,e[8]=A*b,e[9]=(_*u*s-f*y*s-_*i*m+n*y*m+f*i*d-n*u*d)*b,e[10]=(o*y*s-_*a*s+_*i*l-n*y*l-o*i*d+n*a*d)*b,e[11]=(f*a*s-o*u*s-f*i*l+n*u*l+o*i*m-n*a*m)*b,e[12]=x*b,e[13]=(f*y*r-_*u*r+_*i*p-n*y*p-f*i*h+n*u*h)*b,e[14]=(_*a*r-o*y*r-_*i*c+n*y*c+o*i*h-n*a*h)*b,e[15]=(o*u*r-f*a*r+f*i*c-n*u*c-o*i*p+n*a*p)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,c=n._w,l=s+s,f=o+o,u=a+a,p=s*l,m=s*f,_=s*u,y=o*f,h=o*u,d=a*u,R=c*l,C=c*f,A=c*u,x=i.x,S=i.y,b=i.z;return r[0]=(1-(y+d))*x,r[1]=(m+A)*x,r[2]=(_-C)*x,r[3]=0,r[4]=(m-A)*S,r[5]=(1-(p+d))*S,r[6]=(h+R)*S,r[7]=0,r[8]=(_+C)*b,r[9]=(h-R)*b,r[10]=(1-(p+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Pr.set(r[0],r[1],r[2]).length();const o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);const l=1/s,f=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,n.setFromRotationMatrix(kn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=hi){const c=this.elements,l=2*s/(n-e),f=2*s/(i-r),u=(n+e)/(n-e),p=(i+r)/(i-r);let m,_;if(a===hi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ya)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=hi){const c=this.elements,l=1/(n-e),f=1/(i-r),u=1/(o-s),p=(n+e)*l,m=(i+r)*f;let _,y;if(a===hi)_=(o+s)*u,y=-2*u;else if(a===ya)_=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Pr=new J,kn=new xt,m_=new J(0,0,0),__=new J(1,1,1),Ai=new J,Io=new J,mn=new J,Pu=new xt,Iu=new mo;class vi{constructor(e=0,n=0,i=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],p=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let g_=0;const Lu=new J,Ir=new mo,ni=new xt,Lo=new J,Cs=new J,v_=new J,x_=new mo,Du=new J(1,0,0),Uu=new J(0,1,0),Nu=new J(0,0,1),ku={type:"added"},b_={type:"removed"},Lr={type:"childadded",child:null},hc={type:"childremoved",child:null};class yn extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new J,n=new vi,i=new mo,r=new J(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ir.setFromAxisAngle(e,n),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,n){return Ir.setFromAxisAngle(e,n),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,n){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Lo.copy(e):Lo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Cs,Lo,this.up):ni.lookAt(Lo,Cs,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(ni),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(b_),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,v_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,x_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yn.DEFAULT_UP=new J(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new J,ii=new J,pc=new J,ri=new J,Dr=new J,Ur=new J,Fu=new J,mc=new J,_c=new J,gc=new J,vc=new At,xc=new At,bc=new At;class Bn{constructor(e=new J,n=new J,i=new J){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Fn.subVectors(e,n),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Fn.subVectors(r,n),ii.subVectors(i,n),pc.subVectors(e,n);const o=Fn.dot(Fn),a=Fn.dot(ii),c=Fn.dot(pc),l=ii.dot(ii),f=ii.dot(pc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const p=1/u,m=(l*c-a*f)*p,_=(o*f-a*c)*p;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,n,i,r,s,o,a,c){return this.getBarycoord(e,n,i,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return vc.setScalar(0),xc.setScalar(0),bc.setScalar(0),vc.fromBufferAttribute(e,n),xc.fromBufferAttribute(e,i),bc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vc,s.x),o.addScaledVector(xc,s.y),o.addScaledVector(bc,s.z),o}static isFrontFacing(e,n,i,r){return Fn.subVectors(i,n),ii.subVectors(e,n),Fn.cross(ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Bn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Bn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Dr.subVectors(r,i),Ur.subVectors(s,i),mc.subVectors(e,i);const c=Dr.dot(mc),l=Ur.dot(mc);if(c<=0&&l<=0)return n.copy(i);_c.subVectors(e,r);const f=Dr.dot(_c),u=Ur.dot(_c);if(f>=0&&u<=f)return n.copy(r);const p=c*u-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),n.copy(i).addScaledVector(Dr,o);gc.subVectors(e,s);const m=Dr.dot(gc),_=Ur.dot(gc);if(_>=0&&m<=_)return n.copy(s);const y=m*l-c*_;if(y<=0&&l>=0&&_<=0)return a=l/(l-_),n.copy(i).addScaledVector(Ur,a);const h=f*_-m*u;if(h<=0&&u-f>=0&&m-_>=0)return Fu.subVectors(s,r),a=(u-f)/(u-f+(m-_)),n.copy(r).addScaledVector(Fu,a);const d=1/(h+y+p);return o=y*d,a=p*d,n.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Do={h:0,s:0,l:0};function yc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class st{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=Tf(e,1),n=rn(n,0,1),i=rn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=yc(o,s,e+1/3),this.g=yc(o,s,e),this.b=yc(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,n=jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=jt){const i=Jh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return nt.fromWorkingColorSpace($t.copy(this),e),Math.round(rn($t.r*255,0,255))*65536+Math.round(rn($t.g*255,0,255))*256+Math.round(rn($t.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.fromWorkingColorSpace($t.copy(this),n);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=nt.workingColorSpace){return nt.fromWorkingColorSpace($t.copy(this),n),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=jt){nt.fromWorkingColorSpace($t.copy(this),e);const n=$t.r,i=$t.g,r=$t.b;return e!==jt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+n,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ri),e.getHSL(Do);const i=js(Ri.h,Do.h,n),r=js(Ri.s,Do.s,n),s=js(Ri.l,Do.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new st;st.NAMES=Jh;let y_=0;class Wa extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=bs(),this.name="",this.blending=Qr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=ol,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends Wa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new J,Uo=new pt;class Mn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Uo.fromBufferAttribute(this,n),Uo.applyMatrix3(e),this.setXY(n,Uo.x,Uo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix3(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix4(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyNormalMatrix(e),this.setXYZ(n,It.x,It.y,It.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.transformDirection(e),this.setXYZ(n,It.x,It.y,It.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Wr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Wr(n,this.array)),n}setX(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Wr(n,this.array)),n}setY(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Wr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Wr(n,this.array)),n}setW(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xu&&(e.usage=this.usage),e}}class Qh extends Mn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ep extends Mn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Zn extends Mn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let M_=0;const wn=new xt,Mc=new yn,Nr=new J,_n=new yr,Ps=new yr,Bt=new J;class yi extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?ep:Qh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,n,i){return wn.makeTranslation(e,n,i),this.applyMatrix4(wn),this}scale(e,n,i){return wn.makeScale(e,n,i),this.applyMatrix4(wn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zn(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(_n.min,Ps.min),_n.expandByPoint(Bt),Bt.addVectors(_n.max,Ps.max),_n.expandByPoint(Bt)):(_n.expandByPoint(Ps.min),_n.expandByPoint(Ps.max))}_n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Bt.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(e,l),Bt.add(Nr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new J,c[w]=new J;const l=new J,f=new J,u=new J,p=new pt,m=new pt,_=new pt,y=new J,h=new J;function d(w,g,v){l.fromBufferAttribute(i,w),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,v),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,g),_.fromBufferAttribute(s,v),f.sub(l),u.sub(l),m.sub(p),_.sub(p);const M=1/(m.x*_.y-_.x*m.y);isFinite(M)&&(y.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(M),h.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(M),a[w].add(y),a[g].add(y),a[v].add(y),c[w].add(h),c[g].add(h),c[v].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let w=0,g=R.length;w<g;++w){const v=R[w],M=v.start,E=v.count;for(let D=M,k=M+E;D<k;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const C=new J,A=new J,x=new J,S=new J;function b(w){x.fromBufferAttribute(r,w),S.copy(x);const g=a[w];C.copy(g),C.sub(x.multiplyScalar(x.dot(g))).normalize(),A.crossVectors(S,g);const M=A.dot(c[w])<0?-1:1;o.setXYZW(w,C.x,C.y,C.z,M)}for(let w=0,g=R.length;w<g;++w){const v=R[w],M=v.start,E=v.count;for(let D=M,k=M+E;D<k;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new J,s=new J,o=new J,a=new J,c=new J,l=new J,f=new J,u=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){const _=e.getX(p+0),y=e.getX(p+1),h=e.getX(p+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,h),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,h),a.add(f),c.add(f),l.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,m=n.count;p<m;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),o.fromBufferAttribute(n,p+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Bt.fromBufferAttribute(e,n),Bt.normalize(),e.setXYZ(n,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f);let m=0,_=0;for(let y=0,h=c.length;y<h;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*f;for(let d=0;d<f;d++)p[_++]=l[m++]}return new Mn(p,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new yi,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const p=l[f],m=e(p,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){const m=l[u];f.push(m.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(n))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let p=0,m=u.length;p<m;p++)f.push(u[p].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ou=new xt,nr=new p_,No=new ys,Bu=new J,ko=new J,Fo=new J,Oo=new J,Sc=new J,Bo=new J,zu=new J,zo=new J;class on extends yn{constructor(e=new yi,n=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(Sc.fromBufferAttribute(u,e),o?Bo.addScaledVector(Sc,f):Bo.addScaledVector(Sc.sub(n),f))}n.add(Bo)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(No.containsPoint(nr.origin)===!1&&(nr.intersectSphere(No,Bu)===null||nr.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Ou.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Ou),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,nr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,p=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){const h=p[_],d=o[h.materialIndex],R=Math.max(h.start,m.start),C=Math.min(a.count,Math.min(h.start+h.count,m.start+m.count));for(let A=R,x=C;A<x;A+=3){const S=a.getX(A),b=a.getX(A+1),w=a.getX(A+2);r=Ho(this,d,e,i,l,f,u,S,b,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let h=_,d=y;h<d;h+=3){const R=a.getX(h),C=a.getX(h+1),A=a.getX(h+2);r=Ho(this,o,e,i,l,f,u,R,C,A),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){const h=p[_],d=o[h.materialIndex],R=Math.max(h.start,m.start),C=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let A=R,x=C;A<x;A+=3){const S=A,b=A+1,w=A+2;r=Ho(this,d,e,i,l,f,u,S,b,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let h=_,d=y;h<d;h+=3){const R=h,C=h+1,A=h+2;r=Ho(this,o,e,i,l,f,u,R,C,A),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}}}function S_(t,e,n,i,r,s,o,a){let c;if(e.side===an?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Yi,a),c===null)return null;zo.copy(a),zo.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(zo);return l<n.near||l>n.far?null:{distance:l,point:zo.clone(),object:t}}function Ho(t,e,n,i,r,s,o,a,c,l){t.getVertexPosition(a,ko),t.getVertexPosition(c,Fo),t.getVertexPosition(l,Oo);const f=S_(t,e,n,i,ko,Fo,Oo,zu);if(f){const u=new J;Bn.getBarycoord(zu,ko,Fo,Oo,u),r&&(f.uv=Bn.getInterpolatedAttribute(r,a,c,l,u,new pt)),s&&(f.uv1=Bn.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(f.normal=Bn.getInterpolatedAttribute(o,a,c,l,u,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new J,materialIndex:0};Bn.getNormal(ko,Fo,Oo,p.normal),f.face=p,f.barycoord=u}return f}class _o extends yi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let p=0,m=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Zn(l,3)),this.setAttribute("normal",new Zn(f,3)),this.setAttribute("uv",new Zn(u,2));function _(y,h,d,R,C,A,x,S,b,w,g){const v=A/b,M=x/w,E=A/2,D=x/2,k=S/2,I=b+1,N=w+1;let re=0,j=0;const ee=new J;for(let ie=0;ie<N;ie++){const B=ie*M-D;for(let Q=0;Q<I;Q++){const $=Q*v-E;ee[y]=$*R,ee[h]=B*C,ee[d]=k,l.push(ee.x,ee.y,ee.z),ee[y]=0,ee[h]=0,ee[d]=S>0?1:-1,f.push(ee.x,ee.y,ee.z),u.push(Q/b),u.push(1-ie/w),re+=1}}for(let ie=0;ie<w;ie++)for(let B=0;B<b;B++){const Q=p+B+I*ie,$=p+B+I*(ie+1),U=p+(B+1)+I*(ie+1),O=p+(B+1)+I*ie;c.push(Q,$,O),c.push($,U,O),j+=6}a.addGroup(m,j,g),m+=j,p+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ps(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function tn(t){const e={};for(let n=0;n<t.length;n++){const i=ps(t[n]);for(const r in i)e[r]=i[r]}return e}function w_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const E_={clone:ps,merge:tn};var T_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends Wa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T_,this.fragmentShader=A_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=w_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class np extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=hi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new J,Hu=new pt,Vu=new pt;class Cn extends np{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,n){return this.getViewBounds(e,Hu,Vu),n.subVectors(Vu,Hu)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const kr=-90,Fr=1;class R_ extends yn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(kr,Fr,e,n);r.layers=this.layers,this.add(r);const s=new Cn(kr,Fr,e,n);s.layers=this.layers,this.add(s);const o=new Cn(kr,Fr,e,n);o.layers=this.layers,this.add(o);const a=new Cn(kr,Fr,e,n);a.layers=this.layers,this.add(a);const c=new Cn(kr,Fr,e,n);c.layers=this.layers,this.add(c);const l=new Cn(kr,Fr,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,c]=n;for(const l of n)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(u,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ip extends Jt{constructor(e,n,i,r,s,o,a,c,l,f){e=e!==void 0?e:[],n=n!==void 0?n:fs,super(e,n,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class C_ extends xr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ip(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _o(5,5,5),s=new ji({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Gi});s.uniforms.tEquirect.value=n;const o=new on(r,s),a=n.minFilter;return n.minFilter===dr&&(n.minFilter=zn),new R_(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const wc=new J,P_=new J,I_=new Ke;class ar{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=wc.subVectors(i,n).cross(P_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||I_.getNormalMatrix(e),r=this.coplanarPoint(wc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new ys,Vo=new J;class rp{constructor(e=new ar,n=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=hi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],y=r[10],h=r[11],d=r[12],R=r[13],C=r[14],A=r[15];if(i[0].setComponents(c-s,p-l,h-m,A-d).normalize(),i[1].setComponents(c+s,p+l,h+m,A+d).normalize(),i[2].setComponents(c+o,p+f,h+_,A+R).normalize(),i[3].setComponents(c-o,p-f,h-_,A-R).normalize(),i[4].setComponents(c-a,p-u,h-y,A-C).normalize(),n===hi)i[5].setComponents(c+a,p+u,h+y,A+C).normalize();else if(n===ya)i[5].setComponents(a,u,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Vo.x=r.normal.x>0?e.max.x:e.min.x,Vo.y=r.normal.y>0?e.max.y:e.min.y,Vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sp(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function L_(t){const e=new WeakMap;function n(a,c){const l=a.array,f=a.usage,u=l.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,l,f),a.onUploadCallback();let m;if(l instanceof Float32Array)m=t.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=t.SHORT;else if(l instanceof Uint32Array)m=t.UNSIGNED_INT;else if(l instanceof Int32Array)m=t.INT;else if(l instanceof Int8Array)m=t.BYTE;else if(l instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(t.bindBuffer(l,a),u.length===0)t.bufferSubData(l,0,f);else{u.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<u.length;m++){const _=u[p],y=u[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,u[p]=y)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){const y=u[m];t.bufferSubData(l,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class Zi extends yi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,p=n/c,m=[],_=[],y=[],h=[];for(let d=0;d<f;d++){const R=d*p-o;for(let C=0;C<l;C++){const A=C*u-s;_.push(A,-R,0),y.push(0,0,1),h.push(C/a),h.push(1-d/c)}}for(let d=0;d<c;d++)for(let R=0;R<a;R++){const C=R+l*d,A=R+l*(d+1),x=R+1+l*(d+1),S=R+1+l*d;m.push(C,A,S),m.push(A,x,S)}this.setIndex(m),this.setAttribute("position",new Zn(_,3)),this.setAttribute("normal",new Zn(y,3)),this.setAttribute("uv",new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}var D_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U_=`#ifdef USE_ALPHAHASH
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
#endif`,N_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H_=`#ifdef USE_BATCHING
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
#endif`,V_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$_=`#ifdef USE_IRIDESCENCE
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
#endif`,q_=`#ifdef USE_BUMPMAP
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,e2=`#define PHONG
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
}`,t2=`#define PHONG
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
}`,n2=`#define STANDARD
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
}`,i2=`#define STANDARD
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
}`,r2=`#define TOON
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
}`,s2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,l2=`uniform vec3 color;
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
}`,f2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:D_,alphahash_pars_fragment:U_,alphamap_fragment:N_,alphamap_pars_fragment:k_,alphatest_fragment:F_,alphatest_pars_fragment:O_,aomap_fragment:B_,aomap_pars_fragment:z_,batching_pars_vertex:H_,batching_vertex:V_,begin_vertex:G_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:$_,bumpmap_pars_fragment:q_,clipping_planes_fragment:Y_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:K_,clipping_planes_vertex:Z_,color_fragment:J_,color_pars_fragment:Q_,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:rg,displacementmap_pars_vertex:sg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:fg,envmap_fragment:ug,envmap_common_pars_fragment:dg,envmap_pars_fragment:hg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:mg,fog_vertex:_g,fog_pars_vertex:gg,fog_fragment:vg,fog_pars_fragment:xg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:Hg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:$g,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:jg,normal_fragment_begin:Kg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Qg,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:s1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:c1,project_vertex:l1,dithering_fragment:f1,dithering_pars_fragment:u1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:_1,shadowmask_pars_fragment:g1,skinbase_vertex:v1,skinning_pars_vertex:x1,skinning_vertex:b1,skinnormal_vertex:y1,specularmap_fragment:M1,specularmap_pars_fragment:S1,tonemapping_fragment:w1,tonemapping_pars_fragment:E1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:P1,worldpos_vertex:I1,background_vert:L1,background_frag:D1,backgroundCube_vert:U1,backgroundCube_frag:N1,cube_vert:k1,cube_frag:F1,depth_vert:O1,depth_frag:B1,distanceRGBA_vert:z1,distanceRGBA_frag:H1,equirect_vert:V1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:$1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:j1,meshmatcap_vert:K1,meshmatcap_frag:Z1,meshnormal_vert:J1,meshnormal_frag:Q1,meshphong_vert:e2,meshphong_frag:t2,meshphysical_vert:n2,meshphysical_frag:i2,meshtoon_vert:r2,meshtoon_frag:s2,points_vert:o2,points_frag:a2,shadow_vert:c2,shadow_frag:l2,sprite_vert:f2,sprite_frag:u2},ye={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Yn={basic:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:tn([ye.common,ye.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:tn([ye.lights,ye.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Yn.physical={uniforms:tn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Go={r:0,b:0,g:0},rr=new vi,d2=new xt;function h2(t,e,n,i,r,s,o){const a=new st(0);let c=s===!0?0:1,l,f,u=null,p=0,m=null;function _(R){let C=R.isScene===!0?R.background:null;return C&&C.isTexture&&(C=(R.backgroundBlurriness>0?n:e).get(C)),C}function y(R){let C=!1;const A=_(R);A===null?d(a,c):A&&A.isColor&&(d(A,1),C=!0);const x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function h(R,C){const A=_(C);A&&(A.isCubeTexture||A.mapping===Va)?(f===void 0&&(f=new on(new _o(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:ps(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(x,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),rr.copy(C.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(d2.makeRotationFromEuler(rr)),f.material.toneMapped=nt.getTransfer(A.colorSpace)!==ut,(u!==A||p!==A.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,u=A,p=A.version,m=t.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new on(new Zi(2,2),new ji({name:"BackgroundMaterial",uniforms:ps(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=nt.getTransfer(A.colorSpace)!==ut,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||m!==t.toneMapping)&&(l.material.needsUpdate=!0,u=A,p=A.version,m=t.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function d(R,C){R.getRGB(Go,tp(t)),i.buffers.color.setClear(Go.r,Go.g,Go.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(R,C=1){a.set(R),c=C,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,d(a,c)},render:y,addToRenderList:h}}function p2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(v,M,E,D,k){let I=!1;const N=u(D,E,M);s!==N&&(s=N,l(s.object)),I=m(v,D,E,k),I&&_(v,D,E,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,A(v,M,E,D),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return t.createVertexArray()}function l(v){return t.bindVertexArray(v)}function f(v){return t.deleteVertexArray(v)}function u(v,M,E){const D=E.wireframe===!0;let k=i[v.id];k===void 0&&(k={},i[v.id]=k);let I=k[M.id];I===void 0&&(I={},k[M.id]=I);let N=I[D];return N===void 0&&(N=p(c()),I[D]=N),N}function p(v){const M=[],E=[],D=[];for(let k=0;k<n;k++)M[k]=0,E[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:E,attributeDivisors:D,object:v,attributes:{},index:null}}function m(v,M,E,D){const k=s.attributes,I=M.attributes;let N=0;const re=E.getAttributes();for(const j in re)if(re[j].location>=0){const ie=k[j];let B=I[j];if(B===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(B=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(B=v.instanceColor)),ie===void 0||ie.attribute!==B||B&&ie.data!==B.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function _(v,M,E,D){const k={},I=M.attributes;let N=0;const re=E.getAttributes();for(const j in re)if(re[j].location>=0){let ie=I[j];ie===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));const B={};B.attribute=ie,ie&&ie.data&&(B.data=ie.data),k[j]=B,N++}s.attributes=k,s.attributesNum=N,s.index=D}function y(){const v=s.newAttributes;for(let M=0,E=v.length;M<E;M++)v[M]=0}function h(v){d(v,0)}function d(v,M){const E=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;E[v]=1,D[v]===0&&(t.enableVertexAttribArray(v),D[v]=1),k[v]!==M&&(t.vertexAttribDivisor(v,M),k[v]=M)}function R(){const v=s.newAttributes,M=s.enabledAttributes;for(let E=0,D=M.length;E<D;E++)M[E]!==v[E]&&(t.disableVertexAttribArray(E),M[E]=0)}function C(v,M,E,D,k,I,N){N===!0?t.vertexAttribIPointer(v,M,E,k,I):t.vertexAttribPointer(v,M,E,D,k,I)}function A(v,M,E,D){y();const k=D.attributes,I=E.getAttributes(),N=M.defaultAttributeValues;for(const re in I){const j=I[re];if(j.location>=0){let ee=k[re];if(ee===void 0&&(re==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),re==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){const ie=ee.normalized,B=ee.itemSize,Q=e.get(ee);if(Q===void 0)continue;const $=Q.buffer,U=Q.type,O=Q.bytesPerElement,H=U===t.INT||U===t.UNSIGNED_INT||ee.gpuType===xf;if(ee.isInterleavedBufferAttribute){const X=ee.data,Y=X.stride,ne=ee.offset;if(X.isInstancedInterleavedBuffer){for(let ce=0;ce<j.locationSize;ce++)d(j.location+ce,X.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ce=0;ce<j.locationSize;ce++)h(j.location+ce);t.bindBuffer(t.ARRAY_BUFFER,$);for(let ce=0;ce<j.locationSize;ce++)C(j.location+ce,B/j.locationSize,U,ie,Y*O,(ne+B/j.locationSize*ce)*O,H)}else{if(ee.isInstancedBufferAttribute){for(let X=0;X<j.locationSize;X++)d(j.location+X,ee.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let X=0;X<j.locationSize;X++)h(j.location+X);t.bindBuffer(t.ARRAY_BUFFER,$);for(let X=0;X<j.locationSize;X++)C(j.location+X,B/j.locationSize,U,ie,B*O,B/j.locationSize*X*O,H)}}else if(N!==void 0){const ie=N[re];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(j.location,ie);break;case 3:t.vertexAttrib3fv(j.location,ie);break;case 4:t.vertexAttrib4fv(j.location,ie);break;default:t.vertexAttrib1fv(j.location,ie)}}}}R()}function x(){w();for(const v in i){const M=i[v];for(const E in M){const D=M[E];for(const k in D)f(D[k].object),delete D[k];delete M[E]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;const M=i[v.id];for(const E in M){const D=M[E];for(const k in D)f(D[k].object),delete D[k];delete M[E]}delete i[v.id]}function b(v){for(const M in i){const E=i[M];if(E[v.id]===void 0)continue;const D=E[v.id];for(const k in D)f(D[k].object),delete D[k];delete E[v.id]}}function w(){g(),o=!0,s!==r&&(s=r,l(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:g,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:h,disableUnusedAttributes:R}}function m2(t,e,n){let i;function r(l){i=l}function s(l,f){t.drawArrays(i,l,f),n.update(f,i,1)}function o(l,f,u){u!==0&&(t.drawArraysInstanced(i,l,f,u),n.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=f[_];n.update(m,i,1)}function c(l,f,u,p){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],f[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,f,0,p,0,u);let _=0;for(let y=0;y<u;y++)_+=f[y]*p[y];n.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Hn&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const w=b===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==gi&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==jn&&!w)}function c(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),h=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),R=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),C=t.getParameter(t.MAX_VARYING_VECTORS),A=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=_>0,S=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:A,vertexTextures:x,maxSamples:S}}function g2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new ar,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||i!==0||r;return r=p,i=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){n=f(u,p,0)},this.setState=function(u,p,m){const _=u.clippingPlanes,y=u.clipIntersection,h=u.clipShadows,d=t.get(u);if(!r||_===null||_.length===0||s&&!h)s?f(null):l();else{const R=s?0:i,C=R*4;let A=d.clippingState||null;c.value=A,A=f(_,p,C,m);for(let x=0;x!==C;++x)A[x]=n[x];d.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,p,m,_){const y=u!==null?u.length:0;let h=null;if(y!==0){if(h=c.value,_!==!0||h===null){const d=m+y*4,R=p.matrixWorldInverse;a.getNormalMatrix(R),(h===null||h.length<d)&&(h=new Float32Array(d));for(let C=0,A=m;C!==y;++C,A+=4)o.copy(u[C]).applyMatrix4(R,a),o.normal.toArray(h,A),h[A+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}function v2(t){let e=new WeakMap;function n(o,a){return a===pl?o.mapping=fs:a===ml&&(o.mapping=us),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===pl||a===ml)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new C_(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class x2 extends np{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const jr=4,Gu=[.125,.215,.35,.446,.526,.582],fr=20,Ec=new x2,Wu=new st;let Tc=null,Ac=0,Rc=0,Cc=!1;const cr=(1+Math.sqrt(5))/2,Or=1/cr,Xu=[new J(-cr,Or,0),new J(cr,Or,0),new J(-Or,0,cr),new J(Or,0,cr),new J(0,cr,-Or),new J(0,cr,Or),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class $u{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ac,Rc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===fs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:po,format:Hn,colorSpace:vs,depthBuffer:!1},r=qu(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b2(s)),this._blurMaterial=y2(s,e,n)}return r}_compileMaterial(e){const n=new on(this._lodPlanes[0],e);this._renderer.compile(n,Ec)}_sceneToCubeUV(e,n,i,r){const a=new Cn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Wu),f.toneMapping=Wi,f.autoClear=!1;const m=new sn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new on(new _o,m);let y=!1;const h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,y=!0):(m.color.copy(Wu),y=!0);for(let d=0;d<6;d++){const R=d%3;R===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):R===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const C=this._cubeSize;Wo(r,R*C,d>2?C:0,C,C),f.setRenderTarget(r),y&&f.render(_,a),f.render(e,a)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=h}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===fs||e.mapping===us;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new on(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Wo(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Ec)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xu[(r-s-1)%Xu.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new on(this._lodPlanes[r],l),p=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*fr-1),y=s/_,h=isFinite(s)?1+Math.floor(f*y):fr;h>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${fr}`);const d=[];let R=0;for(let b=0;b<fr;++b){const w=b/y,g=Math.exp(-w*w/2);d.push(g),b===0?R+=g:b<h&&(R+=2*g)}for(let b=0;b<d.length;b++)d[b]=d[b]/R;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:C}=this;p.dTheta.value=_,p.mipInt.value=C-i;const A=this._sizeLods[r],x=3*A*(r>C-jr?r-C+jr:0),S=4*(this._cubeSize-A);Wo(n,x,S,3*A,2*A),c.setRenderTarget(n),c.render(u,Ec)}}function b2(t){const e=[],n=[],i=[];let r=t;const s=t-jr+1+Gu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let c=1/a;o>t-jr?c=Gu[o-t+jr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,p=[f,f,u,f,u,u,f,f,u,u,f,u],m=6,_=6,y=3,h=2,d=1,R=new Float32Array(y*_*m),C=new Float32Array(h*_*m),A=new Float32Array(d*_*m);for(let S=0;S<m;S++){const b=S%3*2/3-1,w=S>2?0:-1,g=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];R.set(g,y*_*S),C.set(p,h*_*S);const v=[S,S,S,S,S,S];A.set(v,d*_*S)}const x=new yi;x.setAttribute("position",new Mn(R,y)),x.setAttribute("uv",new Mn(C,h)),x.setAttribute("faceIndex",new Mn(A,d)),e.push(x),r>jr&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function qu(t,e,n){const i=new xr(t,e,n);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function y2(t,e,n){const i=new Float32Array(fr),r=new J(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Yu(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ju(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Af(){return`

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
	`}function M2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===pl||c===ml,f=c===fs||c===us;if(l||f){let u=e.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new $u(t)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return l&&m&&m.height>0||f&&m&&r(m)?(n===null&&(n=new $u(t)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function S2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function w2(t,e,n,i){const r={},s=new WeakMap;function o(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const y=p.morphAttributes[_];for(let h=0,d=y.length;h<d;h++)e.remove(y[h])}p.removeEventListener("dispose",o),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,n.memory.geometries++),p}function c(u){const p=u.attributes;for(const _ in p)e.update(p[_],t.ARRAY_BUFFER);const m=u.morphAttributes;for(const _ in m){const y=m[_];for(let h=0,d=y.length;h<d;h++)e.update(y[h],t.ARRAY_BUFFER)}}function l(u){const p=[],m=u.index,_=u.attributes.position;let y=0;if(m!==null){const R=m.array;y=m.version;for(let C=0,A=R.length;C<A;C+=3){const x=R[C+0],S=R[C+1],b=R[C+2];p.push(x,S,S,b,b,x)}}else if(_!==void 0){const R=_.array;y=_.version;for(let C=0,A=R.length/3-1;C<A;C+=3){const x=C+0,S=C+1,b=C+2;p.push(x,S,S,b,b,x)}}else return;const h=new(Yh(p)?ep:Qh)(p,1);h.version=y;const d=s.get(u);d&&e.remove(d),s.set(u,h)}function f(u){const p=s.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function E2(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,m){t.drawElements(i,m,s,p*o),n.update(m,i,1)}function l(p,m,_){_!==0&&(t.drawElementsInstanced(i,m,s,p*o,_),n.update(m,i,_))}function f(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,_);let h=0;for(let d=0;d<_;d++)h+=m[d];n.update(h,i,1)}function u(p,m,_,y){if(_===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<p.length;d++)l(p[d]/o,m[d],y[d]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,y,0,_);let d=0;for(let R=0;R<_;R++)d+=m[R]*y[R];n.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function T2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function A2(t,e,n){const i=new WeakMap,r=new At;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let v=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var m=v;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let A=0;_===!0&&(A=1),y===!0&&(A=2),h===!0&&(A=3);let x=a.attributes.position.count*A,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*S*4*u),w=new Kh(b,x,S,u);w.type=jn,w.needsUpdate=!0;const g=A*4;for(let M=0;M<u;M++){const E=d[M],D=R[M],k=C[M],I=x*S*4*M;for(let N=0;N<E.count;N++){const re=N*g;_===!0&&(r.fromBufferAttribute(E,N),b[I+re+0]=r.x,b[I+re+1]=r.y,b[I+re+2]=r.z,b[I+re+3]=0),y===!0&&(r.fromBufferAttribute(D,N),b[I+re+4]=r.x,b[I+re+5]=r.y,b[I+re+6]=r.z,b[I+re+7]=0),h===!0&&(r.fromBufferAttribute(k,N),b[I+re+8]=r.x,b[I+re+9]=r.y,b[I+re+10]=r.z,b[I+re+11]=k.itemSize===4?r.w:1)}}p={count:u,texture:w,size:new pt(x,S)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let h=0;h<l.length;h++)_+=l[h];const y=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(t,"morphTargetBaseInfluence",y),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function R2(t,e,n,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:o}}class op extends Jt{constructor(e,n,i,r,s,o,a,c,l,f=es){if(f!==es&&f!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===es&&(i=vr),i===void 0&&f===hs&&(i=ds),super(null,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const ap=new Jt,Ku=new op(1,1),cp=new Kh,lp=new d_,fp=new ip,Zu=[],Ju=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Ms(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Zu[r];if(s===void 0&&(s=new Float32Array(r),Zu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Ft(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xa(t,e){let n=Ju[e];n===void 0&&(n=new Int32Array(e),Ju[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function C2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function P2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function I2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ft(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function L2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function D2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;td.set(i),t.uniformMatrix2fv(this.addr,!1,td),Ot(n,i)}}function U2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;ed.set(i),t.uniformMatrix3fv(this.addr,!1,ed),Ot(n,i)}}function N2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;Qu.set(i),t.uniformMatrix4fv(this.addr,!1,Qu),Ot(n,i)}}function k2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function O2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function B2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function z2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function H2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function G2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function W2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Ku.compareFunction=qh,s=Ku):s=ap,n.setTexture2D(e||s,r)}function X2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||lp,r)}function $2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||fp,r)}function q2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||cp,r)}function Y2(t){switch(t){case 5126:return C2;case 35664:return P2;case 35665:return I2;case 35666:return L2;case 35674:return D2;case 35675:return U2;case 35676:return N2;case 5124:case 35670:return k2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return z2;case 36294:return H2;case 36295:return V2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return q2}}function j2(t,e){t.uniform1fv(this.addr,e)}function K2(t,e){const n=Ms(e,this.size,2);t.uniform2fv(this.addr,n)}function Z2(t,e){const n=Ms(e,this.size,3);t.uniform3fv(this.addr,n)}function J2(t,e){const n=Ms(e,this.size,4);t.uniform4fv(this.addr,n)}function Q2(t,e){const n=Ms(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ev(t,e){const n=Ms(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function tv(t,e){const n=Ms(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function nv(t,e){t.uniform1iv(this.addr,e)}function iv(t,e){t.uniform2iv(this.addr,e)}function rv(t,e){t.uniform3iv(this.addr,e)}function sv(t,e){t.uniform4iv(this.addr,e)}function ov(t,e){t.uniform1uiv(this.addr,e)}function av(t,e){t.uniform2uiv(this.addr,e)}function cv(t,e){t.uniform3uiv(this.addr,e)}function lv(t,e){t.uniform4uiv(this.addr,e)}function fv(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||ap,s[o])}function uv(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||lp,s[o])}function dv(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||fp,s[o])}function hv(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||cp,s[o])}function pv(t){switch(t){case 5126:return j2;case 35664:return K2;case 35665:return Z2;case 35666:return J2;case 35674:return Q2;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return av;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return hv}}class mv{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Y2(n.type)}}class _v{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=pv(n.type)}}class gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Pc=/(\w+)(\])?(\[|\.)?/g;function nd(t,e){t.seq.push(e),t.map[e.id]=e}function vv(t,e,n){const i=t.name,r=i.length;for(Pc.lastIndex=0;;){const s=Pc.exec(i),o=Pc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){nd(n,l===void 0?new mv(a,t,e):new _v(a,t,e));break}else{let u=n.map[a];u===void 0&&(u=new gv(a),nd(n,u)),n=u}}}class ua{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);vv(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function id(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const xv=37297;let bv=0;function yv(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const rd=new Ke;function Mv(t){nt._getMatrix(rd,nt.workingColorSpace,t);const e=`mat3( ${rd.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Ga:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function sd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+yv(t.getShaderSource(e),o)}else return r}function Sv(t,e){const n=Mv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function wv(t,e){let n;switch(e){case S0:n="Linear";break;case w0:n="Reinhard";break;case E0:n="Cineon";break;case T0:n="ACESFilmic";break;case R0:n="AgX";break;case C0:n="Neutral";break;case A0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Xo=new J;function Ev(){nt.getLuminanceCoefficients(Xo);const t=Xo.x.toFixed(4),e=Xo.y.toFixed(4),n=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Av(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Rv(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Vs(t){return t!==""}function od(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(t){return t.replace(Cv,Iv)}const Pv=new Map;function Iv(t,e){let n=Je[e];if(n===void 0){const i=Pv.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gl(n)}const Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(t){return t.replace(Lv,Dv)}function Dv(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Uv(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===n0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Nv(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case fs:case us:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function Fv(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case kh:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case M0:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Bv(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=Uv(n),l=Nv(n),f=kv(n),u=Fv(n),p=Ov(n),m=Tv(n),_=Av(s),y=r.createProgram();let h,d,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Vs).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Vs).join(`
`),d.length>0&&(d+=`
`)):(h=[ld(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),d=[ld(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wi?"#define TONE_MAPPING":"",n.toneMapping!==Wi?Je.tonemapping_pars_fragment:"",n.toneMapping!==Wi?wv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Sv("linearToOutputTexel",n.outputColorSpace),Ev(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Gl(o),o=od(o,n),o=ad(o,n),a=Gl(a),a=od(a,n),a=ad(a,n),o=cd(o),a=cd(a),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",n.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const C=R+h+o,A=R+d+a,x=id(r,r.VERTEX_SHADER,C),S=id(r,r.FRAGMENT_SHADER,A);r.attachShader(y,x),r.attachShader(y,S),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function b(M){if(t.debug.checkShaderErrors){const E=r.getProgramInfoLog(y).trim(),D=r.getShaderInfoLog(x).trim(),k=r.getShaderInfoLog(S).trim();let I=!0,N=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,x,S);else{const re=sd(r,x,"vertex"),j=sd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+E+`
`+re+`
`+j)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(D===""||k==="")&&(N=!1);N&&(M.diagnostics={runnable:I,programLog:E,vertexShader:{log:D,prefix:h},fragmentShader:{log:k,prefix:d}})}r.deleteShader(x),r.deleteShader(S),w=new ua(r,y),g=Rv(r,y)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,xv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=S,this}let zv=0;class Hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Vv(e),n.set(e,i)),i}}class Vv{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}}function Gv(t,e,n,i,r,s,o){const a=new Zh,c=new Hv,l=new Set,f=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return l.add(g),g===0?"uv":`uv${g}`}function h(g,v,M,E,D){const k=E.fog,I=D.geometry,N=g.isMeshStandardMaterial?E.environment:null,re=(g.isMeshStandardMaterial?n:e).get(g.envMap||N),j=re&&re.mapping===Va?re.image.height:null,ee=_[g.type];g.precision!==null&&(m=r.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));const ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=ie!==void 0?ie.length:0;let Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let $,U,O,H;if(ee){const ft=Yn[ee];$=ft.vertexShader,U=ft.fragmentShader}else $=g.vertexShader,U=g.fragmentShader,c.update(g),O=c.getVertexShaderID(g),H=c.getFragmentShaderID(g);const X=t.getRenderTarget(),Y=t.state.buffers.depth.getReversed(),ne=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,me=!!g.map,be=!!g.matcap,Ae=!!re,F=!!g.aoMap,We=!!g.lightMap,Me=!!g.bumpMap,Ne=!!g.normalMap,de=!!g.displacementMap,Pe=!!g.emissiveMap,xe=!!g.metalnessMap,L=!!g.roughnessMap,T=g.anisotropy>0,W=g.clearcoat>0,oe=g.dispersion>0,ae=g.iridescence>0,te=g.sheen>0,Ce=g.transmission>0,we=T&&!!g.anisotropyMap,Ie=W&&!!g.clearcoatMap,et=W&&!!g.clearcoatNormalMap,_e=W&&!!g.clearcoatRoughnessMap,Le=ae&&!!g.iridescenceMap,Ge=ae&&!!g.iridescenceThicknessMap,$e=te&&!!g.sheenColorMap,De=te&&!!g.sheenRoughnessMap,Qe=!!g.specularMap,Ze=!!g.specularColorMap,_t=!!g.specularIntensityMap,z=Ce&&!!g.transmissionMap,Se=Ce&&!!g.thicknessMap,se=!!g.gradientMap,ue=!!g.alphaMap,Re=g.alphaTest>0,Ee=!!g.alphaHash,Ye=!!g.extensions;let Tt=Wi;g.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Tt=t.toneMapping);const Wt={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:U,defines:g.defines,customVertexShaderID:O,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:ne,instancingColor:ne&&D.instanceColor!==null,instancingMorph:ne&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:X===null?t.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:vs,alphaToCoverage:!!g.alphaToCoverage,map:me,matcap:be,envMap:Ae,envMapMode:Ae&&re.mapping,envMapCubeUVHeight:j,aoMap:F,lightMap:We,bumpMap:Me,normalMap:Ne,displacementMap:p&&de,emissiveMap:Pe,normalMapObjectSpace:Ne&&g.normalMapType===U0,normalMapTangentSpace:Ne&&g.normalMapType===D0,metalnessMap:xe,roughnessMap:L,anisotropy:T,anisotropyMap:we,clearcoat:W,clearcoatMap:Ie,clearcoatNormalMap:et,clearcoatRoughnessMap:_e,dispersion:oe,iridescence:ae,iridescenceMap:Le,iridescenceThicknessMap:Ge,sheen:te,sheenColorMap:$e,sheenRoughnessMap:De,specularMap:Qe,specularColorMap:Ze,specularIntensityMap:_t,transmission:Ce,transmissionMap:z,thicknessMap:Se,gradientMap:se,opaque:g.transparent===!1&&g.blending===Qr&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Re,alphaHash:Ee,combine:g.combine,mapUv:me&&y(g.map.channel),aoMapUv:F&&y(g.aoMap.channel),lightMapUv:We&&y(g.lightMap.channel),bumpMapUv:Me&&y(g.bumpMap.channel),normalMapUv:Ne&&y(g.normalMap.channel),displacementMapUv:de&&y(g.displacementMap.channel),emissiveMapUv:Pe&&y(g.emissiveMap.channel),metalnessMapUv:xe&&y(g.metalnessMap.channel),roughnessMapUv:L&&y(g.roughnessMap.channel),anisotropyMapUv:we&&y(g.anisotropyMap.channel),clearcoatMapUv:Ie&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:et&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(g.sheenRoughnessMap.channel),specularMapUv:Qe&&y(g.specularMap.channel),specularColorMapUv:Ze&&y(g.specularColorMap.channel),specularIntensityMapUv:_t&&y(g.specularIntensityMap.channel),transmissionMapUv:z&&y(g.transmissionMap.channel),thicknessMapUv:Se&&y(g.thicknessMap.channel),alphaMapUv:ue&&y(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||T),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(me||ue),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&M.length>0,shadowMapType:t.shadowMap.type,toneMapping:Tt,decodeVideoTexture:me&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===On,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function d(g){const v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(const M in g.defines)v.push(M),v.push(g.defines[M]);return g.isRawShaderMaterial===!1&&(R(v,g),C(v,g),v.push(t.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function R(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function C(g,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),g.push(a.mask)}function A(g){const v=_[g.type];let M;if(v){const E=Yn[v];M=E_.clone(E.uniforms)}else M=g.uniforms;return M}function x(g,v){let M;for(let E=0,D=f.length;E<D;E++){const k=f[E];if(k.cacheKey===v){M=k,++M.usedTimes;break}}return M===void 0&&(M=new Bv(t,v,g,s),f.push(M)),M}function S(g){if(--g.usedTimes===0){const v=f.indexOf(g);f[v]=f[f.length-1],f.pop(),g.destroy()}}function b(g){c.remove(g)}function w(){c.dispose()}return{getParameters:h,getProgramCacheKey:d,getUniforms:A,acquireProgram:x,releaseProgram:S,releaseShaderCache:b,programs:f,dispose:w}}function Wv(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,c){t.get(o)[a]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Xv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function fd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function ud(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u,p,m,_,y,h){let d=t[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:y,group:h},t[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=y,d.group=h),e++,d}function a(u,p,m,_,y,h){const d=o(u,p,m,_,y,h);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):n.push(d)}function c(u,p,m,_,y,h){const d=o(u,p,m,_,y,h);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):n.unshift(d)}function l(u,p){n.length>1&&n.sort(u||Xv),i.length>1&&i.sort(p||fd),r.length>1&&r.sort(p||fd)}function f(){for(let u=e,p=t.length;u<p;u++){const m=t[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function $v(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new ud,t.set(i,[o])):r>=s.length?(o=new ud,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function qv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new st};break;case"SpotLight":n={position:new J,direction:new J,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new J,halfWidth:new J,halfHeight:new J};break}return t[e.id]=n,n}}}function Yv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let jv=0;function Kv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Zv(t){const e=new qv,n=Yv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);const r=new J,s=new xt,o=new xt;function a(l){let f=0,u=0,p=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let m=0,_=0,y=0,h=0,d=0,R=0,C=0,A=0,x=0,S=0,b=0;l.sort(Kv);for(let g=0,v=l.length;g<v;g++){const M=l[g],E=M.color,D=M.intensity,k=M.distance,I=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)f+=E.r*D,u+=E.g*D,p+=E.b*D;else if(M.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(M.sh.coefficients[N],D);b++}else if(M.isDirectionalLight){const N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const re=M.shadow,j=n.get(M);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=M.shadow.matrix,R++}i.directional[m]=N,m++}else if(M.isSpotLight){const N=e.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(E).multiplyScalar(D),N.distance=k,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,i.spot[y]=N;const re=M.shadow;if(M.map&&(i.spotLightMap[x]=M.map,x++,re.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[y]=re.matrix,M.castShadow){const j=n.get(M);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=I,A++}y++}else if(M.isRectAreaLight){const N=e.get(M);N.color.copy(E).multiplyScalar(D),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),i.rectArea[h]=N,h++}else if(M.isPointLight){const N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){const re=M.shadow,j=n.get(M);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,j.shadowCameraNear=re.camera.near,j.shadowCameraFar=re.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=I,i.pointShadowMatrix[_]=M.shadow.matrix,C++}i.point[_]=N,_++}else if(M.isHemisphereLight){const N=e.get(M);N.skyColor.copy(M.color).multiplyScalar(D),N.groundColor.copy(M.groundColor).multiplyScalar(D),i.hemi[d]=N,d++}}h>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==m||w.pointLength!==_||w.spotLength!==y||w.rectAreaLength!==h||w.hemiLength!==d||w.numDirectionalShadows!==R||w.numPointShadows!==C||w.numSpotShadows!==A||w.numSpotMaps!==x||w.numLightProbes!==b)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=h,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+x-S,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=b,w.directionalLength=m,w.pointLength=_,w.spotLength=y,w.rectAreaLength=h,w.hemiLength=d,w.numDirectionalShadows=R,w.numPointShadows=C,w.numSpotShadows=A,w.numSpotMaps=x,w.numLightProbes=b,i.version=jv++)}function c(l,f){let u=0,p=0,m=0,_=0,y=0;const h=f.matrixWorldInverse;for(let d=0,R=l.length;d<R;d++){const C=l[d];if(C.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),u++}else if(C.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),m++}else if(C.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(h),o.identity(),s.copy(C.matrixWorld),s.premultiply(h),o.extractRotation(s),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(h),p++}else if(C.isHemisphereLight){const A=i.hemi[y];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(h),y++}}}return{setup:a,setupView:c,state:i}}function dd(t){const e=new Zv(t),n=[],i=[];function r(f){l.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function c(f){e.setupView(n,f)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Jv(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new dd(t),e.set(r,[a])):s>=o.length?(a=new dd(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class Qv extends Wa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ex extends Wa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(t,e,n){let i=new rp;const r=new pt,s=new pt,o=new At,a=new Qv({depthPacking:L0}),c=new ex,l={},f=n.maxTextureSize,u={[Yi]:an,[an]:Yi,[On]:On},p=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new yi;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new on(_,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let d=this.type;this.render=function(S,b,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;const g=t.getRenderTarget(),v=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.state;E.setBlending(Gi),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const D=d!==ci&&this.type===ci,k=d===ci&&this.type!==ci;for(let I=0,N=S.length;I<N;I++){const re=S[I],j=re.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const ee=j.getFrameExtents();if(r.multiply(ee),s.copy(j.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ee.x),r.x=s.x*ee.x,j.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ee.y),r.y=s.y*ee.y,j.mapSize.y=s.y)),j.map===null||D===!0||k===!0){const B=this.type!==ci?{minFilter:bn,magFilter:bn}:{};j.map!==null&&j.map.dispose(),j.map=new xr(r.x,r.y,B),j.map.texture.name=re.name+".shadowMap",j.camera.updateProjectionMatrix()}t.setRenderTarget(j.map),t.clear();const ie=j.getViewportCount();for(let B=0;B<ie;B++){const Q=j.getViewport(B);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),E.viewport(o),j.updateMatrices(re,B),i=j.getFrustum(),A(b,w,j.camera,re,this.type)}j.isPointLightShadow!==!0&&this.type===ci&&R(j,w),j.needsUpdate=!1}d=this.type,h.needsUpdate=!1,t.setRenderTarget(g,v,M)};function R(S,b){const w=e.update(y);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xr(r.x,r.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(b,null,w,p,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(b,null,w,m,y,null)}function C(S,b,w,g){let v=null;const M=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)v=M;else if(v=w.isPointLight===!0?c:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const E=v.uuid,D=b.uuid;let k=l[E];k===void 0&&(k={},l[E]=k);let I=k[D];I===void 0&&(I=v.clone(),k[D]=I,b.addEventListener("dispose",x)),v=I}if(v.visible=b.visible,v.wireframe=b.wireframe,g===ci?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const E=t.properties.get(v);E.light=w}return v}function A(S,b,w,g,v){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===ci)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const D=e.update(S),k=S.material;if(Array.isArray(k)){const I=D.groups;for(let N=0,re=I.length;N<re;N++){const j=I[N],ee=k[j.materialIndex];if(ee&&ee.visible){const ie=C(S,ee,g,v);S.onBeforeShadow(t,S,b,w,D,ie,j),t.renderBufferDirect(w,null,D,ie,S,j),S.onAfterShadow(t,S,b,w,D,ie,j)}}}else if(k.visible){const I=C(S,k,g,v);S.onBeforeShadow(t,S,b,w,D,I,null),t.renderBufferDirect(w,null,D,I,S,null),S.onAfterShadow(t,S,b,w,D,I,null)}}const E=S.children;for(let D=0,k=E.length;D<k;D++)A(E[D],b,w,g,v)}function x(S){S.target.removeEventListener("dispose",x);for(const w in l){const g=l[w],v=S.target.uuid;v in g&&(g[v].dispose(),delete g[v])}}}const rx={[al]:cl,[ll]:dl,[fl]:hl,[ls]:ul,[cl]:al,[dl]:ll,[hl]:fl,[ul]:ls};function sx(t,e){function n(){let z=!1;const Se=new At;let se=null;const ue=new At(0,0,0,0);return{setMask:function(Re){se!==Re&&!z&&(t.colorMask(Re,Re,Re,Re),se=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Ee,Ye,Tt,Wt){Wt===!0&&(Re*=Tt,Ee*=Tt,Ye*=Tt),Se.set(Re,Ee,Ye,Tt),ue.equals(Se)===!1&&(t.clearColor(Re,Ee,Ye,Tt),ue.copy(Se))},reset:function(){z=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let z=!1,Se=!1,se=null,ue=null,Re=null;return{setReversed:function(Ee){if(Se!==Ee){const Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const Tt=Re;Re=null,this.setClear(Tt)}Se=Ee},getReversed:function(){return Se},setTest:function(Ee){Ee?X(t.DEPTH_TEST):Y(t.DEPTH_TEST)},setMask:function(Ee){se!==Ee&&!z&&(t.depthMask(Ee),se=Ee)},setFunc:function(Ee){if(Se&&(Ee=rx[Ee]),ue!==Ee){switch(Ee){case al:t.depthFunc(t.NEVER);break;case cl:t.depthFunc(t.ALWAYS);break;case ll:t.depthFunc(t.LESS);break;case ls:t.depthFunc(t.LEQUAL);break;case fl:t.depthFunc(t.EQUAL);break;case ul:t.depthFunc(t.GEQUAL);break;case dl:t.depthFunc(t.GREATER);break;case hl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Re!==Ee&&(Se&&(Ee=1-Ee),t.clearDepth(Ee),Re=Ee)},reset:function(){z=!1,se=null,ue=null,Re=null,Se=!1}}}function r(){let z=!1,Se=null,se=null,ue=null,Re=null,Ee=null,Ye=null,Tt=null,Wt=null;return{setTest:function(ft){z||(ft?X(t.STENCIL_TEST):Y(t.STENCIL_TEST))},setMask:function(ft){Se!==ft&&!z&&(t.stencilMask(ft),Se=ft)},setFunc:function(ft,Dn,Jn){(se!==ft||ue!==Dn||Re!==Jn)&&(t.stencilFunc(ft,Dn,Jn),se=ft,ue=Dn,Re=Jn)},setOp:function(ft,Dn,Jn){(Ee!==ft||Ye!==Dn||Tt!==Jn)&&(t.stencilOp(ft,Dn,Jn),Ee=ft,Ye=Dn,Tt=Jn)},setLocked:function(ft){z=ft},setClear:function(ft){Wt!==ft&&(t.clearStencil(ft),Wt=ft)},reset:function(){z=!1,Se=null,se=null,ue=null,Re=null,Ee=null,Ye=null,Tt=null,Wt=null}}}const s=new n,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},p=new WeakMap,m=[],_=null,y=!1,h=null,d=null,R=null,C=null,A=null,x=null,S=null,b=new st(0,0,0),w=0,g=!1,v=null,M=null,E=null,D=null,k=null;const I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,re=0;const j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),N=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),N=re>=2);let ee=null,ie={};const B=t.getParameter(t.SCISSOR_BOX),Q=t.getParameter(t.VIEWPORT),$=new At().fromArray(B),U=new At().fromArray(Q);function O(z,Se,se,ue){const Re=new Uint8Array(4),Ee=t.createTexture();t.bindTexture(z,Ee),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ye=0;Ye<se;Ye++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(Se,0,t.RGBA,1,1,ue,0,t.RGBA,t.UNSIGNED_BYTE,Re):t.texImage2D(Se+Ye,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Re);return Ee}const H={};H[t.TEXTURE_2D]=O(t.TEXTURE_2D,t.TEXTURE_2D,1),H[t.TEXTURE_CUBE_MAP]=O(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[t.TEXTURE_2D_ARRAY]=O(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),H[t.TEXTURE_3D]=O(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(t.DEPTH_TEST),o.setFunc(ls),Me(!1),Ne(pu),X(t.CULL_FACE),F(Gi);function X(z){f[z]!==!0&&(t.enable(z),f[z]=!0)}function Y(z){f[z]!==!1&&(t.disable(z),f[z]=!1)}function ne(z,Se){return u[z]!==Se?(t.bindFramebuffer(z,Se),u[z]=Se,z===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=Se),z===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=Se),!0):!1}function ce(z,Se){let se=m,ue=!1;if(z){se=p.get(Se),se===void 0&&(se=[],p.set(Se,se));const Re=z.textures;if(se.length!==Re.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Re.length;Ee<Ye;Ee++)se[Ee]=t.COLOR_ATTACHMENT0+Ee;se.length=Re.length,ue=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,ue=!0);ue&&t.drawBuffers(se)}function me(z){return _!==z?(t.useProgram(z),_=z,!0):!1}const be={[lr]:t.FUNC_ADD,[r0]:t.FUNC_SUBTRACT,[s0]:t.FUNC_REVERSE_SUBTRACT};be[o0]=t.MIN,be[a0]=t.MAX;const Ae={[c0]:t.ZERO,[l0]:t.ONE,[f0]:t.SRC_COLOR,[sl]:t.SRC_ALPHA,[_0]:t.SRC_ALPHA_SATURATE,[p0]:t.DST_COLOR,[d0]:t.DST_ALPHA,[u0]:t.ONE_MINUS_SRC_COLOR,[ol]:t.ONE_MINUS_SRC_ALPHA,[m0]:t.ONE_MINUS_DST_COLOR,[h0]:t.ONE_MINUS_DST_ALPHA,[g0]:t.CONSTANT_COLOR,[v0]:t.ONE_MINUS_CONSTANT_COLOR,[x0]:t.CONSTANT_ALPHA,[b0]:t.ONE_MINUS_CONSTANT_ALPHA};function F(z,Se,se,ue,Re,Ee,Ye,Tt,Wt,ft){if(z===Gi){y===!0&&(Y(t.BLEND),y=!1);return}if(y===!1&&(X(t.BLEND),y=!0),z!==i0){if(z!==h||ft!==g){if((d!==lr||A!==lr)&&(t.blendEquation(t.FUNC_ADD),d=lr,A=lr),ft)switch(z){case Qr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case mu:t.blendFunc(t.ONE,t.ONE);break;case _u:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gu:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Qr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case mu:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case _u:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gu:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}R=null,C=null,x=null,S=null,b.set(0,0,0),w=0,h=z,g=ft}return}Re=Re||Se,Ee=Ee||se,Ye=Ye||ue,(Se!==d||Re!==A)&&(t.blendEquationSeparate(be[Se],be[Re]),d=Se,A=Re),(se!==R||ue!==C||Ee!==x||Ye!==S)&&(t.blendFuncSeparate(Ae[se],Ae[ue],Ae[Ee],Ae[Ye]),R=se,C=ue,x=Ee,S=Ye),(Tt.equals(b)===!1||Wt!==w)&&(t.blendColor(Tt.r,Tt.g,Tt.b,Wt),b.copy(Tt),w=Wt),h=z,g=!1}function We(z,Se){z.side===On?Y(t.CULL_FACE):X(t.CULL_FACE);let se=z.side===an;Se&&(se=!se),Me(se),z.blending===Qr&&z.transparent===!1?F(Gi):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const ue=z.stencilWrite;a.setTest(ue),ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?X(t.SAMPLE_ALPHA_TO_COVERAGE):Y(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(z){v!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),v=z)}function Ne(z){z!==e0?(X(t.CULL_FACE),z!==M&&(z===pu?t.cullFace(t.BACK):z===t0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Y(t.CULL_FACE),M=z}function de(z){z!==E&&(N&&t.lineWidth(z),E=z)}function Pe(z,Se,se){z?(X(t.POLYGON_OFFSET_FILL),(D!==Se||k!==se)&&(t.polygonOffset(Se,se),D=Se,k=se)):Y(t.POLYGON_OFFSET_FILL)}function xe(z){z?X(t.SCISSOR_TEST):Y(t.SCISSOR_TEST)}function L(z){z===void 0&&(z=t.TEXTURE0+I-1),ee!==z&&(t.activeTexture(z),ee=z)}function T(z,Se,se){se===void 0&&(ee===null?se=t.TEXTURE0+I-1:se=ee);let ue=ie[se];ue===void 0&&(ue={type:void 0,texture:void 0},ie[se]=ue),(ue.type!==z||ue.texture!==Se)&&(ee!==se&&(t.activeTexture(se),ee=se),t.bindTexture(z,Se||H[z]),ue.type=z,ue.texture=Se)}function W(){const z=ie[ee];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function oe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{t.texSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{t.texSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{t.texStorage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{t.texImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{t.texImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(z){$.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function De(z){U.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),U.copy(z))}function Qe(z,Se){let se=l.get(Se);se===void 0&&(se=new WeakMap,l.set(Se,se));let ue=se.get(z);ue===void 0&&(ue=t.getUniformBlockIndex(Se,z.name),se.set(z,ue))}function Ze(z,Se){const ue=l.get(Se).get(z);c.get(Se)!==ue&&(t.uniformBlockBinding(Se,ue,z.__bindingPointIndex),c.set(Se,ue))}function _t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},ee=null,ie={},u={},p=new WeakMap,m=[],_=null,y=!1,h=null,d=null,R=null,C=null,A=null,x=null,S=null,b=new st(0,0,0),w=0,g=!1,v=null,M=null,E=null,D=null,k=null,$.set(0,0,t.canvas.width,t.canvas.height),U.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:Y,bindFramebuffer:ne,drawBuffers:ce,useProgram:me,setBlending:F,setMaterial:We,setFlipSided:Me,setCullFace:Ne,setLineWidth:de,setPolygonOffset:Pe,setScissorTest:xe,activeTexture:L,bindTexture:T,unbindTexture:W,compressedTexImage2D:oe,compressedTexImage3D:ae,texImage2D:Le,texImage3D:Ge,updateUBOMapping:Qe,uniformBlockBinding:Ze,texStorage2D:et,texStorage3D:_e,texSubImage2D:te,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Ie,scissor:$e,viewport:De,reset:_t}}function hd(t,e,n,i){const r=ox(i);switch(n){case Hh:return t*e;case Gh:return t*e;case Wh:return t*e*2;case Mf:return t*e/r.components*r.byteLength;case Sf:return t*e/r.components*r.byteLength;case Xh:return t*e*2/r.components*r.byteLength;case wf:return t*e*2/r.components*r.byteLength;case Vh:return t*e*3/r.components*r.byteLength;case Hn:return t*e*4/r.components*r.byteLength;case Ef:return t*e*4/r.components*r.byteLength;case oa:case aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ca:case la:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(t,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(t,8)*Math.max(e,8)/2;case yl:case Ml:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Sl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case fa:case Ol:case Bl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case $h:case zl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Hl:case Vl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ox(t){switch(t){case gi:case Oh:return{byteLength:1,components:1};case no:case Bh:case po:return{byteLength:2,components:1};case bf:case yf:return{byteLength:2,components:4};case vr:case xf:case jn:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function ax(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,f=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,T){return m?new OffscreenCanvas(L,T):Ma("canvas")}function y(L,T,W){let oe=1;const ae=xe(L);if((ae.width>W||ae.height>W)&&(oe=W/Math.max(ae.width,ae.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const te=Math.floor(oe*ae.width),Ce=Math.floor(oe*ae.height);u===void 0&&(u=_(te,Ce));const we=T?_(te,Ce):u;return we.width=te,we.height=Ce,we.getContext("2d").drawImage(L,0,0,te,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Ce+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function h(L){return L.generateMipmaps}function d(L){t.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(L,T,W,oe,ae=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=T;if(T===t.RED&&(W===t.FLOAT&&(te=t.R32F),W===t.HALF_FLOAT&&(te=t.R16F),W===t.UNSIGNED_BYTE&&(te=t.R8)),T===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.R8UI),W===t.UNSIGNED_SHORT&&(te=t.R16UI),W===t.UNSIGNED_INT&&(te=t.R32UI),W===t.BYTE&&(te=t.R8I),W===t.SHORT&&(te=t.R16I),W===t.INT&&(te=t.R32I)),T===t.RG&&(W===t.FLOAT&&(te=t.RG32F),W===t.HALF_FLOAT&&(te=t.RG16F),W===t.UNSIGNED_BYTE&&(te=t.RG8)),T===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RG8UI),W===t.UNSIGNED_SHORT&&(te=t.RG16UI),W===t.UNSIGNED_INT&&(te=t.RG32UI),W===t.BYTE&&(te=t.RG8I),W===t.SHORT&&(te=t.RG16I),W===t.INT&&(te=t.RG32I)),T===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RGB8UI),W===t.UNSIGNED_SHORT&&(te=t.RGB16UI),W===t.UNSIGNED_INT&&(te=t.RGB32UI),W===t.BYTE&&(te=t.RGB8I),W===t.SHORT&&(te=t.RGB16I),W===t.INT&&(te=t.RGB32I)),T===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),W===t.UNSIGNED_INT&&(te=t.RGBA32UI),W===t.BYTE&&(te=t.RGBA8I),W===t.SHORT&&(te=t.RGBA16I),W===t.INT&&(te=t.RGBA32I)),T===t.RGB&&W===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),T===t.RGBA){const Ce=ae?Ga:nt.getTransfer(oe);W===t.FLOAT&&(te=t.RGBA32F),W===t.HALF_FLOAT&&(te=t.RGBA16F),W===t.UNSIGNED_BYTE&&(te=Ce===ut?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function A(L,T){let W;return L?T===null||T===vr||T===ds?W=t.DEPTH24_STENCIL8:T===jn?W=t.DEPTH32F_STENCIL8:T===no&&(W=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vr||T===ds?W=t.DEPTH_COMPONENT24:T===jn?W=t.DEPTH_COMPONENT32F:T===no&&(W=t.DEPTH_COMPONENT16),W}function x(L,T){return h(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){const T=L.target;T.removeEventListener("dispose",S),w(T),T.isVideoTexture&&f.delete(T)}function b(L){const T=L.target;T.removeEventListener("dispose",b),v(T)}function w(L){const T=i.get(L);if(T.__webglInit===void 0)return;const W=L.source,oe=p.get(W);if(oe){const ae=oe[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&g(L),Object.keys(oe).length===0&&p.delete(W)}i.remove(L)}function g(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const W=L.source,oe=p.get(W);delete oe[T.__cacheKey],o.memory.textures--}function v(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ae=0;ae<T.__webglFramebuffer[oe].length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[oe][ae]);else t.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)t.deleteFramebuffer(T.__webglFramebuffer[oe]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=L.textures;for(let oe=0,ae=W.length;oe<ae;oe++){const te=i.get(W[oe]);te.__webglTexture&&(t.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(W[oe])}i.remove(L)}let M=0;function E(){M=0}function D(){const L=M;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),M+=1,L}function k(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function I(L,T){const W=i.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const oe=L.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(W,L,T);return}}n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+T)}function N(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){U(W,L,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+T)}function re(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){U(W,L,T);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+T)}function j(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){O(W,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+T)}const ee={[ba]:t.REPEAT,[ur]:t.CLAMP_TO_EDGE,[_l]:t.MIRRORED_REPEAT},ie={[bn]:t.NEAREST,[P0]:t.NEAREST_MIPMAP_NEAREST,[Eo]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[rc]:t.LINEAR_MIPMAP_NEAREST,[dr]:t.LINEAR_MIPMAP_LINEAR},B={[N0]:t.NEVER,[H0]:t.ALWAYS,[k0]:t.LESS,[qh]:t.LEQUAL,[F0]:t.EQUAL,[z0]:t.GEQUAL,[O0]:t.GREATER,[B0]:t.NOTEQUAL};function Q(L,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===rc||T.magFilter===Eo||T.magFilter===dr||T.minFilter===zn||T.minFilter===rc||T.minFilter===Eo||T.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,ee[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,ee[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,ee[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,ie[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,B[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==Eo&&T.minFilter!==dr||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));const oe=T.source;let ae=p.get(oe);ae===void 0&&(ae={},p.set(oe,ae));const te=k(T);if(te!==L.__cacheKey){ae[te]===void 0&&(ae[te]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[te].usedTimes++;const Ce=ae[L.__cacheKey];Ce!==void 0&&(ae[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&g(T)),L.__cacheKey=te,L.__webglTexture=ae[te].texture}return W}function U(L,T,W){let oe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=t.TEXTURE_3D);const ae=$(L,T),te=T.source;n.bindTexture(oe,L.__webglTexture,t.TEXTURE0+W);const Ce=i.get(te);if(te.version!==Ce.__version||ae===!0){n.activeTexture(t.TEXTURE0+W);const we=nt.getPrimaries(nt.workingColorSpace),Ie=T.colorSpace===Oi?null:nt.getPrimaries(T.colorSpace),et=T.colorSpace===Oi||we===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _e=y(T.image,!1,r.maxTextureSize);_e=Pe(T,_e);const Le=s.convert(T.format,T.colorSpace),Ge=s.convert(T.type);let $e=C(T.internalFormat,Le,Ge,T.colorSpace,T.isVideoTexture);Q(oe,T);let De;const Qe=T.mipmaps,Ze=T.isVideoTexture!==!0,_t=Ce.__version===void 0||ae===!0,z=te.dataReady,Se=x(T,_e);if(T.isDepthTexture)$e=A(T.format===hs,T.type),_t&&(Ze?n.texStorage2D(t.TEXTURE_2D,1,$e,_e.width,_e.height):n.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,Ge,null));else if(T.isDataTexture)if(Qe.length>0){Ze&&_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,Qe[0].width,Qe[0].height);for(let se=0,ue=Qe.length;se<ue;se++)De=Qe[se],Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,Ge,De.data):n.texImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,Le,Ge,De.data);T.generateMipmaps=!1}else Ze?(_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,_e.width,_e.height),z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e.width,_e.height,Le,Ge,_e.data)):n.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,Ge,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ze&&_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,$e,Qe[0].width,Qe[0].height,_e.depth);for(let se=0,ue=Qe.length;se<ue;se++)if(De=Qe[se],T.format!==Hn)if(Le!==null)if(Ze){if(z)if(T.layerUpdates.size>0){const Re=hd(De.width,De.height,T.format,T.type);for(const Ee of T.layerUpdates){const Ye=De.data.subarray(Ee*Re/De.data.BYTES_PER_ELEMENT,(Ee+1)*Re/De.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Ee,De.width,De.height,1,Le,Ye)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,De.width,De.height,_e.depth,Le,De.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,$e,De.width,De.height,_e.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?z&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,De.width,De.height,_e.depth,Le,Ge,De.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,$e,De.width,De.height,_e.depth,0,Le,Ge,De.data)}else{Ze&&_t&&n.texStorage2D(t.TEXTURE_2D,Se,$e,Qe[0].width,Qe[0].height);for(let se=0,ue=Qe.length;se<ue;se++)De=Qe[se],T.format!==Hn?Le!==null?Ze?z&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,De.data):n.compressedTexImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,De.width,De.height,Le,Ge,De.data):n.texImage2D(t.TEXTURE_2D,se,$e,De.width,De.height,0,Le,Ge,De.data)}else if(T.isDataArrayTexture)if(Ze){if(_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,$e,_e.width,_e.height,_e.depth),z)if(T.layerUpdates.size>0){const se=hd(_e.width,_e.height,T.format,T.type);for(const ue of T.layerUpdates){const Re=_e.data.subarray(ue*se/_e.data.BYTES_PER_ELEMENT,(ue+1)*se/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ue,_e.width,_e.height,1,Le,Ge,Re)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Le,Ge,_e.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,$e,_e.width,_e.height,_e.depth,0,Le,Ge,_e.data);else if(T.isData3DTexture)Ze?(_t&&n.texStorage3D(t.TEXTURE_3D,Se,$e,_e.width,_e.height,_e.depth),z&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Le,Ge,_e.data)):n.texImage3D(t.TEXTURE_3D,0,$e,_e.width,_e.height,_e.depth,0,Le,Ge,_e.data);else if(T.isFramebufferTexture){if(_t)if(Ze)n.texStorage2D(t.TEXTURE_2D,Se,$e,_e.width,_e.height);else{let se=_e.width,ue=_e.height;for(let Re=0;Re<Se;Re++)n.texImage2D(t.TEXTURE_2D,Re,$e,se,ue,0,Le,Ge,null),se>>=1,ue>>=1}}else if(Qe.length>0){if(Ze&&_t){const se=xe(Qe[0]);n.texStorage2D(t.TEXTURE_2D,Se,$e,se.width,se.height)}for(let se=0,ue=Qe.length;se<ue;se++)De=Qe[se],Ze?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Le,Ge,De):n.texImage2D(t.TEXTURE_2D,se,$e,Le,Ge,De);T.generateMipmaps=!1}else if(Ze){if(_t){const se=xe(_e);n.texStorage2D(t.TEXTURE_2D,Se,$e,se.width,se.height)}z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Le,Ge,_e)}else n.texImage2D(t.TEXTURE_2D,0,$e,Le,Ge,_e);h(T)&&d(oe),Ce.__version=te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function O(L,T,W){if(T.image.length!==6)return;const oe=$(L,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+W);const te=i.get(ae);if(ae.version!==te.__version||oe===!0){n.activeTexture(t.TEXTURE0+W);const Ce=nt.getPrimaries(nt.workingColorSpace),we=T.colorSpace===Oi?null:nt.getPrimaries(T.colorSpace),Ie=T.colorSpace===Oi||Ce===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const et=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Le=[];for(let ue=0;ue<6;ue++)!et&&!_e?Le[ue]=y(T.image[ue],!0,r.maxCubemapSize):Le[ue]=_e?T.image[ue].image:T.image[ue],Le[ue]=Pe(T,Le[ue]);const Ge=Le[0],$e=s.convert(T.format,T.colorSpace),De=s.convert(T.type),Qe=C(T.internalFormat,$e,De,T.colorSpace),Ze=T.isVideoTexture!==!0,_t=te.__version===void 0||oe===!0,z=ae.dataReady;let Se=x(T,Ge);Q(t.TEXTURE_CUBE_MAP,T);let se;if(et){Ze&&_t&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Qe,Ge.width,Ge.height);for(let ue=0;ue<6;ue++){se=Le[ue].mipmaps;for(let Re=0;Re<se.length;Re++){const Ee=se[Re];T.format!==Hn?$e!==null?Ze?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ee.width,Ee.height,$e,Ee.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,Qe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ee.width,Ee.height,$e,De,Ee.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,Qe,Ee.width,Ee.height,0,$e,De,Ee.data)}}}else{if(se=T.mipmaps,Ze&&_t){se.length>0&&Se++;const ue=xe(Le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Qe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(_e){Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le[ue].width,Le[ue].height,$e,De,Le[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Le[ue].width,Le[ue].height,0,$e,De,Le[ue].data);for(let Re=0;Re<se.length;Re++){const Ye=se[Re].image[ue].image;Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,Ye.width,Ye.height,$e,De,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,Qe,Ye.width,Ye.height,0,$e,De,Ye.data)}}else{Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,$e,De,Le[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,$e,De,Le[ue]);for(let Re=0;Re<se.length;Re++){const Ee=se[Re];Ze?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,$e,De,Ee.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,Qe,$e,De,Ee.image[ue])}}}h(T)&&d(t.TEXTURE_CUBE_MAP),te.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function H(L,T,W,oe,ae,te){const Ce=s.convert(W.format,W.colorSpace),we=s.convert(W.type),Ie=C(W.internalFormat,Ce,we,W.colorSpace),et=i.get(T),_e=i.get(W);if(_e.__renderTarget=T,!et.__hasExternalTextures){const Le=Math.max(1,T.width>>te),Ge=Math.max(1,T.height>>te);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,te,Ie,Le,Ge,T.depth,0,Ce,we,null):n.texImage2D(ae,te,Ie,Le,Ge,0,Ce,we,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),Ne(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ae,_e.__webglTexture,0,Me(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ae,_e.__webglTexture,te),n.bindFramebuffer(t.FRAMEBUFFER,null)}function X(L,T,W){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const oe=T.depthTexture,ae=oe&&oe.isDepthTexture?oe.type:null,te=A(T.stencilBuffer,ae),Ce=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=Me(T);Ne(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we,te,T.width,T.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,we,te,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,te,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,L)}else{const oe=T.textures;for(let ae=0;ae<oe.length;ae++){const te=oe[ae],Ce=s.convert(te.format,te.colorSpace),we=s.convert(te.type),Ie=C(te.internalFormat,Ce,we,te.colorSpace),et=Me(T);W&&Ne(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,et,Ie,T.width,T.height):Ne(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et,Ie,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Ie,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Y(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(T.depthTexture);oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);const ae=oe.__webglTexture,te=Me(T);if(T.depthTexture.format===es)Ne(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(T.depthTexture.format===hs)Ne(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ne(L){const T=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const oe=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",ae)};oe.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=oe}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Y(T.__webglFramebuffer,L)}else if(W){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=t.createRenderbuffer(),X(T.__webglDepthbuffer[oe],L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,te)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),X(T.__webglDepthbuffer,L,!1);else{const oe=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ce(L,T,W){const oe=i.get(L);T!==void 0&&H(oe.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&ne(L)}function me(L){const T=L.texture,W=i.get(L),oe=i.get(T);L.addEventListener("dispose",b);const ae=L.textures,te=L.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=T.version,o.memory.textures++),te){W.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[we]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)W.__webglFramebuffer[we][Ie]=t.createFramebuffer()}else W.__webglFramebuffer[we]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)W.__webglFramebuffer[we]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(Ce)for(let we=0,Ie=ae.length;we<Ie;we++){const et=i.get(ae[we]);et.__webglTexture===void 0&&(et.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&Ne(L)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let we=0;we<ae.length;we++){const Ie=ae[we];W.__webglColorRenderbuffer[we]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[we]);const et=s.convert(Ie.format,Ie.colorSpace),_e=s.convert(Ie.type),Le=C(Ie.internalFormat,et,_e,Ie.colorSpace,L.isXRRenderTarget===!0),Ge=Me(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,Le,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,W.__webglColorRenderbuffer[we])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),X(W.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Q(t.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)H(W.__webglFramebuffer[we][Ie],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ie);else H(W.__webglFramebuffer[we],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);h(T)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ce){for(let we=0,Ie=ae.length;we<Ie;we++){const et=ae[we],_e=i.get(et);n.bindTexture(t.TEXTURE_2D,_e.__webglTexture),Q(t.TEXTURE_2D,et),H(W.__webglFramebuffer,L,et,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,0),h(et)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let we=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(we,oe.__webglTexture),Q(we,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)H(W.__webglFramebuffer[Ie],L,T,t.COLOR_ATTACHMENT0,we,Ie);else H(W.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,we,0);h(T)&&d(we),n.unbindTexture()}L.depthBuffer&&ne(L)}function be(L){const T=L.textures;for(let W=0,oe=T.length;W<oe;W++){const ae=T[W];if(h(ae)){const te=R(L),Ce=i.get(ae).__webglTexture;n.bindTexture(te,Ce),d(te),n.unbindTexture()}}}const Ae=[],F=[];function We(L){if(L.samples>0){if(Ne(L)===!1){const T=L.textures,W=L.width,oe=L.height;let ae=t.COLOR_BUFFER_BIT;const te=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ce=i.get(L),we=T.length>1;if(we)for(let Ie=0;Ie<T.length;Ie++)n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),we){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const et=i.get(T[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,et,0)}t.blitFramebuffer(0,0,W,oe,0,0,W,oe,ae,t.NEAREST),c===!0&&(Ae.length=0,F.length=0,Ae.push(t.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ae.push(te),F.push(te),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),we)for(let Ie=0;Ie<T.length;Ie++){n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const et=i.get(T[Ie]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,et,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Me(L){return Math.min(r.maxSamples,L.samples)}function Ne(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(L){const T=o.render.frame;f.get(L)!==T&&(f.set(L,T),L.update())}function Pe(L,T){const W=L.colorSpace,oe=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==vs&&W!==Oi&&(nt.getTransfer(W)===ut?(oe!==Hn||ae!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=E,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=re,this.setTextureCube=j,this.rebindTextures=ce,this.setupRenderTarget=me,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ne}function cx(t,e){function n(i,r=Oi){let s;const o=nt.getTransfer(r);if(i===gi)return t.UNSIGNED_BYTE;if(i===bf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===yf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return t.BYTE;if(i===Bh)return t.SHORT;if(i===no)return t.UNSIGNED_SHORT;if(i===xf)return t.INT;if(i===vr)return t.UNSIGNED_INT;if(i===jn)return t.FLOAT;if(i===po)return t.HALF_FLOAT;if(i===Hh)return t.ALPHA;if(i===Vh)return t.RGB;if(i===Hn)return t.RGBA;if(i===Gh)return t.LUMINANCE;if(i===Wh)return t.LUMINANCE_ALPHA;if(i===es)return t.DEPTH_COMPONENT;if(i===hs)return t.DEPTH_STENCIL;if(i===Mf)return t.RED;if(i===Sf)return t.RED_INTEGER;if(i===Xh)return t.RG;if(i===wf)return t.RG_INTEGER;if(i===Ef)return t.RGBA_INTEGER;if(i===oa||i===aa||i===ca||i===la)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===vl||i===xl||i===bl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===Sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yl||i===Ml)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===kl||i===Fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===Ol||i===Bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===fa)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$h||i===zl||i===Hl||i===Vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class lx extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Kr extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fx={type:"move"};class Ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const h=n.getJointPose(y,i),d=this._getHandJoint(l,y);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&p>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Kr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`;class hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Jt,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ji({vertexShader:ux,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new on(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class px extends xs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,m=null,_=null;const y=new hx,h=n.getContextAttributes();let d=null,R=null;const C=[],A=[],x=new pt;let S=null;const b=new Cn;b.viewport=new At;const w=new Cn;w.viewport=new At;const g=[b,w],v=new lx;let M=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let O=C[U];return O===void 0&&(O=new Ic,C[U]=O),O.getTargetRaySpace()},this.getControllerGrip=function(U){let O=C[U];return O===void 0&&(O=new Ic,C[U]=O),O.getGripSpace()},this.getHand=function(U){let O=C[U];return O===void 0&&(O=new Ic,C[U]=O),O.getHandSpace()};function D(U){const O=A.indexOf(U.inputSource);if(O===-1)return;const H=C[O];H!==void 0&&(H.update(U.inputSource,U.frame,l||o),H.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",I);for(let U=0;U<C.length;U++){const O=A[U];O!==null&&(A[U]=null,C[U].disconnect(O))}M=null,E=null,y.reset(),e.setRenderTarget(d),m=null,p=null,u=null,r=null,R=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",k),r.addEventListener("inputsourceschange",I),h.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0){const O={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,O),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new xr(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let O=null,H=null,X=null;h.depth&&(X=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,O=h.stencil?hs:es,H=h.stencil?ds:vr);const Y={colorFormat:n.RGBA8,depthFormat:X,scaleFactor:s};u=new XRWebGLBinding(r,n),p=u.createProjectionLayer(Y),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),R=new xr(p.textureWidth,p.textureHeight,{format:Hn,type:gi,depthTexture:new op(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function I(U){for(let O=0;O<U.removed.length;O++){const H=U.removed[O],X=A.indexOf(H);X>=0&&(A[X]=null,C[X].disconnect(H))}for(let O=0;O<U.added.length;O++){const H=U.added[O];let X=A.indexOf(H);if(X===-1){for(let ne=0;ne<C.length;ne++)if(ne>=A.length){A.push(H),X=ne;break}else if(A[ne]===null){A[ne]=H,X=ne;break}if(X===-1)break}const Y=C[X];Y&&Y.connect(H)}}const N=new J,re=new J;function j(U,O,H){N.setFromMatrixPosition(O.matrixWorld),re.setFromMatrixPosition(H.matrixWorld);const X=N.distanceTo(re),Y=O.projectionMatrix.elements,ne=H.projectionMatrix.elements,ce=Y[14]/(Y[10]-1),me=Y[14]/(Y[10]+1),be=(Y[9]+1)/Y[5],Ae=(Y[9]-1)/Y[5],F=(Y[8]-1)/Y[0],We=(ne[8]+1)/ne[0],Me=ce*F,Ne=ce*We,de=X/(-F+We),Pe=de*-F;if(O.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Pe),U.translateZ(de),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Y[10]===-1)U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const xe=ce+de,L=me+de,T=Me-Pe,W=Ne+(X-Pe),oe=be*me/L*xe,ae=Ae*me/L*xe;U.projectionMatrix.makePerspective(T,W,oe,ae,xe,L),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ee(U,O){O===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(O.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let O=U.near,H=U.far;y.texture!==null&&(y.depthNear>0&&(O=y.depthNear),y.depthFar>0&&(H=y.depthFar)),v.near=w.near=b.near=O,v.far=w.far=b.far=H,(M!==v.near||E!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,E=v.far),b.layers.mask=U.layers.mask|2,w.layers.mask=U.layers.mask|4,v.layers.mask=b.layers.mask|w.layers.mask;const X=U.parent,Y=v.cameras;ee(v,X);for(let ne=0;ne<Y.length;ne++)ee(Y[ne],X);Y.length===2?j(v,b,w):v.projectionMatrix.copy(b.projectionMatrix),ie(U,v,X)};function ie(U,O,H){H===null?U.matrix.copy(O.matrixWorld):(U.matrix.copy(H.matrixWorld),U.matrix.invert(),U.matrix.multiply(O.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=io*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(U){c=U,p!==null&&(p.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let B=null;function Q(U,O){if(f=O.getViewerPose(l||o),_=O,f!==null){const H=f.views;m!==null&&(e.setRenderTargetFramebuffer(R,m.framebuffer),e.setRenderTarget(R));let X=!1;H.length!==v.cameras.length&&(v.cameras.length=0,X=!0);for(let ne=0;ne<H.length;ne++){const ce=H[ne];let me=null;if(m!==null)me=m.getViewport(ce);else{const Ae=u.getViewSubImage(p,ce);me=Ae.viewport,ne===0&&(e.setRenderTargetTextures(R,Ae.colorTexture,p.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(R))}let be=g[ne];be===void 0&&(be=new Cn,be.layers.enable(ne),be.viewport=new At,g[ne]=be),be.matrix.fromArray(ce.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ce.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(me.x,me.y,me.width,me.height),ne===0&&(v.matrix.copy(be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),X===!0&&v.cameras.push(be)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){const ne=u.getDepthInformation(H[0]);ne&&ne.isValid&&ne.texture&&y.init(e,ne,r.renderState)}}for(let H=0;H<C.length;H++){const X=A[H],Y=C[H];X!==null&&Y!==void 0&&Y.update(X,O,l||o)}B&&B(U,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),_=null}const $=new sp;$.setAnimationLoop(Q),this.setAnimationLoop=function(U){B=U},this.dispose=function(){}}}const sr=new vi,mx=new xt;function _x(t,e){function n(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function i(h,d){d.color.getRGB(h.fogColor.value,tp(t)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function r(h,d,R,C,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(h,d):d.isMeshToonMaterial?(s(h,d),u(h,d)):d.isMeshPhongMaterial?(s(h,d),f(h,d)):d.isMeshStandardMaterial?(s(h,d),p(h,d),d.isMeshPhysicalMaterial&&m(h,d,A)):d.isMeshMatcapMaterial?(s(h,d),_(h,d)):d.isMeshDepthMaterial?s(h,d):d.isMeshDistanceMaterial?(s(h,d),y(h,d)):d.isMeshNormalMaterial?s(h,d):d.isLineBasicMaterial?(o(h,d),d.isLineDashedMaterial&&a(h,d)):d.isPointsMaterial?c(h,d,R,C):d.isSpriteMaterial?l(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,n(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,n(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===an&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,n(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===an&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,n(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,n(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);const R=e.get(d),C=R.envMap,A=R.envMapRotation;C&&(h.envMap.value=C,sr.copy(A),sr.x*=-1,sr.y*=-1,sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(sr)),h.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,h.aoMapTransform))}function o(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,n(d.map,h.mapTransform))}function a(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function c(h,d,R,C){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*R,h.scale.value=C*.5,d.map&&(h.map.value=d.map,n(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function l(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,n(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function f(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function u(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function p(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function m(h,d,R){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=R.texture,h.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,d){d.matcap&&(h.matcap.value=d.matcap)}function y(h,d){const R=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(R.matrixWorld),h.nearDistance.value=R.shadow.camera.near,h.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gx(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,C){const A=C.program;i.uniformBlockBinding(R,A)}function l(R,C){let A=r[R.id];A===void 0&&(_(R),A=f(R),r[R.id]=A,R.addEventListener("dispose",h));const x=C.program;i.updateUBOMapping(R,x);const S=e.render.frame;s[R.id]!==S&&(p(R),s[R.id]=S)}function f(R){const C=u();R.__bindingPointIndex=C;const A=t.createBuffer(),x=R.__size,S=R.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,x,S),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,C,A),A}function u(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){const C=r[R.id],A=R.uniforms,x=R.__cache;t.bindBuffer(t.UNIFORM_BUFFER,C);for(let S=0,b=A.length;S<b;S++){const w=Array.isArray(A[S])?A[S]:[A[S]];for(let g=0,v=w.length;g<v;g++){const M=w[g];if(m(M,S,g,x)===!0){const E=M.__offset,D=Array.isArray(M.value)?M.value:[M.value];let k=0;for(let I=0;I<D.length;I++){const N=D[I],re=y(N);typeof N=="number"||typeof N=="boolean"?(M.__data[0]=N,t.bufferSubData(t.UNIFORM_BUFFER,E+k,M.__data)):N.isMatrix3?(M.__data[0]=N.elements[0],M.__data[1]=N.elements[1],M.__data[2]=N.elements[2],M.__data[3]=0,M.__data[4]=N.elements[3],M.__data[5]=N.elements[4],M.__data[6]=N.elements[5],M.__data[7]=0,M.__data[8]=N.elements[6],M.__data[9]=N.elements[7],M.__data[10]=N.elements[8],M.__data[11]=0):(N.toArray(M.__data,k),k+=re.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,E,M.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(R,C,A,x){const S=R.value,b=C+"_"+A;if(x[b]===void 0)return typeof S=="number"||typeof S=="boolean"?x[b]=S:x[b]=S.clone(),!0;{const w=x[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return x[b]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function _(R){const C=R.uniforms;let A=0;const x=16;for(let b=0,w=C.length;b<w;b++){const g=Array.isArray(C[b])?C[b]:[C[b]];for(let v=0,M=g.length;v<M;v++){const E=g[v],D=Array.isArray(E.value)?E.value:[E.value];for(let k=0,I=D.length;k<I;k++){const N=D[k],re=y(N),j=A%x,ee=j%re.boundary,ie=j+ee;A+=ee,ie!==0&&x-ie<re.storage&&(A+=x-ie),E.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=A,A+=re.storage}}}const S=A%x;return S>0&&(A+=x-S),R.__size=A,R.__cache={},this}function y(R){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function h(R){const C=R.target;C.removeEventListener("dispose",h);const A=o.indexOf(C.__bindingPointIndex);o.splice(A,1),t.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function d(){for(const R in r)t.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class vx{constructor(e={}){const{canvas:n=r_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),y=new Int32Array(4);let h=null,d=null;const R=[],C=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=Wi,this.toneMappingExposure=1;const A=this;let x=!1,S=0,b=0,w=null,g=-1,v=null;const M=new At,E=new At;let D=null;const k=new st(0);let I=0,N=n.width,re=n.height,j=1,ee=null,ie=null;const B=new At(0,0,N,re),Q=new At(0,0,N,re);let $=!1;const U=new rp;let O=!1,H=!1;const X=new xt,Y=new xt,ne=new J,ce=new At,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function Ae(){return w===null?j:1}let F=i;function We(P,V){return n.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${vf}`),n.addEventListener("webglcontextlost",ue,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),F===null){const V="webgl2";if(F=We(V,P),F===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Me,Ne,de,Pe,xe,L,T,W,oe,ae,te,Ce,we,Ie,et,_e,Le,Ge,$e,De,Qe,Ze,_t,z;function Se(){Me=new S2(F),Me.init(),Ze=new cx(F,Me),Ne=new _2(F,Me,e,Ze),de=new sx(F,Me),Ne.reverseDepthBuffer&&p&&de.buffers.depth.setReversed(!0),Pe=new T2(F),xe=new Wv,L=new ax(F,Me,de,xe,Ne,Ze,Pe),T=new v2(A),W=new M2(A),oe=new L_(F),_t=new p2(F,oe),ae=new w2(F,oe,Pe,_t),te=new R2(F,ae,oe,Pe),$e=new A2(F,Ne,L),_e=new g2(xe),Ce=new Gv(A,T,W,Me,Ne,_t,_e),we=new _x(A,xe),Ie=new $v,et=new Jv(Me),Ge=new h2(A,T,W,de,te,m,c),Le=new ix(A,te,Ne),z=new gx(F,Pe,Ne,de),De=new m2(F,Me,Pe),Qe=new E2(F,Me,Pe),Pe.programs=Ce.programs,A.capabilities=Ne,A.extensions=Me,A.properties=xe,A.renderLists=Ie,A.shadowMap=Le,A.state=de,A.info=Pe}Se();const se=new px(A,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Me.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Me.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(N,re,!1))},this.getSize=function(P){return P.set(N,re)},this.setSize=function(P,V,K=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,re=V,n.width=Math.floor(P*j),n.height=Math.floor(V*j),K===!0&&(n.style.width=P+"px",n.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(N*j,re*j).floor()},this.setDrawingBufferSize=function(P,V,K){N=P,re=V,j=K,n.width=Math.floor(P*K),n.height=Math.floor(V*K),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,V,K,Z){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,V,K,Z),de.viewport(M.copy(B).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,V,K,Z){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,V,K,Z),de.scissor(E.copy(Q).multiplyScalar(j).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(P){de.setScissorTest($=P)},this.setOpaqueSort=function(P){ee=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(P=!0,V=!0,K=!0){let Z=0;if(P){let G=!1;if(w!==null){const ge=w.texture.format;G=ge===Ef||ge===wf||ge===Sf}if(G){const ge=w.texture.type,Te=ge===gi||ge===vr||ge===no||ge===ds||ge===bf||ge===yf,ke=Ge.getClearColor(),Fe=Ge.getClearAlpha(),qe=ke.r,je=ke.g,Oe=ke.b;Te?(_[0]=qe,_[1]=je,_[2]=Oe,_[3]=Fe,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=qe,y[1]=je,y[2]=Oe,y[3]=Fe,F.clearBufferiv(F.COLOR,0,y))}else Z|=F.COLOR_BUFFER_BIT}V&&(Z|=F.DEPTH_BUFFER_BIT),K&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ue,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Ie.dispose(),et.dispose(),xe.dispose(),T.dispose(),W.dispose(),te.dispose(),_t.dispose(),z.dispose(),Ce.dispose(),se.dispose(),se.removeEventListener("sessionstart",ou),se.removeEventListener("sessionend",au),Qi.stop()};function ue(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=Pe.autoReset,V=Le.enabled,K=Le.autoUpdate,Z=Le.needsUpdate,G=Le.type;Se(),Pe.autoReset=P,Le.enabled=V,Le.autoUpdate=K,Le.needsUpdate=Z,Le.type=G}function Ee(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ye(P){const V=P.target;V.removeEventListener("dispose",Ye),Tt(V)}function Tt(P){Wt(P),xe.remove(P)}function Wt(P){const V=xe.get(P).programs;V!==void 0&&(V.forEach(function(K){Ce.releaseProgram(K)}),P.isShaderMaterial&&Ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,K,Z,G,ge){V===null&&(V=me);const Te=G.isMesh&&G.matrixWorld.determinant()<0,ke=jm(P,V,K,Z,G);de.setMaterial(Z,Te);let Fe=K.index,qe=1;if(Z.wireframe===!0){if(Fe=ae.getWireframeAttribute(K),Fe===void 0)return;qe=2}const je=K.drawRange,Oe=K.attributes.position;let rt=je.start*qe,gt=(je.start+je.count)*qe;ge!==null&&(rt=Math.max(rt,ge.start*qe),gt=Math.min(gt,(ge.start+ge.count)*qe)),Fe!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Fe.count)):Oe!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Oe.count));const bt=gt-rt;if(bt<0||bt===1/0)return;_t.setup(G,Z,ke,K,Fe);let cn,ot=De;if(Fe!==null&&(cn=oe.get(Fe),ot=Qe,ot.setIndex(cn)),G.isMesh)Z.wireframe===!0?(de.setLineWidth(Z.wireframeLinewidth*Ae()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(G.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),de.setLineWidth(Be*Ae()),G.isLineSegments?ot.setMode(F.LINES):G.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else G.isPoints?ot.setMode(F.POINTS):G.isSprite&&ot.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ot.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Be=G._multiDrawStarts,Qn=G._multiDrawCounts,at=G._multiDrawCount,Un=Fe?oe.get(Fe).bytesPerElement:1,wr=xe.get(Z).currentProgram.getUniforms();for(let pn=0;pn<at;pn++)wr.setValue(F,"_gl_DrawID",pn),ot.render(Be[pn]/Un,Qn[pn])}else if(G.isInstancedMesh)ot.renderInstances(rt,bt,G.count);else if(K.isInstancedBufferGeometry){const Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Qn=Math.min(K.instanceCount,Be);ot.renderInstances(rt,bt,Qn)}else ot.render(rt,bt)};function ft(P,V,K){P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,wo(P,V,K),P.side=Yi,P.needsUpdate=!0,wo(P,V,K),P.side=On):wo(P,V,K)}this.compile=function(P,V,K=null){K===null&&(K=P),d=et.get(K),d.init(V),C.push(d),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),P!==K&&P.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();const Z=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ge=G.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){const ke=ge[Te];ft(ke,K,G),Z.add(ke)}else ft(ge,K,G),Z.add(ge)}),C.pop(),d=null,Z},this.compileAsync=function(P,V,K=null){const Z=this.compile(P,V,K);return new Promise(G=>{function ge(){if(Z.forEach(function(Te){xe.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){G(P);return}setTimeout(ge,10)}Me.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Dn=null;function Jn(P){Dn&&Dn(P)}function ou(){Qi.stop()}function au(){Qi.start()}const Qi=new sp;Qi.setAnimationLoop(Jn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(P){Dn=P,se.setAnimationLoop(P),P===null?Qi.stop():Qi.start()},se.addEventListener("sessionstart",ou),se.addEventListener("sessionend",au),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,V,w),d=et.get(P,C.length),d.init(V),C.push(d),Y.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U.setFromProjectionMatrix(Y),H=this.localClippingEnabled,O=_e.init(this.clippingPlanes,H),h=Ie.get(P,R.length),h.init(),R.push(h),se.enabled===!0&&se.isPresenting===!0){const ge=A.xr.getDepthSensingMesh();ge!==null&&ic(ge,V,-1/0,A.sortObjects)}ic(P,V,0,A.sortObjects),h.finish(),A.sortObjects===!0&&h.sort(ee,ie),be=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,be&&Ge.addToRenderList(h,P),this.info.render.frame++,O===!0&&_e.beginShadows();const K=d.state.shadowsArray;Le.render(K,P,V),O===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=h.opaque,G=h.transmissive;if(d.setupLights(),V.isArrayCamera){const ge=V.cameras;if(G.length>0)for(let Te=0,ke=ge.length;Te<ke;Te++){const Fe=ge[Te];lu(Z,G,P,Fe)}be&&Ge.render(P);for(let Te=0,ke=ge.length;Te<ke;Te++){const Fe=ge[Te];cu(h,P,Fe,Fe.viewport)}}else G.length>0&&lu(Z,G,P,V),be&&Ge.render(P),cu(h,P,V);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(A,P,V),_t.resetDefaultState(),g=-1,v=null,C.pop(),C.length>0?(d=C[C.length-1],O===!0&&_e.setGlobalState(A.clippingPlanes,d.state.camera)):d=null,R.pop(),R.length>0?h=R[R.length-1]:h=null};function ic(P,V,K,Z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||U.intersectsSprite(P)){Z&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);const Te=te.update(P),ke=P.material;ke.visible&&h.push(P,Te,ke,K,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||U.intersectsObject(P))){const Te=te.update(P),ke=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ce.copy(Te.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray(ke)){const Fe=Te.groups;for(let qe=0,je=Fe.length;qe<je;qe++){const Oe=Fe[qe],rt=ke[Oe.materialIndex];rt&&rt.visible&&h.push(P,Te,rt,K,ce.z,Oe)}}else ke.visible&&h.push(P,Te,ke,K,ce.z,null)}}const ge=P.children;for(let Te=0,ke=ge.length;Te<ke;Te++)ic(ge[Te],V,K,Z)}function cu(P,V,K,Z){const G=P.opaque,ge=P.transmissive,Te=P.transparent;d.setupLightsView(K),O===!0&&_e.setGlobalState(A.clippingPlanes,K),Z&&de.viewport(M.copy(Z)),G.length>0&&So(G,V,K),ge.length>0&&So(ge,V,K),Te.length>0&&So(Te,V,K),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function lu(P,V,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new xr(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?po:gi,minFilter:dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ge=d.state.transmissionRenderTarget[Z.id],Te=Z.viewport||M;ge.setSize(Te.z,Te.w);const ke=A.getRenderTarget();A.setRenderTarget(ge),A.getClearColor(k),I=A.getClearAlpha(),I<1&&A.setClearColor(16777215,.5),A.clear(),be&&Ge.render(K);const Fe=A.toneMapping;A.toneMapping=Wi;const qe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),O===!0&&_e.setGlobalState(A.clippingPlanes,Z),So(P,K,Z),L.updateMultisampleRenderTarget(ge),L.updateRenderTargetMipmap(ge),Me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Oe=0,rt=V.length;Oe<rt;Oe++){const gt=V[Oe],bt=gt.object,cn=gt.geometry,ot=gt.material,Be=gt.group;if(ot.side===On&&bt.layers.test(Z.layers)){const Qn=ot.side;ot.side=an,ot.needsUpdate=!0,fu(bt,K,Z,cn,ot,Be),ot.side=Qn,ot.needsUpdate=!0,je=!0}}je===!0&&(L.updateMultisampleRenderTarget(ge),L.updateRenderTargetMipmap(ge))}A.setRenderTarget(ke),A.setClearColor(k,I),qe!==void 0&&(Z.viewport=qe),A.toneMapping=Fe}function So(P,V,K){const Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ge=P.length;G<ge;G++){const Te=P[G],ke=Te.object,Fe=Te.geometry,qe=Z===null?Te.material:Z,je=Te.group;ke.layers.test(K.layers)&&fu(ke,V,K,Fe,qe,je)}}function fu(P,V,K,Z,G,ge){P.onBeforeRender(A,V,K,Z,G,ge),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(A,V,K,Z,P,ge),G.transparent===!0&&G.side===On&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,A.renderBufferDirect(K,V,Z,G,P,ge),G.side=Yi,G.needsUpdate=!0,A.renderBufferDirect(K,V,Z,G,P,ge),G.side=On):A.renderBufferDirect(K,V,Z,G,P,ge),P.onAfterRender(A,V,K,Z,G,ge)}function wo(P,V,K){V.isScene!==!0&&(V=me);const Z=xe.get(P),G=d.state.lights,ge=d.state.shadowsArray,Te=G.state.version,ke=Ce.getParameters(P,G.state,ge,V,K),Fe=Ce.getProgramCacheKey(ke);let qe=Z.programs;Z.environment=P.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(P.isMeshStandardMaterial?W:T).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",Ye),qe=new Map,Z.programs=qe);let je=qe.get(Fe);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Te)return du(P,ke),je}else ke.uniforms=Ce.getUniforms(P),P.onBeforeCompile(ke,A),je=Ce.acquireProgram(ke,Fe),qe.set(Fe,je),Z.uniforms=ke.uniforms;const Oe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=_e.uniform),du(P,ke),Z.needsLights=Zm(P),Z.lightsStateVersion=Te,Z.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=je,Z.uniformsList=null,je}function uu(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=ua.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function du(P,V){const K=xe.get(P);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function jm(P,V,K,Z,G){V.isScene!==!0&&(V=me),L.resetTextureUnits();const ge=V.fog,Te=Z.isMeshStandardMaterial?V.environment:null,ke=w===null?A.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vs,Fe=(Z.isMeshStandardMaterial?W:T).get(Z.envMap||Te),qe=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,gt=!!K.morphAttributes.color;let bt=Wi;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(bt=A.toneMapping);const cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ot=cn!==void 0?cn.length:0,Be=xe.get(Z),Qn=d.state.lights;if(O===!0&&(H===!0||P!==v)){const Sn=P===v&&Z.id===g;_e.setState(Z,P,Sn)}let at=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Qn.state.version||Be.outputColorSpace!==ke||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==Fe||Z.fog===!0&&Be.fog!==ge||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==_e.numPlanes||Be.numIntersection!==_e.numIntersection)||Be.vertexAlphas!==qe||Be.vertexTangents!==je||Be.morphTargets!==Oe||Be.morphNormals!==rt||Be.morphColors!==gt||Be.toneMapping!==bt||Be.morphTargetsCount!==ot)&&(at=!0):(at=!0,Be.__version=Z.version);let Un=Be.currentProgram;at===!0&&(Un=wo(Z,V,G));let wr=!1,pn=!1,Es=!1;const yt=Un.getUniforms(),Wn=Be.uniforms;if(de.useProgram(Un.program)&&(wr=!0,pn=!0,Es=!0),Z.id!==g&&(g=Z.id,pn=!0),wr||v!==P){de.buffers.depth.getReversed()?(X.copy(P.projectionMatrix),o_(X),a_(X),yt.setValue(F,"projectionMatrix",X)):yt.setValue(F,"projectionMatrix",P.projectionMatrix),yt.setValue(F,"viewMatrix",P.matrixWorldInverse);const Mi=yt.map.cameraPosition;Mi!==void 0&&Mi.setValue(F,ne.setFromMatrixPosition(P.matrixWorld)),Ne.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,pn=!0,Es=!0)}if(G.isSkinnedMesh){yt.setOptional(F,G,"bindMatrix"),yt.setOptional(F,G,"bindMatrixInverse");const Sn=G.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),yt.setValue(F,"boneTexture",Sn.boneTexture,L))}G.isBatchedMesh&&(yt.setOptional(F,G,"batchingTexture"),yt.setValue(F,"batchingTexture",G._matricesTexture,L),yt.setOptional(F,G,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",G._indirectTexture,L),yt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",G._colorsTexture,L));const Ts=K.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&$e.update(G,K,Un),(pn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,yt.setValue(F,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Wn.envMap.value=Fe,Wn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Wn.envMapIntensity.value=V.environmentIntensity),pn&&(yt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&Km(Wn,Es),ge&&Z.fog===!0&&we.refreshFogUniforms(Wn,ge),we.refreshMaterialUniforms(Wn,Z,j,re,d.state.transmissionRenderTarget[P.id]),ua.upload(F,uu(Be),Wn,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ua.upload(F,uu(Be),Wn,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(F,"center",G.center),yt.setValue(F,"modelViewMatrix",G.modelViewMatrix),yt.setValue(F,"normalMatrix",G.normalMatrix),yt.setValue(F,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Sn=Z.uniformsGroups;for(let Mi=0,Si=Sn.length;Mi<Si;Mi++){const hu=Sn[Mi];z.update(hu,Un),z.bind(hu,Un)}}return Un}function Km(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Zm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,V,K){xe.get(P.texture).__webglTexture=V,xe.get(P.depthTexture).__webglTexture=K;const Z=xe.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const K=xe.get(P);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,K=0){w=P,S=V,b=K;let Z=!0,G=null,ge=!1,Te=!1;if(P){const Fe=xe.get(P);if(Fe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Fe.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Fe.__hasExternalTextures)L.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Oe=P.depthTexture;if(Fe.__boundDepthTexture!==Oe){if(Oe!==null&&xe.has(Oe)&&(P.width!==Oe.image.width||P.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Te=!0);const je=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[V])?G=je[V][K]:G=je[V],ge=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?G=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[K]:G=je,M.copy(P.viewport),E.copy(P.scissor),D=P.scissorTest}else M.copy(B).multiplyScalar(j).floor(),E.copy(Q).multiplyScalar(j).floor(),D=$;if(de.bindFramebuffer(F.FRAMEBUFFER,G)&&Z&&de.drawBuffers(P,G),de.viewport(M),de.scissor(E),de.setScissorTest(D),ge){const Fe=xe.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,K)}else if(Te){const Fe=xe.get(P.texture),qe=V||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,K||0,qe)}g=-1},this.readRenderTargetPixels=function(P,V,K,Z,G,ge,Te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke){de.bindFramebuffer(F.FRAMEBUFFER,ke);try{const Fe=P.texture,qe=Fe.format,je=Fe.type;if(!Ne.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Z&&K>=0&&K<=P.height-G&&F.readPixels(V,K,Z,G,Ze.convert(qe),Ze.convert(je),ge)}finally{const Fe=w!==null?xe.get(w).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(P,V,K,Z,G,ge,Te){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke){const Fe=P.texture,qe=Fe.format,je=Fe.type;if(!Ne.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-Z&&K>=0&&K<=P.height-G){de.bindFramebuffer(F.FRAMEBUFFER,ke);const Oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(V,K,Z,G,Ze.convert(qe),Ze.convert(je),0);const rt=w!==null?xe.get(w).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,rt);const gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await s_(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.deleteBuffer(Oe),F.deleteSync(gt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,K=0){P.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const Z=Math.pow(2,-K),G=Math.floor(P.image.width*Z),ge=Math.floor(P.image.height*Z),Te=V!==null?V.x:0,ke=V!==null?V.y:0;L.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Te,ke,G,ge),de.unbindTexture()},this.copyTextureToTexture=function(P,V,K=null,Z=null,G=0){P.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],V=arguments[2],G=arguments[3]||0,K=null);let ge,Te,ke,Fe,qe,je,Oe,rt,gt;const bt=P.isCompressedTexture?P.mipmaps[G]:P.image;K!==null?(ge=K.max.x-K.min.x,Te=K.max.y-K.min.y,ke=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,qe=K.min.y,je=K.isBox3?K.min.z:0):(ge=bt.width,Te=bt.height,ke=bt.depth||1,Fe=0,qe=0,je=0),Z!==null?(Oe=Z.x,rt=Z.y,gt=Z.z):(Oe=0,rt=0,gt=0);const cn=Ze.convert(V.format),ot=Ze.convert(V.type);let Be;V.isData3DTexture?(L.setTexture3D(V,0),Be=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Be=F.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Be=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Qn=F.getParameter(F.UNPACK_ROW_LENGTH),at=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Un=F.getParameter(F.UNPACK_SKIP_PIXELS),wr=F.getParameter(F.UNPACK_SKIP_ROWS),pn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),F.pixelStorei(F.UNPACK_SKIP_ROWS,qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,je);const Es=P.isDataArrayTexture||P.isData3DTexture,yt=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Wn=xe.get(P),Ts=xe.get(V),Sn=xe.get(Wn.__renderTarget),Mi=xe.get(Ts.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Si=0;Si<ke;Si++)Es&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,G,je+Si),P.isDepthTexture?(yt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,G,gt+Si),F.blitFramebuffer(Fe,qe,ge,Te,Oe,rt,ge,Te,F.DEPTH_BUFFER_BIT,F.NEAREST)):yt?F.copyTexSubImage3D(Be,G,Oe,rt,gt+Si,Fe,qe,ge,Te):F.copyTexSubImage2D(Be,G,Oe,rt,gt+Si,Fe,qe,ge,Te);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else yt?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Be,G,Oe,rt,gt,ge,Te,ke,cn,ot,bt.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,G,Oe,rt,gt,ge,Te,ke,cn,bt.data):F.texSubImage3D(Be,G,Oe,rt,gt,ge,Te,ke,cn,ot,bt):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,Oe,rt,ge,Te,cn,ot,bt.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,Oe,rt,bt.width,bt.height,cn,bt.data):F.texSubImage2D(F.TEXTURE_2D,G,Oe,rt,ge,Te,cn,ot,bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Qn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Un),F.pixelStorei(F.UNPACK_SKIP_ROWS,wr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,pn),G===0&&V.generateMipmaps&&F.generateMipmap(Be),de.unbindTexture()},this.copyTextureToTexture3D=function(P,V,K=null,Z=null,G=0){return P.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],V=arguments[3],G=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,K,Z,G)},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,de.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}class xx extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Rf extends Jt{constructor(e=null,n=1,i=1,r,s,o,a,c,l=bn,f=bn,u,p){super(null,o,a,c,l,f,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sa extends Mn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Br=new xt,pd=new xt,$o=[],md=new yr,bx=new xt,Is=new on,Ls=new ys;class up extends on{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bx)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Br),md.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(md)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Br),Ls.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Ls)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),e.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Br),pd.multiplyMatrices(i,Br),Is.matrixWorld=pd,Is.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){const c=$o[o];c.instanceId=s,c.object=this,n.push(c)}$o.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rf(new Float32Array(r*this.count),r,this.count,Mf,jn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class go extends Jt{constructor(e,n,i,r,s,o,a,c,l){super(e,n,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vf);const yx=t=>t/2**32|0,Mx=t=>t>>>0;function Sx(t,e,n,i){const r=yx(n),s=Mx(n);t.setUint32(e,i?s:r,i),t.setUint32(e+4,i?r:s,i)}function Wl(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}const ro=t=>t?`"${t}" `:"";function In(t,e=""){if(typeof t!="number")throw new TypeError(ro(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(ro(e)+"expected integer >= 0, got "+t);return t}function Cf(t,e="outputLen"){if(In(t,e),t>=2**29)throw new RangeError(ro(e)+"expected fewer than 2^29 bytes");return t}function wx(t,e=""){if(typeof t!="boolean")throw new TypeError(ro(e)+"expected boolean, got type="+typeof t);return t}function Ji(t,e,n=""){if(Wl(t)&&(e===void 0||t.length===e))return t;e!==void 0&&In(e,"length");const i=Wl(t),r=e!==void 0?` of length ${e}`:"",s=i?`length=${t.length}`:`type=${typeof t}`,o=ro(n)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(o):new TypeError(o)}function dp(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(In(t.outputLen),In(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Xi(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Pf(t,e){Ji(t,void 0,"output");const n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function Ex(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function Xl(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function _d(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}const hp=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Tx(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function Ax(t){for(let e=0;e<t.length;e++)t[e]=Tx(t[e]);return t}const wa=hp?t=>t:Ax,pp=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Rx=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Ki(t){if(Ji(t),pp)return t.toHex();const e=[];let n="";for(const i of t)e.push(Rx[i]),e.length===4096&&(n+=e.join(""),e.length=0);return n+e.join("")}function gd(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function Ss(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(pp)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=t.length,n=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(n);for(let r=0,s=0;r<n;r++,s+=2){const o=gd(t.charCodeAt(s)),a=gd(t.charCodeAt(s+1));if(o===void 0||a===void 0){const c=t[s]+t[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function Cx(...t){let e=0;for(let i=0;i<t.length;i++){const r=t[i];Ji(r),e+=r.length}const n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){const s=t[i];n.set(s,r),r+=s.length}return n}function Px(t,e){try{return Cf(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function Ix(t){let e;try{return e=new Uint8Array(Cf(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&Xl(e),t.destroy(),n}}function mp(t,e,n,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,o=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>i&&u!==void 0||!o(f)||s(f)!==r||c.call(f)!=="Uint8Array"||a.call(f,"length")||a.call(f,"buffer")||a.call(f,"byteOffset")||a.call(f,"byteLength")||f.length>e?t(f,u):n(f,f.length),t))}function Lx(t,e,n){const i=e(void 0);return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.canXOF=i.canXOF,t.create=r=>e(r),n&&Object.assign(t,n),Object.freeze(t)}function _p(t,e){return Lx((i,r)=>{const s=t(r);try{return s.update(i).digest()}catch(o){throw s.destroy(),o}},t,e)}function Dx(t=32){In(t,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}const Ux=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});class Nx{constructor(e,n,i,r){q(this,"blockLen");q(this,"outputLen");q(this,"canXOF",!1);q(this,"padOffset");q(this,"isLE");q(this,"buffer");q(this,"view");q(this,"finished",!1);q(this,"length",0);q(this,"pos",0);q(this,"destroyed",!1);In(e,"blockLen"),In(n,"outputLen"),In(i,"padOffset"),wx(r,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=_d(this.buffer)}update(e){Xi(this),Ji(e);const{view:n,buffer:i,blockLen:r}=this,s=e.length;let o=!1;for(let a=0;a<s;){const c=Math.min(r-this.pos,s-a);if(c===r){if(s-a<2*r&&e.byteLength-a>=r){i.set(s===r?e:e.subarray(a,a+r)),this.process(n,0),i.fill(0),a+=r,o=!0;continue}const l=_d(e);for(;r<=s-a;a+=r)this.process(l,a);o=!0;continue}i.set(a===0&&c===s?e:e.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===r&&(this.process(n,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Xi(this),Pf(e,this),this.finished=!0;const{buffer:n,view:i,blockLen:r,isLE:s}=this;let{pos:o}=this;n[o++]=128,n.fill(0,o),this.padOffset>r-o&&(this.process(i,0),n.fill(0)),Sx(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const a=this.outputLen,c=a/4,l=this.get();if(a%4||c>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<c;f++,u+=4){const p=l[f];s?(e[u]=p,e[u+1]=p>>>8,e[u+2]=p>>>16,e[u+3]=p>>>24):(e[u]=p>>>24,e[u+1]=p>>>16,e[u+2]=p>>>8,e[u+3]=p)}}digest(){const{buffer:e,outputLen:n}=this;this.digestInto(e);const i=e.slice(0,n);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:n,length:i,finished:r,destroyed:s,pos:o}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=o,o&&e.buffer.set(n),e}clone(){return this._cloneInto()}}function gp(t,e,n){let i=0;for(let r=2,s=0;s<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){const a=e(r)%1*4294967296|0;t[s++]=a,i=(i<<5)-i+a|0}}if(i!==n)throw new Error("invalid SHA2 constants");return t}const vp=gp(new Uint32Array(8),Math.sqrt,-1516613119),vd=gp(new Int32Array(64),Math.cbrt,-366505483),da=new Int32Array(new ArrayBuffer(64));let Lc=!1;function kx(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}const Fx=new Int32Array(8);function xp(t,e){let n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=0,u=0;for(let p=0;p<64;p+=2){const m=p&15;let _=e[m];if(p>=16){const d=e[m+1&15],R=e[m+14&15];_=(_+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[m+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,e[m]=_}f=((l+vd[p]|0)+_|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0;const y=p+1&15;let h=e[y];if(p>=16){const d=e[y+1&15],R=e[y+14&15];h=(h+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[y+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,e[y]=h}f=((l+vd[p+1]|0)+h|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0}t[0]=n+t[0]|0,t[1]=i+t[1]|0,t[2]=r+t[2]|0,t[3]=s+t[3]|0,t[4]=o+t[4]|0,t[5]=a+t[5]|0,t[6]=c+t[6]|0,t[7]=l+t[7]|0}function Ox(t,e,n,i,r,s){s.set(n);for(let a=0;;a+=64){const c=Math.min(64,Math.max(0,e-a));let l=0;for(;l+4<=c;l+=4){const m=a+l;r[l>>>2]=t[m]<<24|t[m+1]<<16|t[m+2]<<8|t[m+3]}for(let m=l>>>2;m<16;m++)r[m]=0;let f=0,u=24;for(;l<c;l++,u-=8)f|=t[a+l]<<u;e>=a&&c<64&&(r[l>>>2]=f|128<<u);const p=e-a<56;if(p&&(r[15]=e*8),xp(s,r),p)break}const o=new Uint8Array(i);for(let a=0;a<i;a+=4)kx(o,a,s[a>>>2]);return o}function Bx(t,e,n,i){const r=!Lc,s=r?da:new Int32Array(16),o=r?Fx:new Int32Array(8);r&&(Lc=!0);try{return Ox(t,e,n,i,s,o)}finally{for(let a=0;a<16;a++)s[a]=0;for(let a=0;a<8;a++)o[a]=0;r&&(Lc=!1)}}function zx(t,e){const n=t.outputLen;return mp(t,119,(i,r)=>Bx(i,r,e,n))}class Hx extends Nx{constructor(n,i){super(64,n,8,!1);q(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,i){for(let r=0;r<16;r++,i+=4)da[r]=n.getInt32(i,!1);xp(this.S,da)}roundClean(){for(let n=0;n<16;n++)da[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}}class Vx extends Hx{constructor(){super(32,vp)}}const bp=zx(_p(()=>new Vx,Ux(1)),vp);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function yp(t,e,n=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let i=0;i<t.length;i++)n(t[i],`${e}[${i}]`);return t}const Kt=(t,e,n)=>Ji(t,e,n),vo=In;function Gx(t,e=""){if(typeof t!="string"){const n=e&&`"${e}" `;throw new TypeError(n+"expected string, got type="+typeof t)}return t}function ns(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}const xd=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Ct(t,e){const n=t;if(xd(n,e))return t[e];if(e in n){for(let i=Object.getPrototypeOf(n);i!==null;i=Object.getPrototypeOf(i))if(xd(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Ks(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}const Mp=Ki,zi=(...t)=>Cx(...t),$l=t=>Ss(t),$a=Wl,If=t=>Dx(t),Ea=BigInt(0),bd=BigInt(1),Wx=t=>t?`"${t}" `:"";function Vn(t,e=""){if(typeof t!="boolean")throw new TypeError(Wx(e)+"expected boolean, got type="+typeof t);return t}function Lf(t){if(typeof t=="bigint"){if(!mr(t))throw new RangeError("positive bigint expected, got "+t)}else vo(t);return t}function ql(t,e=""){if(typeof t!="number"){const n=e&&`"${e}" `;throw new TypeError(n+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){const n=e&&`"${e}" `;throw new RangeError(n+"expected safe integer, got "+t)}}function qo(t){const e=Lf(t).toString(16);return e.length&1?"0"+e:e}function Sp(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?Ea:BigInt("0x"+t)}function ms(t){return Sp(Ki(t))}function wp(t){return Sp(Ki(Xx(Ji(t)).reverse()))}function Df(t,e){if(In(e),e===0)throw new Error("zero output length is invalid");t=Lf(t);const n=e*2,i=t.toString(16);if(i.length>n)throw new RangeError("number is too large");return Ss(i.padStart(n,"0"))}function Ep(t,e){return Df(t,e).reverse()}function Xx(t){return Uint8Array.from(Kt(t))}function mr(t){return typeof t=="bigint"&&Ea<=t}function Tp(t,e,n){return mr(t)&&mr(e)&&mr(n)&&e<=t&&t<n}function Ap(t,e,n,i){if(!Tp(e,n,i))throw new RangeError("expected valid "+t+": "+n+" <= n < "+i+", got "+e)}function Uf(t){if(t<Ea)throw new Error("expected non-negative bigint, got "+t);return t===Ea?0:t.toString(2).length}const Nf=t=>(vo(t,"n"),(bd<<BigInt(t))-bd);function $x(t,e,n){if(In(t,"hashLen"),In(e,"qByteLen"),typeof n!="function")throw new TypeError("hmacFn must be a function");const i=h=>new Uint8Array(h),r=Uint8Array.of(),s=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3;let c=i(t),l=i(t),f=0;const u=()=>{c.fill(1),l.fill(0),f=0},p=(...h)=>n(l,zi(c,...h)),m=(h=r)=>{l=p(s,h),c=p(),h.length!==0&&(l=p(o,h),c=p())},_=()=>{if(f++>=a)throw new Error("drbg: tried max amount of iterations");let h=0;const d=[];for(;h<e;){c=p();const R=c.slice();d.push(R),h+=c.length}return zi(...d)};return(h,d)=>{u(),m(h);let R;for(;(R=d(_()))===void 0;)m();return u(),R}}function Mr(t,e={},n={},i="object"){ns(t,i),ns(e,"fields"),ns(n,"optFields");function r(o,a,c){const l=i==="object"?`param "${String(o)}"`:`"${i}.${String(o)}"`;let f;if(!c&&a==="function")f=t[o];else try{f=Ct(t,o)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&f===void 0)return;const u=typeof f;if(u!==a||f===null)throw new TypeError(`${l} is invalid: expected ${a}, got ${u}`)}const s=(o,a)=>Object.entries(o).forEach(([c,l])=>r(c,l,a));s(e,!1),s(n,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const kt=BigInt(0),ht=BigInt(1),Hi=BigInt(2),Rp=BigInt(3),kf=BigInt(4),Cp=BigInt(5),qx=BigInt(7),Pp=BigInt(8),Yx=BigInt(9),jx=BigInt(15),Ip=BigInt(16),Kx=BigInt("0x10000000000000000");function gn(t,e){if(e<=kt)throw new Error("mod: expected positive modulus, got "+e);const n=t%e;return n>=kt?n:e+n}function Lp(t,e,n){if(n<=ht)throw new Error("pow: expected modulus > 1, got "+n);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<kt)throw new Error("invalid exponent, negatives unsupported");if(e===kt)return ht;if(e===ht)return t;let i=t%n;if(i<kt&&(i+=n),e<Kx){let a=ht;for(;e>kt;)e&ht&&(a=a*i%n),i=i*i%n,e>>=ht;return a}const r=[];for(;e>kt;)r.push(Number(e&jx)),e>>=kf;const s=new Array(16);s[0]=ht,s[1]=i;for(let a=2;a<16;a++)s[a]=s[a-1]*i%n;let o=s[r[r.length-1]];for(let a=r.length-2;a>=0;a--){o=o*o%n,o=o*o%n,o=o*o%n,o=o*o%n;const c=r[a];c!==0&&(o=o*s[c]%n)}return o}function En(t,e,n){if(n<=ht)throw new Error("pow2: expected modulus > 1, got "+n);if(e<kt)throw new Error("pow2: expected non-negative exponent, got "+e);let i=t;for(;e-- >kt;)i*=i,i%=n;return i}function yd(t,e){if(t===kt)throw new Error("invert: expected non-zero number");if(e<=ht)throw new Error("invert: expected modulus > 1, got "+e);let n=gn(t,e),i=e,r=kt,s=ht;for(;n!==kt;){const a=i/n,c=i-n*a,l=r-s*a;i=n,n=c,r=s,s=l}if(i!==ht)throw new Error("invert: does not exist");return gn(r,e)}function Zx(t,e){if(e<=ht)throw new Error("invertCt: expected prime modulus > 1, got "+e);const n=gn(t,e);if(n===kt)throw new Error("invertCt: expected non-zero number");const i=Lp(n,e-Hi,e);if(gn(n*i,e)!==ht)throw new Error("invertCt: does not exist");return i}function Ff(t,e,n){const i=t;if(!i.eql(i.sqr(e),n))throw new Error("Cannot find square root")}function Of(t,e){if((t&ht)===kt)throw new Error(e+": expected odd modulus, got "+t)}function Dp(t,e){const n=t,i=(n.ORDER+ht)/kf,r=n.pow(e,i);return Ff(n,r,e),r}function Jx(t,e){const n=t,i=(n.ORDER-Cp)/Pp,r=n.mul(e,Hi),s=n.pow(r,i),o=n.mul(e,s),a=n.mul(n.mul(o,Hi),s),c=n.mul(o,n.sub(a,n.ONE));return Ff(n,c,e),c}function Qx(t){const e=qa(t),n=Up(t),i=n(e,e.neg(e.ONE)),r=n(e,i),s=n(e,e.neg(i)),o=(t+qx)/Ip;return(a,c)=>{const l=a;let f=l.pow(c,o),u=l.mul(f,i);const p=l.mul(f,r),m=l.mul(f,s),_=l.eql(l.sqr(u),c),y=l.eql(l.sqr(p),c);f=l.cmov(f,u,_),u=l.cmov(m,p,y);const h=l.eql(l.sqr(u),c),d=l.cmov(f,u,h);return Ff(l,d,c),d}}function Up(t){if(t<Rp)throw new Error("sqrt is not defined for small field");Of(t,"tonelliShanks");let e=t-ht,n=0;for(;e%Hi===kt;)e/=Hi,n++;let i=Hi;const r=qa(t);for(;Md(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Dp;let s=r.pow(i,e);const o=(e+ht)/Hi;return function(c,l){const f=c;if(f.is0(l))return l;if(Md(f,l)!==1)throw new Error("Cannot find square root");let u=n,p=f.mul(f.ONE,s),m=f.pow(l,e),_=f.pow(l,o);for(;!f.eql(m,f.ONE);){if(f.is0(m))throw new Error("Cannot find square root: probably non-prime P");let y=1,h=f.sqr(m);for(;!f.eql(h,f.ONE);)if(y++,h=f.sqr(h),y===u)throw new Error("Cannot find square root");const d=ht<<BigInt(u-y-1),R=f.pow(p,d);u=y,p=f.sqr(R),m=f.mul(m,p),_=f.mul(_,R)}return _}}function eb(t){return Of(t,"Fp.sqrt"),t%kf===Rp?Dp:t%Pp===Cp?Jx:t%Ip===Yx?Qx(t):Up(t)}const tb=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function so(t){if(ns(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);ql(t.BYTES,"BYTES"),ql(t.BITS,"BITS");for(const e of tb)Ks(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ht)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Np(t,e,n=!1){so(t),yp(e,"nums"),Vn(n,"passZero");const i=t,r=new Array(e.length).fill(n?i.ZERO:void 0),s=e.reduce((a,c,l)=>i.is0(c)?a:(r[l]=a,i.mul(a,c)),i.ONE),o=i.inv(s);return e.reduceRight((a,c,l)=>i.is0(c)?a:(r[l]=i.mul(a,r[l]),i.mul(a,c)),o),r}function Md(t,e){so(t);const n=t;Of(n.ORDER,"FpLegendre");const i=(n.ORDER-ht)/Hi,r=n.pow(e,i),s=n.eql(r,n.ONE),o=n.eql(r,n.ZERO),a=n.eql(r,n.neg(n.ONE));if(!s&&!o&&!a)throw new Error("invalid Legendre symbol result");return s?1:o?0:-1}function nb(t,e){if(e!==void 0&&vo(e),t<=kt)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const n=Uf(t);if(e!==void 0&&e<n)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${n})`);const i=e!==void 0?e:n,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const Sd=new WeakMap;class wd{constructor(e,n={}){q(this,"ORDER");q(this,"BITS");q(this,"BYTES");q(this,"isLE");q(this,"ZERO",kt);q(this,"ONE",ht);q(this,"_lengths");q(this,"_mod");if(e<=ht)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,Mr(n,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=Ct(n,"BITS"),s=Ct(n,"sqrt"),o=Ct(n,"isLE"),a=Ct(n,"allowedLengths"),c=Ct(n,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),a&&(this._lengths=Object.freeze(a.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:f}=nb(e,i);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=f,Object.freeze(this)}create(e){return gn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return kt<=e&&e<this.ORDER}is0(e){return e===kt}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ht)===ht}neg(e){return gn(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return gn(e*e,this.ORDER)}add(e,n){return gn(e+n,this.ORDER)}sub(e,n){return gn(e-n,this.ORDER)}mul(e,n){return gn(e*n,this.ORDER)}pow(e,n){return Lp(e,n,this.ORDER)}div(e,n){return gn(e*yd(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return yd(e,this.ORDER)}sqrt(e){let n=Sd.get(this);return n||Sd.set(this,n=eb(this.ORDER)),n(this,e)}toBytes(e){return this.isLE?Ep(e,this.BYTES):Df(e,this.BYTES)}fromBytes(e,n=!1){Kt(e),Vn(n,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:o,_mod:a}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?wp(e):ms(e);if(a&&(c=gn(c,o)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Np(this,e,!0)}cmov(e,n,i){return Vn(i,"condition"),i?n:e}}function qa(t,e={}){return Object.freeze(wd.prototype),new wd(t,e)}function kp(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ht)throw new Error("field order must be greater than 1");const e=Uf(t-ht);return Math.ceil(e/8)}function Bf(t){const e=kp(t);return e+Math.ceil(e/2)}function Fp(t,e,n=!1){Kt(t),Vn(n,"isLE");const i=t.length,r=kp(e),s=Math.max(Bf(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const o=n?wp(t):ms(t),a=gn(o,e-ht)+ht;return n?Ep(a,r):Df(a,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const zf=BigInt(0),oo=BigInt(1),ib=BigInt(4),Dc=16,Ed=128,rb=5,Td=2**31;function xo(t){const e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);Ks(e.fromAffine,"Point.fromAffine"),Ks(e.fromBytes,"Point.fromBytes"),Ks(e.fromHex,"Point.fromHex"),ns(e.BASE,"Point.BASE"),ns(e.ZERO,"Point.ZERO"),so(e.Fp),so(e.Fn)}function sb(t,e){xo(t),Bp(e,t);const n=Np(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function ob(t,e,n=1){if(vo(t,"windowSize"),t<n||t>e)throw new RangeError("invalid window size, expected ["+n+".."+e+"], got W="+t)}function ab(t,e){const n=t*(4*e+128);if(n>Td)throw new RangeError("invalid window size: table would need ~"+Math.ceil(n/2**20)+" MiB, max "+Td/2**20+" MiB")}function Op(t,e){if(t!==void 0){Ks(t,"randomBytes");try{const n=t(e);if(!$a(n)||n.length!==e)return}catch{return}return t}}function Bp(t,e){yp(t,"points"),t.forEach((n,i)=>{if(!(n instanceof e))throw new Error("invalid point at index "+i)})}function cb(t,e,n){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((i,r)=>{if(!(n===void 0?e.isValid(i):mr(i)&&i<n))throw new Error("invalid scalar at index "+r)})}const zp=new WeakMap;function Uc(t){return zp.get(t)||1}function lb(t,e){const n=t.double(),i=[t];for(let r=1;r<e;r++)i.push(i[r-1].add(n));return i}function fb(t,e){const n=2**e,i=n/2,r=BigInt(n-1),s=[];for(;t>zf;){let o=0;t&oo&&(o=Number(t&r),o>=i&&(o-=n),t-=BigInt(o)),s.push(o),t>>=oo}return s}function ub(t,e,n){const i=2**e,r=i/2,s=BigInt(i-1),o=BigInt(e),a=[];for(let c=0;c<n;c++){let l=Number(t&s);t>>=o,l>r&&(l-=i,t+=oo),a.push(l)}if(t!==zf)throw new Error("invalid wnaf");return a}function db(t,e,n){let i=0;for(const s of n)i=Math.max(i,s.length);let r=t;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let o=0;o<n.length;o++){const a=n[o][s];if(a){const c=e[o][Math.abs(a)-1>>1];r=r.add(a<0?c.negate():c)}}}return r}class hb{constructor(e,n){q(this,"Point");q(this,"BASE");q(this,"ZERO");q(this,"randomBytes");q(this,"wnafPrecomputes",new WeakMap);q(this,"baseCanBeBlinded");q(this,"bits");xo(e),this.randomBytes=Op(n,Dc),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,n,i){const r=Math.ceil(i/n)+1,s=2**(n-1),o=[];let a=e;for(let c=0;c<r;c++){let l=a;for(let f=0;f<s;f++)o.push(l),l=l.add(a);a=o[o.length-1].double()}return{W:n,bits:i,windows:r,comp:o}}wnafCachedCT(e,n){const{W:i,windows:r,comp:s}=e,o=2**(i-1),a=ub(n,i,r);let c=this.ZERO,l=this.BASE;for(let f=0;f<r;f++){const u=a[f],p=f*o,m=Math.abs(u)-1;let _=s[p];for(let h=1;h<o;h++)_=h===m?s[p+h]:_;const y=_.negate();u===0?l=l.add(s[p]):c=c.add(u<0?y:_)}return{p:c,f:l}}getWnafPrecomputes(e,n,i,r){let s=this.wnafPrecomputes.get(n),o=s==null?void 0:s.find(a=>a.W===e&&a.bits===i);return o||(o=this.buildWnafTable(n,e,i),typeof r=="function"&&(o={...o,comp:r(o.comp)}),s||(s=[],this.wnafPrecomputes.set(n,s)),s.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,n){if(this.assertPoint(e),!Tp(n,oo,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,n,i,r){const s=Uc(e);return s===1?this.fixedWindowCT(e,n,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),n)}mulCT(e,n,i){return this.validateMulInput(e,n),this.runCT(e,n,this.bits,i)}mulCTBlinded(e,n,i){if(this.validateMulInput(e,n),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+Ed,s=this.randomBytes(Dc);if(!$a(s)||s.length!==Dc)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const o=n+ms(s)*this.Point.Fn.ORDER;return this.runCT(e,o,r,i)}fixedWindowCT(e,n,i){const r=rb,s=1<<r,o=Nf(r),a=new Array(s);a[0]=this.ZERO;for(let f=1;f<s;f++)a[f]=a[f-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let f=c-1;f>=0;f--){if(f!==c-1)for(let m=0;m<r;m++)l=l.double();const u=Number(n>>BigInt(f*r)&o);let p=a[0];for(let m=1;m<s;m++)p=m===u?a[m]:p;l=l.add(p)}return{p:l,f:l}}shouldBlind(e,n){return this.randomBytes===void 0?!1:n===oo?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,n,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,n,r):this.mulCT(e,n,r)}mulUnsafe(e,n,i){if(this.assertPoint(e),!mr(n))throw new Error("invalid scalar");const r=Uc(e);if(r===1||n>=this.Point.Fn.ORDER)return Yl(this.Point,[e],[n],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,n).p}setWindowSize(e,n){this.assertPoint(e),ob(n,this.bits);const i=Math.ceil((this.bits+Ed)/n)+1;ab(i*2**(n-1),this.Point.Fp.BYTES),zp.set(e,n),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Uc(e)!==1}}function Yl(t,e,n,i=!1){if(xo(t),Bp(e,t),Vn(i,"allowOversized"),cb(n,t.Fn,i?t.Fn.ORDER**ib:void 0),e.length!==n.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(o=>lb(o,4)),s=n.map(o=>fb(o,4));return db(t.ZERO,r,s)}function Ad(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return so(e),e}else return qa(t,{isLE:n})}function pb(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);Mr(n);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=Ct(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(mr(l)&&l!==zf))throw new Error(`CURVE.${c} must be positive bigint`)}const o=Ad(s.p,Ct(n,"Fp"),i),a=Ad(s.n,Ct(n,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!o.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:o,Fn:a}}function mb(t,e){return function(i){const r=t(i);return{secretKey:r,publicKey:e(r)}}}class Rd{constructor(e,n){q(this,"oHash");q(this,"iHash");q(this,"blockLen");q(this,"outputLen");q(this,"canXOF",!1);q(this,"finished",!1);q(this,"destroyed",!1);if(dp(e),Ji(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,o;try{if(n.length>i){const a=e.create();try{s=new Uint8Array(Cf(a.outputLen)),a.update(n).digestInto(s)}finally{a.destroy()}}r.set(s??n);for(let a=0;a<r.length;a++)r[a]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let a=0;a<r.length;a++)r[a]^=106;o.update(r)}catch(a){throw this.iHash.destroy(),o==null||o.destroy(),a}finally{Xl(r),s&&Xl(s)}}update(e){return Xi(this),this.iHash.update(e),this}digestInto(e){Xi(this),Pf(e,this),this.finished=!0;const n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return Xi(this),Ix(this)}_cloneInto(e){const n=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:o,blockLen:a,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=o,e.blockLen=a,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(n==null?void 0:n.oHash),e.iHash=r._cloneInto(n==null?void 0:n.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const _b=(()=>{const t=(e,n,i)=>Px(new Rd(e,n),i);return t.create=(e,n)=>new Rd(e,n),t})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const gb=BigInt(0);class vb extends Error{constructor(e=""){super(e)}}const ui={Err:vb,_tlv:{encode:(t,e)=>{const{Err:n}=ui;if(ql(t,"tag"),t<0||t>255)throw new n("tlv.encode: wrong tag");if(Gx(e,"data"),e.length&1)throw new n("tlv.encode: unpadded data");const i=e.length/2,r=qo(i);if(r.length/2&128)throw new n("tlv.encode: long form length too big");const s=i>127?qo(r.length/2|128):"";return qo(t)+s+r+e},decode(t,e){const{Err:n}=ui;e=Kt(e,void 0,"DER data");let i=0;if(t<0||t>255)throw new n("tlv.decode: wrong tag");if(e.length<2||e[i++]!==t)throw new n("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let o=0;if(!s)o=r;else{const c=r&127;if(!c)throw new n("tlv.decode(long): indefinite length not supported");if(c>4)throw new n("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new n("tlv.decode: length bytes not complete");if(l[0]===0)throw new n("tlv.decode(long): zero leftmost byte");for(const f of l)o=o<<8|f;if(i+=c,o<128)throw new n("tlv.decode(long): not minimal encoding")}const a=e.subarray(i,i+o);if(a.length!==o)throw new n("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(t){const{Err:e}=ui;if(Lf(t),t<gb)throw new e("integer: negative integers are not allowed");let n=qo(t);if(Number.parseInt(n[0],16)&8&&(n="00"+n),n.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return n},decode(t){const{Err:e}=ui;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ms(t)}},toSig(t,e){const{Err:n,_int:i,_tlv:r}=ui;if(e!==void 0&&(vo(e,"maxScalarBytes"),e<1))throw new n("invalid signature: maxScalarBytes must be positive");const s=Kt(t,void 0,"signature"),{v:o,l:a}=r.decode(48,s);if(a.length)throw new n("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,o),{v:f,l:u}=r.decode(2,l);if(u.length)throw new n("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||f.length>e))throw new n("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(f)}},hexFromSig(t){const{_tlv:e,_int:n}=ui;Mr(t,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,n.encode(t.r)),r=e.encode(2,n.encode(t.s)),s=i+r;return e.encode(48,s)}},Nc=(Object.freeze(ui._tlv),Object.freeze(ui._int),Object.freeze(ui));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Cd=(t,e)=>(t+(t>=0?e:-e)/Hp)/e;function xb(t,e,n){Ap("scalar",t,di,n);const[[i,r],[s,o]]=e,a=Cd(o*t,n),c=Cd(-r*t,n);let l=t-a*i-c*s,f=-a*r-c*o;const u=l<di,p=f<di;u&&(l=-l),p&&(f=-f);const m=Nf(Math.ceil(Uf(n)/2))+hr;if(l<di||l>=m||f<di||f>=m)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:u,k1:l,k2neg:p,k2:f}}function jl(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function kc(t,e){Mr(t);const n={};for(let i of Object.keys(e)){const r=Ct(t,i);n[i]=r===void 0?e[i]:r}return Vn(n.lowS,"lowS"),Vn(n.prehash,"prehash"),n.format!==void 0&&jl(n.format),n}const di=BigInt(0),hr=BigInt(1),Hp=BigInt(2),Yo=BigInt(3),bb=BigInt(4);function yb(t,e={}){const n=pb("weierstrass",t,e),i=n.Fp,r=n.Fn;let s=n.CURVE;const{h:o,n:a}=s;Mr(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=Ct(e,"endo"),l=Ct(e,"allowInfinityPoint"),f=Ct(e,"clearCofactor"),u=Ct(e,"isTorsionFree"),p=Ct(e,"fromBytes"),m=Ct(e,"toBytes"),_=Ct(e,"randomBytes")??If;let y;if(c){const $=Ct(c,"beta"),U=Ct(c,"basises");if(!i.is0(s.a)||typeof $!="bigint"||!Array.isArray(U))throw new Error('invalid endo: expected "beta": bigint and "basises": array');y={beta:$,basises:U.map(O=>[...O])}}const h=Gp(i,r);function d(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function R($,U,O){if(U.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:H,y:X}=U.toAffine(),Y=i.toBytes(H);if(Vn(O,"isCompressed"),O){d();const ne=!i.isOdd(X);return zi(Vp(ne),Y)}else return zi(Uint8Array.of(4),Y,i.toBytes(X))}function C($){Kt($,void 0,"Point");const{publicKey:U,publicKeyUncompressed:O}=h,H=$.length,X=$[0],Y=$.subarray(1);if(l&&H===1&&X===0)return{x:i.ZERO,y:i.ZERO};if(H===U&&(X===2||X===3)){const ne=i.fromBytes(Y);if(!i.isValid(ne))throw new RangeError("bad point: is not on curve, wrong x");const ce=v(ne);let me;try{me=i.sqrt(ce)}catch(F){const We=F instanceof Error?": "+F.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+We)}if(i.is0(me))throw new RangeError("bad point: y=0");d();const be=i.isOdd(me);return(X&1)===1!==be&&(me=i.neg(me)),{x:ne,y:me}}else if(H===O&&X===4){const ne=i.BYTES,ce=i.fromBytes(Y.subarray(0,ne)),me=i.fromBytes(Y.subarray(ne,ne*2));if(!M(ce,me))throw new RangeError("bad point: is not on curve");if(i.is0(me))throw new RangeError("bad point: y=0");return{x:ce,y:me}}else throw new RangeError(`bad point: got length ${H}, expected compressed=${U} or uncompressed=${O}`)}const A=m===void 0?R:m,x=p===void 0?C:p,S=i.mul(s.b,Yo),b=i.is0(s.a)?$=>i.ZERO:$=>i.mul(s.a,$),w=i.eql(s.a,i.neg(i.mul(i.ONE,Yo))),g=s.b;function v($){const U=i.sqr($),O=i.mul(U,$);return i.add(i.add(O,i.mul($,s.a)),s.b)}function M($,U){const O=i.sqr(U),H=v($);return i.eql(O,H)}if(!M(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const E=i.mul(i.pow(s.a,Yo),bb),D=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(E,D)))throw new Error("bad curve params: a or b");function k($,U,O=!1){if(!i.isValid(U)||O&&i.is0(U))throw new RangeError(`bad point coordinate ${$}`);return typeof U=="object"&&U!==null?i.create(U):U}function I($){if(!($ instanceof ee))throw new Error("Weierstrass Point expected")}function N($){if(!y||!y.basises)throw new Error("no endo");return xb($,y.basises,r.ORDER)}function re($,U,O,H){if(!r.isValid(H))throw new RangeError("invalid scalar: out of range");if(y){const{k1neg:X,k1:Y,k2neg:ne,k2:ce}=N(H),me=new ee(i.mul(O.X,y.beta),O.Y,O.Z);$.push(X?O.negate():O,ne?me.negate():me),U.push(Y,ce)}else $.push(O),U.push(H)}const j=new WeakSet,Q=class Q{constructor(U,O,H){q(this,"X");q(this,"Y");q(this,"Z");this.X=k("x",U),this.Y=k("y",O,!0),this.Z=k("z",H),Object.freeze(this)}static CURVE(){return s}static fromAffine(U){const{x:O,y:H}=U||{};if(!U||!i.isValid(O)||!i.isValid(H))throw new Error("invalid affine point");if(U instanceof Q)throw new Error("projective point not allowed");return i.is0(O)&&i.is0(H)?Q.ZERO:new Q(O,H,i.ONE)}static fromBytes(U){const O=Q.fromAffine(x(Kt(U,void 0,"point")));return O.assertValidity(),O}static fromHex(U){return Q.fromBytes($l(U))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(U=6,O=!0){return Vn(O,"isLazy"),B.setWindowSize(this,U),O||this.multiply(Yo),this}assertValidity(){const U=this;if(U.is0()){if(l&&i.is0(U.X)&&i.is0(U.Z))return;throw new RangeError("bad point: ZERO")}if(j.has(U))return;const{X:O,Y:H,Z:X}=U,Y=i.sqr(X),ne=i.mul(i.sqr(H),X),ce=i.mul(i.sqr(O),O),me=i.add(i.add(ce,b(i.mul(O,Y))),i.mul(s.b,i.mul(Y,X)));if(!i.eql(ne,me))throw new RangeError("bad point: equation left != right");if(!U.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");j.add(U)}hasEvenY(){const{y:U}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(U)}equals(U){I(U);const{X:O,Y:H,Z:X}=this,{X:Y,Y:ne,Z:ce}=U,me=i.eql(i.mul(O,ce),i.mul(Y,X)),be=i.eql(i.mul(H,ce),i.mul(ne,X));return me&&be}negate(){return new Q(this.X,i.neg(this.Y),this.Z)}double(){const{X:U,Y:O,Z:H}=this;if(w){let F=i.sqr(U),We=i.sqr(O),Me=i.sqr(H),Ne=i.mul(U,O);Ne=i.addN(Ne,Ne);let de=i.mul(U,H);de=i.addN(de,de);let Pe=i.mul(g,Me);Pe=i.subN(Pe,de);let xe=i.addN(Pe,Pe);return Pe=i.addN(xe,Pe),xe=i.subN(We,Pe),Pe=i.addN(We,Pe),Pe=i.mul(xe,Pe),xe=i.mul(xe,Ne),Ne=i.addN(Me,Me),Me=i.addN(Me,Ne),de=i.mul(g,de),de=i.subN(de,Me),de=i.subN(de,F),Ne=i.addN(de,de),de=i.addN(de,Ne),Ne=i.addN(F,F),F=i.addN(Ne,F),F=i.subN(F,Me),F=i.mul(F,de),Pe=i.add(Pe,F),F=i.mul(O,H),F=i.addN(F,F),de=i.mul(F,de),xe=i.sub(xe,de),de=i.mul(F,We),de=i.add(de,de),de=i.add(de,de),new Q(xe,Pe,de)}let X=i.ZERO,Y=i.ZERO,ne=i.ZERO,ce=i.mul(U,U),me=i.mul(O,O),be=i.mul(H,H),Ae=i.mul(U,O);return Ae=i.add(Ae,Ae),ne=i.mul(U,H),ne=i.add(ne,ne),X=b(ne),Y=i.mul(S,be),Y=i.add(X,Y),X=i.sub(me,Y),Y=i.add(me,Y),Y=i.mul(X,Y),X=i.mul(Ae,X),ne=i.mul(S,ne),be=b(be),Ae=i.sub(ce,be),Ae=b(Ae),Ae=i.add(Ae,ne),ne=i.add(ce,ce),ce=i.add(ne,ce),ce=i.add(ce,be),ce=i.mul(ce,Ae),Y=i.add(Y,ce),be=i.mul(O,H),be=i.add(be,be),ce=i.mul(be,Ae),X=i.sub(X,ce),ne=i.mul(be,me),ne=i.add(ne,ne),ne=i.add(ne,ne),new Q(X,Y,ne)}add(U){I(U);const{X:O,Y:H,Z:X}=this,{X:Y,Y:ne,Z:ce}=U;if(w){let xe=i.mul(O,Y),L=i.mul(H,ne),T=i.mul(X,ce),W=i.addN(O,H),oe=i.addN(Y,ne);W=i.mul(W,oe),oe=i.addN(xe,L),W=i.subN(W,oe),oe=i.addN(H,X);let ae=i.addN(ne,ce);oe=i.mul(oe,ae),ae=i.addN(L,T),oe=i.subN(oe,ae),ae=i.addN(O,X);let te=i.addN(Y,ce);ae=i.mul(ae,te),te=i.addN(xe,T),te=i.subN(ae,te);let Ce=i.mul(g,T);return ae=i.subN(te,Ce),Ce=i.addN(ae,ae),ae=i.addN(ae,Ce),Ce=i.subN(L,ae),ae=i.addN(L,ae),te=i.mul(g,te),L=i.addN(T,T),T=i.addN(L,T),te=i.subN(te,T),te=i.subN(te,xe),L=i.addN(te,te),te=i.addN(L,te),L=i.addN(xe,xe),xe=i.addN(L,xe),xe=i.subN(xe,T),L=i.mul(oe,te),T=i.mul(xe,te),te=i.mul(ae,Ce),te=i.add(te,T),ae=i.mul(W,ae),ae=i.sub(ae,L),Ce=i.mul(oe,Ce),L=i.mul(W,xe),Ce=i.add(Ce,L),new Q(ae,te,Ce)}let me=i.ZERO,be=i.ZERO,Ae=i.ZERO,F=i.mul(O,Y),We=i.mul(H,ne),Me=i.mul(X,ce),Ne=i.add(O,H),de=i.add(Y,ne);Ne=i.mul(Ne,de),de=i.add(F,We),Ne=i.sub(Ne,de),de=i.add(O,X);let Pe=i.add(Y,ce);return de=i.mul(de,Pe),Pe=i.add(F,Me),de=i.sub(de,Pe),Pe=i.add(H,X),me=i.add(ne,ce),Pe=i.mul(Pe,me),me=i.add(We,Me),Pe=i.sub(Pe,me),Ae=b(de),me=i.mul(S,Me),Ae=i.add(me,Ae),me=i.sub(We,Ae),Ae=i.add(We,Ae),be=i.mul(me,Ae),We=i.add(F,F),We=i.add(We,F),Me=b(Me),de=i.mul(S,de),We=i.add(We,Me),Me=i.sub(F,Me),Me=b(Me),de=i.add(de,Me),F=i.mul(We,de),be=i.add(be,F),F=i.mul(Pe,de),me=i.mul(Ne,me),me=i.sub(me,F),F=i.mul(Ne,We),Ae=i.mul(Pe,Ae),Ae=i.add(Ae,F),new Q(me,be,Ae)}subtract(U){return I(U),this.add(U.negate())}is0(){return this.equals(Q.ZERO)}multiply(U){if(!r.isValidNot0(U))throw new RangeError("invalid scalar: out of range");const{p:O,f:H}=B.mulSecret(this,U,o,ie);return ie([O,H])[0]}multiplyUnsafe(U){const O=this,H=U;if(!r.isValid(H))throw new RangeError("invalid scalar: out of range");if(H===di||O.is0())return Q.ZERO;if(H===hr)return O;if(B.hasWindowSize(this))return B.mulUnsafe(O,H,ie);const X=[],Y=[];return re(X,Y,O,H),Yl(Q,X,Y)}mulAddUnsafe(U,O,H){I(O);const X=[],Y=[];return re(X,Y,this,U),re(X,Y,O,H),Yl(Q,X,Y)}toAffine(U){const O=this;let H=U;if(H!=null&&!i.isValid(H))throw new RangeError('"invertedZ" expected valid field element');const{X,Y,Z:ne}=O;if(i.eql(ne,i.ONE))return{x:X,y:Y};const ce=O.is0();H==null&&(H=ce?i.ONE:i.inv(ne));const me=i.mul(X,H),be=i.mul(Y,H),Ae=i.mul(ne,H);if(ce)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Ae,i.ONE))throw new Error("invZ was invalid");return{x:me,y:be}}isTorsionFree(){return o===hr?!0:u?u(Q,this):B.mulUnsafe(this,a).is0()}clearCofactor(){return o===hr?this:f?f(Q,this):o<r.ORDER?this.multiplyUnsafe(o):B.mulUnsafe(this,o,ie)}isSmallOrder(){return o===hr?this.is0():this.clearCofactor().is0()}toBytes(U=!0){return Vn(U,"isCompressed"),this.assertValidity(),A(Q,this,U)}toHex(U=!0){return Mp(this.toBytes(U))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};q(Q,"BASE",new Q(s.Gx,s.Gy,i.ONE)),q(Q,"ZERO",new Q(i.ZERO,i.ONE,i.ZERO)),q(Q,"Fp",i),q(Q,"Fn",r);let ee=Q;const ie=$=>sb(ee,$),B=new hb(ee,_);return B.bits>=6&&ee.BASE.precompute(6),Object.freeze(ee.prototype),Object.freeze(ee),ee}function Vp(t){return Uint8Array.of(t?2:3)}function Gp(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Mb(t,e={}){xo(t),Mr(e,{},{randomBytes:"function"});const{Fn:n}=t,i=Ct(e,"randomBytes")??If,r=Object.assign(Gp(t.Fp,n),{seed:Math.max(Bf(n.ORDER),16)});function s(m){try{const _=n.fromBytes(m);return n.isValidNot0(_)}catch{return!1}}function o(m,_){const{publicKey:y,publicKeyUncompressed:h}=r;_!==void 0&&Vn(_,"isCompressed");try{const d=m.length;return _===!0&&d!==y||_===!1&&d!==h?!1:!t.fromBytes(m).is0()}catch{return!1}}function a(m){return m=m===void 0?i(r.seed):m,Fp(Kt(m,r.seed,"seed"),n.ORDER)}function c(m,_=!0){return t.BASE.multiply(n.fromBytes(m)).toBytes(_)}function l(m){const{secretKey:_,publicKey:y,publicKeyUncompressed:h}=r,d=n._lengths;if(!$a(m))return;const R=Kt(m,void 0,"key").length,C=R===y||R===h,A=R===_||!!(d!=null&&d.includes(R));if(!(C&&A))return C}function f(m,_,y=!0){if(l(m)===!0)throw new Error("first arg must be private key");if(l(_)===!1)throw new Error("second arg must be public key");const h=n.fromBytes(m),d=t.fromBytes(_);if(d.is0())throw new Error("invalid public key: point at infinity");return d.multiply(h).toBytes(y)}const u={isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a},p=mb(a,c);return Object.freeze(u),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:f,keygen:p,Point:t,utils:u,lengths:r})}function Sb(t,e,n={}){xo(t);const i=e;dp(i),Mr(n,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const Q of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const $=Ct(n,Q);$!==void 0&&(r[Q]=$)}const s=r.randomBytes===void 0?If:r.randomBytes,o=r.hmac===void 0?(Q,$)=>_b(i,Q,$):r.hmac,{Fp:a,Fn:c}=t,{ORDER:l,BITS:f}=c,u=Bf(l),p=Op(s,u),{keygen:m,getPublicKey:_,getSharedSecret:y,utils:h,lengths:d}=Mb(t,r),R={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},C=l*Hp+hr<a.ORDER;function A(Q){const $=l>>hr;return Q>$}function x(Q,$){if(!c.isValidNot0($))throw new Error(`invalid signature ${Q}: out of range 1..Point.Fn.ORDER`);return $}function S(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function b(Q,$,U){return S(),(Q===U?0:2)|Number(a.isOdd($))}function w(){if(C)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function g(Q,$){jl($);const U=d.signature,O=$==="compact"?U:$==="recovered"?U+1:void 0;return Kt(Q,O)}class v{constructor($,U,O){q(this,"r");q(this,"s");q(this,"recovery");if(this.r=x("r",$),this.s=x("s",U),O!=null){if(w(),![0,1,2,3].includes(O))throw new Error("invalid recovery id");this.recovery=O}Object.freeze(this)}static fromBytes($,U=R.format){g($,U);let O;if(U==="der"){if($.length>2*c.BYTES+16)throw new Nc.Err("invalid signature: DER signature too long");const{r:ne,s:ce}=Nc.toSig(Kt($),c.BYTES+1);return new v(ne,ce)}U==="recovered"&&(O=$[0],U="compact",$=$.subarray(1));const H=d.signature/2,X=$.subarray(0,H),Y=$.subarray(H,H*2);return new v(c.fromBytes(X),c.fromBytes(Y),O)}static fromHex($,U){return this.fromBytes($l($),U)}assertRecovery(){const{recovery:$}=this;if($==null)throw new Error("invalid recovery id: must be present");return $}addRecoveryBit($){return new v(this.r,this.s,$)}recoverPublicKey($){const{r:U,s:O}=this,H=this.assertRecovery(),X=H===2||H===3?U+l:U;if(!a.isValid(X))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const Y=a.toBytes(X),ne=t.fromBytes(zi(Vp((H&1)===0),Y)),ce=c.inv(X),me=E(Kt($,void 0,"msgHash")),be=c.create(-me*ce),Ae=c.create(O*ce),F=t.BASE.mulAddUnsafe(be,ne,Ae);if(F.is0())throw new Error("invalid recovery: point at infinify");return F.assertValidity(),F}hasHighS(){return A(this.s)}toBytes($=R.format){if(jl($),$==="der")return $l(Nc.hexFromSig(this));const{r:U,s:O}=this,H=c.toBytes(U),X=c.toBytes(O);return $==="recovered"?(w(),zi(Uint8Array.of(this.assertRecovery()),H,X)):zi(H,X)}toHex($){return Mp(this.toBytes($))}}Object.freeze(v.prototype),Object.freeze(v);const M=r.bits2int===void 0?function($){if($.length>8192)throw new Error("input is too large");const U=ms($),O=$.length*8-f;return O>0?U>>BigInt(O):U}:r.bits2int,E=r.bits2int_modN===void 0?function($){return c.create(M($))}:r.bits2int_modN,D=Nf(f);function k(Q){return Ap("num < 2^"+f,Q,di,D),c.toBytes(Q)}function I(Q,$){return Kt(Q,void 0,"message"),$?Kt(i(Q),void 0,"prehashed message"):Q}function N(Q,$,U){const{lowS:O,prehash:H,extraEntropy:X,format:Y}=kc(U,R);Q=I(Q,H);const ne=E(Q),ce=c.fromBytes($);if(!c.isValidNot0(ce))throw new Error("invalid private key");const me=[k(ce),k(ne)];if(X!==!1){const We=X===!0?s(d.secretKey):X;me.push(Kt(We,void 0,"extraEntropy"))}const be=zi(...me),Ae=ne;function F(We){const Me=M(We);if(!c.isValidNot0(Me))return;const Ne=t.BASE.multiply(Me).toAffine(),de=c.create(Ne.x);if(de===di)return;let Pe;if(p!==void 0){const T=ms(Fp(p(u),l)),W=c.inv(c.mul(T,Me)),oe=c.mul(T,Ae),ae=c.mul(T,ce);Pe=c.create(W*c.create(oe+ae*de))}else{const T=Zx(Me,l);Pe=c.create(T*c.create(Ae+de*ce))}if(Pe===di)return;let xe=b(Ne.x,Ne.y,de),L=Pe;return O&&A(Pe)&&(L=c.neg(Pe),xe^=1),new v(de,L,C?void 0:xe)}return{seed:be,k2sig:F,format:Y}}function re(Q,$,U={}){const{seed:O,k2sig:H,format:X}=N(Q,$,U);return $x(i.outputLen,c.BYTES,o)(O,H).toBytes(X)}let j;function ee(){if(j!==void 0)return j;const Q=[],$=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(const[U,O]of $)try{const H=U.toBytes(O).length;Q.includes(H)||Q.push(H)}catch{}return j=Q}function ie(Q,$,U,O={}){const{lowS:H,prehash:X,format:Y}=kc(O,R);U=Kt(U,void 0,"publicKey");const ne=ee();if(!ne.includes(U.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${ne.join(" or ")}, got length=${U.length}`);if($=I($,X),!$a(Q)){const ce=Q instanceof v?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+ce)}g(Q,Y);try{const ce=v.fromBytes(Q,Y),me=t.fromBytes(U);if(me.is0()||H&&ce.hasHighS())return!1;const{r:be,s:Ae}=ce,F=E($),We=c.inv(Ae),Me=c.create(F*We),Ne=c.create(be*We),de=t.BASE.mulAddUnsafe(Me,me,Ne);if(de.is0())return!1;const Pe=de.toAffine();return!(c.create(Pe.x)!==be||Y==="recovered"&&ce.recovery!==b(Pe.x,Pe.y,be))}catch{return!1}}function B(Q,$,U={}){const{prehash:O}=kc(U,R);return $=I($,O),v.fromBytes(Q,"recovered").recoverPublicKey($).toBytes()}return Object.freeze({keygen:m,getPublicKey:_,getSharedSecret:y,utils:h,lengths:d,Point:t,sign:re,verify:ie,recoverPublicKey:B,Signature:v,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Hf={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},wb={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Pd=BigInt(2);function Eb(t){const e=Hf.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,u=En(f,n,e)*f%e,p=En(u,n,e)*f%e,m=En(p,Pd,e)*l%e,_=En(m,r,e)*m%e,y=En(_,s,e)*_%e,h=En(y,a,e)*y%e,d=En(h,c,e)*h%e,R=En(d,a,e)*y%e,C=En(R,n,e)*f%e,A=En(C,o,e)*_%e,x=En(A,i,e)*l%e,S=En(x,Pd,e);if(!Kl.eql(Kl.sqr(S),t))throw new Error("Cannot find square root");return S}const Kl=qa(Hf.p,{sqrt:Eb}),Tb=yb(Hf,{Fp:Kl,endo:wb}),Vf=Sb(Tb,bp),jo=(()=>{const t=new Int32Array(48);for(let e=0,n=1;e<24;e++)for(let i=0;i<7;i++)n=(n<<1^(n>>7)*113)&255,n&2&&(i===0?t[e]^=1:t[e+24]^=1<<(1<<i-1)-1);return t})(),he=(t,e)=>t<<e|t>>>32-e;function Gf(t,e,n=24){let i,r,s,o,a,c,l,f,u,p,m,_,y,h,d,R,C,A,x,S,b,w,g,v,M,E;r=t[0]^t[10]^t[20]^t[30]^t[40],s=t[1]^t[11]^t[21]^t[31]^t[41],o=t[2]^t[12]^t[22]^t[32]^t[42],a=t[3]^t[13]^t[23]^t[33]^t[43],c=t[4]^t[14]^t[24]^t[34]^t[44],l=t[5]^t[15]^t[25]^t[35]^t[45],f=t[6]^t[16]^t[26]^t[36]^t[46],u=t[7]^t[17]^t[27]^t[37]^t[47],p=t[8]^t[18]^t[28]^t[38]^t[48],m=t[9]^t[19]^t[29]^t[39]^t[49];const D=24-n;for(let k=D&-2;k<24;k++){if(k<D)e.set(t);else{const I=t,N=e;_=he(a,1)^p,y=o^m,h=he(l,1)^r,d=c^s,R=he(u,1)^o,C=f^a,A=he(m,1)^c,x=p^l,S=he(s,1)^f,b=r^u,w=I[0]^_,g=he(I[12]^h,22),v=he(I[25]^C,22),M=he(I[37]^x,11),E=he(I[48]^S,7),i=w^g&v^jo[k],N[0]=i,r=i,i=g^~v&M,N[2]=i,o=i,i=~v^(M|E),N[4]=i,c=i,i=M^E&w,N[6]=i,f=i,i=E^(w|g),N[8]=i,p=i,w=he(I[6]^A,14),g=he(I[18]^S,10),v=he(I[21]^y,2),M=he(I[33]^d,23),E=he(I[45]^C,31),i=w^g&v,N[10]=i,r^=i,i=g^(v|M),N[12]=i,o^=i,i=v^(~M|E),N[14]=i,c^=i,i=M^E&w,N[16]=i,f^=i,i=E^(w|g),N[18]=i,p^=i,w=he(I[3]^d,1),g=he(I[14]^R,3),v=he(I[27]^x,13),M=he(I[38]^S,4),E=he(I[40]^_,9),i=w^g&v,N[20]=i,r^=i,i=g^(v|M),N[22]=i,o^=i,i=v^M&E,N[24]=i,c^=i,i=M^(E|~w),N[26]=i,f^=i,i=E^(w|g),N[28]=i,p^=i,w=he(I[9]^b,14),g=he(I[10]^_,18),v=he(I[22]^h,5),M=he(I[35]^C,8),E=he(I[46]^A,28),i=w^(g|v),N[30]=i,r^=i,i=g^v&~M,N[32]=i,o^=i,i=v^M&E,N[34]=i,c^=i,i=M^(E|w),N[36]=i,f^=i,i=E^w&g,N[38]=i,p^=i,w=he(I[4]^R,31),g=he(I[17]^x,28),v=he(I[29]^b,20),M=he(I[31]^y,21),E=he(I[42]^h,1),i=w^g&v,N[40]=i,r^=i,i=g^(v|~M),N[42]=i,o^=i,i=v^(M|E),N[44]=i,c^=i,i=M^E&w,N[46]=i,f^=i,i=E^(w|g),N[48]=i,p^=i,w=I[1]^y,g=he(I[13]^d,22),v=he(I[24]^R,21),M=he(I[36]^A,10),E=he(I[49]^b,7),i=w^g&v^jo[k+24],N[1]=i,s=i,i=g^~v&M,N[3]=i,a=i,i=~v^(M|E),N[5]=i,l=i,i=M^E&w,N[7]=i,u=i,i=E^(w|g),N[9]=i,m=i,w=he(I[7]^x,14),g=he(I[19]^b,10),v=he(I[20]^_,1),M=he(I[32]^h,22),E=he(I[44]^R,30),i=w^g&v,N[11]=i,s^=i,i=g^(v|M),N[13]=i,a^=i,i=v^(~M|E),N[15]=i,l^=i,i=M^E&w,N[17]=i,u^=i,i=E^(w|g),N[19]=i,m^=i,w=I[2]^h,g=he(I[15]^C,3),v=he(I[26]^A,12),M=he(I[39]^b,4),E=he(I[41]^y,9),i=w^g&v,N[21]=i,s^=i,i=g^(v|M),N[23]=i,a^=i,i=v^M&E,N[25]=i,l^=i,i=M^(E|~w),N[27]=i,u^=i,i=E^(w|g),N[29]=i,m^=i,w=he(I[8]^S,13),g=he(I[11]^y,18),v=he(I[23]^d,5),M=he(I[34]^R,7),E=he(I[47]^x,28),i=w^(g|v),N[31]=i,s^=i,i=g^v&~M,N[33]=i,a^=i,i=v^M&E,N[35]=i,l^=i,i=M^(E|w),N[37]=i,u^=i,i=E^w&g,N[39]=i,m^=i,w=he(I[5]^C,31),g=he(I[16]^A,27),v=he(I[28]^S,19),M=he(I[30]^_,20),E=he(I[43]^d,1),i=w^g&v,N[41]=i,s^=i,i=g^(v|~M),N[43]=i,a^=i,i=v^(M|E),N[45]=i,l^=i,i=M^E&w,N[47]=i,u^=i,i=E^(w|g),N[49]=i,m^=i}k++;{const I=e,N=t;_=he(a,1)^p,y=o^m,h=he(l,1)^r,d=c^s,R=he(u,1)^o,C=f^a,A=he(m,1)^c,x=p^l,S=he(s,1)^f,b=r^u,w=I[0]^_,g=he(I[12]^h,22),v=he(I[25]^C,22),M=he(I[37]^x,11),E=he(I[48]^S,7),i=w^g&v^jo[k],N[0]=i,r=i,i=g^~v&M,N[2]=i,o=i,i=~v^(M|E),N[4]=i,c=i,i=M^E&w,N[6]=i,f=i,i=E^(w|g),N[8]=i,p=i,w=he(I[6]^A,14),g=he(I[18]^S,10),v=he(I[21]^y,2),M=he(I[33]^d,23),E=he(I[45]^C,31),i=w^g&v,N[10]=i,r^=i,i=g^(v|M),N[12]=i,o^=i,i=v^(~M|E),N[14]=i,c^=i,i=M^E&w,N[16]=i,f^=i,i=E^(w|g),N[18]=i,p^=i,w=he(I[3]^d,1),g=he(I[14]^R,3),v=he(I[27]^x,13),M=he(I[38]^S,4),E=he(I[40]^_,9),i=w^g&v,N[20]=i,r^=i,i=g^(v|M),N[22]=i,o^=i,i=v^M&E,N[24]=i,c^=i,i=M^(E|~w),N[26]=i,f^=i,i=E^(w|g),N[28]=i,p^=i,w=he(I[9]^b,14),g=he(I[10]^_,18),v=he(I[22]^h,5),M=he(I[35]^C,8),E=he(I[46]^A,28),i=w^(g|v),N[30]=i,r^=i,i=g^v&~M,N[32]=i,o^=i,i=v^M&E,N[34]=i,c^=i,i=M^(E|w),N[36]=i,f^=i,i=E^w&g,N[38]=i,p^=i,w=he(I[4]^R,31),g=he(I[17]^x,28),v=he(I[29]^b,20),M=he(I[31]^y,21),E=he(I[42]^h,1),i=w^g&v,N[40]=i,r^=i,i=g^(v|~M),N[42]=i,o^=i,i=v^(M|E),N[44]=i,c^=i,i=M^E&w,N[46]=i,f^=i,i=E^(w|g),N[48]=i,p^=i,w=I[1]^y,g=he(I[13]^d,22),v=he(I[24]^R,21),M=he(I[36]^A,10),E=he(I[49]^b,7),i=w^g&v^jo[k+24],N[1]=i,s=i,i=g^~v&M,N[3]=i,a=i,i=~v^(M|E),N[5]=i,l=i,i=M^E&w,N[7]=i,u=i,i=E^(w|g),N[9]=i,m=i,w=he(I[7]^x,14),g=he(I[19]^b,10),v=he(I[20]^_,1),M=he(I[32]^h,22),E=he(I[44]^R,30),i=w^g&v,N[11]=i,s^=i,i=g^(v|M),N[13]=i,a^=i,i=v^(~M|E),N[15]=i,l^=i,i=M^E&w,N[17]=i,u^=i,i=E^(w|g),N[19]=i,m^=i,w=I[2]^h,g=he(I[15]^C,3),v=he(I[26]^A,12),M=he(I[39]^b,4),E=he(I[41]^y,9),i=w^g&v,N[21]=i,s^=i,i=g^(v|M),N[23]=i,a^=i,i=v^M&E,N[25]=i,l^=i,i=M^(E|~w),N[27]=i,u^=i,i=E^(w|g),N[29]=i,m^=i,w=he(I[8]^S,13),g=he(I[11]^y,18),v=he(I[23]^d,5),M=he(I[34]^R,7),E=he(I[47]^x,28),i=w^(g|v),N[31]=i,s^=i,i=g^v&~M,N[33]=i,a^=i,i=v^M&E,N[35]=i,l^=i,i=M^(E|w),N[37]=i,u^=i,i=E^w&g,N[39]=i,m^=i,w=he(I[5]^C,31),g=he(I[16]^A,27),v=he(I[28]^S,19),M=he(I[30]^_,20),E=he(I[43]^d,1),i=w^g&v,N[41]=i,s^=i,i=g^(v|~M),N[43]=i,a^=i,i=v^(M|E),N[45]=i,l^=i,i=M^E&w,N[47]=i,u^=i,i=E^(w|g),N[49]=i,m^=i}}}function Ta(t){let e=(t^t>>>1)&572662306;return t^=e^e<<1,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>8)&65280,t^e^e<<8}function Id(t){let e=(t^t>>>8)&65280;return t^=e^e<<8,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>1)&572662306,t^e^e<<1}function Wf(t,e){for(let n=0;n<e;n+=2){const i=Ta(t[n]),r=Ta(t[n+1]);t[n]=i&65535|r<<16,t[n+1]=i>>>16|r&4294901760}}function Xf(t,e){for(let n=0;n<e;n+=2){const i=t[n],r=t[n+1];t[n]=Id(i&65535|r<<16),t[n+1]=Id(i>>>16|r&4294901760)}}function _s(t){t[2]=~t[2],t[3]=~t[3],t[14]=~t[14],t[15]=~t[15],t[16]=~t[16],t[17]=~t[17],t[28]=~t[28],t[29]=~t[29],t[34]=~t[34],t[35]=~t[35],t[44]=~t[44],t[45]=~t[45]}const Ya=new Int32Array(50);function $f(){for(let t=0;t<50;t++)Ya[t]=0}function Ab(t,e){Wf(t,50),_s(t),Gf(t,Ya,e),_s(t),Xf(t,50),$f()}function Rb(t,e,n,i,r,s){Wf(t,50),_s(t);for(let o=0;o<i;o++,n+=r){for(let a=0;a<r;a+=2){const c=Ta(e[n+a]),l=Ta(e[n+a+1]);t[a]^=c&65535|l<<16,t[a+1]^=c>>>16|l&4294901760}Gf(t,Ya,s)}_s(t),Xf(t,50),$f()}function Cb(t,e,n,i,r,s,o,a){for(let u=0;u<e;u++)s[u]=t[u];s[e]^=n;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),wa(o),Wf(a,c),l||(a[(i>>>2)-1]=-2147483648),_s(a),Gf(a,Ya,24),_s(a),Xf(a,r+7>>>3<<1),wa(o),$f();const f=new Uint8Array(r);for(let u=0;u<r;u++)f[u]=s[u];return f}class qf{constructor(e,n,i){q(this,"state");q(this,"pos",0);q(this,"posOut",0);q(this,"finished",!1);q(this,"state32");q(this,"stateI32");q(this,"destroyed",!1);q(this,"blockLen");q(this,"suffix");q(this,"outputLen");q(this,"canXOF",!1);this.blockLen=e,this.suffix=n,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;wa(e),Ab(this.stateI32,24),wa(e),this.posOut=0,this.pos=0}update(e){Xi(this),Ji(e);const{blockLen:n,state:i,stateI32:r}=this,s=e.length,o=n>>>2,a=e.byteOffset%4===0&&s>=n?Ex(e):void 0;for(let c=0;c<s;){if(a!==void 0&&this.pos===0&&c%4===0&&s-c>=n){const f=Math.floor((s-c)/n);if(hp&&f>=2){Rb(r,a,c/4,f,o,24),c+=f*n,this.posOut=0;continue}for(let u=0,p=c/4;u<o;u++)r[u]^=a[p+u];c+=n,this.keccak();continue}const l=Math.min(n-this.pos,s-c);for(let f=0;f<l;f++)i[this.pos++]^=e[c++];this.pos===n&&this.keccak()}return this}digestInto(e){Xi(this),Pf(e,this),this.finished=!0;const{state:n,suffix:i,pos:r,blockLen:s,outputLen:o}=this;n[r]^=i,n[s-1]^=128,this.keccak();for(let a=0;a<o;a++)e[a]=n[a];this.destroy()}digest(){Xi(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:n,suffix:i,outputLen:r}=this;return e||(e=new qf(n,i,r)),e.blockLen=n,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const Pb=(t,e,n,i)=>{const r=_p(()=>new qf(e,t,n),i),s=new ArrayBuffer(200),o=new Uint8Array(s),a=new Uint32Array(s),c=new Int32Array(s);let l=!1;const f=(u,p)=>{const m=!l,_=m?s:new ArrayBuffer(200),y=m?o:new Uint8Array(_),h=m?a:new Uint32Array(_),d=m?c:new Int32Array(_);m&&(l=!0);try{return Cb(u,p,t,e,n,y,h,d)}finally{for(let R=0;R<50;R++)d[R]=0;m&&(l=!1)}};return mp(r,e-1,f)},Wp=Pb(1,136,32),Zl=53;function Ib(t){return{buf:new Uint8Array(t+7>>>3),pos:0}}function Rt(t,e){e&&(t.buf[t.pos>>>3]|=1<<(t.pos&7)),t.pos++}function Yt(t,e,n){if(n!==0){if(typeof e=="number"){if(n<=32){if((t.pos&7)===0&&(n&7)===0){let s=e>>>0,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=s&255,s>>>=8;t.pos+=n;return}let r=e>>>0;for(let s=0;s<n;s++)Rt(t,r&1),r>>>=1;return}Ld(t,BigInt(e),n);return}Ld(t,e,n)}}function Ld(t,e,n){if(n===0)return;if((t.pos&7)===0&&(n&7)===0){let s=e,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=Number(s&0xffn),s>>=8n;t.pos+=n;return}let r=e;for(let s=0;s<n;s++)Rt(t,(r&1n)===0n?0:1),r>>=1n}function Lb(t,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let n=0;n<e.length;n++){let i=e.charCodeAt(n);if(i<128){Rt(t,1),Yt(t,i,8);continue}if(i<2048){Rt(t,1),Yt(t,192|i>>>6,8),Rt(t,1),Yt(t,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=n+1<e.length?e.charCodeAt(n+1):0;if(r>=56320&&r<=57343){n++;const s=(i-55296<<10)+(r-56320)+65536;Rt(t,1),Yt(t,240|s>>>18,8),Rt(t,1),Yt(t,128|s>>>12&63,8),Rt(t,1),Yt(t,128|s>>>6&63,8),Rt(t,1),Yt(t,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);Rt(t,1),Yt(t,224|i>>>12,8),Rt(t,1),Yt(t,128|i>>>6&63,8),Rt(t,1),Yt(t,128|i&63,8)}Rt(t,0)}const Db=new TextDecoder;function Ub(t){return{buf:t,pos:0,len:t.length*8}}function Xp(t,e){if(t.pos+e>t.len)throw new RangeError("decode read past end of buffer")}function _r(t){Xp(t,1);const e=t.buf[t.pos>>>3]>>>(t.pos&7)&1;return t.pos++,e}function Gs(t,e){if(e===0)return 0;if(Xp(t,e),e<=32){if((t.pos&7)===0&&(e&7)===0){let r=0,s=0,o=t.pos>>>3;for(let a=0;a<e;a+=8)r|=t.buf[o++]<<s,s+=8;return t.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)_r(t)&&(i|=1<<r);return i>>>0}if(e<=Zl){let n=0,i=1;for(let r=0;r<e;r++)_r(t)&&(n+=i),i*=2;return n}return Nb(t,e)}function Nb(t,e){if(e===0)return 0n;if((t.pos&7)===0&&(e&7)===0){let s=0n,o=0n,a=t.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(t.buf[a++])<<o,o+=8n;return t.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)_r(t)&&(i+=r),r<<=1n;return i}function kb(t){let e=new Uint8Array(16),n=0;for(;_r(t);){const i=Gs(t,8);if(n===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[n++]=i}return Db.decode(e.subarray(0,n))}function Fb(t){if(typeof t!="string")throw new TypeError("String value must be a string");let e=0;for(let n=0;n<t.length;n++){const i=t.charCodeAt(n);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=n+1<t.length?t.charCodeAt(n+1):0;r>=56320&&r<=57343?(n++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function Zs(t,e){if(!Number.isInteger(t))throw new TypeError(`${e} must be an integer`)}function Aa(t,e){if(!Array.isArray(t))throw new TypeError(`${e} value must be an Array`);return t}function $p(t,e){if(t&&typeof t=="object")return t[e];throw new TypeError("Struct value must be an object")}function qp(t,e){if(!Array.isArray(t))throw new TypeError("List value must be an Array");for(let n=0;n<t.length;n++)e(t[n])}function Yp(t,e){if(t!=null){if(t instanceof Map){for(const[n,i]of t)e(n,i);return}if(typeof t=="object"){for(const n of Object.keys(t))e(n,t[n]);return}throw new TypeError("Map value must be a Map or object")}}const Dd=new WeakMap,Ud=new WeakMap;function Yf(t){const e=Dd.get(t);if(e)return e;const n=Object.keys(t.variants).sort();if(n.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let o=0;o<n.length;o++)i.set(n[o],o);const r=n.length<=1?0:Math.ceil(Math.log2(n.length)),s={keys:n,index_by_tag:i,tag_bits:r};return Dd.set(t,s),s}function jp(t){if(!t||typeof t!="object")throw new TypeError("Union value must be an object with a $ tag");const e=t.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function Kp(t,e){return e.$!=="Struct"&&t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"value")?t.value:t}function jf(t){const e=Ud.get(t);if(e)return e;const n=Object.keys(t);return Ud.set(t,n),n}function Kn(t){if(Zs(t,"size"),t<0)throw new RangeError("size must be >= 0")}function Di(t,e){switch(t.$){case"UInt":case"Int":return Kn(t.size),t.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if(Zs(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const n=t.fields,i=Aa(e,"Tuple");let r=0;for(let s=0;s<n.length;s++)r+=Di(n[s],i[s]);return r}case"Vector":{Kn(t.size);const n=Aa(e,"Vector");if(n.length!==t.size)throw new RangeError(`vector size mismatch: expected ${t.size}, got ${n.length}`);let i=0;for(let r=0;r<t.size;r++)i+=Di(t.type,n[r]);return i}case"Struct":{let n=0;const i=jf(t.fields);for(let r=0;r<i.length;r++){const s=i[r];n+=Di(t.fields[s],$p(e,s))}return n}case"List":{let n=1;return qp(e,i=>{n+=1,n+=Di(t.type,i)}),n}case"Map":{let n=1;return Yp(e,(i,r)=>{n+=1,n+=Di(t.key,i),n+=Di(t.value,r)}),n}case"Union":{const n=Yf(t),i=jp(e),r=t.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=Kp(e,r);return n.tag_bits+Di(r,s)}case"String":return 1+Fb(e)*9;case"Hex":return Kn(t.size),t.size*8}}function Ui(t,e,n){switch(e.$){case"UInt":{if(Kn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("UInt out of range")}if(typeof n=="bigint"){if(n<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(n>=i)throw new RangeError("UInt out of range");Yt(t,n,e.size);return}if(Zs(n,"UInt"),n<0)throw new RangeError("UInt must be >= 0");if(e.size>Zl)throw new RangeError("UInt too large for number; use bigint");if(n>=2**e.size)throw new RangeError("UInt out of range");Yt(t,n,e.size);return}case"Int":{if(Kn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("Int out of range")}if(typeof n=="bigint"){const o=BigInt(e.size),a=-(1n<<o-1n),c=(1n<<o-1n)-1n;if(n<a||n>c)throw new RangeError("Int out of range");let l=n;n<0n&&(l=(1n<<o)+n),Yt(t,l,e.size);return}if(Zs(n,"Int"),e.size>Zl)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(n<i||n>r)throw new RangeError("Int out of range");let s=n;n<0&&(s=2**e.size+n),Yt(t,s,e.size);return}case"Nat":{if(typeof n=="bigint"){if(n<0n)throw new RangeError("Nat must be >= 0");let i=n;for(;i>0n;)Rt(t,1),i-=1n;Rt(t,0);return}if(Zs(n,"Nat"),n<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<n;i++)Rt(t,1);Rt(t,0);return}case"Tuple":{const i=e.fields,r=Aa(n,"Tuple");for(let s=0;s<i.length;s++)Ui(t,i[s],r[s]);return}case"Vector":{Kn(e.size);const i=Aa(n,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)Ui(t,e.type,i[r]);return}case"Struct":{const i=jf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];Ui(t,e.fields[s],$p(n,s))}return}case"List":{qp(n,i=>{Rt(t,1),Ui(t,e.type,i)}),Rt(t,0);return}case"Map":{Yp(n,(i,r)=>{Rt(t,1),Ui(t,e.key,i),Ui(t,e.value,r)}),Rt(t,0);return}case"Union":{const i=Yf(e),r=jp(n),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&Yt(t,s,i.tag_bits);const o=e.variants[r];Ui(t,o,Kp(n,o));return}case"String":{Lb(t,n);return}case"Hex":{if(Kn(e.size),typeof n!="string"||n.length!==e.size*2||!Bb.test(n))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)Yt(t,parseInt(n.slice(i*2,i*2+2),16),8);return}}}function Ni(t,e){switch(e.$){case"UInt":return Kn(e.size),Gs(t,e.size);case"Int":{if(Kn(e.size),e.size===0)return 0;const n=Gs(t,e.size);if(typeof n=="bigint"){const r=1n<<BigInt(e.size-1);return n&r?n-(1n<<BigInt(e.size)):n}const i=2**(e.size-1);return n>=i?n-2**e.size:n}case"Nat":{let n=0,i=null;for(;_r(t);)i!==null?i+=1n:n===Number.MAX_SAFE_INTEGER?i=BigInt(n)+1n:n++;return i??n}case"Tuple":{const n=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)n[i]=Ni(t,e.fields[i]);return n}case"Vector":{const n=new Array(e.size);for(let i=0;i<e.size;i++)n[i]=Ni(t,e.type);return n}case"Struct":{const n={},i=jf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];n[s]=Ni(t,e.fields[s])}return n}case"List":{const n=[];for(;_r(t);)n.push(Ni(t,e.type));return n}case"Map":{const n=new Map;for(;_r(t);){const i=Ni(t,e.key),r=Ni(t,e.value);n.set(i,r)}return n}case"Union":{const n=Yf(e);let i=0;n.tag_bits>0&&(i=Gs(t,n.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=n.keys.length)throw new RangeError("Union tag index out of range");const s=n.keys[r],o=e.variants[s],a=Ni(t,o);return o.$==="Struct"&&a&&typeof a=="object"?(a.$=s,a):{$:s,value:a}}case"String":return kb(t);case"Hex":{Kn(e.size);let n="";for(let i=0;i<e.size;i++)n+=Gs(t,8).toString(16).padStart(2,"0");return n}}}function Zp(t,e){const n=Ib(Di(t,e));return Ui(n,t,e),n.buf}function Jp(t,e){return Ni(Ub(e),t)}const Qp="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",Ob=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,Bb=/^[0-9a-fA-F]*$/;function em(t){const e=Ob.exec(t);if(!e)return null;const n=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(Qp.indexOf(n[r]));return i<<16n|BigInt(parseInt(e[2],16))}function ao(t){if(t<0n||t>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",n=t>>16n;for(let r=0;r<8;r++)e=Qp[Number(n&63n)]+e,n>>=6n;const i=(t&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function zb(t){const e=em(t);return e===null?null:ao(e)}function Hb(t){return t===null?{$:"none"}:{$:"some",tick:t.tick,hash:t.hash}}function Vb(t){return t.$==="none"?null:{tick:t.tick,hash:t.hash}}const Ds=53,Us=64,Nd={$:"List",type:{$:"UInt",size:8}},kd={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},tm={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:Ds}}},post:{$:"Struct",fields:{room:{$:"UInt",size:Us},time:{$:"UInt",size:Ds},name:{$:"String"},check:kd,payload:Nd}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:Us},index:{$:"UInt",size:32},server_time:{$:"UInt",size:Ds},client_time:{$:"UInt",size:Ds},name:{$:"String"},check:kd,payload:Nd}},watch:{$:"Struct",fields:{room:{$:"UInt",size:Us},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:Us}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:Us},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:Ds}}}}};function Gb(t){const e=new Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n];return e}function Wb(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]&255;return e}function Fd(t){const e=em(t);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(t)}`);return e}function Xb(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:Fd(t.room),payload:Gb(t.payload)};default:return{...t,room:Fd(t.room)}}}function $b(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:ao(t.room),payload:Wb(t.payload)};default:return{...t,room:ao(t.room)}}}function Ko(t){return Zp(tm,Xb(t))}function qb(t){return $b(Jp(tm,t))}function ja(t,e){return Math.floor(t*e/1e3)}function Yb(t,e){const n=t.server_time-e.tolerance;return t.client_time<=n?n:t.client_time}function Ka(t,e){return ja(Yb(t,e),e.tick_rate)}function jb(t){const e=JSON.stringify(t);let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0}function nm(t,e,n){let i=n.on_tick(t);if(e){for(const r of e.remote)r.data!==void 0&&(i=n.on_post(r.data,i));for(const r of e.local)i=n.on_post(r.data,i)}return i}const Kb=64,Fc=4,Zb=5e3;function Jb(t){return{base_state:t.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function Oc(t,e,n){switch(e.$){case"post":return ty(t,e.post,n);case"local_post":return ny(t,e.post);case"checkpoint":return iy(t,e,n)}}function Qb(t,e,n,i){if(t.base_tick===null||t.initial_tick===null||e<t.initial_tick)return n.initial;let r=t.base_tick,s=t.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const o=rm(t,r+1,e,!0,n);for(let a=r+1;a<=e;a++)s=nm(s,o.get(a),n);return s}function ey(t){return t.checks.length===0?null:t.checks[t.checks.length-1]}function ty(t,e,n){if(e.index<t.next_index||t.posts.has(e.index))return t;const i=new Map(t.posts);i.set(e.index,e);let r=t.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=t.next_index,o=t.frontier_ms;for(;i.has(s);){const f=i.get(s);o=Math.max(o,f.server_time-n.tolerance),s+=1}let a=t.desync;if(a===null&&e.check!==null){const f=t.checks.find(u=>u.tick===e.check.tick);f&&f.hash!==e.check.hash&&(a={tick:f.tick,ours:f.hash,theirs:e.check.hash})}let c=t.initial_tick,l=t.base_tick;return e.index===0&&c===null&&(c=Ka(e,n),l=c-1),im({...t,posts:i,locals:r,next_index:s,max_index:Math.max(t.max_index,e.index),frontier_ms:o,initial_tick:c,base_tick:l,desync:a},n)}function ny(t,e){const n=new Map(t.locals);return n.set(e.name,e),{...t,locals:n}}function iy(t,e,n){if(e.latest_index>=t.next_index)return t;const i=Math.max(t.frontier_ms,e.server_time-n.tolerance);return i===t.frontier_ms?t:im({...t,frontier_ms:i},n)}function im(t,e){if(t.base_tick===null||t.initial_tick===null)return Bc(t);const n=ja(t.frontier_ms,e.tick_rate)-1;if(n<=t.base_tick)return Bc(t);const i=rm(t,t.base_tick+1,n,!1,e),r=e.check_stride??Kb,s=n-r*Fc;let o=t.base_state,a=t.checks;for(let l=t.base_tick+1;l<=n;l++)o=nm(o,i.get(l),e),l%r===0&&l>s&&(a=[...a,{tick:l,hash:jb(o)}],a.length>Fc&&(a=a.slice(a.length-Fc)));const c=new Map;for(const[l,f]of t.posts)Math.max(Ka(f,e),t.initial_tick)>n&&c.set(l,f);return Bc({...t,base_state:o,base_tick:n,posts:c,checks:a})}function Bc(t){let e=null;for(const[i,r]of t.locals)r.client_time<t.frontier_ms-Zb&&(e??(e=[])).push(i);if(e===null)return t;const n=new Map(t.locals);for(const i of e)n.delete(i);return{...t,locals:n}}function rm(t,e,n,i,r){const s=t.initial_tick,o=new Map,a=c=>{let l=o.get(c);return l||(l={remote:[],local:[]},o.set(c,l)),l};for(const c of t.posts.values()){const l=Math.max(Ka(c,r),s);l>=e&&l<=n&&a(l).remote.push(c)}for(const c of o.values())c.remote.sort((l,f)=>l.index-f.index);if(i){const c=(t.base_tick??s-1)+1;for(const l of t.locals.values()){const f=Math.max(ja(l.client_time,r.tick_rate),c);f>=e&&f<=n&&a(f).local.push(l)}}return o}function Ra(t){const e=new Uint8Array(t);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<t;i++)e[i]=Math.floor(Math.random()*256);return e}function sm(){const t="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=Ra(8);let n="";for(let i=0;i<8;i++)n+=t[e[i]%64];return n}function ry(){const t=Ra(8);let e=0n;for(let n=0;n<8;n++)e=e<<8n|BigInt(t[n]);return ao(e)}function sy(t){return om(Vf.getPublicKey(Ss(t.key),!1))}function om(t){return"0x"+Ki(Wp(t.subarray(1)).subarray(12))}function oy(t){return ao(BigInt("0x"+t.slice(-16)))}function am(t){const e=new TextEncoder().encode(t),n=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(n.length+e.length);return i.set(n,0),i.set(e,n.length),Wp(i)}function ay(t,e){const n=Ss(t.key),i=Vf.sign(am(e),n,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],Ki(r)}function cy(t,e){try{const n=Ss(t);if(n.length!==65)return null;const i=n[64]>=27?n[64]-27:n[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(n.subarray(0,64),1);const s=Vf.Signature.fromBytes(r,"recovered");return om(s.recoverPublicKey(am(e)).toBytes(!1))}catch{return null}}const Od=16384;function cm(t){return Ki(bp(Ss(t)).subarray(0,16))}function Bd(t,e){const n=new Array(e+1);n[0]=t.toLowerCase();for(let i=1;i<=e;i++)n[i]=cm(n[i-1]);return{list:n,next:e-1}}function ly(t){return t.list[t.list.length-1]}function fy(t){return t.next<0?null:[t.list[t.next],{list:t.list,next:t.next-1}]}function uy(t,e){return cm(e)===t}const dy={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function hy(t){return{$:"Struct",fields:{auth:dy,body:t}}}function lm(t,e,n){return`vibinet/join v1
room: ${t}
head: ${e}
time: ${n}`}function py(){return{users:{}}}function my(t,e,n){switch(n.$){case"Anon":return[e,null];case"Join":{const i=cy(n.sign,lm(t,n.head,n.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&n.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:n.head,time:n.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(uy(e.users[i].head,n.link)){const r={head:n.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function _y(t,e){return{initial:{auth:py(),game:e.initial},on_tick:n=>({auth:n.auth,game:e.on_tick(n.game)}),on_post:(n,i)=>{const[r,s]=my(t,i.auth,n.auth),o={$user:s,$nick:s===null?null:oy(s)},a={...n.body,...o};return{auth:r,game:e.on_post(a,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const gy="wss://net.studiovibi.com";function vy(t){let e=t;try{const i=new URL(t);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=t}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function zc(){return Math.floor(performance.now())}function xy(t){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},n=new Map,i=new Set,r=new Map;let s=!1;const o=[];let a=null,c=null,l=0,f=!1,u=null;const p=[],m=vy(t??gy);function _(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(zc()+e.clock_offset)}function y(){a!==null&&(clearInterval(a),a=null)}function h(){c!==null&&(clearTimeout(c),c=null)}function d(){const D=Math.min(8e3,500*Math.pow(2,l)),k=Math.floor(Math.random()*250);return D+k}function R(){if(!(!u||u.readyState!==WebSocket.OPEN))for(;p.length>0;){if(!u||u.readyState!==WebSocket.OPEN)return;const M=p[0];try{u.send(M),p.shift()}catch{v();return}}}function C(){!u||u.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=zc(),u.send(Ko({$:"get_time",nonce:e.request_nonce})))}function A(M){return Ko({$:"watch",room:M,from:r.get(M)??0})}function x(M){if(!u||u.readyState!==WebSocket.OPEN)return!1;try{return u.send(M),!0}catch{return!1}}function S(M){x(M)||v()}function b(M){p.push(M),v()}function w(M,E,D){const k=n.get(M);if(k){if(k.packer!==E)throw new Error(`Packed schema already registered for room: ${M}`);D&&(k.handler=D);return}n.set(M,{handler:D,packer:E})}function g(){if(f||c!==null)return;const M=d();c=setTimeout(()=>{c=null,l+=1,v()},M)}function v(){if(f||u&&(u.readyState===WebSocket.OPEN||u.readyState===WebSocket.CONNECTING))return;h();const M=new WebSocket(m);u=M,M.binaryType="arraybuffer",M.addEventListener("open",()=>{if(u===M){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,C(),y();for(const E of i.values())M.send(A(E));R(),a=setInterval(C,2e3)}}),M.addEventListener("message",E=>{const D=E.data instanceof ArrayBuffer?new Uint8Array(E.data):new Uint8Array(E.data),k=qb(D);switch(k.$){case"info_time":{if(k.nonce!==e.request_nonce)break;const I=zc(),N=I-e.request_sent_at;if(e.last_ping=N,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*N:N,N<e.lowest_ping){const re=Math.floor((e.request_sent_at+I)/2);e.clock_offset=k.time-re,e.lowest_ping=N}if(!s){s=!0;for(const re of o)re();o.length=0}break}case"info_post":{const I=r.get(k.room)??0;k.index>=I&&r.set(k.room,k.index+1);const N=n.get(k.room);if(N&&N.handler){let re;try{re=Jp(N.packer,k.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${k.room} at index ${k.index}; skipped.`)}N.handler({$:"post",post:{index:k.index,server_time:k.server_time,client_time:k.client_time,name:k.name,check:Vb(k.check),data:re}})}break}case"checkpoint":{const I=n.get(k.room);I&&I.handler&&I.handler({$:"checkpoint",latest_index:k.latest_index,server_time:k.server_time});break}}}),M.addEventListener("close",E=>{u===M&&(y(),u=null,!f&&(console.warn(`[WS] Disconnected (code=${E.code}); reconnecting...`),g()))}),M.addEventListener("error",()=>{})}return v(),{on_sync:M=>{if(s){M();return}o.push(M)},watch:(M,E,D)=>{w(M,E,D),i.add(M),S(A(M))},post:(M,E,D,k)=>{const I=sm(),N=Ko({$:"post",room:M,time:_(),name:I,check:Hb(k??null),payload:Zp(D,E)});return p.length>0&&R(),x(N)||b(N),I},server_time:_,ping:()=>e.avg_ping,close:()=>{if(f=!0,h(),y(),u&&u.readyState===WebSocket.OPEN)for(const M of i.values())try{u.send(Ko({$:"unwatch",room:M}))}catch{break}u&&u.close(),u=null},debug_dump:()=>({ws_url:m,ws_ready_state:u?u.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:p.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(n.keys()),sync_listener_count:o.length,time_sync:{...e}})}}const by=4,Ha=class Ha{constructor(e){q(this,"room");q(this,"packer");q(this,"tick_rate");q(this,"tolerance");q(this,"smooth");q(this,"cfg");q(this,"engine");q(this,"client_api");q(this,"user");q(this,"memos");q(this,"unwrap");q(this,"auth_on");q(this,"chain");q(this,"join_ms");q(this,"on_desync_cb");q(this,"desync_fired");const n=zb(e.room);if(n===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=n,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=_y(n,i),this.packer=hy(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Bd(Ki(Ra(16)),Od))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=Jb(this.cfg),this.client_api=e.client??xy(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const n=this.auth_on?{auth:this.auth_next(),body:e}:e,i=ey(this.engine),r=this.client_api.post(this.room,n,this.packer,i),s=this.server_time();this.engine=Oc(this.engine,{$:"local_post",post:{name:r,client_time:s,data:n}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),n=1e3/this.tick_rate,i=Math.ceil(this.tolerance/n),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/n):0,o=Math.max(i,s+1),a=this.finalized_tick()??0,c=Math.max(a,e-o,0),l=this.compute_state_at(c),f=this.compute_state_at(e);return this.smooth(l,f)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let n;for(const r of this.memos)r.tick<=e&&(!n||r.tick>n.tick)&&(n=r);const i=Qb(this.engine,e,this.cfg,n);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return ja(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var n,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:sy(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(n=this.client_api).debug_dump)==null?void 0:i.call(n))??null}}static name_gen(){return sm()}static nick_gen(){return ry()}on_event(e){if(e.$==="post"){let n=Ka(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(n=Math.min(n,this.time_to_tick(r.client_time)))}this.engine=Oc(this.engine,e,this.cfg),this.invalidate(n),this.report_desync()}else this.engine=Oc(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(n=>n.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=fy(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Bd(Ki(Ra(16)),Od));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const n=ly(this.chain);return{$:"Join",sign:ay(this.user,lm(this.room,n,e)),head:n,time:e}}remember(e,n){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:n}),this.memos.length>by&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};q(Ha,"game",Ha);let Jl=Ha;const ha=8,yy=Math.PI*2/ha,My=["N","NW","W","SW","S","SE","E","NE"];class Sy{constructor(e){q(this,"camera");q(this,"step",0);q(this,"yaw",0);q(this,"distance",27);q(this,"targetDistance",27);q(this,"pitch",Mu.degToRad(48));q(this,"focus",new J);this.camera=new Cn(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=Mu.clamp(this.targetDistance*e,12,60)}get facingName(){return My[(this.step%ha+ha)%ha]}basis(){const e=Math.sin(this.yaw),n=Math.cos(this.yaw);return{fx:-e,fz:-n,rx:n,rz:-e}}update(e,n){const i=1-Math.exp(-e*10);this.yaw+=(this.step*yy-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(n,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const Ut={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let zd=!1;function wy(){if(zd)return;zd=!0;const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("width","0"),t.setAttribute("height","0"),t.style.position="absolute",t.innerHTML=`
<defs>
  <filter id="ui-paint" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="4" xChannelSelector="R" yChannelSelector="G" result="wobbly"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="8" result="grain"/>
    <feColorMatrix in="grain" type="matrix"
      values="0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 0.8 -0.35" result="grainInk"/>
    <feComposite in="grainInk" in2="wobbly" operator="in" result="grainOnArt"/>
    <feMerge><feMergeNode in="wobbly"/><feMergeNode in="grainOnArt"/></feMerge>
  </filter>
  <radialGradient id="ui-wood" cx="45%" cy="38%" r="70%">
    <stop offset="0" stop-color="${Ut.woodLight}"/>
    <stop offset=".6" stop-color="${Ut.wood}"/>
    <stop offset="1" stop-color="${Ut.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${Ut.parchment}"/>
    <stop offset="1" stop-color="${Ut.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(t)}const Hd=[["N",0],["E",90],["S",180],["W",270]],Vd=42;class Ey{constructor(e){q(this,"rose");q(this,"letters",[]);q(this,"lastDeg",NaN);wy();const n=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${Ut.parchmentDark}" stroke="${Ut.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${Ut.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${Ut.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${Ut.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${n}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${Ut.red}" stroke="${Ut.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${Ut.bone}" stroke="${Ut.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${Ut.woodLight}" stroke="${Ut.ink}" stroke-width="2"/>
</g></svg>
${Hd.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const n=e*180/Math.PI;Math.abs(n-this.lastDeg)<.05||(this.lastDeg=n,this.rose.style.transform=`rotate(${n.toFixed(2)}deg)`,Hd.forEach(([,i],r)=>{const s=(i+n)*Math.PI/180,o=Math.sin(s)*Vd,a=-Math.cos(s)*Vd;this.letters[r].style.transform=`translate(-50%, -50%) translate(${o.toFixed(2)}cqw, ${a.toFixed(2)}cqw)`}))}}const Zo=480,Gd=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],Ws=8,Ql=[.28,.37,.76],Ty=[.07,.085,.16],Hc=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,Ql],[.94,Ql],[1,[.86,.74,.78]]],Ay=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],Ry=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function Vc(t,e){for(let n=1;n<t.length;n++){const[i,r]=t[n];if(e<=i){const[s,o]=t[n-1],a=(e-s)/(i-s||1),c=a*a*(3-2*a);return typeof o=="number"?o+(r-o)*c:o.map((l,f)=>l+(r[f]-l)*c)}}return t[t.length-1][1]}class Cy{constructor(e=.08){q(this,"time");q(this,"moonOverride",null);this.time=e*Zo}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/Zo-(this.fraction<.1?1:0))%Ws+Ws)%Ws}get moonLight(){return(1+Math.cos(this.moon/Ws*Math.PI*2))/2}get day(){return Math.floor(this.time/Zo)+1}get fraction(){return this.time/Zo%1}get phase(){const e=this.fraction;return Gd.find(n=>e>=n.from&&e<n.to)??Gd[0]}update(e){this.time+=e}apply(e,n,i,r){const s=this.fraction,o=this.moonLight,a=Ty.map((m,_)=>m+(Ql[_]-m)*o);Hc[5][1]=Hc[6][1]=a;const[c,l,f]=Vc(Hc,s);e.setRGB(c,l,f),n.value=Vc(Ay,s),i.setRGB(.1*c,.08*l,.06*f+.02);const u=Vc(Ry,s),p=Math.min(1,Math.max(0,(u-.25)/.35));r.value=Math.min(1,u+.3*(1-o)*p)}}`${Array.from({length:8},(t,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${Ut.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${Ut.ink}`;function Py(t,e){const n=(t/Ws+.5)%1,i=Math.cos(n*Math.PI*2),r=-1,s=[];for(let o=0;o<=24;o++){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}for(let o=24;o>=0;o--){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*i*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${Py(0,11)}${Ut.ink}`;class Iy{constructor(e){q(this,"down",new Set);q(this,"pressed",new Set);q(this,"wheel",0);q(this,"mouseX",-1);q(this,"mouseY",-1);q(this,"pageX",-1);q(this,"pageY",-1);q(this,"clicked",!1);q(this,"rightClicked",!1);addEventListener("keydown",n=>{this.down.has(n.code)||this.pressed.add(n.code),this.down.add(n.code)}),addEventListener("keyup",n=>this.down.delete(n.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),addEventListener("mousemove",n=>{this.pageX=n.clientX,this.pageY=n.clientY}),e.addEventListener("mousemove",n=>{this.mouseX=n.clientX,this.mouseY=n.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",n=>{n.button===0&&(this.clicked=!0),n.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",n=>n.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function Kf(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function pi(t,e,n){let i=t*374761393+e*668265263+n*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const Wd=t=>t*t*(3-2*t);function Ly(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=Wd(t-i),o=Wd(e-r),a=pi(i,r,n),c=pi(i+1,r,n),l=pi(i,r+1,n),f=pi(i+1,r+1,n);return a+(c-a)*s+(l-a)*o+(a-c-l+f)*s*o}function Gc(t,e,n,i=4){let r=0,s=1,o=0,a=1;for(let c=0;c<i;c++)r+=Ly(t*a,e*a,n+c*101)*s,o+=s,s*=.5,a*=2;return r/o}function zr(t,e,n,i,r,s,o=0){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,o,0,Math.PI*2),t.fill()}function is(t,e,n,i,r,s,o,a){t.save(),t.translate(e,n),t.rotate(s),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r,-i*.5,0,-i),t.quadraticCurveTo(-r,-i*.5,0,0),t.fill(),a&&(t.strokeStyle=a,t.lineWidth=1,t.beginPath(),t.moveTo(0,-i*.1),t.lineTo(0,-i*.8),t.stroke()),t.restore()}function Wc(t,e,n,i,r,s,o,a){const c=(e+i)/2+s,l=(n+r)/2;t.strokeStyle=a,t.lineWidth=o,t.lineCap="round",t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(c,l,i,r),t.stroke()}function Xd(t,e,n,i,r,s){const o=(t+n)/2+r,a=(e+i)/2,c=1-s;return[c*c*t+2*c*s*o+s*s*n,c*c*e+2*c*s*a+s*s*i]}function $d(t,e,n,i=!1){const r=Kf(11),s=e/2,o=n-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;is(t,s+l*12,o,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const a=7;for(let c=0;c<2;c++)for(let l=0;l<a;l++){if(l%2!==c)continue;const f=l/(a-1),u=-.75+f*1.5+(r()-.5)*.15,p=(82+r()*22-Math.abs(u)*12)*(i?.32:1),m=s+(f-.5)*14,_=o-6,y=s+Math.sin(u)*p,h=o-Math.cos(u)*p,d=(r()-.5)*18,R=c===0?"#6b4a2e":"#8a6238";if(Wc(t,m,_,y,h,d,c===0?7:6.5,R),i){t.fillStyle="#c9a26a",t.beginPath(),t.ellipse(y,h,3.2,2.2,u,0,Math.PI*2),t.fill(),r(),r(),r(),r();continue}const[C,A]=Xd(m,_,y,h,d,.55+r()*.15),x=u+(r()<.5?-.6:.6),S=16+r()*12;Wc(t,C,A,C+Math.sin(x)*S,A-Math.cos(x)*S,0,4.5,R),Wc(t,...Xd(m,_,y,h,d,.82),y,h,0,4,"#b48a58"),r()<.6&&is(t,y,h+5,15,6,u+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;is(t,s+l*10,o+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function qd(t,e,n,i=!1){const r=Kf(5),s=e/2,o=n-4,a=n*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[u,p,m]of l)for(let _=0;_<16;_++){const y=r()*Math.PI,h=.55+r()*.45,d=s-Math.cos(y)*c*h*m-(m<.7?8:0),R=o-16-Math.sin(y)*a*.6*h*m-(m<.7?14:0);zr(t,d,R,20*m+7,17*m+6,u);for(let C=0;C<3;C++)is(t,d+(r()-.5)*18,R+(r()-.5)*10,14,6,(r()-.5)*2.4,u,p)}for(let u=0;u<13;u++){const p=.15+u/12*(Math.PI-.3),m=s-Math.cos(p)*c*.95,_=o-16-Math.sin(p)*a*.58;is(t,m,_,20,8,-Math.cos(p)*1.2+(r()-.5)*.5,u%3?"#3a6a2c":"#4f8a38","#24461f")}for(let u=0;u<7;u++)is(t,s-26+r()*30,o-a*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[u,p]of[[-30,-40],[18,-66],[4,-30]])zr(t,s+u,o+p,3.6,3.6,"#6d8a3a"),zr(t,s+u-.8,o+p-.8,2.4,2.4,"#94b052");return}const f=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[u,p]of f)for(const[m,_]of[[0,0],[7,3],[2,8]]){const y=s+u+m,h=o+p+_;zr(t,y,h,5.5,5.5,"#8e1f35"),zr(t,y-.8,h-.8,4.2,4.2,"#c23552"),zr(t,y-2,h-2.2,1.5,1.3,"#f3a0ae")}}const Za=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],Yd="christmas_tree",Xc=t=>t?`${Yd}_${t}`:Yd,$c=t=>t?`pine_xmas_${t}`:"pine",fm=Array.from({length:1<<Za.length},(t,e)=>e),Ca=4,Pa=8,Dy=["plain","dots","stripes"],um={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},Ja=Object.keys(um),jd=(t,e)=>`wrap_${t}_${e}`,Kd=(t,e)=>`gift_${t}_${e}`,Zf=["plain","cross","slime","star"],Uy=Ja,Ny=t=>um[t],rs=(t,e)=>`banner_${t}_${e}`,tt=40,dn=[{id:"twig",name:"Twig",icon:"item_twig",stack:tt},{id:"berries",name:"Berries",icon:"item_berries",stack:tt},{id:"stone",name:"Stone",icon:"item_stone",stack:tt},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:tt},{id:"reed",name:"Reed",icon:"item_reed",stack:tt},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:tt},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:tt},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:tt},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:tt},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:tt},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:tt},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:tt},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:tt},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:tt},{id:"plank",name:"Plank",icon:"item_plank",stack:tt},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:tt},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:tt},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:tt},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:tt},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:tt},{id:"leather",name:"Leather",icon:"item_leather",stack:tt},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:tt},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:tt},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[t,e,n,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,o]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,f)=>dn.push({id:`${t}_${r}${l}`,name:c[f],icon:f===3?`item_${t}_${r}_m`:`item_${t}_${r}`,stack:1,acts:o,tier:n,speed:i-.05*f,master:f===3||void 0}))}for(const[t,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])dn.push({id:t,name:e,icon:t,stack:tt,places:t});dn.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const t of Zf)for(const e of Ja)dn.push({id:rs(t,e),name:"Banner",icon:rs(t,e),stack:tt,places:rs(t,e)});dn.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:tt,floor:1});dn.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:tt,floor:2});dn.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:tt,roof:1});dn.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:tt,roof:2});for(const[t,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])dn.push({id:t,name:e,icon:t==="christmas_tree"?"christmas_tree":t,stack:tt,places:t});for(const t of Za)dn.push({id:t.item,name:t.name,icon:"item_"+t.item,stack:tt});dn.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:tt,places:"gift_box"});for(const t of Dy)for(const e of Ja)dn.push({id:jd(t,e),name:"Wrapping paper",icon:"item_"+jd(t,e),stack:tt}),dn.push({id:Kd(t,e),name:"Present",icon:Kd(t,e),stack:1});const dm=Object.fromEntries(dn.map(t=>[t.id,t])),Gn=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const t of Zf)for(const e of Ja)Gn.push({id:rs(t,e),name:"Banner",sprite:rs(t,e),width:1.1,radius:.15,shadow:.2});Gn.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const t of fm)Gn.push({id:Xc(t),name:"Christmas tree",sprite:Xc(t),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:t&Pa?4.5:t&Ca?3.5:void 0,holds:Za.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Pa|Ca)?`${Xc(t)}_glow`:void 0,decor:{kind:"tree",mask:t}});const ky=Gn.find(t=>t.id==="pine");for(const t of fm.slice(1))Gn.push({...ky,id:$c(t),sprite:$c(t),light:t&Pa?4.5:t&Ca?3.5:void 0,holds:Za.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Pa|Ca)?`${$c(t)}_glow`:void 0,decor:{kind:"pine",mask:t}});Gn.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});Gn.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});Gn.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const t of Object.values(dm))Gn.push({id:Oy(t.id),name:t.name,sprite:t.icon,width:.55,radius:0,shadow:.22,drop:t.id});for(const t of Object.values(dm))t.bag&&t.iconFull&&Gn.push({id:Fy(t.id),name:t.name,sprite:t.iconFull,width:.75,radius:0,shadow:.3,bagFull:t.id});function Fy(t){return`full_${t}`}function Oy(t){return`drop_${t}`}const ef=Object.fromEntries(Gn.map(t=>[t.id,t]));var Nt=(t=>(t[t.Water=0]="Water",t[t.Sand=1]="Sand",t[t.Grass=2]="Grass",t[t.Forest=3]="Forest",t[t.Rocky=4]="Rocky",t[t.MineFloor=5]="MineFloor",t[t.MineRock=6]="MineRock",t))(Nt||{}),vn=(t=>(t[t.None=0]="None",t[t.Wood=1]="Wood",t[t.Cobble=2]="Cobble",t))(vn||{});function By(t,e,n,i){const r=n-(t+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class zy{constructor(e,n){q(this,"ground");q(this,"objects");q(this,"floor");q(this,"roof");q(this,"mineFloor");this.size=e,this.seed=n,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,n){return e>=0&&n>=0&&e<this.size&&n<this.size}groundAt(e,n){return this.inBounds(e,n)?this.ground[n*this.size+e]:0}walkable(e,n){if(!this.inBounds(e,n))return!1;const i=this.ground[n*this.size+e];return i!==0&&i!==6}objectAt(e,n){return this.inBounds(e,n)?this.objects[n*this.size+e]:null}place(e,n,i,r=Math.random){const s=ef[e];if(!s)throw new Error(`unknown object: ${e}`);const o=s.radius>0?.2:.35,a={def:s,tx:n,tz:i,x:n+.5+(r()-.5)*o,z:i+.5+(r()-.5)*o,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+n]=a,a}replace(e,n){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(n===null)return this.objects[i]=null,null;const r=ef[n];if(!r)throw new Error(`unknown object: ${n}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,n,i,r){if(i<=0)return null;const s=2,o=Math.floor(e),a=Math.floor(n);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const f=this.objectAt(o+l,a+c);if(!f||f===r||!f.def.spacing)continue;const u=Math.max(i,f.def.spacing);if((f.x-e)**2+(f.z-n)**2<u*u)return f}return null}nearestTile(e,n,i,r){const s=Math.floor(e),o=Math.floor(n);let a=null,c=1/0;for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){const u=s+f,p=o+l,m=(u+.5-e)**2+(p+.5-n)**2;m<c&&r(u,p)&&(c=m,a=[u,p])}return a}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function Hy(t,e){const n=new zy(t,e),i=Kf(e),r=t/2;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-r,c=s-r,l=Math.hypot(a,c)/r,f=Gc(o/28,s/28,e)-Math.max(0,l-.72)*2.2,u=Gc(o/22,s/22,e+77),p=Gc(o/18,s/18,e+155)+l*.35;let m;f<.3?m=0:f<.34?m=1:p>.78&&l>.18?m=4:u>.55&&l>.1?m=3:m=2,l<.05&&(m=2),n.ground[s*t+o]=m}for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=n.ground[s*t+o],c=Math.hypot(o-r,s-r)/r;if(c<.03)continue;const l=pi(o,s,e+999);let f=null;switch(a){case 2:l<.02?f="tree":l<.04?f="twig_bush":l<.05?f="berry_bush":l<.06?f="stones":l<.11?f="grass":l<.14&&(f="flowers");break;case 3:l<.16?f="tree":l<.26?f="pine":l<.3?f="twig_bush":l<.32?f="berry_bush":l<.36&&(f="grass");break;case 4:l<.008?f="crag":l<.07?f="boulder":l<.1?f="stones":l<.125&&(f=Vy(c));break;case 1:l<.05?f="reeds":l<.07&&(f="stones");break}if(!f)continue;const u=ef[f].spacing??0;u>0&&n.crowded(o+.5,s+.5,u)||n.place(f,o,s,i)}return Gy(n),n}function Vy(t){return t<.4?"vein_copper":t<.6?"vein_iron":t<.75?"vein_gold":"vein_crystal"}function Gy(t,e){const n=t.size/2;let i=null,r=1/0;for(let s=2;s<t.size-2;s++)for(let o=2;o<t.size-2;o++){let a;if(t.groundAt(o,s)!==4||(a=Math.hypot(o-n,s-n),a<18)||a>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let f=-2;f<=2;f++){const u=t.objectAt(o+f,s+l);(!t.walkable(o+f,s+l)||u&&(u.def.drop||u.def.station||u.def.chest||u.def.burns||u.kit||u.contents))&&(c=!1)}c&&([i,r]=[[o,s],a])}return i?Wy(t,"mine_entrance",i[0],i[1]):null}function Wy(t,e,n,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)t.inBounds(n+s,i+r)&&(t.objects[(i+r)*t.size+n+s]=null);return t.place(e,n,i,()=>.5)}const Tn=128;function tf(t,e,n=Tn){const i=n/Tn;if(t.save(),t.scale(i,i),t.beginPath(),t.rect(0,0,Tn,Tn),t.clip(),e===vn.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const o=s*43;t.fillStyle=r[s],t.fillRect(0,o,Tn,43),t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,o+3,Tn,6),t.strokeStyle="rgba(70,45,25,0.35)",t.lineWidth=1.5;for(const c of[14,26,34])t.beginPath(),t.moveTo(0,o+c),t.bezierCurveTo(40,o+c-3,80,o+c+3,Tn,o+c),t.stroke();t.fillStyle="#4a3220",t.fillRect(0,o,Tn,3);const a=[40,96,12][s];t.fillRect(a,o,3,43),t.fillStyle="#3a281a";for(const c of[a-7,a+9])t.beginPath(),t.arc(c,o+12,2.2,0,Math.PI*2),t.arc(c,o+32,2.2,0,Math.PI*2),t.fill()}}else{t.fillStyle="#6b6459",t.fillRect(0,0,Tn,Tn);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,o,a,c,l]of r)t.fillStyle="#4f4941",t.beginPath(),t.ellipse(s,o+2,a,c,0,0,Math.PI*2),t.fill(),t.fillStyle=l,t.beginPath(),t.ellipse(s,o,a-2,c-2,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,250,235,0.18)",t.beginPath(),t.ellipse(s-a*.25,o-c*.3,a*.45,c*.35,0,0,Math.PI*2),t.fill();t.fillStyle="rgba(28, 24, 20, 0.16)",t.fillRect(0,0,Tn,Tn)}t.restore()}const Xr="#2b2118",pa=5,Xs={axe:"#c4473a",pickaxe:"#3f7fc4"};function ve(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function fe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function le(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function dt(t,e,n,i,r,s,o,a){const c=e-i/2,l=e+i/2,f=n-r;fe(t,[c,n,c+i*.06,n-r*.55,c+i*.3,f,l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n],s),fe(t,[c+i*.3,f,l-i*.25,f+r*.05,e+i*.05,n-r*.5,c+i*.18,n-r*.55],o),fe(t,[l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n,e+i*.1,n,e+i*.05,n-r*.5],a)}function Js(t,e,n,i){for(const[r,s]of e)fe(t,[r,s-9,r+7,s,r,s+8,r-7,s],n),fe(t,[r,s-9,r+7,s,r,s-1],i)}const Ns={peak:[92,52],foot:[112,228]};function Zd(t,e,n,i){const r=e/2,s=n-2,o=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];fe(t,o,"#7d766b"),fe(t,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),fe(t,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),le(t,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),le(t,[r+18,s-140,r+30,s-112],"#4b463f",3),le(t,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const a of[-72,-58,64,76])fe(t,[r+a-5,s,r+a,s-14,r+a+5,s],"#7d8f3e");if(dt(t,Ns.peak[0],Ns.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[a,c]=Ns.foot,l=68,f=46;t.save(),t.translate(a,c),t.scale(1.1,1.12),t.translate(-a,-c),dt(t,a,c,l,f,"#2a2420","#2a2420","#2a2420"),t.restore(),dt(t,a,c,l,f,"#9a9386","#b8b1a4","#787166")}else dt(t,Ns.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),dt(t,Ns.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function Jd(t,e){t.save(),t.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),t.restore()}function ks(t,e,n,i,r){const s=(o,a)=>{t.fillStyle=a,t.beginPath(),t.moveTo(e-i*o,n),t.bezierCurveTo(e-i*o*1.1,n-r*o*.5,e-i*o*.2,n-r*o*.6,e,n-r*o),t.bezierCurveTo(e+i*o*.3,n-r*o*.55,e+i*o*1.1,n-r*o*.45,e+i*o,n),t.quadraticCurveTo(e,n+r*.12*o,e-i*o,n),t.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function qc(t,e,n,i){const r=e/2,s=n-18;ve(t,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,f]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])dt(t,r+l,s+f,24,16,"#8d867a","#aea79a","#6e685f");const o=i?"#7f5a38":"#3b302a",a=i?"#c79a62":"#5a4a40";le(t,[r-34,s+2,r+22,s-18],o,12),le(t,[r+34,s+2,r-22,s-18],o,12),ve(t,r-34,s+2,6,6,a),ve(t,r+34,s+2,6,6,a);const c=i?"#f08a2e":"#d9772f";for(const[l,f]of[[-10,-4],[6,-8],[14,0],[-2,2]])ve(t,r+l,s+f,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,f]of[[-6,-2],[8,-4]])ve(t,r+l,s+f,2.5,1.5,"#ffe08a");for(const[l,f]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])dt(t,r+l,s+f,26,17,"#8d867a","#aea79a","#6e685f")}function Xy(t,e,n){const i=e/2,r=n-2;fe(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),fe(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),fe(t,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),fe(t,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),le(t,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),le(t,[i+70,r-160,i+84,r-126],"#4b463f",3),le(t,[i+12,r-160,i+26,r-140],"#5b554d",3),t.fillStyle="#16110e",t.beginPath(),t.moveTo(i-46,r),t.lineTo(i-46,r-58),t.quadraticCurveTo(i-44,r-104,i,r-106),t.quadraticCurveTo(i+44,r-104,i+46,r-58),t.lineTo(i+46,r),t.closePath(),t.fill(),ve(t,i,r-4,34,8,"#2a211b");const s="#8a6440",o="#b48756";fe(t,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),fe(t,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),le(t,[i-47,r-4,i-47,r-76],o,2),le(t,[i+43,r-4,i+43,r-76],o,2),fe(t,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),le(t,[i-54,r-86,i+54,r-89],o,2),dt(t,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),dt(t,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const a of[-112,-96,96,114])fe(t,[i+a-5,r,i+a,r-14,i+a+5,r],"#7d8f3e")}function hm(t,e,n){const i=n-2;fe(t,[4,i,8,i-n*.5,22,i-n*.82,46,n*.04,78,2,100,n*.14,114,i-n*.55,e-2,i],"#4b453e"),fe(t,[8,i-n*.5,22,i-n*.82,46,n*.04,54,i-n*.45,40,i-20,14,i-10],"#625b52"),fe(t,[78,2,100,n*.14,114,i-n*.55,e-2,i,86,i,80,i-n*.5],"#383430"),le(t,[44,n*.3,54,n*.46,48,n*.6],"#3a352f",3),le(t,[88,n*.22,96,n*.4],"#2e2a26",3),dt(t,e*.26,i,e*.44,n*.3,"#5a534a","#726a5f","#423d36"),dt(t,e*.74,i,e*.42,n*.26,"#544d45","#6c645a","#3e3933")}function Yc(t,e){return(n,i,r)=>{hm(n,i,r),Js(n,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],t,e)}}const $i="#9a6f43",ss="#c49562",Vi="#6e4b2c";function Qd(t,e,n){const i=n-4;for(const r of[i-46,i-22])fe(t,[4,r,e-4,r-2,e-4,r+9,4,r+11],$i),le(t,[8,r+3,e-8,r+1],ss,2);for(const r of[14,e-14])fe(t,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],Vi),le(t,[r-3,i-2,r-3,18],$i,3)}function eh(t,e,n,i){const r=n-4;for(const s of[8,e-8])fe(t,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],Vi),le(t,[s-3,r-2,s-3,12],$i,3);if(i)fe(t,[16,r-6,30,r-2,30,24,16,20],$i),le(t,[20,r-8,20,24],ss,2);else{fe(t,[16,r-6,e-16,r-6,e-16,22,16,22],$i);for(let s=30;s<e-18;s+=16)le(t,[s,r-8,s,24],Vi,2);le(t,[18,26,e-18,r-10],Vi,5),le(t,[18,30,e-18,30],ss,2),ve(t,e-24,n*.55,3,3,"#3a2a1c")}}function $y(t,e,n){const i=n-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,o]of r)for(const a of o){const c=Math.max(2,a+2),l=Math.min(e-2,a+34);l-c<8||dt(t,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}fe(t,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),le(t,[4,i-76,e-4,i-78],"#bdb6a8",3)}function Ue(t,e){gs[t]||(gs[t]=e)}const gs={tree:{w:160,h:220,draw(t,e,n){fe(t,[e/2-14,n,e/2-9,n-90,e/2+9,n-90,e/2+15,n],"#6b4a2e"),le(t,[e/2+3,n-8,e/2+4,n-80],"#7f5a38",4),ve(t,e/2,n-125,62,52,"#3f6b2f"),ve(t,e/2-34,n-105,38,32,"#3a632b"),ve(t,e/2+36,n-108,38,32,"#365c28"),ve(t,e/2-8,n-158,44,38,"#4d7d36"),ve(t,e/2-22,n-150,20,14,"#6a9a47"),ve(t,e/2+18,n-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(t,e,n){fe(t,[e/2-10,n,e/2-7,n-50,e/2+7,n-50,e/2+10,n],"#5e3f26");const i=[[n-40,58,60,"#2c5232"],[n-85,48,55,"#33603a"],[n-125,38,50,"#3a6c41"],[n-160,26,45,"#447a4a"]];for(const[r,s,o,a]of i)fe(t,[e/2-s,r,e/2,r-o,e/2+s,r],a)}},boulder:{w:150,h:110,draw(t,e,n){dt(t,e/2,n-2,e-14,n-14,"#8a8378","#a49d91","#6c665d"),le(t,[e*.45,n*.35,e*.52,n*.55,e*.48,n*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(t,e,n)=>Zd(t,e,n,!0)},crag_empty:{w:170,h:230,draw:(t,e,n)=>Zd(t,e,n,!1)},crag_stone:{w:60,h:42,draw(t,e,n){dt(t,e/2,n-2,e-6,n-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(t,e,n){dt(t,e*.32,n-2,34,22,"#8d867a","#a8a194","#6e685f"),dt(t,e*.68,n-2,28,17,"#857e72","#a19a8d","#68625a"),dt(t,e*.52,n-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:$d},twig_bush_empty:{w:160,h:125,draw:(t,e,n)=>$d(t,e,n,!0)},berry_bush:{w:150,h:140,draw:qd},berry_bush_empty:{w:150,h:140,draw:(t,e,n)=>qd(t,e,n,!0)},stones_bare:{w:60,h:24,draw(t,e,n){dt(t,e*.35,n-2,14,9,"#8d867a","#a8a194","#6e685f"),dt(t,e*.66,n-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(t,e,n){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])fe(t,[e/2+i-4,n-2,e/2+i*1.2,n-16,e/2+i+4,n-2],r)}},reeds_cut:{w:90,h:100,draw(t,e,n){for(const i of[-12,-4,4,12])le(t,[e/2+i,n-2,e/2+i*1.15,n-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(t,e,n){ve(t,e/2,n-4,16,5,"#6b4a2e"),le(t,[e/2,n-4,e/2+2,n-44],"#7f5a38",4),ve(t,e/2-12,n-34,11,7,"#4d7d36"),ve(t,e/2+13,n-42,11,7,"#3f6b2f"),ve(t,e/2+2,n-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(t,e,n){ve(t,e/2,n-4,14,5,"#6b4a2e"),le(t,[e/2,n-4,e/2,n-20],"#5e3f26",3),fe(t,[e/2-14,n-14,e/2,n-40,e/2+14,n-14],"#33603a"),fe(t,[e/2-10,n-26,e/2,n-50,e/2+10,n-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(t,e,n){ve(t,e-50,n-30,42,26,"#3a632b"),ve(t,e-30,n-40,26,20,"#4d7d36"),ve(t,e-64,n-44,22,16,"#365c28"),fe(t,[22,n-34,e-70,n-40,e-70,n-12,22,n-8],"#6b4a2e"),le(t,[30,n-26,e-80,n-30],"#7f5a38",4),le(t,[40,n-16,e-90,n-20],"#5a3d25",3),ve(t,22,n-21,10,14,"#c9a26a"),ve(t,22,n-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(t,e,n){fe(t,[e/2-28,n-2,e/2-22,n-38,e/2+22,n-38,e/2+28,n-2],"#6b4a2e"),le(t,[e/2-34,n-2,e/2-24,n-10],"#5e3f26",6),le(t,[e/2+34,n-2,e/2+24,n-10],"#5e3f26",6),ve(t,e/2,n-38,22,8,"#c9a26a"),t.strokeStyle="#a07a48",t.lineWidth=2,t.beginPath(),t.ellipse(e/2,n-38,12,4,0,0,Math.PI*2),t.stroke()}},workbench:{w:170,h:120,draw(t,e,n){for(const i of[22,e-34])fe(t,[i,n-2,i+4,n-62,i+16,n-62,i+12,n-2],"#5e3f26");le(t,[30,n-26,e-26,n-26],"#6b4a2e",6),fe(t,[8,n-60,e-8,n-60,e-12,n-78,12,n-78],"#8a6340"),fe(t,[8,n-60,e-8,n-60,e-8,n-52,8,n-52],"#6b4a2e"),le(t,[20,n-70,e-60,n-70],"#a07a50",3),dt(t,e-46,n-78,40,26,"#8d867a","#a8a194","#6e685f"),le(t,[36,n-82,70,n-96],"#6b4a2e",5),fe(t,[64,n-104,82,n-96,76,n-86,58,n-94],"#7f5a38"),fe(t,[88,n-80,122,n-84,120,n-90,92,n-88],"#b7b2a8"),le(t,[92,n-80,120,n-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(t,e,n){for(const i of[20,e-36])fe(t,[i,n-2,i+4,n-70,i+18,n-70,i+14,n-2],"#6b4a2e"),le(t,[i+1,n-40,i+17,n-46],"#c9a865",4),le(t,[i+1,n-34,i+17,n-40],"#c9a865",4);fe(t,[24,n-18,e-24,n-18,e-24,n-12,24,n-12],"#7f5a38"),fe(t,[6,n-68,e-6,n-68,e-10,n-88,10,n-88],"#b08455"),fe(t,[6,n-68,e-6,n-68,e-6,n-58,6,n-58],"#7f5a38");for(const i of[e/3,2*e/3])le(t,[i,n-88,i-2,n-68],"#7f5a38",2);fe(t,[30,n-88,36,n-132,44,n-132,40,n-88],"#6b4a2e"),fe(t,[e-40,n-88,e-44,n-132,e-36,n-132,e-30,n-88],"#6b4a2e"),le(t,[34,n-124,e-38,n-124],"#6b4a2e",6),le(t,[70,n-124,66,n-98],"#8a6238",4),fe(t,[56,n-104,76,n-102,72,n-94,58,n-96],"#8d867a"),le(t,[110,n-124,112,n-100],"#8a6238",4),fe(t,[100,n-100,112,n-108,124,n-100,112,n-104],"#8d867a"),dt(t,52,n-88,34,22,"#8d867a","#a8a194","#6e685f"),t.strokeStyle="#a9874c",t.lineWidth=6,t.beginPath(),t.ellipse(e-64,n-94,16,8,0,0,Math.PI*2),t.stroke()}},tool_maker:{w:180,h:140,draw(t,e,n){fe(t,[24,n-4,30,n-48,82,n-48,88,n-4],"#6b4a2e"),ve(t,56,n-48,28,8,"#c9a26a"),fe(t,[28,n-54,86,n-54,92,n-72,74,n-80,34,n-78,22,n-68],"#8d867a"),fe(t,[74,n-80,92,n-72,86,n-66],"#aea79a"),fe(t,[40,n-82,52,n-92,66,n-92,74,n-86,60,n-88,48,n-86],"#6e685f"),fe(t,[112,n-4,118,n-60,124,n-60,120,n-4],"#6b4a2e"),fe(t,[e-18,n-4,e-24,n-60,e-30,n-60,e-26,n-4],"#6b4a2e"),ve(t,(e+94)/2+2,n-70,26,26,"#a8a194"),ve(t,(e+94)/2+2,n-70,9,9,"#6e685f"),le(t,[(e+94)/2+2,n-70,(e+94)/2+30,n-92],"#6b4a2e",4),fe(t,[86,n-4,90,n-30,112,n-30,108,n-4],"#7f5a38"),ve(t,101,n-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(t){t.fillStyle="#8a6340",t.beginPath();for(let e=0;e<16;e++){const n=e/16*Math.PI*2,i=e%2?15:20;t.lineTo(44+Math.cos(n)*i,22+Math.sin(n)*i)}t.closePath(),t.fill(),ve(t,44,22,6,6,"#5e3f26"),fe(t,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),fe(t,[16,40,38,40,46,54,8,54],"#5ec27a"),ve(t,22,46,3,3,"#9be3ae"),ve(t,30,34,2.5,2.5,"#9be3ae"),le(t,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(t){fe(t,[10,50,28,10,54,40,40,56],"#8d867a"),fe(t,[28,10,54,40,34,36],"#aea79a"),fe(t,[10,50,28,10,34,36,40,56],"#7a7368"),le(t,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(t){le(t,[18,60,40,14],"#6b4a2e",7),le(t,[20,56,38,18],"#8a6238",3),fe(t,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),fe(t,[40,6,58,12,60,18,46,12],"#aea79a"),le(t,[32,16,42,20],Xs.pickaxe,5),le(t,[30,22,40,26],Xs.pickaxe,4)}},item_rope:{w:64,h:64,draw(t){for(const[e,n,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])t.strokeStyle=i,t.lineWidth=7,t.beginPath(),t.ellipse(32,34,e,n,0,0,Math.PI*2),t.stroke();for(let e=0;e<10;e++){const n=e/10*Math.PI*2;le(t,[32+Math.cos(n)*19,34+Math.sin(n)*14,32+Math.cos(n+.25)*25,34+Math.sin(n+.25)*19],"#c9a865",2)}le(t,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(t){fe(t,[6,40,46,16,58,24,18,48],"#b08455"),fe(t,[6,40,18,48,18,54,6,46],"#7f5a38"),fe(t,[18,48,58,24,58,30,18,54],"#8f6740"),le(t,[14,40,46,21],"#c99b66",2),le(t,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:t=>An(t,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:t=>An(t,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:t=>An(t,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:t=>An(t,"pickaxe",!0)},item_torch:{w:64,h:64,draw(t){le(t,[18,60,38,22],"#6b4a2e",7),le(t,[20,56,36,25],"#8a6238",3),fe(t,[32,30,44,22,42,14,30,20],"#b8a05a"),ks(t,40,18,13,22)}},fire_flame:{w:120,h:78,draw(t,e,n){const i=n-6;ks(t,e/2-28,i,18,36),ks(t,e/2+28,i,18,40),ks(t,e/2-10,i,22,52),ks(t,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(t,e,n){ve(t,e/2,n/2,5,5,"#ffb347"),ve(t,e/2,n/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(t,e,n)=>qc(t,e,n,1)},campfire_low:{w:150,h:80,draw:(t,e,n)=>qc(t,e,n,.5)},campfire_out:{w:150,h:80,draw:(t,e,n)=>qc(t,e,n,0)},item_hammer:{w:64,h:64,draw(t){le(t,[14,58,40,20],"#6b4a2e",7),le(t,[16,54,38,22],"#8a6238",3),fe(t,[24,14,46,2,60,22,38,36],"#8d867a"),fe(t,[46,2,60,22,54,24,42,8],"#6e685f"),fe(t,[24,14,46,2,42,8,28,18],"#aea79a"),le(t,[34,18,46,28],"#b48a58",5),le(t,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(t){le(t,[44,8,26,40],"#6b4a2e",7),le(t,[42,11,28,36],"#8a6238",3),le(t,[37,4,52,12],"#6b4a2e",6),fe(t,[20,34,34,42,26,60,8,54],"#8d867a"),fe(t,[20,34,34,42,30,46,18,39],"#aea79a"),le(t,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(t){le(t,[24,52,20,60],"#8a6238",2),le(t,[34,54,36,62],"#8a6238",2),le(t,[42,52,48,59],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])fe(t,[32+e-4,46,32+n,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(t){le(t,[24,52,20,60],"#8a6238",2),le(t,[40,53,44,61],"#8a6238",2),ve(t,32,48,20,9,"#6b4a2e"),ve(t,30,46,14,5,"#7f5a38");for(const[e,n,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])le(t,[32+e,46,32+e,n],"#5b7a33",3),ve(t,32+e,n,7,7,i),ve(t,32+e,n,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(t){le(t,[16,58,42,12],"#6b4a2e",7),le(t,[18,54,40,16],"#8a6238",3),fe(t,[30,8,52,4,58,26,40,30],"#8d867a"),fe(t,[52,4,58,26,50,22],"#aea79a"),le(t,[34,22,46,16],Xs.axe,5),le(t,[36,28,48,22],Xs.axe,4)}},item_log:{w:64,h:64,draw(t){fe(t,[8,26,46,14,54,40,16,52],"#6b4a2e"),le(t,[14,34,48,24],"#7f5a38",3),ve(t,50,27,9,13,"#c9a26a"),ve(t,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(t){le(t,[32,60,32,24],"#7f5a38",4),le(t,[32,60,24,56],"#6b4a2e",3),le(t,[32,60,40,57],"#6b4a2e",3),ve(t,21,28,11,7,"#4d7d36"),ve(t,43,22,11,7,"#3f6b2f"),ve(t,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(t){t.strokeStyle="#a99a4e",t.lineWidth=6,t.beginPath(),t.ellipse(32,34,20,16,0,0,Math.PI*2),t.stroke(),t.strokeStyle="#c4b366",t.lineWidth=3,t.beginPath(),t.ellipse(32,34,13,10,0,0,Math.PI*2),t.stroke(),le(t,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(t,e,n)=>Jd(t,()=>gs.item_fiber_bag.draw(t,e,n))},item_leather_bag_full:{w:64,h:64,draw:(t,e,n)=>Jd(t,()=>gs.item_fiber_bag_full.draw(t,e,n))},chest:{w:130,h:110,draw(t,e,n){const r=e-10,s=n-4,o=44;fe(t,[10,o,r,o,r-2,s,12,s],"#9b6b3f");for(const a of[o+18,o+38])le(t,[12,a,r-2,a],"#7f5532",3);t.fillStyle="#b07a48",t.beginPath(),t.moveTo(8,o+4),t.bezierCurveTo(10,6,r,6,r+2,o+4),t.closePath(),t.fill(),le(t,[14,o-10,r-4,o-10],"#c9935e",3),fe(t,[8,o,r+2,o,r+2,o+7,8,o+7],"#7f5532");for(const a of[28,r-24])fe(t,[a,o-26,a+7,o-27,a+7,s,a,s],"#5d6878"),ve(t,a+3.5,o+20,2,2,"#a9b6c6"),ve(t,a+3.5,o+44,2,2,"#a9b6c6");fe(t,[e/2-9,o-4,e/2+9,o-4,e/2+9,o+16,e/2-9,o+16],"#d8b237"),ve(t,e/2,o+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.moveTo(14,40),t.bezierCurveTo(10,22,30,18,34,34),t.stroke(),fe(t,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)le(t,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)le(t,[e,40,e-1,57],"#c4b366",2);fe(t,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.arc(32,22,15,Math.PI,Math.PI*2),t.stroke(),le(t,[24,26,18,8],"#6b4a2e",5),ve(t,40,20,7,7,"#c23552"),ve(t,31,19,6,5,"#8a8f96"),ve(t,32,44,25,18,"#a99a4e");for(const e of[38,45,52])le(t,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)le(t,[e,28,e+(e-32)*.15,60],"#c4b366",2);fe(t,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(t){ve(t,32,36,16,22,"#6b4a2e");for(const[e,n]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-n;i<=n;i+=8)ve(t,32+i,e,4.5,3.5,"#8a6238");le(t,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(t){le(t,[10,54,34,30,54,10],"#6b4a2e",7),le(t,[30,34,22,14],"#6b4a2e",5),le(t,[44,20,54,10],"#b48a58",5),le(t,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(t){le(t,[32,8,30,20],"#5b7a33",3);for(const[e,n]of[[22,34],[40,32],[30,48],[44,48],[18,50]])ve(t,e,n,10,10,"#8e1f35"),ve(t,e-1.5,n-1.5,7.5,7.5,"#c23552"),ve(t,e-4,n-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(t){dt(t,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(t){for(const[e,n,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])fe(t,[e-4,58,n,6,e+4,58],i);le(t,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(t){for(const[e,n]of[[26,16],[32,32],[38,48]])le(t,[e,60,n,14],"#8a8a4a",5),ve(t,n,14,5,11,"#6b4a2e");le(t,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(t,e,n){for(const[i,r,s,o]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])fe(t,[e/2+i-5,n-2,e/2+r,s+6,e/2+i+5,n-2],o)}},flowers:{w:70,h:50,draw(t,e,n){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])le(t,[e/2+i,n-2,e/2+i,r],"#5b7a33",3),ve(t,e/2+i,r,7,7,s),ve(t,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(t,e,n){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])le(t,[e/2+i,n-2,e/2+r,s+10],"#8a8a4a",4),ve(t,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:Hr("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:Hr("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Js(t,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Js(t,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Js(t,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(t){fe(t,[10,40,22,26,56,26,54,40],"#c3cad2"),fe(t,[10,40,54,40,52,52,12,52],"#8a929c"),fe(t,[54,40,56,26,58,38,52,52],"#5b626b"),le(t,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:t=>An(t,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:t=>An(t,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:t=>An(t,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:t=>An(t,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(t){fe(t,[10,40,22,26,56,26,54,40],"#e7a066"),fe(t,[10,40,54,40,52,52,12,52],"#c47a3f"),fe(t,[54,40,56,26,58,38,52,52],"#9b5a2c"),le(t,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:t=>An(t,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:t=>An(t,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:t=>An(t,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:t=>An(t,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(t,e,n){const i=e/2,r=n-4;for(const[s,o]of[[-46,0],[-16,2],[16,2],[46,0]])dt(t,i+s,r+o,34,22,"#8d867a","#aea79a","#6e685f");fe(t,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),fe(t,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),t.fillStyle="#b97c55",t.beginPath(),t.moveTo(i-58,r-16),t.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),t.closePath(),t.fill(),ve(t,i-22,r-64,16,9,"#d39a70"),t.fillStyle="#3b241a",t.beginPath(),t.moveTo(i-22,r-18),t.quadraticCurveTo(i,r-62,i+22,r-18),t.closePath(),t.fill(),t.fillStyle="#f08a2e",t.beginPath(),t.moveTo(i-16,r-18),t.quadraticCurveTo(i,r-48,i+16,r-18),t.closePath(),t.fill(),ve(t,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:Xy},mine_wall:{w:120,h:170,draw:hm},wall_copper:{w:120,h:170,draw:Yc("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:Yc("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:Yc("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(t,e,n){ve(t,e/2,n-22,58,20,"#5a534a"),ve(t,e/2,n-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])dt(t,e/2+i,n-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");le(t,[e/2-12,n-26,e/2-8,6],"#8a6440",5),le(t,[e/2+12,n-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])le(t,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(t,e,n){ve(t,e/2,n-6,30,8,"#3a342e"),le(t,[e/2-16,n-6,e/2-12,4],"#8a6440",6),le(t,[e/2+16,n-6,e/2+20,4],"#8a6440",6);for(let i=n-22;i>10;i-=22)le(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(t,e,n){ve(t,e/2,n-10,50,13,"#d9c98f"),ve(t,e/2,n-10,34,8,"#efe3b0"),le(t,[e/2-16,n-8,e/2-12,4],"#8a6440",6),le(t,[e/2+16,n-8,e/2+20,4],"#8a6440",6);for(let i=n-24;i>10;i-=22)le(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:Qd},fence_gate:{w:116,h:96,draw:(t,e,n)=>eh(t,e,n,!1)},fence_gate_open:{w:116,h:96,draw:(t,e,n)=>eh(t,e,n,!0)},stone_wall:{w:120,h:112,draw:$y},lantern:{w:60,h:160,draw(t,e,n){const i=e/2;fe(t,[i-5,n-4,i-5,50,i+5,50,i+5,n-4],Vi),ve(t,i,n-6,14,5,"#6e685f"),le(t,[i,50,i,40],"#3a3530",3),fe(t,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),fe(t,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),ve(t,i,38,5,8,"#fff2c0"),fe(t,[i-20,18,i,4,i+20,18],"#4a443d"),le(t,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,o]of r)le(t,[s,i-24,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,44],[66,40],[100,46]])fe(t,[s-10,i-22,s,o,s+10,i-22],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}fe(t,[4,i-26,e-4,i-26,e-8,i,8,i],$i),fe(t,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],ss),le(t,[10,i-10,e-10,i-10],Vi,2)}},pressure_plate:{w:80,h:40,draw(t,e,n){fe(t,[6,n-4,e-6,n-4,e-14,n-22,14,n-22],"#a39c8f"),fe(t,[6,n-4,e-6,n-4,e-6,n-1,6,n-1],"#6e685f"),le(t,[22,n-13,e-22,n-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,o]of r)le(t,[s,i-6,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,50],[66,46],[100,52]])fe(t,[s-10,i-6,s,o,s+10,i-6],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ve(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ve(t,s,o,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(t,e,n){const i=n-4;for(const r of[22,e-22])fe(t,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],Vi);for(const r of[16,e-16])fe(t,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],Vi);fe(t,[6,10,e-6,10,e-6,26,6,26],$i),le(t,[10,14,e-10,14],ss,2),fe(t,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],$i),le(t,[8,i-37,e-8,i-37],ss,3)}},item_wood_floor:{w:64,h:64,draw:t=>{t.translate(6,6),tf(t,vn.Wood,52)}},item_cobble_path:{w:64,h:64,draw:t=>{t.translate(6,6),tf(t,vn.Cobble,52)}},ui_build:{w:64,h:64,draw(t){Qd(t,54,44),t.save(),t.translate(18,14),le(t,[10,44,32,10],"#8a6340",6),fe(t,[22,2,42,12,38,20,18,10],"#7d776d"),t.restore()}},vein_copper:{w:150,h:110,draw:Hr("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:Hr("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:Hr("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:Hr("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(t,e,n)=>ma(t,e,n,!1)},player_eat:{w:120,h:112,draw:(t,e,n)=>ma(t,e,n,!0)},player_strain:{w:120,h:112,draw:(t,e,n)=>ma(t,e,n,!1,!0)}};function An(t,e,n,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){fe(t,[14,58,19,61,45,14,40,11],"#c79a62"),le(t,[18,57,42,14],"#e2bb83",2);const o=n?"#e8c44a":r;e==="axe"?(fe(t,[30,10,50,2,60,20,56,32,40,30],i),fe(t,[50,2,60,20,56,32,54,18],o),le(t,[44,8,50,24],s,2)):(fe(t,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),le(t,[42,7,60,11],o,3),le(t,[8,22,20,12],o,3));for(const a of[0,1,2])le(t,[31+a*2,24-a*4,41+a*2,28-a*4],Xs[e],4);if(n){const l=[];for(let f=0;f<10;f++){const u=f%2?4.5:10,p=-Math.PI/2+f*Math.PI/5;l.push(13+Math.cos(p)*u,12+Math.sin(p)*u)}fe(t,l,"#f2cf4a")}}function ma(t,e,n,i,r=!1){const s=e/2,o=n-6,a=()=>{const l=u=>s+u,f=u=>o-u;t.beginPath(),t.moveTo(l(-34),f(0)),t.bezierCurveTo(l(-58),f(2),l(-60),f(40),l(-46),f(64)),t.bezierCurveTo(l(-34),f(88),l(-16),f(98),l(0),f(98)),t.bezierCurveTo(l(16),f(98),l(34),f(88),l(46),f(64)),t.bezierCurveTo(l(60),f(40),l(58),f(2),l(34),f(0)),t.bezierCurveTo(l(20),f(-6),l(-20),f(-6),l(-34),f(0)),t.closePath()};t.fillStyle="#4b95ec",a(),t.fill(),t.save(),a(),t.clip(),t.fillStyle="#2f6fcc",t.beginPath(),t.rect(0,0,e,n),t.ellipse(s-12,o-58,58,56,0,0,Math.PI*2,!0),t.fill("evenodd"),t.restore(),t.fillStyle="#bfe0ff",t.beginPath(),t.ellipse(s-26,o-72,12,7,-.7,0,Math.PI*2),t.fill(),ve(t,s-10,o-86,4,4,"#bfe0ff");const c=l=>{ve(t,s-33,l,8,4.5,"#f39ab8"),ve(t,s+33,l,8,4.5,"#f39ab8")};if(r){t.strokeStyle=Xr,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-1,1]){const f=s+l*18;t.beginPath(),t.moveTo(f-l*9,o-56),t.lineTo(f+l*6,o-49),t.lineTo(f-l*9,o-42),t.stroke()}ve(t,s-33,o-33,10,5.5,"#ee7f9f"),ve(t,s+33,o-33,10,5.5,"#ee7f9f"),t.lineWidth=3.5,t.beginPath(),t.moveTo(s-10,o-27);for(let l=1;l<=4;l++)t.lineTo(s-10+l*5,o-27+(l%2?-3:0));t.stroke();return}if(i){t.strokeStyle=Xr,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-18,18])t.beginPath(),t.moveTo(s+l-9,o-46),t.lineTo(s+l,o-55),t.lineTo(s+l+9,o-46),t.stroke();c(o-36),ve(t,s,o-24,15,13,Xr),ve(t,s,o-17,9,5,"#ef6f8e");return}for(const l of[-18,18])ve(t,s+l,o-48,11,15,Xr),ve(t,s+l-4,o-54,4.6,5,"#ffffff"),ve(t,s+l+4,o-42,2.2,2.2,"#ffffff");c(o-30),t.strokeStyle=Xr,t.lineWidth=3.5,t.lineCap="round",t.beginPath(),t.arc(s,o-32,6,.2*Math.PI,.8*Math.PI),t.stroke()}function Hr(t,e){return(n,i,r)=>{dt(n,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),Js(n,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],t,e)}}function pm(t){const e=pa+2,n=document.createElement("canvas");n.width=t.w+e*2,n.height=t.h+e*2;const i=n.getContext("2d");i.translate(e,e),t.draw(i,t.w,t.h);const r=document.createElement("canvas");r.width=n.width,r.height=n.height;const s=r.getContext("2d");s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=Xr,s.fillRect(0,0,r.width,r.height);const o=document.createElement("canvas");o.width=n.width,o.height=n.height;const a=o.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;a.drawImage(r,Math.cos(l)*pa,Math.sin(l)*pa)}return a.drawImage(n,0,0),o}const th=new Map;function mm(t){let e=th.get(t);if(e)return e;const n=gs[t];if(!n)throw new Error(`unknown sprite: ${t}`);const i=pm(n),r=new go(i);return r.colorSpace=jt,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(pa+2)/i.height},th.set(t,e),e}function _m(t){const e=gs[t];if(!e)throw new Error(`unknown sprite: ${t}`);return pm(e)}const Qs=12,Et={uYaw:{value:0},uStretch:{value:1},uTint:{value:new st(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:Qs},()=>new At)},uLightN:{value:0},uVig:{value:0},uRes:{value:new pt(1,1)},uLightCore:{value:new Array(Qs).fill(0)},uFog:{value:new Rf(new Uint8Array([255,255,255,255]),1,1)},uFogOn:{value:0},uFogSize:{value:1}};Et.uFog.value.needsUpdate=!0;function Pn(t,e){t.onBeforeCompile=n=>{n.uniforms.uTint=Et.uTint,n.uniforms.uDesat=Et.uDesat,n.uniforms.uLights=Et.uLights,n.uniforms.uLightN=Et.uLightN,n.uniforms.uLightCore=Et.uLightCore,n.uniforms.uVig=Et.uVig,n.uniforms.uRes=Et.uRes,n.uniforms.uFog=Et.uFog,n.uniforms.uFogOn=Et.uFogOn,n.uniforms.uFogSize=Et.uFogSize,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLW;
varying float vLH;`).replace("#include <project_vertex>",`#include <project_vertex>
         vec4 lwp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           lwp = instanceMatrix * lwp;
         #endif
         vec4 lww = modelMatrix * lwp;
         vLW = lww.xz;
         vLH = lww.y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uTint;
         uniform float uDesat;
         uniform vec4 uLights[${Qs}];
         uniform int uLightN;
         uniform float uLightCore[${Qs}];
         uniform float uVig;
         uniform vec2 uRes;
         uniform sampler2D uFog;
         uniform float uFogOn;
         uniform float uFogSize;
         varying vec2 vLW;
         varying float vLH;`).replace("#include <map_fragment>",`#include <map_fragment>
         #ifndef EMISSIVE
         // warm light pools: full near the source, soft edge; they only show as it gets dark
         float L = 0.0;
         for (int i = 0; i < ${Qs}; i++) {
           if (i >= uLightN) break;
           float r = uLights[i].z;
           // the falloff starts past the core: a bigger fire pushes the same soft gradient further out
           float k = clamp(1.0 - max(0.0, length(vLW - uLights[i].xy) - uLightCore[i]) / r, 0.0, 1.0);
           L += k * k * uLights[i].w; // a long, soft tail: no hard edge where the light ends
         }
         float dark = clamp((1.0 - (uTint.r + uTint.g + uTint.b) / 3.0) * 1.7, 0.0, 1.0);
         L = clamp(L, 0.0, 0.9) * dark;
         // a fire lights from the ground: the foot of things gets it all, their tops much less
         L *= mix(1.0, 0.3, smoothstep(0.0, 3.2, vLH));
         // the light reveals the true colours (a little warm), it doesn't paint over them: no haze
         float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
         vec3 unlit = mix(diffuseColor.rgb, vec3(lum), uDesat) * uTint;
         vec3 lit = diffuseColor.rgb * vec3(1.0, 0.84, 0.66);
         diffuseColor.rgb = mix(unlit, lit, L);
         // the night vignette (dark screen edges) only over what the light doesn't reach, so a lit
         // place looks the same wherever it is on screen (the old CSS one darkened fires at the edges)
         vec2 sv = gl_FragCoord.xy / uRes;
         float vd = length(vec2((sv.x - 0.5) / 0.5, (1.0 - sv.y - 0.55) / 0.55)) / 1.4142;
         float va = uVig * 0.85 * clamp((vd - 0.35) / 0.65, 0.0, 1.0) * (1.0 - min(1.0, L * 3.0));
         // the shader works in linear colour (the screen gets sRGB): use the old CSS colour rgb(8, 12, 28)
         // in linear and a perceptual amount, so it looks like the old overlay (not a light blue haze)
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0024, 0.0037, 0.011), 1.0 - pow(1.0 - va, 2.2));
         #endif
         // versus: what the player can't see right now is shaded (a bit darker, a bit greyer; the map still reads)
         if (uFogOn > 0.5) {
           float seen = texture2D(uFog, vLW / uFogSize).r;
           float g = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
           diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(g), 0.5) * vec3(0.2, 0.21, 0.26), diffuseColor.rgb, seen);
         }`),e==null||e(n)}}const nh=new Map,gm=new Set(["fire_flame","ember"]);function vm(t){gm.add(t)}function qy(t,e=!1){const n=e?`${t}|ghost`:t,i=nh.get(n);if(i)return i;const r=mm(t).texture,s=e?new sn({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:On}):new sn({map:r,alphaTest:.5,side:On});return gm.has(t)&&(s.defines={EMISSIVE:""}),Pn(s,o=>{o.uniforms.uYaw=Et.uYaw,o.uniforms.uStretch=Et.uStretch,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",nh.set(n,s),s}const Jo=new xt;class bo{constructor(e,n,i=64,r,s=!1){q(this,"mesh");q(this,"scales");q(this,"squashes");q(this,"free",[]);q(this,"used",0);this.scene=e,this.key=n,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,n){const i=mm(this.key),r=new Zi(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),o=new Float32Array(e).fill(1),a=new up(r,qy(this.key,this.ghost),e);if(n){const c=n.geometry.getAttribute("aScale");s.set(c.array),o.set(n.geometry.getAttribute("aSquash").array);for(let l=0;l<n.count;l++)n.getMatrixAt(l,Jo),a.setMatrixAt(l,Jo);this.scene.remove(n),n.geometry.dispose()}return r.setAttribute("aScale",new Sa(s,1)),r.setAttribute("aSquash",new Sa(o,1)),a.count=n?n.count:0,a.frustumCulled=!!this.bounds,this.bounds&&(a.boundingSphere=this.bounds.clone()),this.scene.add(a),a}add(e,n,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,n,i,r),s}set(e,n,i,r,s){Jo.makeTranslation(n,i,r),this.mesh.setMatrixAt(e,Jo),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,n){this.squashes.setX(e,n),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const un=8,xm={[Nt.Water]:[52,86,96],[Nt.Sand]:[196,172,122],[Nt.Grass]:[122,128,68],[Nt.Forest]:[78,92,52],[Nt.Rocky]:[128,116,98],[Nt.MineFloor]:[92,84,74],[Nt.MineRock]:[26,22,20]},Yy={[Nt.Water]:["rgba(120,170,180,0.25)"],[Nt.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[Nt.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[Nt.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[Nt.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[Nt.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[Nt.MineRock]:["rgba(10,8,8,0.5)"]};class jy{constructor(e){q(this,"mesh");q(this,"base");q(this,"canvas");q(this,"g");q(this,"texture");q(this,"onChange");this.world=e;const n=e.size;this.base=Ky(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=n*un,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new go(this.canvas),this.texture.colorSpace=jt,this.texture.anisotropy=8;const i=new Zi(n,n);i.rotateX(-Math.PI/2),i.translate(n/2,0,n/2);const r=new sn({map:this.texture});Pn(r),this.mesh=new on(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const n=e.def.shadow*e.scale*.85*un,i=e.x*un,r=e.z*un,s=this.g.createRadialGradient(i,r,n*.1,i,r,n);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-n,r-n,n*2,n*2)}refreshAround(e,n){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*un,s=(n-i)*un,o=(i*2+1)*un,a=this.g;a.save(),a.beginPath(),a.rect(r,s,o,o),a.clip(),a.drawImage(this.base,r,s,o,o,r,s,o,o);for(let l=-i-2;l<=i+2;l++)for(let f=-i-2;f<=i+2;f++){const u=this.world.objectAt(e+f,n+l);u&&this.paintShadow(u)}a.restore(),this.texture.needsUpdate=!0}}function Ky(t){const e=t.size,n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=t.groundAt(c,a),[f,u,p]=xm[l],m=(pi(c,a,7)-.5)*14,_=(a*e+c)*4;r.data[_]=f+m,r.data[_+1]=u+m,r.data[_+2]=p+m,r.data[_+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*un;const o=s.getContext("2d");o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(n,0,0,e*un,e*un);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=Yy[t.groundAt(c,a)];for(let f=0;f<3;f++){const u=pi(c*3+f,a,31);if(u>.55)continue;o.fillStyle=l[f%l.length];const p=c*un+pi(c,a*3+f,5)*un,m=a*un+pi(c+f,a,9)*un;o.fillRect(p,m,1+(u*4|0)%2,1)}}return s}function Zy(t){const e=new Zi(t.size*6,t.size*6);e.rotateX(-Math.PI/2),e.translate(t.size/2,-.02,t.size/2);const n=xm[Nt.Water],i=new sn({color:new st(`rgb(${n[0]},${n[1]},${n[2]})`)});return Pn(i),new on(e,i)}function Jy(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,32);return n.addColorStop(0,"rgba(20,14,8,0.55)"),n.addColorStop(.6,"rgba(20,14,8,0.35)"),n.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new go(t)}const Qo=new xt,Qy=new xt().makeScale(0,0,0);class eM{constructor(e,n){q(this,"mesh");q(this,"free",[]);q(this,"used",0);q(this,"material");q(this,"geometry");this.scene=e,this.capacity=n,this.geometry=new Zi(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new sn({map:Jy(),transparent:!0,depthWrite:!1}),Pn(this.material),this.mesh=this.build(n)}build(e,n){const i=new up(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,n){for(let r=0;r<n.count;r++)n.getMatrixAt(r,Qo),i.setMatrixAt(r,Qo);i.count=n.count,this.scene.remove(n)}return this.scene.add(i),i}add(e,n,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,n,i),r}move(e,n,i,r){Qo.makeScale(r*2,1,r*1.4).setPosition(n,.02,i),this.mesh.setMatrixAt(e,Qo),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,Qy),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const si=16,ih=5,tM=1.6;class nM{constructor(e,n,i){q(this,"chunks",new Map);q(this,"handles",new WeakMap);q(this,"lights",new Set);this.scene=e,this.world=n,this.ground=i;const r=new Map;for(const s of n.objects){if(!s)continue;const o=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(o,(r.get(o)??0)+1)}for(const[s,o]of r){const[a,c]=s.split("|");this.batch(Number(a),c,o+8)}for(const s of n.objects)s&&this.addSprite(s)}chunkId(e,n){const i=Math.ceil(this.world.size/si);return Math.floor(n/si)*i+Math.floor(e/si)}batch(e,n,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(n);if(!s){const o=Math.ceil(this.world.size/si),a=e%o*si+si/2,c=Math.floor(e/o)*si+si/2,l=si/2+tM,f=new ys(new J(a,ih/2,c),Math.hypot(l,l,ih/2));r.set(n,s=new bo(this.scene,n,i,f))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const n=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=n.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const o=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);o.mesh.renderOrder=1,s={batch:o,slot:o.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:n,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,n,i,r,s){var c;const o=this.handles.get(e);if(!o)return;const a=e.def.width*e.scale*s;o.batch.set(o.slot,n,i,r,e.flip?-a:a),(c=o.glow)==null||c.batch.set(o.glow.slot,n,i,r,e.flip?-a:a)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const n=this.handles.get(e);n&&(n.batch.remove(n.slot),(i=n.glow)==null||i.batch.remove(n.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ze=128;function Sr(t){const e=document.createElement("canvas");e.width=e.height=ze,t(e.getContext("2d"));const n=new go(e);return n.colorSpace=jt,n.wrapS=n.wrapT=ba,n.anisotropy=8,n}function iM(){return Sr(t=>{t.fillStyle="#5f594f",t.fillRect(0,0,ze,ze);const e=4,n=ze/e;for(let i=0;i<e;i++){const r=i%2?0:ze/4;for(let s=-ze/2+r;s<ze;s+=ze/2){const o=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];t.fillStyle=o,t.beginPath(),t.roundRect(s+3,i*n+3,ze/2-6,n-6,7),t.fill(),t.fillStyle="rgba(255,250,235,0.16)",t.fillRect(s+7,i*n+5,ze/2-18,4)}}})}function rM(){return Sr(t=>{t.fillStyle="#9a6f43",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(70,45,25,0.4)",t.lineWidth=2;for(let e=10;e<ze;e+=18)t.beginPath(),t.moveTo(0,e),t.bezierCurveTo(ze/3,e-4,2*ze/3,e+4,ze,e),t.stroke();t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,0,ze,10)})}function sM(){return Sr(t=>{t.fillStyle="#a4784a",t.fillRect(0,0,ze,ze),t.fillStyle="#5e4026";for(let e=0;e<ze;e+=ze/4)t.fillRect(e,0,4,ze);t.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ze;e+=ze/4)t.fillRect(e,0,5,ze)})}function oM(){return Sr(t=>{t.fillStyle="#ebe1cb",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)t.fillRect(i*53%ze,i*31%ze,3,2);const e="#5b3b22",n=9;t.fillStyle=e,t.fillRect(0,0,ze,n),t.fillRect(0,ze-n,ze,n),t.fillRect(0,ze/2-n/2,ze,n),t.fillRect(0,0,n/2,ze),t.fillRect(ze-n/2,0,n/2,ze),t.strokeStyle=e,t.lineWidth=n,t.beginPath(),t.moveTo(n,n),t.lineTo(ze/2,ze/2),t.moveTo(ze-n,n),t.lineTo(ze/2,ze/2),t.stroke()})}function aM(){return Sr(t=>{t.fillStyle="#7a5434",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(50,30,15,0.45)",t.lineWidth=3;for(let e=6;e<ze;e+=14)t.beginPath(),t.moveTo(e,0),t.bezierCurveTo(e+4,ze/3,e-4,2*ze/3,e+2,ze),t.stroke();t.fillStyle="rgba(255,220,170,0.12)",t.fillRect(0,0,18,ze)})}function bm(t,e,n=ze){if(e===1){t.fillStyle="#c9a457",t.fillRect(0,0,n,n);for(let i=0;i<4;i++){const r=i*n/4;t.fillStyle=i%2?"#bf9a4d":"#d3ae60",t.fillRect(0,r,n,n/4-3),t.strokeStyle="rgba(120,85,35,0.5)",t.lineWidth=2;for(let s=2;s<n;s+=6)t.beginPath(),t.moveTo(s,r+2),t.lineTo(s+2,r+n/4-4),t.stroke();t.fillStyle="rgba(90,60,25,0.55)",t.fillRect(0,r+n/4-3,n,3)}}else{t.fillStyle="#7d3b26",t.fillRect(0,0,n,n);const i=5,r=n/i,s=6,o=n/s;for(let a=0;a<i;a++)for(let c=-1;c<s+1;c++){const l=c*o+(a%2?o/2:0),f=a*r;t.fillStyle=["#b65a3a","#a9512f","#bd6644"][(a+c+3)%3],t.beginPath(),t.moveTo(l+1,f),t.lineTo(l+o-1,f),t.lineTo(l+o-1,f+r*.6),t.quadraticCurveTo(l+o/2,f+r*1.05,l+1,f+r*.6),t.closePath(),t.fill(),t.fillStyle="rgba(255,220,190,0.18)",t.fillRect(l+3,f+2,o*.3,r*.35)}}}function cM(){return Sr(t=>{t.fillStyle="#ffffff",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ze;e+=6)t.fillRect(e,0,2,ze),t.fillRect(0,e+3,ze,2)})}const ln=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Fs={top:1,px:.78,nx:.9,pz:.86,nz:.7};function rh(t,e,n,i,r,s,o,a=1,c=1,l=[1,1,1]){const f=(u,p,m)=>{for(const _ of[0,1,2,0,2,3])t.pos.push(...u[_]),t.uv.push(p[_][0]/a,p[_][1]/c),t.col.push(m*l[0],m*l[1],m*l[2])};f([[e,r,s],[e,r,o],[n,r,o],[n,r,s]],[[e,s],[e,o],[n,o],[n,s]],Fs.top),f([[e,i,o],[n,i,o],[n,r,o],[e,r,o]],[[e,i],[n,i],[n,r],[e,r]],Fs.pz),f([[n,i,s],[e,i,s],[e,r,s],[n,r,s]],[[n,i],[e,i],[e,r],[n,r]],Fs.nz),f([[n,i,o],[n,i,s],[n,r,s],[n,r,o]],[[o,i],[s,i],[s,r],[o,r]],Fs.px),f([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[[s,i],[o,i],[o,r],[s,r]],Fs.nx)}const sh=new Set(["wall","battlement","timber"]),ym={wall:1.35,battlement:1.55,timber:1.8,window:1.8},nf=.32;function Bi(t,e,n,i,r,s,o){const a=ym[e];if(e==="timber"){t("timber",n,i,0,a,r,s,1,a),t("wood",n-.04,i+.04,a,a+.09,r-.04,s+.04,1,.5);return}const c=.08;if(t("stone",n,i,0,a,r,s,1,1),t("cap",n-c,i+c,a,a+.12,r-c,s+c),e==="battlement"){const l=o?n:r,f=o?i:s,u=f-l,p=Math.max(1,Math.round(u/.5)),m=u/p,_=Math.min(m*.56,.36);for(let y=0;y<p;y++){const h=l+m*(y+.5);o?t("stone",h-_/2,h+_/2,a+.12,a+.46,r-.02,s+.02,1,1):t("stone",n-.02,i+.02,a+.12,a+.46,h-_/2,h+_/2,1,1)}}}function $r(t,e,n,i,r){const s=Math.max(1,Math.round((n-e)/.2)+1),o=s>1?(n-e)/(s-1):0;for(let a=0;a<s;a++){const c=e+o*a,l=.095,f=1.42+Math.round(c*5)*37%11*.012,u=(p,m,_)=>r?t("bark",c-_,c+_,p,m,i-_,i+_,.3,1):t("bark",i-_,i+_,p,m,c-_,c+_,.3,1);u(0,f,l),u(f,f+.1,l*.62),u(f+.1,f+.18,l*.28)}}function jc(t,e,n,i,r,s,o=0){const a=n+.5,c=i+.5,[l,f,u,p]=r;if(t==="table"||t==="stool"||t==="bookshelf"||t==="crate"||t==="bed"||t==="canopy_bed"||t==="stall"){const m=[0,1,0,-1][o],_=[1,0,-1,0][o],y=m===0,h=(R,C,A,x,S,b,w,g=1,v=1,M)=>{const E=y?_:m,D=E*x,k=E*S,I=Math.min(D,k),N=Math.max(D,k);y?s(R,a+C,a+A,b,w,c+I,c+N,g,v,M):s(R,a+I,a+N,b,w,c+C,c+A,g,v,M)},d=(R,C,A,x=.035)=>{for(const S of[-R+x,R-x])for(const b of[-C+x,C-x])h("wood",S-x,S+x,b-x,b+x,0,A,.2,.5)};if(t==="stall"){h("door",-.56,.56,.02,.32,0,.82,1.1,.82),h("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const w of[-.56,.56-.07])for(const g of[-.4,.3])h("wood",w,w+.07,g,g+.07,0,g<0?2.05:1.75,.2,1);const C=ln("#b8343c"),A=ln("#f1ead8"),x=7,S=(2*.56+.16)/x,b=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[w,g,v]of b)for(let M=0;M<x;M++)h("fabric",-.56-.08+M*S,-.56-.08+(M+1)*S,w,g,v,v+.07,1,1,M%2?A:C);for(let w=0;w<x;w++)h("fabric",-.56-.08+w*S,-.56-.08+(w+1)*S,.42,.45,1.66,1.78,1,1,w%2?A:C)}else if(t==="table")d(.46,.28,.7,.04),h("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(t==="stool")d(.16,.16,.42,.03),h("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(t==="bookshelf"){h("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),h("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),h("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const S=[0,.42,.84,1.26,1.7-.05];for(const w of S)h("wood",-.44,.44,-.18,.16,w,w+.05,1,.5);const b=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let w=0;w<4;w++){let g=-.38,v=w*5;for(;g<.44-.1;){const M=.045+v*13%5*.008,E=.24+v*7%4*.035;v*11%9!==0&&h("paint",g,g+M,-.18+.06,.16-.02,S[w]+.05,S[w]+.05+E,1,1,ln(b[v%b.length])),g+=M+.01,v++}}}else if(t==="crate"){h("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const A of[0,.68-.06])h("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,A,A+.06,.7,.3);h("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const x=ln("#a8323a"),S=ln("#efe8da");if(t==="bed")h("straw",-.32,.32,-.48,.46,0,.18,.8,.8),h("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,ln("#6f8a5a")),h("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,S);else{h("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),h("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,S),h("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,x),h("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,S),h("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const b of[-.32-.02,.32-.04])for(const w of[-.48-.04,.46-.06])h("wood",b,b+.06,w,w+.06,0,1.95,.2,1);h("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,x);for(const b of[-.32-.06,.32+.02])h("fabric",b,b+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,x)}}return}if(t==="bench"){const m=[0,1,0,-1][o],_=[1,0,-1,0][o],y=m===0,h=.55,d=.2,R=(x,S,b,w,g,v,M=1,E=.5)=>y?s("wood",a+x,a+S,g,v,c+b,c+w,M,E):s("wood",a+b,a+w,g,v,c+x,c+S,M,E),C=y?_:m;R(-h,h,-d,d,.36,.44);for(const x of[-h+.08,h-.14])for(const S of[-d+.04,d-.1])R(x,x+.06,S,S+.06,0,.36,.3,.4);const A=-C*(d-.03);for(const x of[-h+.06,h-.12])R(x,x+.06,Math.min(A,A-C*.06),Math.max(A,A-C*.06),.44,.86,.3,.4);R(-h,h,Math.min(A,A-C*.05),Math.max(A,A-C*.05),.64,.84);return}if(t==="planter"){const m=o%2===0,_=(b,w,g,v,M,E,D,k=1,I=1,N)=>m?s(b,a+w,a+g,E,D,c+v,c+M,k,I,N):s(b,a+v,a+M,E,D,c+w,c+g,k,I,N),y=.5,h=.32,d=.3,R=.06,C=d-.05;_("wood",-y,y,-h,-h+R,0,d,1,.5),_("wood",-y,y,h-R,h,0,d,1,.5),_("wood",-y,-y+R,-h+R,h-R,0,d,1,.5),_("wood",y-R,y,-h+R,h-R,0,d,1,.5),_("soil",-y+R,y-R,-h+R,h-R,0,C);const A=ln("#4f7f32"),x=ln("#6f9a44"),S=ln("#f7e08a");for(const[b,w,g,v]of lM){const M=ln(v),E=C+g;_("paint",b-.012,b+.012,w-.012,w+.012,C,E,1,1,A),_("paint",b-.07,b,w-.015,w+.015,C+g*.3,C+g*.3+.025,1,1,x),_("paint",b,b+.06,w-.015,w+.015,C+g*.5,C+g*.5+.025,1,1,x),_("paint",b-.055,b+.055,w-.055,w+.055,E,E+.035,1,1,M),_("paint",b-.02,b+.02,w-.02,w+.02,E+.035,E+.05,1,1,S)}return}if(t==="plate"){const _=e?.022:.07;s("cap",a-.36,a+.36,0,_,c-.36,c+.36);return}if(t==="battlement"||t==="timber"){const m=nf;l&&Bi(s,t,a,a+.5,c-m,c+m,!0),f&&Bi(s,t,a-.5,a,c-m,c+m,!0),u&&Bi(s,t,a-m,a+m,c,c+.5,!1),p&&Bi(s,t,a-m,a+m,c-.5,c,!1),Bi(s,t,a-m,a+m,c-m,c+m,!0);return}if(t==="tower"){s("stone",a-.6,a+.6,0,2.5,c-.6,c+.6,1,1),s("cap",a-.6-.08,a+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const y=.11,h=.09;for(const R of[-.6+.05+y,0,.6-.05-y])s("stone",a+R-y,a+R+y,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*h,1,1),s("stone",a+R-y,a+R+y,2.5+.12,2.5+.5,c+.6+.06-2*h,c+.6+.06,1,1),!(Math.abs(R)>.01)&&(s("stone",a-.6-.06,a-.6-.06+2*h,2.5+.12,2.5+.5,c+R-y,c+R+y,1,1),s("stone",a+.6+.06-2*h,a+.6+.06,2.5+.12,2.5+.5,c+R-y,c+R+y,1,1));const d=ln("#2a2420");s("paint",a-.035,a+.035,1.4,1.85,c+.6,c+.6+.012,1,1,d),s("paint",a-.035,a+.035,1.4,1.85,c-.6-.012,c-.6,1,1,d),s("paint",a+.6,a+.6+.012,1.4,1.85,c-.035,c+.035,1,1,d),s("paint",a-.6-.012,a-.6,1.4,1.85,c-.035,c+.035,1,1,d);return}if(t==="palisade"){const m=l||f||u||p;l&&$r(s,a,a+.5,c,!0),f&&$r(s,a-.5,a,c,!0),u&&$r(s,c,c+.5,a,!1),p&&$r(s,c-.5,c,a,!1),m||$r(s,a-.3,a+.3,c,!0);return}if(t==="window"){const m=!l&&!f&&(u||p),_=nf,y=ym.window,h=.7,d=1.36,R=.3,C=(x,S,b,w)=>m?s("timber",a-_,a+_,b,w,c+x,c+S,1,y):s("timber",a+x,a+S,b,w,c-_,c+_,1,y);C(-.5,.5,0,h),C(-.5,.5,d,y),C(-.5,-R,h,d),C(R,.5,h,d);const A=(x,S,b,w,g,v,M="wood")=>m?s(M,a+g,a+v,b,w,c+x,c+S,.5,.5):s(M,a+x,a+S,b,w,c+g,c+v,.5,.5);if(A(-.54,.54,y,y+.09,-_-.04,_+.04),A(-R-.04,R+.04,h-.05,h,-_-.07,_+.07),!e)A(-R,0,h,d,-.03,.03,"door"),A(0,R,h,d,-.03,.03,"door");else for(const x of[-1,1])A(-R-.3,-R,h,d,x*(_+.01),x*(_+.05),"door"),A(R,R+.3,h,d,x*(_+.01),x*(_+.05),"door");return}if(t==="wall"){const h=[];l&&h.push([a,a+.5,c-.32,c+.32]),f&&h.push([a-.5,a,c-.32,c+.32]),u&&h.push([a-.32,a+.32,c,c+.5]),p&&h.push([a-.32,a+.32,c-.5,c]),h.push([a-.32,a+.32,c-.32,c+.32]);for(const[d,R,C,A]of h)s("stone",d,R,0,1.35,C,A,1,1),s("cap",d-(d===a-.32?.08:0),R+(R===a+.32?.08:0),1.35,1.35+.12,C-(C===c-.32?.08:0),A+(A===c+.32?.08:0))}else if(t==="fence"){s("wood",a-.07,a+.07,0,1.1,c-.07,c+.07,.3,1.1);const _=[];l&&_.push([1,0]),f&&_.push([-1,0]),u&&_.push([0,1]),p&&_.push([0,-1]),_.length||_.push([1,0],[-1,0]);for(const[y,h]of _)for(const d of[.42,.82]){const A=_.length===2&&!l&&!f&&!u&&!p?.45:.5,x=a+Math.min(0,y)*A,S=a+Math.max(0,y)*A,b=c+Math.min(0,h)*A,w=c+Math.max(0,h)*A;s("wood",y?x:a-.035,y?S:a+.035,d-.07,d+.07,h?b:c-.035,h?w:c+.035,1,.5)}}else{const m=!l&&!f&&(u||p),_=.08,y=.04;for(const R of[-.46,.46]){const C=m?a:a+R,A=m?c+R:c;s("wood",C-_,C+_,0,1.2,A-_,A+_,.3,1.2)}const h=Mm.get(`${n},${i}`),d=h?ln(h):void 0;if(e)m?s("door",a,a+.76,.12,1,c-.38-y,c-.38+y,.76,.88,d):s("door",a-.38-y,a-.38+y,.12,1,c,c+.76,.76,.88,d);else if(m?s("door",a-y,a+y,.12,1,c-.38,c+.38,.76,.88,d):s("door",a-.38,a+.38,.12,1,c-y,c+y,.76,.88,d),rf.has(`${n},${i}`)){const R=ln(h??"#c9a040"),C=ln("#2a2420");for(const A of[-1,1]){const x=A*(y+.005),S=A*(y+.05),b=Math.min(x,S),w=Math.max(x,S),g=(v,M,E,D,k)=>m?s("paint",a+b,a+w,E,D,c+v,c+M,1,1,k):s("paint",a+v,a+M,E,D,c+b,c+w,1,1,k);g(-.11,.11,.42,.62,C),g(-.08,.08,.45,.59,R),g(-.08,-.05,.62,.74,C),g(.05,.08,.62,.74,C),g(-.08,.08,.72,.76,C)}}}}const lM=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],Mm=new Map,rf=new Set,fM=new Set,sf=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function uM(t,e){let n=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const o=t.objectAt(e.tx+s,e.tz+r);o!=null&&o.def.burns&&s*s+r*r<i&&(n=o,i=s*s+r*r)}return n?By(e.tx,e.tz,n.x,n.z):0}const ea=.035;class dM{constructor(e){q(this,"group",new Kr);q(this,"dirty",!0);q(this,"meshes",[]);q(this,"mats");q(this,"ink");this.world=e;const n=o=>{const a=new sn({map:o,vertexColors:!0});return Pn(a),a},i=new sn({color:"#a39c8f",vertexColors:!0});Pn(i);const r=new sn({color:"#5a3d26",vertexColors:!0});Pn(r);const s=new sn({vertexColors:!0});Pn(s),this.mats={stone:n(iM()),cap:i,wood:n(rM()),door:n(sM()),soil:r,paint:s,timber:n(oM()),bark:n(aM()),fabric:n(cM()),straw:n(Sr(o=>bm(o,1)))},this.ink=new sn({color:"#2a2420",side:an}),Pn(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const u of this.meshes)this.group.remove(u),u.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},n={pos:[],uv:[],col:[]},i=(u,p,m,_,y,h,d,R=1,C=1,A)=>{rh(e[u],p,m,_,y,h,d,R,C,A),u!=="paint"&&rh(n,p-ea,m+ea,_,y-.002,h-ea,d+ea)},r=this.world,s=u=>u&&sf.has(u.def.structure)?u.def.structure:void 0,o=(u,p)=>s(r.objectAt(u,p)),a=new Set,c=nf,l=(u,p,m,_)=>{for(const y of[.42,.82])i("wood",u,p,y-.07,y+.07,m,_,1,.5)},f=r.objects.filter(u=>!!s(u));for(const u of[!0,!1]){const p=(m,_)=>u?[m.tx+_,m.tz]:[m.tx,m.tz+_];for(const m of f){const _=s(m);if(_==="gate"||_==="window"||_==="tower")continue;const y=(S,b)=>o(S,b)===_;if(y(...p(m,-1)))continue;let h=1;for(;y(...p(m,h));)h++;const d=!!o(...p(m,-1)),R=!!o(...p(m,h));if(h<2&&!d&&!R)continue;const C=(u?m.tx:m.tz)+.5,A=C+h-1,x=(u?m.tz:m.tx)+.5;if(sh.has(_)){const S=d?C-.5:C-c,b=R?A+.5:A+c;u?Bi(i,_,S,b,x-c,x+c,!0):Bi(i,_,x-c,x+c,S,b,!1)}else if(_==="palisade")$r(i,d?C-.5+.1:C,R?A+.5-.1:A,x,u);else{const S=d?C-.5:C,b=R?A+.5:A,w=.035;u?l(S,b,x-w,x+w):l(x-w,x+w,S,b)}for(let S=0;S<h;S++)a.add(p(m,S).join())}}for(const u of f){const p=s(u),m=u.tx+.5,_=u.tz+.5;if(sh.has(p))a.has(`${u.tx},${u.tz}`)||Bi(i,p,m-c,m+c,_-c,_+c,!0);else if(p==="palisade"){if(!a.has(`${u.tx},${u.tz}`)){const y=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,d])=>!!o(u.tx+h,u.tz+d));jc(p,!1,u.tx,u.tz,y,i)}}else if(p==="fence")i("wood",m-.07,m+.07,0,1.1,_-.07,_+.07,.3,1.1),a.has(`${u.tx},${u.tz}`)||l(m-.45,m+.45,_-.035,_+.035);else{const y=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,d])=>!!o(u.tx+h,u.tz+d));jc(p,u.def.id.endsWith("_open"),u.tx,u.tz,y,i)}}for(const u of r.objects){const p=u==null?void 0:u.def.structure;!u||!p||sf.has(p)||jc(p,fM.has(u),u.tx,u.tz,[!1,!1,!1,!1],i,u.rot??uM(r,u))}for(const u of Object.keys(e))e[u].pos.length&&this.mesh(e[u],this.mats[u]);n.pos.length&&this.mesh(n,this.ink)}mesh(e,n){const i=new yi;i.setAttribute("position",new Zn(e.pos,3)),i.setAttribute("uv",new Zn(e.uv,2)),i.setAttribute("color",new Zn(e.col,3));const r=new on(i,n);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const hM="#2a2420",ki=128;function Sm(t){const e=document.createElement("canvas");e.width=e.height=ki,t(e.getContext("2d"));const n=new go(e);return n.colorSpace=jt,n.anisotropy=8,n}function pM(){return Sm(t=>{const e=t.createRadialGradient(ki/2,ki/2,6,ki/2,ki/2,ki/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),t.fillStyle=e,t.fillRect(0,0,ki,ki)})}const Pi=.012,Ii=.07;class mM{constructor(e){q(this,"group",new Kr);q(this,"meshes",[]);q(this,"materials",{});q(this,"edgeMat");q(this,"shadowMat");q(this,"dirty",!0);this.world=e;for(const n of[vn.Wood,vn.Cobble]){const i=new sn({map:Sm(r=>tf(r,n))});Pn(i),this.materials[n]=i}this.edgeMat=new sn({color:new st(hM)}),Pn(this.edgeMat),this.shadowMat=new sn({map:pM(),transparent:!0,depthWrite:!1}),Pn(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,n=e.size,i={[vn.Wood]:[],[vn.Cobble]:[]},r=[],s=[],o=(c,l)=>e.inBounds(c,l)?e.floor[l*n+c]:vn.None,a=(c,l)=>{var u;if(!e.inBounds(c,l)||e.floor[l*n+c])return!1;const f=(u=e.objectAt(c,l))==null?void 0:u.def.structure;return!!f&&sf.has(f)};for(let c=0;c<n;c++)for(let l=0;l<n;l++){const f=e.floor[c*n+l];if(!f)continue;i[f].push(l,c,l+1,c+1,Pi);const u=.5,p=Pi+.002,m=a(l,c-1),_=a(l,c+1),y=a(l-1,c),h=a(l+1,c);m?(i[f].push(l,c-u,l+1,c,Pi),r.push(l,c-u,l+1,c-u+Ii,p)):o(l,c-1)!==f&&r.push(l,c,l+1,c+Ii,p),_?(i[f].push(l,c+1,l+1,c+1+u,Pi),r.push(l,c+1+u-Ii,l+1,c+1+u,p)):o(l,c+1)!==f&&r.push(l,c+1-Ii,l+1,c+1,p),y?(i[f].push(l-u,c,l,c+1,Pi),r.push(l-u,c,l-u+Ii,c+1,p)):o(l-1,c)!==f&&r.push(l,c,l+Ii,c+1,p),h?(i[f].push(l+1,c,l+1+u,c+1,Pi),r.push(l+1+u-Ii,c,l+1+u,c+1,p)):o(l+1,c)!==f&&r.push(l+1-Ii,c,l+1,c+1,p);for(const[R,C,A,x]of[[m,y,-1,-1],[m,h,1,-1],[_,y,-1,1],[_,h,1,1]])if(R&&C&&a(l+A,c+x)){const S=A<0?l-u:l+1,b=x<0?c-u:c+1;i[f].push(S,b,S+u,b+u,Pi)}const d=e.objectAt(l,c);if(d&&d.def.shadow>0){const R=d.def.shadow*d.scale*.85;s.push(d.x-R,d.z-R,d.x+R,d.z+R,Pi+.004)}}for(const c of[vn.Wood,vn.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,n,i,r=!1){const s=e.length/5,o=new Float32Array(s*12),a=new Float32Array(s*8),c=[];for(let u=0;u<s;u++){const[p,m,_,y,h]=e.slice(u*5,u*5+5);if(o.set([p,h,m,_,h,m,_,h,y,p,h,y],u*12),r){const R=Math.floor(p+1e-6),C=Math.floor(m+1e-6),A=p-R,x=_-R,S=1-(m-C),b=1-(y-C);a.set([A,S,x,S,x,b,A,b],u*8)}else a.set([0,1,1,1,1,0,0,0],u*8);const d=u*4;c.push(d,d+2,d+1,d,d+3,d+2)}const l=new yi;l.setAttribute("position",new Mn(o,3)),l.setAttribute("uv",new Mn(a,2)),l.setIndex(c);const f=new on(l,n);f.renderOrder=i,f.frustumCulled=!1,this.group.add(f),this.meshes.push(f)}}function pe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function Dt(t,e,n,i,r,s){t.fillStyle=s,t.fillRect(e,n,i,r)}Ue("palisade",{w:120,h:130,draw(t,e,n){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;pe(t,[r,n-2,r,s+14,r+9,s,r+18,s+14,r+18,n-2],i%2?"#7a5434":"#8a6040"),Dt(t,r+3,s+16,3,n-s-20,"rgba(255,220,170,0.18)")}Dt(t,4,n-52,e-8,9,"#5e4026")}});Ue("battlement_wall",{w:120,h:124,draw(t,e,n){Dt(t,6,40,e-12,n-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),o=44+i*20;s+24>e-6||Dt(t,s,o,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Dt(t,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])Dt(t,i,6,28,28,"#8d867a");for(const i of[8,50,92])Dt(t,i,10,20,6,"#b3ac9e")}});Ue("timber_wall",{w:120,h:124,draw(t,e,n){Dt(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Dt(t,2,6,e-4,10,"#7a5232"),Dt(t,6,n-12,e-12,10,i),Dt(t,6,62,e-12,8,i);for(const r of[6,56,e-16])Dt(t,r,12,10,n-14,i);t.strokeStyle=i,t.lineWidth=8,t.beginPath(),t.moveTo(16,18),t.lineTo(56,62),t.moveTo(e-16,18),t.lineTo(66,62),t.stroke()}});Ue("window",{w:120,h:124,draw(t,e,n){Dt(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";Dt(t,2,6,e-4,10,"#7a5232"),Dt(t,6,n-12,e-12,10,i);for(const r of[6,e-16])Dt(t,r,12,10,n-14,i);Dt(t,38,34,44,46,"#3a3f4a"),Dt(t,58,34,4,46,i),Dt(t,38,55,44,4,i),Dt(t,34,80,52,7,"#8a6238"),pe(t,[18,32,36,34,36,80,18,84],"#a4784a"),pe(t,[102,32,84,34,84,80,102,84],"#a4784a")}});function wm(t){return e=>{const n=document.createElement("canvas");n.width=n.height=128,bm(n.getContext("2d"),t),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(n,0,0,64,64),e.restore(),pe(e,[10,50,54,50,54,60,10,60],t===1?"#ebe1cb":"#8d867a")}}Ue("item_thatch_roof",{w:64,h:64,draw:wm(1)});Ue("item_tile_roof",{w:64,h:64,draw:wm(2)});function Xe(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function Ve(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}const hn="#9a6f43",mt="#6b4a2e",Jf="#b8895a";function Em(t,e,n,i){Xe(t,e,n-i*.9,i*.7,i*1.2,"#ffb347"),Xe(t,e,n-i*.7,i*.38,i*.7,"#fff1b8")}Ue("table",{w:110,h:90,draw(t,e,n){for(const i of[14,e-24])pe(t,[i,34,i+10,34,i+10,n-4,i,n-4],mt);pe(t,[6,22,e-6,22,e-2,38,2,38],hn),pe(t,[6,22,e-6,22,e-8,27,8,27],Jf)}});Ue("stool",{w:64,h:64,draw(t,e,n){Ve(t,[18,30,12,n-4],mt,6),Ve(t,[46,30,52,n-4],mt,6),Ve(t,[32,30,32,n-6],mt,6),Xe(t,32,26,22,9,hn),Xe(t,32,24,17,5,Jf)}});Ue("bookshelf",{w:96,h:140,draw(t,e,n){pe(t,[8,4,e-8,4,e-8,n-2,8,n-2],mt),pe(t,[14,10,e-14,10,e-14,n-8,14,n-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;pe(t,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],hn);let o=16,a=r*3;for(;o<e-22;){const c=7+a*13%4*2,l=18+a*7%3*4;pe(t,[o,s+28,o+c,s+28,o+c,s+28-l,o,s+28-l],i[a%i.length]),o+=c+1,a++}}}});Ue("crate",{w:80,h:80,draw(t,e,n){pe(t,[8,10,e-8,10,e-8,n-4,8,n-4],"#a4784a");for(const i of[26,44])pe(t,[i,10,i+3,10,i+3,n-4,i,n-4],"#7a5232");for(const[i,r]of[[8,10],[8,n-14]])pe(t,[i,r,e-8,r,e-8,r+10,i,r+10],mt);pe(t,[8,10,18,10,18,n-4,8,n-4],mt),pe(t,[e-18,10,e-8,10,e-8,n-4,e-18,n-4],mt),Ve(t,[18,n-14,e-18,20],mt,7)}});Ue("barrel",{w:80,h:100,draw(t,e,n){pe(t,[14,12,e-14,12,e-6,n/2,e-14,n-6,14,n-6,6,n/2],"#9a6a3c");for(const i of[26,40,54])Ve(t,[i,14,i+(i-40)*.25,n/2,i,n-8],"#7a5232",2);for(const i of[24,n-20])Ve(t,[10,i,e-10,i],"#6e685f",6);Xe(t,e/2,12,e/2-14,6,"#b8895a")}});Ue("straw_bed",{w:110,h:64,draw(t,e,n){pe(t,[4,30,e-4,30,e-6,n-4,6,n-4],"#c9a457");for(let i=10;i<e-8;i+=7)Ve(t,[i,32,i+3,n-8],"#a8843f",2);pe(t,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),Xe(t,22,30,14,8,"#efe8da")}});Ue("canopy_bed",{w:120,h:140,draw(t,e,n){for(const i of[8,e-16])pe(t,[i,14,i+8,14,i+8,n-4,i,n-4],mt);pe(t,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),pe(t,[16,24,28,24,24,80,16,90],"#8e2a31"),pe(t,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),pe(t,[14,96,e-14,96,e-14,118,14,118],hn),pe(t,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),pe(t,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),Xe(t,30,88,12,7,"#ffffff")}});function Tm(t){return(e,n,i)=>{pe(e,[n/2-22,4,n/2+22,4,n/2+26,60,n/2-26,60],"#8d867a"),pe(e,[6,60,n-6,60,n-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const o=10+s*24+(r%2?12:0),a=64+r*15;o+20>n-8||a+12>i-2||pe(e,[o,a,o+20,a,o+20,a+12,o,a+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}pe(e,[2,54,n-2,54,n-2,64,2,64],"#a39c8f"),pe(e,[n/2-30,i-2,n/2-30,i-46,n/2,i-58,n/2+30,i-46,n/2+30,i-2],"#2a2420"),Xe(e,n/2,i-8,24,6,t?"#ff9a3a":"#4a443d"),Ve(e,[n/2-16,i-10,n/2+14,i-14],"#6b4a2e",6),Ve(e,[n/2-12,i-15,n/2+16,i-8],"#5e3f26",6)}}Ue("fireplace",{w:140,h:150,draw:Tm(!0)});Ue("fireplace_out",{w:140,h:150,draw:Tm(!1)});function Am(t){return(e,n,i)=>{const r=n/2,s=[[r-20,34],[r,26],[r+20,34]];if(!t){Xe(e,r,i-6,16,5,"#b8733f"),Ve(e,[r,i-6,r,46],"#c47a3f",5),Ve(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[o,a]of s)pe(e,[o-4,a,o+4,a,o+4,a+14,o-4,a+14],"#f2ead6")}for(const[o,a]of s)Em(e,o,a,5)}}Ue("candelabra",{w:60,h:110,draw:Am(!1)});Ue("candelabra_glow",{w:60,h:110,draw:Am(!0)});vm("candelabra_glow");function Rm(t){return(e,n)=>{const i=n/2;t||(Ve(e,[i-10,70,i,62,i+10,70],"#3a3530",4),Ve(e,[i,40,i,78],"#6b4a2e",7),Xe(e,i,40,7,6,"#4a3220")),Em(e,i,38,9)}}Ue("wall_torch",{w:40,h:120,draw:Rm(!1)});Ue("wall_torch_glow",{w:40,h:120,draw:Rm(!0)});vm("wall_torch_glow");const xi="#8d867a",br="#a8a194",Qa="#6e685f",Ia="#4b5058",La="#7b828c",co="#33373d";Ue("anvil",{w:150,h:120,draw(t,e,n){pe(t,[44,n-2,48,66,102,66,106,n-2],mt),Xe(t,75,66,28,8,"#b48a58");for(const i of[56,74,92])Ve(t,[i,72,i+2,n-6],"#5e3f26",2);pe(t,[58,62,62,48,90,48,94,62],co),pe(t,[20,30,116,30,112,50,50,50,32,42],Ia),pe(t,[116,30,132,32,128,44,112,50],Ia),pe(t,[20,30,116,30,114,35,26,35],La),Ve(t,[118,84,136,n-6],hn,6),pe(t,[108,74,128,72,130,84,110,86],co)}});Ue("loom",{w:160,h:150,draw(t,e,n){for(const i of[18,e-28])pe(t,[i,10,i+10,10,i+10,n-2,i,n-2],mt);pe(t,[10,10,e-10,10,e-10,22,10,22],hn),pe(t,[24,96,e-24,96,e-24,112,24,112],hn),pe(t,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)Ve(t,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)Ve(t,[i,22,i,70],"#efe3c6",1.5);pe(t,[28,54,e-28,54,e-28,60,28,60],Jf),pe(t,[24,118,e-24,118,e-24,128,24,128],mt)}});Ue("tannery",{w:170,h:140,draw(t,e,n){for(const i of[14,92])Ve(t,[i,n-2,i+6,16],mt,7);Ve(t,[10,22,100,22],hn,7),pe(t,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),pe(t,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])Ve(t,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);pe(t,[104,84,164,84,158,n-4,110,n-4],"#8a6238");for(const i of[96,120])Ve(t,[106,i,162,i],co,4);Xe(t,134,84,30,8,"#5e3f26"),Xe(t,134,84,24,5,"#7a5a34")}});Ue("mason_table",{w:160,h:130,draw(t,e,n){for(const i of[18,e-30])pe(t,[i,70,i+12,70,i+12,n-2,i,n-2],mt);pe(t,[8,60,e-8,60,e-4,76,4,76],hn),pe(t,[24,30,78,26,82,60,22,60],xi),pe(t,[24,30,78,26,76,34,26,36],br),Ve(t,[54,30,50,58],Qa,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),o=46-i*14;pe(t,[s,o,s+24,o,s+24,o+13,s,o+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Ve(t,[36,18,50,2],La,4),Ve(t,[64,12,86,4],hn,5),pe(t,[56,4,66,2,70,18,60,20],mt)}});Ue("armor_stand",{w:110,h:140,draw(t,e,n){const i=e/2;Xe(t,i,n-8,30,8,mt),Ve(t,[i,n-8,i,70],hn,8),Xe(t,i,92,42,30,Ia),Xe(t,i-10,84,22,14,La),pe(t,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])Xe(t,i+r,100,3,3,"#d8b237");Xe(t,i,52,30,26,Ia),pe(t,[i-30,52,i+30,52,i+30,62,i-30,62],co),Xe(t,i-10,42,12,8,La),pe(t,[i-3,52,i+3,52,i+2,70,i-2,70],co),pe(t,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});Ue("item_cloth",{w:64,h:64,draw(t){pe(t,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)Ve(t,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);pe(t,[14,52,58,42,58,48,16,58],"#c9b58a")}});Ue("item_leather",{w:64,h:64,draw(t){pe(t,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),pe(t,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});Ue("item_stone_brick",{w:64,h:64,draw(t){pe(t,[6,30,40,24,58,32,24,40],br),pe(t,[6,30,24,40,24,56,6,46],Qa),pe(t,[24,40,58,32,58,48,24,56],xi),Ve(t,[30,46,52,41],"#7d776d",2)}});function ec(t,e,n,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";pe(t,[4,n-4,12,n-22,e-12,n-22,e-4,n-4],r);for(let o=0;o<4;o++){const a=n-20+o*4.5;Ve(t,[14+o*2,a,e-14-o*2,a],s,3)}if(i)for(const o of[24,52,80])Xe(t,o,n-12,5,2,"rgba(160,200,230,0.5)")}function yo(t,e){return(n,i,r)=>{n.save(),n.translate(0,r-30),ec(n,i,30,e),n.restore();const s=r-14,o=t===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],a=t===1?14:t===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),f=c*5%3-1,u=s-a+c*7%3*4;Ve(n,[l,s,l+f*4,u],o[c%3],t===1?3:2.5),t>=2&&Ve(n,[l,s-a*.4,l-6,s-a*.55],o[(c+1)%3],2),t===3&&Xe(n,l+f*4,u-6,3.5,9,"#e8c766")}}}Ue("farmland",{w:110,h:30,draw:(t,e,n)=>ec(t,e,n,!1)});Ue("farmland_wet",{w:110,h:30,draw:(t,e,n)=>ec(t,e,n,!0)});Ue("wheat_1",{w:110,h:46,draw:yo(1,!1)});Ue("wheat_1_wet",{w:110,h:46,draw:yo(1,!0)});Ue("wheat_2",{w:110,h:70,draw:yo(2,!1)});Ue("wheat_2_wet",{w:110,h:70,draw:yo(2,!0)});Ue("wheat_ripe",{w:110,h:96,draw:yo(3,!1)});Ue("wheat_stubble",{w:110,h:34,draw(t,e,n){ec(t,e,n,!1);for(let i=0;i<9;i++)Ve(t,[16+i*((e-32)/8),n-12,16+i*((e-32)/8),n-22],"#c9a03c",2.5)}});Ue("item_hoe",{w:64,h:64,draw(t){Ve(t,[16,58,44,10],mt,7),Ve(t,[18,54,42,14],"#8a6238",3),pe(t,[36,8,58,14,56,22,40,18],xi),pe(t,[36,8,58,14,57,17,38,12],br),Ve(t,[40,12,46,18],"#b48a58",4)}});Ue("item_wheat_seeds",{w:64,h:64,draw(t){for(const[e,n]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])Xe(t,e,n,4.5,7,"#d9b24a")}});Ue("item_wheat",{w:64,h:64,draw(t){for(const e of[14,32,50]){Ve(t,[32,60,e,16],"#c9a03c",3);for(let n=0;n<4;n++)Xe(t,e+(32-e)*.08*n,14+n*6,4,6,"#e3c25e")}Ve(t,[24,44,40,44],"#a8323a",4)}});function Cm(t){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),pe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const n of[32,50])Ve(e,[13,n,51,n],"#6e685f",4);Xe(e,32,24,20,6,t?"#5b9bd5":"#5e3f26"),t&&Xe(e,26,23,7,2,"#a8d4f5")}}Ue("item_bucket",{w:64,h:64,draw:Cm(!1)});Ue("item_water_bucket",{w:64,h:64,draw:Cm(!0)});Ue("well",{w:160,h:170,draw(t,e,n){const i=e/2;for(const r of[i-52,i+44])pe(t,[r,40,r+8,40,r+8,n-40,r,n-40],mt);pe(t,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),Ve(t,[i-52,64,i+52,64],hn,6),Ve(t,[i,64,i,96],"#c9b58a",2),pe(t,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),pe(t,[i-62,n-50,i+62,n-50,i+62,n-4,i-62,n-4],xi);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const o=i-60+s*25+(r%2?12:0),a=n-48+r*14;o+22>i+62||pe(t,[o,a,o+22,a,o+22,a+11,o,a+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}Xe(t,i,n-50,62,10,br),Xe(t,i,n-50,50,6,"#2b3a48")}});Ue("scarecrow",{w:100,h:160,draw(t,e,n){const i=e/2;Ve(t,[i,n-2,i,30],mt,7),Ve(t,[8,62,e-8,62],mt,6),pe(t,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),pe(t,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])Ve(t,[i+r*26,60,i+r*44,70],"#d9b24a",4);Xe(t,i,38,17,17,"#e2c98f"),Xe(t,i-6,36,2.5,2.5,"#2a2420"),Xe(t,i+6,36,2.5,2.5,"#2a2420"),Ve(t,[i-6,45,i+6,45],"#2a2420",2),pe(t,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});Ue("wheelbarrow",{w:130,h:90,draw(t,e,n){Ve(t,[70,50,122,30],mt,5),Ve(t,[70,58,124,40],mt,5),pe(t,[14,30,92,30,84,60,26,60],"#a4784a"),pe(t,[14,30,92,30,90,36,16,36],"#c09060"),Ve(t,[86,60,92,n-4],mt,5),Xe(t,30,n-18,15,15,mt),Xe(t,30,n-18,6,6,"#6e685f")}});Ue("market_stall",{w:150,h:160,draw(t,e,n){for(const i of[10,e-18])pe(t,[i,30,i+8,30,i+8,n-2,i,n-2],mt);for(let i=0;i<7;i++)pe(t,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)Xe(t,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");pe(t,[12,96,e-12,96,e-12,n-4,12,n-4],"#a4784a"),pe(t,[6,90,e-6,90,e-6,100,6,100],hn);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])Xe(t,i,84,9,8,r)}});Ue("statue",{w:120,h:170,draw(t,e,n){const i=e/2;pe(t,[i-40,n-4,i-40,n-44,i+40,n-44,i+40,n-4],Qa),pe(t,[i-46,n-44,i+46,n-44,i+42,n-54,i-42,n-54],xi),Xe(t,i,n-92,40,38,"#a8a194"),Xe(t,i-14,n-106,14,10,"#bdb6a8"),Xe(t,i-12,n-92,5,7,"#6e685f"),Xe(t,i+12,n-92,5,7,"#6e685f"),pe(t,[i-20,n-128,i-14,n-146,i-4,n-132,i+4,n-150,i+12,n-132,i+20,n-146,i+22,n-126],"#bdb6a8")}});Ue("fountain",{w:200,h:150,draw(t,e,n){const i=e/2;Xe(t,i,n-26,92,24,Qa),pe(t,[i-92,n-26,i-88,n-48,i+88,n-48,i+92,n-26],xi),Xe(t,i,n-48,88,20,br),Xe(t,i,n-48,76,14,"#4f8fc0"),Xe(t,i-20,n-52,30,5,"#8cc4ea"),pe(t,[i-8,n-50,i+8,n-50,i+6,n-100,i-6,n-100],xi),Xe(t,i,n-100,26,8,br),Xe(t,i,n-100,20,5,"#4f8fc0"),Ve(t,[i,n-104,i,n-134],"#bfe2f7",5),t.strokeStyle="#9fd0f0",t.lineWidth=3;for(const r of[-1,1])t.beginPath(),t.moveTo(i,n-132),t.quadraticCurveTo(i+r*30,n-140,i+r*40,n-58),t.stroke()}});for(const t of Zf)for(const e of Uy)Ue(rs(t,e),{w:90,h:180,draw(n,i,r){const[s,o]=Ny(e),a=i/2;if(Ve(n,[a,r-2,a,8],mt,6),Xe(n,a,8,5,5,"#d8b237"),Ve(n,[a-32,22,a+32,22],hn,5),pe(n,[a-28,24,a+28,24,a+28,104,a,120,a-28,104],s),pe(n,[a-28,24,a+28,24,a+28,30,a-28,30],o),Ve(n,[a-28,104,a,120,a+28,104],o,4),t==="cross")pe(n,[a-5,34,a+5,34,a+5,106,a-5,106],o),pe(n,[a-24,58,a+24,58,a+24,68,a-24,68],o);else if(t==="slime")pe(n,[a-16,84,a-16,68,a-12,56,a,50,a+12,56,a+16,68,a+16,84],o),Xe(n,a-6,68,3,4,s),Xe(n,a+6,68,3,4,s);else if(t==="star"){const c=[];for(let l=0;l<10;l++){const f=-Math.PI/2+l*Math.PI/5,u=l%2?8:19;c.push(a+Math.cos(f)*u,68+Math.sin(f)*u)}pe(n,c,o)}}});Ue("tower",{w:110,h:150,draw(t,e,n){pe(t,[14,36,e-14,36,e-14,n-2,14,n-2],xi);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),o=42+i*18;s+19>e-14||pe(t,[s,o,s+19,o,s+19,o+15,s,o+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}pe(t,[8,28,e-8,28,e-8,38,8,38],br);for(const i of[8,46,e-32])pe(t,[i,6,i+24,6,i+24,30,i,30],xi);pe(t,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const gr="#1e150e";function He(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function it(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function of(t,e,n,i,r,s=!1){s&&He(t,e,n,32*i,28*i,"#d9a640"),He(t,e,n,30*i,26*i,s?"#f6dcc0":"#f0d2b0"),s||He(t,e+8*i,n+6*i,18*i,16*i,"#e6c09c");for(const o of[-1,1])He(t,e+o*12*i,n-5*i,6*i,4.5*i,r),it(t,[e+o*19*i,n-13*i,e+o*6*i,n-14*i],"#5a3a22",3*i),He(t,e+o*20*i,n+6*i,5*i,3*i,"#e88a8a");it(t,[e,n-2*i,e+3*i,n+6*i,e-1*i,n+7*i],"#b48a68",2.5*i),t.fillStyle="#5a3a22";for(const o of[-1,1])t.beginPath(),t.ellipse(e+o*8*i,n+12*i,9*i,3.5*i,o*.25,0,Math.PI*2),t.fill(),He(t,e+o*17*i,n+9*i,3*i,3*i,"#5a3a22");it(t,[e-30*i,n-4*i,e-38*i,n-2*i],"#c9b38a",2*i),it(t,[e+30*i,n-4*i,e+38*i,n-2*i],"#c9b38a",2*i)}for(const t of[!1,!0])Ue(t?"vs_masked_painted":"vs_masked",{w:120,h:112,draw(e,n,i){ma(e,n,i,!1),of(e,n/2,i-52,1,gr,t);for(const r of[-1,1])He(e,n/2+r*12-1.5,i-59,1.8,1.8,"#fff")}}),Ue(t?"item_painted_mask":"item_crude_mask",{w:90,h:70,draw(e,n,i){of(e,n/2,i-34,1.1,"#3b2a1e",t)}});const oh="#f0c9a0",ah="#4b95ec",_M="#2f6fcc",Da={servant:{body:"#8a6a48",trim:"#6b4f33",legs:"#4a3a2a",hat:(t,e,n)=>{He(t,e,n+4,17,8,"#6b4f33")}},cook:{body:"#f2efe6",trim:"#c9c3b2",legs:"#5a4a3a",apron:!0,hat:(t,e,n)=>{He(t,e,n-10,15,14,"#ffffff"),He(t,e-9,n-4,8,8,"#ffffff"),He(t,e+9,n-4,8,8,"#ffffff"),t.fillStyle="#ece7da",t.fillRect(e-14,n-2,28,9)}},noble:{body:"#6e3c8c",trim:"#e0b84a",legs:"#3a2440",cloak:"#a8344a",hat:(t,e,n)=>{He(t,e,n+2,22,7,"#2e1f38"),He(t,e,n-4,14,9,"#2e1f38"),it(t,[e+6,n-8,e+24,n-24],"#f3e6c0",4)}},guard:{body:"#8d939a",trim:"#5f666e",legs:"#3d4248",hat:(t,e,n)=>{t.fillStyle="#7d848b",t.beginPath(),t.ellipse(e,n+8,17,15,0,Math.PI,2*Math.PI),t.fill(),t.fillRect(e-18,n+6,36,5),it(t,[e,n-8,e,n+6],"#5f666e",3)}},hunter:{body:"#3f5a36",trim:"#2c3f26",legs:"#2a2a2a",cloak:"#26341f",hat:(t,e,n)=>{t.fillStyle="#26341f",t.beginPath(),t.moveTo(e-20,n+22),t.quadraticCurveTo(e-20,n-10,e+4,n-12),t.quadraticCurveTo(e+22,n-6,e+20,n+22),t.closePath(),t.fill()}}};function af(t,e,n,i,r,s){var f;const o=e/2,a=n-4,c=r==="skin"?oh:ah;i.cloak&&(t.fillStyle=i.cloak,t.beginPath(),t.moveTo(o-24,70),t.lineTo(o+24,70),t.lineTo(o+30,a-18),t.lineTo(o-30,a-18),t.closePath(),t.fill());for(const u of[-1,1])it(t,[o+u*9,a-40,o+u*10,a-8],i.legs,11),He(t,o+u*12,a-5,9,5,"#2b2118");t.fillStyle=i.body,t.beginPath(),t.moveTo(o-20,66),t.lineTo(o+20,66),t.lineTo(o+27,a-34),t.lineTo(o-27,a-34),t.closePath(),t.fill(),t.fillStyle=i.trim,t.fillRect(o-27,a-40,54,7),t.fillRect(o-3,68,6,a-108),i.apron&&(t.fillStyle="#ffffff",t.fillRect(o-15,86,30,a-122),it(t,[o-15,86,o-10,70],"#e0dccf",3),it(t,[o+15,86,o+10,70],"#e0dccf",3));for(const u of[-1,1])it(t,[o+u*19,72,o+u*27,108],i.body,10),He(t,o+u*28,113,6.5,6.5,c);const l=46;if(r==="skin"){He(t,o,l,17,19,oh);for(const u of[-1,1])He(t,o+u*6,l-2,2.6,3,gr);He(t,o+9,l+6,4,2.5,"#e8a090"),He(t,o-9,l+6,4,2.5,"#e8a090"),it(t,[o-4,l+9,o+4,l+9],"#8a5a40",2)}else if(He(t,o,l+2,21,21,ah),He(t,o+6,l+8,13,11,_M),He(t,o-9,l-8,5,3,"#bfe0ff"),r==="jelly"){for(const u of[-1,1])He(t,o+u*7,l,4,5.5,gr);He(t,o-8,l-2,1.6,1.8,"#fff"),He(t,o+6,l-2,1.6,1.8,"#fff")}else of(t,o,l+2,.62,gr,r==="painted");(f=i.hat)==null||f.call(i,t,o,l-20),s==null||s(t,o)}for(const t of["servant","cook","noble","guard"]){Ue(`vs_${t}`,{w:100,h:170,draw:(e,n,i)=>af(e,n,i,Da[t],"skin")});for(const e of["jelly","crude","painted"])Ue(`vs_${t}_${e}`,{w:100,h:170,draw:(n,i,r)=>af(n,i,r,Da[t],e)})}Ue("vs_hunter",{w:110,h:180,draw(t,e,n){af(t,e,n-6,Da.hunter,"skin",(i,r)=>{it(i,[r+30,116,r+40,56],"#6b4a2e",6),He(i,r+41,50,9,12,"#f0a030"),He(i,r+41,54,5,7,"#fff0a0")})}});const Kc=64;function ws(t,e){Ue(t,{w:Kc,h:Kc,draw:n=>e(n,Kc/2)})}const ta=["#e8453c","#3f7fe0","#f2c43a"];["red","blue","yellow"].forEach((t,e)=>ws(`item_key_${t}`,(n,i)=>{n.strokeStyle=ta[e],n.lineWidth=6,n.beginPath(),n.arc(i-12,i,10,0,Math.PI*2),n.stroke(),it(n,[i-2,i,i+22,i],ta[e],6),it(n,[i+14,i,i+14,i+9],ta[e],5),it(n,[i+21,i,i+21,i+8],ta[e],5)}));ws("item_crown",(t,e)=>{t.fillStyle="#e8c040",t.beginPath(),t.moveTo(e-22,e+14),t.lineTo(e-24,e-12),t.lineTo(e-11,e+2),t.lineTo(e,e-18),t.lineTo(e+11,e+2),t.lineTo(e+24,e-12),t.lineTo(e+22,e+14),t.closePath(),t.fill(),He(t,e,e+6,4,4,"#c8344a"),He(t,e-13,e+8,3,3,"#3a7fd0"),He(t,e+13,e+8,3,3,"#3a9a50")});ws("item_sceptre",(t,e)=>{it(t,[e-18,e+22,e+12,e-10],"#c9a040",6),He(t,e+15,e-14,9,9,"#c8344a"),He(t,e+12,e-17,3,3,"#ffd0d8")});ws("item_seal",(t,e)=>{He(t,e,e+6,18,12,"#b8343c"),He(t,e,e+4,11,7,"#d4484e"),it(t,[e,e-4,e,e-22],"#6b4a2e",7),He(t,e,e-22,6,5,"#6b4a2e")});ws("item_lockpick",(t,e)=>{it(t,[e-20,e+16,e+10,e-10],"#7a5434",6),it(t,[e+10,e-10,e+20,e-14,e+22,e-6],"#8d867a",5)});ws("item_bait",(t,e)=>{He(t,e,e+12,22,8,"#e0e0e8"),t.fillStyle="#f0c060",t.beginPath(),t.moveTo(e-16,e+10),t.lineTo(e-12,e-10),t.quadraticCurveTo(e,e-18,e+12,e-10),t.lineTo(e+16,e+10),t.closePath(),t.fill(),t.fillStyle="#7a3a1a",t.beginPath(),t.ellipse(e,e-11,13,5,0,0,Math.PI*2),t.fill(),He(t,e,e-18,4,4,"#d4343c")});Ue("vs_throne",{w:120,h:170,draw(t,e,n){const i=e/2;t.fillStyle="#c9a040",t.fillRect(i-34,20,68,n-50),t.fillStyle="#a8344a",t.fillRect(i-24,32,48,n-80),He(t,i,18,16,14,"#e8c040"),He(t,i,14,6,6,"#c8344a"),t.fillStyle="#c9a040",t.fillRect(i-46,n-70,92,22),t.fillStyle="#a8344a",t.fillRect(i-40,n-76,80,10);for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46);t.fillStyle="#c9a040";for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46)}});Ue("vs_bell",{w:100,h:150,draw(t,e,n){const i=e/2;for(const r of[-1,1])it(t,[i+r*32,n-4,i+r*26,18],"#6b4a2e",8);it(t,[i-34,20,i+34,20],"#5b3b22",9),t.fillStyle="#c9a040",t.beginPath(),t.moveTo(i-8,26),t.quadraticCurveTo(i-22,30,i-26,76),t.lineTo(i+26,76),t.quadraticCurveTo(i+22,30,i+8,26),t.closePath(),t.fill(),He(t,i,78,6,5,"#8a6a20"),it(t,[i+14,30,i+20,70],"#e8d080",3)}});["guard","cook","noble"].forEach(t=>Ue(`vs_rack_${t}`,{w:100,h:150,draw(e,n,i){var o;const r=n/2,s=Da[t];it(e,[r,i-6,r,14],"#6b4a2e",6),it(e,[r-22,i-4,r+22,i-4],"#5b3b22",7),it(e,[r-24,22,r+24,22],"#6b4a2e",5),e.fillStyle=s.body,e.beginPath(),e.moveTo(r-18,28),e.lineTo(r+18,28),e.lineTo(r+26,96),e.lineTo(r-26,96),e.closePath(),e.fill(),e.fillStyle=s.trim,e.fillRect(r-26,90,52,6),s.apron&&(e.fillStyle="#ffffff",e.fillRect(r-13,44,26,46)),(o=s.hat)==null||o.call(s,e,r,-4)}}));Ue("vs_torch",{w:40,h:110,draw(t,e,n){it(t,[e/2,n-4,e/2,26],"#6b4a2e",7),t.fillStyle="#3a3330",t.fillRect(e/2-9,18,18,12)}});Ue("vs_goo",{w:60,h:24,draw(t,e,n){He(t,e/2,n/2,26,8,"#7fc0ff"),He(t,e/2+8,n/2+2,10,4,"#4b95ec")}});function Pm(t,e,n,i,r,s){const o=e/2,a=n-12;He(t,o,a,54,13,i),He(t,o+22,a+3,22,8,r),He(t,o-30,a+4,12,6,i),He(t,o-18,a-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(it(t,[o+c-5,a-12,o+c+5,a-4],gr,3.5),it(t,[o+c+5,a-12,o+c-5,a-4],gr,3.5)):(He(t,o+c,a-9,6,8,gr),He(t,o+c-2,a-12,2.4,2.6,"#fff"))}Ue("vs_puddle",{w:120,h:50,draw:(t,e,n)=>Pm(t,e,n,"#4b95ec","#2f6fcc",!1)});Ue("vs_ghost",{w:120,h:50,draw:(t,e,n)=>Pm(t,e,n,"#b9c8d8","#9aaabb",!0)});const Zc={x:.43,y:1.55};Ue("vs_cage",{w:150,h:190,draw(t,e,n){const i=e/2-10,r=40,s=n-18;it(t,[e-18,n-4,e-18,34],"#5b3b22",7),t.fillStyle="#3a3330",t.beginPath(),t.moveTo(e-32,34),t.lineTo(e-4,34),t.lineTo(e-12,46),t.lineTo(e-24,46),t.closePath(),t.fill(),He(t,i,s,54,12,"#8d867a"),He(t,i,s-4,50,9,"#a39c8f"),t.strokeStyle="#3a3330",t.lineWidth=6,t.beginPath(),t.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),t.stroke();for(let o=-3;o<=3;o++){const a=i+o*14,c=r+22-Math.sqrt(Math.max(0,1-(o*14/46)**2))*22;it(t,[a,c,a,s-6],o%2?"#4a4440":"#3a3330",5)}it(t,[i-46,r+22,i+46,r+22],"#3a3330",6),it(t,[i-48,s-10,i+48,s-10],"#3a3330",7),it(t,[i,r-2,i,r-16],"#3a3330",5),He(t,i,r-18,6,6,"#3a3330")}});const bi=20,gM=300,St=t=>Math.round(t*bi),qt=8,vM=[1e3,707,0,-707,-1e3,-707,0,707,0],xM=[0,707,1e3,707,0,-707,-1e3,-707,0],tc=t=>Math.round(t*1e3/bi),bM=tc(4.5),yM=tc(4),MM=tc(6),SM=tc(1.6),oi=280,wt=0,vt=1,Pt=2,cf=3,xn=0,os=1,_a=2,wM=1,lf=2,EM=St(15),ff=14,Im=[10,20,30,60],ch=1,TM=2,Jc=3,AM=4,fn=5,as=6,ga=7,lh=8,Lm=9,na=10,RM=13,CM=14,PM=15,lo=[RM,CM,PM],Qf=3,eo=[{out:fn,need:[[ch,1],[TM,1],[Jc,1]]},{out:as,need:[[fn,1],[Jc,2]]},{out:ga,need:[[AM,1],[ch,1]]},{out:Lm,need:[[Jc,2]]}],eu=["slippery","deep_pocket","cool","discreet","quick","cheeky","dry_goo","locksmith"],tu=["nose","torchbearer","strong_arm","lungs","bell_ringer","watchman"],IM=St(1.5),LM=St(3),DM=St(2),UM=St(1),Qc=1800,Vr=1300,ia=1600,cs=St(10),NM=St(30),uf=4*cs,kM=St(3),nu=3,fh=St(20),FM=3e3,$s=1e3,uh=7,OM=3,va=1e3,Dm=St(5),BM=St(6),el=St(30),zM=10,df=St(5),HM=1500,VM=2,GM=St(3),WM=St(20),dh=St(60),XM=St(60),$M=St(10),tl=1e3,nl=2e3,li=0,Rn=1,qn={$:"UInt",size:32},or={$:"Struct",fields:{pid:qn}},qM={$:"Union",variants:{join:{$:"Struct",fields:{pid:qn,name:{$:"String"}}},team:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:2}}},start:{$:"Struct",fields:{pid:qn,mins:{$:"UInt",size:8}}},lobby:or,leave:or,here:or,door:or,act:or,melt:or,torch:or,dir:{$:"Struct",fields:{pid:qn,d:{$:"UInt",size:4}}},run:{$:"Struct",fields:{pid:qn,on:{$:"UInt",size:1}}},item:{$:"Struct",fields:{pid:qn,slot:{$:"UInt",size:2}}},drop:{$:"Struct",fields:{pid:qn,slot:{$:"UInt",size:2}}},craft:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:3}}},role:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:2}}}}};function Xn(...t){let e=2654435769;for(const n of t)e=Math.imul(e^(n|0),2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16;return e>>>0}function Um(t){return{tick:0,players:{},doors:t.doors.map(()=>0),locks:t.doors.map(e=>e.lock),items:[],spots:[],torches:[],trail:[],alerts:[],npcs:[],delivered:0,bellUntil:0,phase:xn,started:0,length:0,winner:0,ended:0,order:[]}}const Li=(t,e)=>t.role!==Pt&&!t.by&&t.cage<0&&t.hp>0&&e>=t.reformEnd&&e>=t.stunUntil,mi=t=>t.order[0]??0,il=(t,e)=>Object.values(t.players).filter(n=>n.role===e).length,Fi=(t,e,n,i)=>(t-n)*(t-n)+(e-i)*(e-i),$n=(t,e,n,i,r)=>Fi(t,e,n,i)<=r*r,Vt=(t,e)=>t.perks.some(n=>(t.role===vt?tu:eu)[n]===e),Zr=t=>nu+(Vt(t,"torchbearer")?1:0),hf=t=>Vt(t,"lungs")?df*3>>1:df,Nm=t=>t.phase===os&&t.tick>=t.started+Math.floor(t.length*5/6),YM=t=>t.phase===os?Math.max(0,t.started+t.length-t.tick):0;function jM(t){return t.replace(/[\u0000-\u001f]/g,"").trim().slice(0,ff)||"Slime"}function hh(t,e){return{name:t,seen:e,x:0,z:0,d:qt,role:wt,act:-1,actStart:0,actEnd:0,form:li,reformEnd:0,mask:0,outfit:0,bag:[0,0,0],melt:0,sus:0,trailUntil:0,run:0,stam:df,held:0,charges:nu,nextCharge:0,bellReady:0,stunUntil:0,by:0,cage:-1,hp:uf,burnTo:uf,nextBurn:0,perks:[],used:0}}const KM=t=>t.bag.filter(e=>e).length,ra=(t,e)=>t.bag.includes(e);function sa(t,e){const n=t.indexOf(0);return n<0?null:t.map((i,r)=>r===n?e:i)}function rl(t,e){const n=t.indexOf(e);return n<0?t:t.map((i,r)=>r===n?0:i)}function ZM(t){const e=t.size;function n(x,S,b,w=!1){const g=oi;for(const[v,M]of[[-g,-g],[g,-g],[-g,g],[g,g]]){const E=Math.floor((S+v)/1e3),D=Math.floor((b+M)/1e3);if(E<0||D<0||E>=e||D>=e)return!0;const k=D*e+E;if(t.solid[k])return!0;const I=t.doorAt[k];if(I&&!x.doors[I-1]&&!w)return!0}return!1}function i(x,S,b){for(const w in x.players){const g=x.players[w];if(g.role!==Pt&&g.x+oi>S*1e3&&g.x-oi<S*1e3+1e3&&g.z+oi>b*1e3&&g.z-oi<b*1e3+1e3)return!0}return!1}function r(x,S){let b=Vr*Vr+1;const w=(g,v)=>b=Math.min(b,Fi(S.x,S.z,g,v));if(S.role===vt){for(const g in x.players){const v=x.players[g];v.role===wt&&!v.by&&v.cage<0&&v.hp>0&&w(v.x,v.z)}for(const g of x.npcs)w(g.x,g.z);w(t.bell.x,t.bell.z)}else{for(let g=0;g<x.items.length;g+=3)w(x.items[g+1],x.items[g+2]);for(let g=0;g<t.spots.length;g+=3)x.spots[g/3]||w(t.spots[g+1],t.spots[g+2]);w(t.throne.x,t.throne.z),w(t.well.x,t.well.z);for(const g of t.racks)w(g.x,g.z);for(const g of t.cages)w(g.x,g.z)}return b}function s(x){let S=-1,b=Qc*Qc+1;return t.doors.forEach((w,g)=>{const v=Fi(w.tx*1e3+500,w.tz*1e3+500,x.x,x.z);v<b&&(b=v,S=g)}),S}const o=new globalThis.Map;function a(x){let S=o.get(x);if(S)return S;S=new Int16Array(e*e).fill(-1);const b=[x];S[x]=0;for(let w=0;w<b.length;w++){const g=b[w],v=g%e,M=g/e|0;for(const[E,D]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=v+E,I=M+D;if(k<0||I<0||k>=e||I>=e)continue;const N=I*e+k;S[N]>=0||t.npcSolid[N]||(S[N]=S[g]+1,b.push(N))}}return o.set(x,S),S}function c(x,S,b){for(let w=0;w<x.torches.length;w+=3)if($n(S,b,x.torches[w],x.torches[w+1],FM))return!0;for(const w in x.players){const g=x.players[w];if(g.cage>=0&&$n(S,b,t.cages[g.cage].x,t.cages[g.cage].z,2e3))return!0}return!1}const l=x=>{for(const S in x.players)if(x.players[S].role===vt)return x.players[S]};function f(x){const S=x.tick+1;if(x.phase===xn)for(const ie in x.players)S-x.players[ie].seen>EM&&(x=ph(x,Number(ie)));let b=x.players,w=x.doors,g=x.locks,v=x.items,M=x.trail,E=x.alerts,D=x.npcs,k=x.spots;const I=(ie,B)=>{b===x.players&&(b={...b}),b[ie]=B},N=x.phase===os,re=l(x),j=re&&Vt(re,"nose")?el*2:el;for(const ie in x.players){let B=b[ie];if(B.role===Pt)continue;if(B.act>=nl)S>=B.actEnd&&I(ie,B=p(B,B.act-nl));else if(B.act>=tl){const ne=B.act-tl,ce=Object.keys(b).find(me=>b[me].cage===ne);if(!ce)I(ie,B={...B,act:-1});else if(S>=B.actEnd){const me=b[ce];I(ce,{...me,cage:-1,burnTo:me.hp,x:B.x,z:B.z}),I(ie,B={...B,act:-1})}}else if(B.act>=0){if(w[B.act]||S<x.bellUntil)I(ie,B={...B,act:-1});else if(S>=B.actEnd){const ne=B.act;if(w=w.map((ce,me)=>me===ne?1:ce),g[ne]){const ce=na+g[ne]-1;!ra(B,ce)&&ra(B,ga)&&(Vt(B,"locksmith")&&!(B.used&2)?B={...B,used:B.used|2}:B={...B,bag:rl(B.bag,ga)}),g=g.map((me,be)=>be===ne?0:me)}I(ie,B={...B,act:-1})}}if(B.cage>=0){if(B.hp>B.burnTo){const ne=B.hp-1;I(ie,B=ne>0?{...B,hp:ne,nextBurn:ne===B.burnTo?S+NM:B.nextBurn}:{...B,hp:0,cage:-1,form:Rn})}else S>=B.nextBurn&&I(ie,B={...B,burnTo:Math.max(0,B.hp-cs)});continue}if(B.role===vt){const ce=B.run&&(!B.held||Vt(B,"strong_arm"))&&B.d!==qt&&B.stam>0?B.stam-1:S%2?Math.min(hf(B),B.stam+1):B.stam;ce!==B.stam&&I(ie,B={...B,stam:ce}),B.charges<Zr(B)&&S>=B.nextCharge&&I(ie,B={...B,charges:B.charges+1,nextCharge:S+fh})}else if(B.hp>0&&!B.by&&N){const ne=c(x,B.x,B.z),ce=Vt(B,"cool")?uh-2:uh,me=ne?Math.min($s,B.melt+ce):Math.max(0,B.melt-(S%2?OM:0)),be=ne?S+(Vt(B,"dry_goo")?St(10):j):B.trailUntil;if((me!==B.melt||be!==B.trailUntil)&&I(ie,B={...B,melt:me,trailUntil:be}),B.melt>=$s&&B.form===li){const Ae=u(B,v);v=Ae.items,I(ie,B=Ae.p)}B.trailUntil>S&&B.d!==qt&&S%zM===0&&(M=[...M,B.x,B.z,S])}if(B.role===wt&&B.cage<0&&!B.by)for(let ne=0;ne<g.length;ne++)g[ne]&&B.bag.includes(na+g[ne]-1)&&$n(B.x,B.z,t.doors[ne].tx*1e3+500,t.doors[ne].tz*1e3+500,HM)&&(g=g.map((ce,me)=>me===ne?0:ce));if(B.d===qt||!Li(B,S))continue;let Q;B.role===vt?Q=B.run&&(!B.held||Vt(B,"strong_arm"))&&B.stam>0?MM:yM:(Q=bM,Vt(B,"quick")&&(Q=Q*110/100),B.form===Rn&&(Q=Q*60/100),B.melt>=$s/2&&(Q=Q*80/100),N&&c(x,B.x,B.z)&&(Q=Q*60/100),Q=Math.trunc(Q));const $=Math.trunc(vM[B.d]*Q/1e3),U=Math.trunc(xM[B.d]*Q/1e3),O=w===x.doors?x:{...x,doors:w},H=B.form===Rn;let X=B.x,Y=B.z;if(!n(O,X+$,Y+U,H))X+=$,Y+=U;else if(n(O,X+$,Y,H)||(X+=$),n(O,X,Y+U,H)||(Y+=U),X===B.x&&Y===B.z&&(!$||!U)){const ne=(Ae,F)=>{const We=F*e+Ae,Me=t.doorAt[We];return Ae>=0&&F>=0&&Ae<e&&F<e&&!t.solid[We]&&(!Me||!!O.doors[Me-1]||H)},ce=Math.abs($||U),me=Math.floor($?(X+Math.sign($)*(oi+200))/1e3:(Y+Math.sign(U)*(oi+200))/1e3),be=$?Y:X;for(const Ae of[-oi,oi]){const F=Math.floor((be+Ae)/1e3);if(!($?ne(me,F):ne(F,me)))continue;const We=F*1e3+500-be,Me=Math.sign(We)*Math.min(Math.abs(We),ce);if(Me&&($?!n(O,X,Y+Me,H):!n(O,X+Me,Y,H))){$?Y+=Me:X+=Me;break}}}(X!==B.x||Y!==B.z)&&I(ie,B={...B,x:X,z:Y})}for(const ie in b){const B=b[ie];if(!B.by)continue;const Q=b[B.by];!Q||Q.held!==Number(ie)?I(ie,{...B,by:0}):(Q.x!==B.x||Q.z!==B.z)&&I(ie,{...B,x:Q.x,z:Q.z})}if(N){const ie=[];for(let U=0;U<v.length;U+=3)v[U]===Lm&&ie.push(U);const B=re&&Vt(re,"watchman")?6e3:4e3;let Q=-1;D=D.map((U,O)=>{let H=U,X=-1,Y=-1;for(const T of ie)if($n(H.x,H.z,v[T+1],v[T+2],7e3)){Y=T,X=Math.floor(v[T+2]/1e3)*e+Math.floor(v[T+1]/1e3);break}if(Y>=0&&$n(H.x,H.z,v[Y+1],v[Y+2],700))return H.set!==3||H.wait<S-1?{...H,wait:S+$M,say:S,set:3,line:Xn(S,O)%5}:S>=H.wait?(Q=Y,{...H,set:0,wait:S}):H;if(X<0){if(S<H.wait)return H;if(Math.floor(H.z/1e3)*e+Math.floor(H.x/1e3)===H.goal){const W=Nm(x)?t.hall:t.npcs[O].goals,oe=W[Xn(S,O,7)%W.length];return{...H,goal:oe,wait:S+St(3)+Xn(S,O)%St(6)}}X=H.goal}const ne=a(X),ce=Math.floor(H.x/1e3),me=Math.floor(H.z/1e3);let be=ce,Ae=me,F=ne[me*e+ce]<0?16384:ne[me*e+ce];for(const[T,W]of[[1,0],[-1,0],[0,1],[0,-1]]){const oe=ne[(me+W)*e+ce+T];oe>=0&&oe<F&&(F=oe,be=ce+T,Ae=me+W)}const We=t.doorAt[Ae*e+be];We&&!w[We-1]&&(w=w.map((T,W)=>W===We-1?1:T));const Me=be*1e3+500,Ne=Ae*1e3+500,de=Me-H.x,Pe=Ne-H.z,xe=Math.abs(de)+Math.abs(Pe);if(xe===0)return H;const L=Math.min(SM,xe);return{...H,x:H.x+Math.trunc(de*L/xe),z:H.z+Math.trunc(Pe*L/xe)}}),Q>=0&&(v=v.filter((U,O)=>O<Q||O>=Q+3));const $={};D=D.map((U,O)=>{let H=U;for(const X in b){const Y=b[X];if(Y.role!==wt||Y.hp<=0||Y.by||Y.cage>=0||Y.d===qt)continue;const ne=Vt(Y,"discreet")?B>>1:B;let ce=0;Y.form===Rn||!Y.mask?ce=$n(H.x,H.z,Y.x,Y.z,ne)?40:0:Y.outfit?ce=0:Y.mask===fn?ce=$n(H.x,H.z,Y.x,Y.z,2e3)?8:0:ce=$n(H.x,H.z,Y.x,Y.z,1500)?4:0,ce&&($[X]=($[X]??0)+ce,Y.sus+$[X]>=va&&S>=H.cool&&(E=[...E,Y.x,Y.z,S],H={...H,say:S,set:Y.form===Rn?2:0,line:Xn(S,O,Number(X))%(Y.form===Rn?5:25),cool:S+St(10)},$[X]=-va))}return H});for(const U in b){const O=b[U];if(O.role!==wt)continue;const H=$[U]===void 0?Math.max(0,O.sus-(S%2?5:0)):Math.max(0,Math.min(va,O.sus+$[U]));H!==O.sus&&I(U,{...O,sus:H})}k.some(U=>U&&U<=S)&&(k=k.map(U=>U&&U<=S?0:U)),M.length&&M[2]<S-el*2&&(M=M.slice(3)),E.length&&E[2]<S-Dm&&(E=E.slice(3))}let ee={...x,tick:S,players:b,doors:w,locks:g,items:v,trail:M,alerts:E,npcs:D,spots:k};if(N){const ie=Object.values(b).filter(B=>B.role===wt);(S>=x.started+x.length||ie.length&&ie.every(B=>B.hp<=0))&&(ee={...ee,phase:_a,winner:lf,ended:S})}return ee}function u(x,S){const b=Vt(x,"deep_pocket")?2:1,w=[...S];x.mask&&w.push(x.mask,x.x,x.z);let g=0;const v=x.bag.map((M,E)=>M?g<b?(g++,M):(w.push(M,x.x+(E-1)*400,x.z+400),0):0);return{p:{...x,form:Rn,act:-1,mask:0,bag:v},items:w}}function p(x,S){if(!m(x,S))return{...x,act:-1};const b=eo[S];let w=x.bag,g=x.mask;for(const[v,M]of b.need)for(let E=0;E<M;E++)v===fn&&!w.includes(fn)&&g===fn?g=0:w=rl(w,v);return(b.out===fn||b.out===as)&&!g?g=b.out:w=sa(w,b.out)??w,{...x,act:-1,bag:w,mask:g}}function m(x,S){const b=eo[S];if(!b)return!1;for(const[w,g]of b.need)if(x.bag.filter(M=>M===w).length+(w===fn&&x.mask===fn?1:0)<g)return!1;return!0}function _(x,S){if(x.$==="join"){const g=jM(x.name),v=S.players[x.pid];if(v)return v.name===g?S:{...S,players:{...S.players,[x.pid]:{...v,name:g,seen:S.tick}}};const M=S.phase===xn&&il(S,wt)<cf?wt:Pt,E={...hh(g,S.tick),role:M},D={...S,players:{...S.players,[x.pid]:E},order:[...S.order,x.pid]};return{...D,players:{...D.players,[x.pid]:h(D,x.pid,E)}}}if(!S.players[x.pid])return S;S.players[x.pid].seen!==S.tick&&(S={...S,players:{...S.players,[x.pid]:{...S.players[x.pid],seen:S.tick}}});const b=S.players[x.pid],w=(g,v={})=>({...S,...v,players:{...S.players,[x.pid]:g}});switch(x.$){case"here":return S;case"leave":return ph(S,x.pid);case"team":{if(S.phase!==xn||b.role===x.r||x.r>Pt||x.r===wt&&il(S,wt)>=cf||x.r===vt&&il(S,vt)>=1)return S;const g=w({...b,role:x.r});return{...g,players:{...g.players,[x.pid]:h(g,x.pid,g.players[x.pid])}}}case"start":return S.phase!==xn||mi(S)!==x.pid?S:d({...S,phase:os,started:S.tick,length:(Im.includes(x.mins)?x.mins:60)*60*bi,winner:0},!0);case"lobby":return S.phase!==xn&&mi(S)===x.pid?d({...S,phase:xn,winner:0},!1):S;case"role":return x.r>vt||b.role===Pt||b.held||b.by||b.cage>=0||b.hp<=0?S:w({...b,role:x.r,act:-1,form:li,mask:0,charges:nu});case"dir":return b.d===x.d||x.d>qt?S:w({...b,d:x.d,act:x.d===qt?b.act:-1});case"run":return b.run===x.on?S:w({...b,run:x.on})}if(b.role===Pt||S.phase===_a)return S;switch(x.$){case"melt":return R(S,x.pid,b);case"act":{const g=s(b);if(g>=0&&!b.held){const M=t.doors[g];if(Fi(b.x,b.z,M.tx*1e3+500,M.tz*1e3+500)<=r(S,b)){const D=y(S,x.pid,b);if(D!==S)return D}}const v=A(S,x.pid,b);return v!==S?v:y(S,x.pid,b)}case"door":return y(S,x.pid,b);case"torch":{if(b.role!==vt||!Li(b,S.tick)||!b.charges||S.phase!==os)return S;let g=[...S.torches,b.x,b.z,S.tick];g.length/3>Zr(b)&&(g=g.slice(3));const v=b.charges===Zr(b)?S.tick+fh:b.nextCharge;return w({...b,charges:b.charges-1,nextCharge:v},{torches:g})}case"craft":return b.role!==wt||!Li(b,S.tick)||b.form!==li||!m(b,x.r)?S:w({...b,d:qt,act:nl+x.r,actStart:S.tick,actEnd:S.tick+DM});case"drop":{const g=b.bag[x.slot];return!g||b.role!==wt||!Li(b,S.tick)?S:w({...b,bag:b.bag.map((v,M)=>M===x.slot?0:v)},{items:[...S.items,g,b.x,b.z]})}case"item":return C(S,x.pid,b,x.slot)}return S}function y(x,S,b){if(!Li(b,x.tick)||b.form===Rn)return x;const w=s(b);if(w<0)return x;if(x.doors[w]){const M=t.doors[w];return i(x,M.tx,M.tz)?x:{...x,doors:x.doors.map((E,D)=>D===w?0:E)}}if(b.role===vt)return{...x,doors:x.doors.map((M,E)=>E===w?1:M)};if(x.tick<x.bellUntil||b.act===w)return x;let g=Vt(b,"slippery")?St(1):IM;const v=x.locks[w];if(v&&!ra(b,na+v-1)){if(!ra(b,ga))return x;g=LM}return{...x,players:{...x.players,[S]:{...b,d:qt,act:w,actStart:x.tick,actEnd:x.tick+g}}}}function h(x,S,b){let w=t.spawnX+500,g=t.spawnZ+500;if(b.role===vt)w=t.hunterX,g=t.hunterZ;else{const v=x.order.filter(M=>x.players[M]&&x.players[M].role===b.role).indexOf(S);for(let M=Math.max(0,v)+(b.role===Pt?10:0);M<v+60;M++){const E=M%5,D=E%2?1:-1,k=t.spawnX+500+D*(E+1>>1)*1200,I=t.spawnZ+500+Math.floor(M/5)%6*1200;if(!n(x,k,I)){w=k,g=I;break}}}return{...b,x:w,z:g}}function d(x,S){const b={...x,doors:t.doors.map(()=>0),locks:t.doors.map(g=>g.lock),torches:[],trail:[],alerts:[],delivered:0,bellUntil:0,spots:[],items:[],npcs:[]};if(S){const g=[],v=new Set;for(let E=1;E<=3;E++){const D=[];for(let k=0;k<t.keySpots.length;k+=3)t.keySpots[k+2]<E&&!v.has(k)&&D.push(k);for(let k=0;k<VM&&D.length;k++){const I=D.splice(Xn(x.tick,E,k)%D.length,1)[0];v.add(I),g.push(na+E-1,t.keySpots[I],t.keySpots[I+1])}}const M=Array.from({length:t.pieces.length/2},(E,D)=>D);for(const E of lo){const D=M.splice(Xn(x.tick,E)%M.length,1)[0];g.push(E,t.pieces[D*2],t.pieces[D*2+1])}b.items=g,b.spots=t.spots.filter((E,D)=>D%3===0).map(()=>0),b.npcs=t.npcs.map((E,D)=>{const k=E.goals[Xn(x.tick,D)%E.goals.length];return{kind:E.kind,x:k%t.size*1e3+500,z:Math.floor(k/t.size)*1e3+500,goal:k,wait:0,say:-999,set:0,line:0,cool:0}})}const w={};for(const g in x.players){const v=x.players[g],M=v.role===vt?tu.length:eu.length,E=Xn(x.tick,Number(g))%M,D=(E+1+Xn(x.tick,Number(g),3)%(M-1))%M;let k={...hh(v.name,v.seen),role:v.role,perks:S&&v.role!==Pt?[E,D]:[]};k=h(b,Number(g),k),v.role===vt&&(k={...k,stam:hf(k),charges:Zr(k)}),w[g]=k}return{...b,players:w}}function R(x,S,b){if(b.role!==wt||!Li(b,x.tick))return x;if(b.form===li){const w=u(b,x.items);return{...x,items:w.items,players:{...x.players,[S]:w.p}}}return n(x,b.x,b.z)||b.melt>=$s*6/10?x:{...x,players:{...x.players,[S]:{...b,form:li,reformEnd:x.tick+UM}}}}function C(x,S,b,w){const g=b.bag[w];if(!g||b.role!==wt||!Li(b,x.tick))return x;const v=b.bag.map((E,D)=>D===w?0:E),M=(E,D={})=>({...x,...D,players:{...x.players,[S]:E}});if(g===fn||g===as)return b.form===Rn?x:M({...b,mask:g,bag:b.mask?v.map((E,D)=>D===w?b.mask:E):v});if(g===lh){for(let E=0;E<x.torches.length;E+=3)if($n(b.x,b.z,x.torches[E],x.torches[E+1],2e3))return M({...b,bag:v},{torches:x.torches.filter((D,k)=>k<E||k>=E+3)});return M({...b,bag:v,melt:0})}return M({...b,bag:v},{items:[...x.items,g,b.x,b.z]})}function A(x,S,b){if(!Li(b,x.tick))return x;const w={...x.players},g=(ee,ie,B)=>$n(b.x,b.z,ee,ie,B),v=()=>t.cages.findIndex(ee=>g(ee.x,ee.z,Qc)),M=ee=>Object.keys(x.players).find(ie=>x.players[ie].cage===ee);if(b.role===vt){if(b.held){const $=x.players[b.held];if(w[S]={...b,held:0},!$)return{...x,players:w};const U=v();if(U>=0&&!M(U)){const O=(Math.ceil($.hp/cs)-1)*cs;w[b.held]={...$,by:0,cage:U,x:t.cages[U].x,z:t.cages[U].z,d:qt,burnTo:O,nextBurn:x.tick,act:-1}}else w[b.held]={...$,by:0};return{...x,players:w}}if(g(t.bell.x,t.bell.z,ia)&&x.tick>=b.bellReady){const $=x.doors.map((U,O)=>U&&!i(x,t.doors[O].tx,t.doors[O].tz)?0:U);return w[S]={...b,bellReady:x.tick+(Vt(b,"bell_ringer")?dh/2:dh)},{...x,players:w,doors:$,bellUntil:x.tick+WM}}let ee="",ie=Vr*Vr+1,B=-1;for(const $ in x.players){const U=x.players[$];if(U.role!==wt||U.by||U.cage>=0||U.hp<=0)continue;const O=Fi(b.x,b.z,U.x,U.z);O<ie&&(ie=O,ee=$)}if(x.npcs.forEach(($,U)=>{const O=Fi(b.x,b.z,$.x,$.z);O<ie&&(ie=O,B=U,ee="")}),B>=0){w[S]={...b,stunUntil:x.tick+GM,d:qt};const $=x.npcs.map((U,O)=>O===B?{...U,say:x.tick,set:1,line:Xn(x.tick,O)%15}:U);return{...x,players:w,npcs:$}}if(!ee)return x;const Q=x.players[ee];return Vt(Q,"cheeky")&&!(Q.used&1)?(w[ee]={...Q,used:Q.used|1},w[S]={...b,stunUntil:x.tick+St(1)},{...x,players:w}):(w[S]={...b,held:Number(ee),act:-1},w[ee]={...Q,by:S,act:-1,x:b.x,z:b.z},{...x,players:w})}const E=v();if(E>=0&&M(E)&&M(E)!==String(S))return w[S]={...b,d:qt,act:tl+E,actStart:x.tick,actEnd:x.tick+kM},{...x,players:w};if(g(t.throne.x,t.throne.z,ia)){let ee=x.delivered,ie=b.bag;if(lo.forEach((B,Q)=>{ie.includes(B)&&(ee|=1<<Q,ie=rl(ie,B))}),ee===7&&b.mask&&b.form===li)return w[S]={...b,bag:ie,x:t.throne.x,z:t.throne.z,d:qt},{...x,players:w,delivered:ee,phase:_a,winner:wM,ended:x.tick};if(ee!==x.delivered)return w[S]={...b,bag:ie},{...x,players:w,delivered:ee}}const D=t.racks.find(ee=>g(ee.x,ee.z,ia));if(D&&b.form===Rn)return w[S]={...b,outfit:b.outfit===D.kind?0:D.kind},{...x,players:w};const k=b.form===Rn?Vt(b,"deep_pocket")?2:1:Qf,I=KM(b)<k;if(g(t.well.x,t.well.z,ia)&&I&&b.form===li)return w[S]={...b,bag:sa(b.bag,lh)},{...x,players:w};let N=-1,re=-1,j=Vr*Vr+1;for(let ee=0;ee<x.items.length;ee+=3){const ie=Fi(b.x,b.z,x.items[ee+1],x.items[ee+2]);ie<j&&(j=ie,N=ee)}for(let ee=0;ee<t.spots.length;ee+=3){if(x.spots[ee/3])continue;const ie=Fi(b.x,b.z,t.spots[ee+1],t.spots[ee+2]);ie<j&&(j=ie,re=ee,N=-1)}if(N>=0){const ee=x.items[N],ie=x.items.filter((B,Q)=>Q<N||Q>=N+3);return(ee===fn||ee===as)&&!b.mask&&b.form===li?(w[S]={...b,mask:ee},{...x,players:w,items:ie}):I?(w[S]={...b,bag:sa(b.bag,ee)},{...x,players:w,items:ie}):x}if(re>=0&&I){w[S]={...b,bag:sa(b.bag,t.spots[re])};const ee=x.spots.map((ie,B)=>B===re/3?x.tick+XM:ie);return{...x,players:w,spots:ee}}return x}return{on_tick:f,on_post:_,blocked:n}}function ph(t,e){if(!t.players[e])return t;const n={};for(const i in t.players){if(Number(i)===e)continue;const r=t.players[i];n[i]=r.held===e?{...r,held:0}:r.by===e?{...r,by:0}:r}return{...t,players:n,order:t.order.filter(i=>i!==e)}}const Jr=["T#######################T#######################T","#,,,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#,,z,,|,,,k,|,,,,,,,,,,,K,,,,,,,,,,,|,,,,,|,,,k,#","#,,,n,|,,p,,|,,,,,,,,,,,,,,,,,,,,,,,|,,p,,|,,,,,#","#,p,,,|,,,,,|,,,,,,,,,,,,,,,,,p,,,,,|,,,,,|,,p,,#","#,,,,,|,,,,,|,,,,,,,k,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#,k,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,k,,,|,,,,,#","#,,,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#||D|||||2||||||||||||||3||||||||||||||1|||||2||#","#....m........................m...............k.#","#.k...............m.........................m...#","#|||||D|||||||||||||||||D|||||||||||||||||1|||||#","#,,,,,,,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#,y,c,,,,p,,|,k,,,,,,,,,,,,,,,,,,,k,|,,,,,,,,,x,#","#,,,,,,,,c,,|,,,n,,,,,,,,,,,n,,,,,,,|,,,p,,,,,k,#","T,,,,,,,,,,,|,,,,,p,,,,,,,,,,,,,,,,,|,,,,,,,,,,,T","#|||||D||||||,,,,,,,,,,,,,k,,,,,,,,,||||||D|||||#","#,,,,,,,,,,,|,,,,,,,,,n,,,,,,,,,,,,,|,,,,,,,,,,,#","#,,,,,,,k,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#,,c,,,,,,,,D,,,,,,,,,,,,,,,,,p,,,,,|,,,,,,,p,,,#","#,,,,,,,c,k,|,,,,,,n,,,,,,,,,,,,n,,,|,,k,,,,,,,,#","#,,,,,,,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#|||||D|||||||||||||||||D|||||||||||||||||1|||||#","#...............................................#","#.......w...................................w...#","#...........m...................k...............#","#...W...........k.......m...............A.......#","#...................................m...........#","#..k................w.......w................k..#","#...............................................#","T#######################D#######################T"],JM={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate",1:"fence_gate",2:"fence_gate",3:"fence_gate"},mh={D:0,1:1,2:2,3:3},QM=["","#e8453c","#3f7fe0","#f2c43a"],eS=new Set(["K","p","x","y","z","n","c"]),_h=/[KWApkxyznmcw]/,tS=["servant","cook","noble","guard"],nS=[[0,"ncm"],[0,"ncm"],[0,"cm"],[0,"nm"],[1,"c"],[1,"c"],[2,"n"],[2,"n"],[2,"nm"],[3,"wm"],[3,"wm"],[3,"w"]];function iS(t,e,n){const i=Jr.length,r=Jr[0].length,s=t.size;for(const M of Jr)if(M.length!==r)throw new Error("castle rows differ in length");for(let M=-3;M<i+4;M++)for(let E=-3;E<r+3;E++){const D=e+E,k=n+M;if(!t.inBounds(D,k))continue;const I=k*s+D;t.objects[I]=null,(t.ground[I]===Nt.Water||t.ground[I]===Nt.Sand)&&(t.ground[I]=Nt.Grass)}for(let M=i+3;M<i+11;M++)for(let E=(r>>1)-6;E<=(r>>1)+6;E++)t.inBounds(e+E,n+M)&&(t.objects[(n+M)*s+e+E]=null);const o=[],a={},c=[],l=new Uint8Array(s*s);for(let M=0;M<i;M++)for(let E=0;E<r;E++){const D=Jr[M][E],k=e+E,I=n+M,N=I*s+k;D===","||eS.has(D)?t.floor[N]=vn.Wood:(D==="."||_h.test(D))&&(t.floor[N]=vn.Cobble),_h.test(D)&&(a[D]??(a[D]=[])).push(k,I),"xyz".includes(D)&&c.push({x:k*1e3+500,z:I*1e3+500,kind:"xyz".indexOf(D)+1}),D==="W"&&t.place("well",k,I,()=>.5),"T#|".includes(D)&&(l[N]=1);const re=JM[D];re&&(t.place(re,k,I,()=>.5),D in mh&&o.push({tx:k,tz:I,lock:mh[D]}))}const f=(M,E)=>[M*1e3+500,E*1e3+500],u=M=>({x:f(a[M][0],a[M][1])[0],z:f(a[M][0],a[M][1])[1]}),p=new Uint8Array(s*s),m=new Uint16Array(s*s);o.forEach((M,E)=>m[M.tz*s+M.tx]=E+1);for(let M=0;M<s;M++)for(let E=0;E<s;E++){const D=M*s+E,k=t.objectAt(E,M);p[D]=!m[D]&&(!t.walkable(E,M)||k&&k.def.radius>=.2)?1:0}const _=p.slice();for(const M of o)M.lock&&(_[M.tz*s+M.tx]=1);const y=new Int8Array(s*s).fill(-1);for(let M=0;M<=3;M++){const E=[];if(M===0){const D=(n+i+2)*s+e+(r>>1);y[D]=0,E.push(D)}else for(let D=0;D<s*s;D++)y[D]>=0&&E.push(D);for(let D=0;D<E.length;D++){const k=E[D],I=k%s,N=k/s|0;for(const[re,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const ee=(N+j)*s+I+re;if(I+re<0||N+j<0||I+re>=s||N+j>=s||y[ee]>=0||p[ee])continue;const ie=m[ee]?o[m[ee]-1]:null;ie&&ie.lock>M||(y[ee]=M,E.push(ee))}}}const h=[],d=a.k??[];for(let M=0;M<d.length;M+=2)h.push(...f(d[M],d[M+1]),Math.max(0,y[d[M+1]*s+d[M]]));for(let M=0;M<10;M++){const E=M/10*Math.PI*2,D=Math.round(e+r/2+Math.cos(E)*(r/2+5)),k=Math.round(n+i/2+Math.sin(E)*(i/2+5));for(let I=0;I<4;I++){const N=(k+I)*s+D;if(t.inBounds(D,k+I)&&!p[N]&&y[N]===0){h.push(...f(D,k+I),0);break}}}const R={twig_bush:1,grass:2,berry_bush:3,stones:4},C=[],A=e+r/2,x=n+i/2;for(let M=0;M<s;M++)for(let E=0;E<s;E++){const D=t.objectAt(E,M),k=D&&R[D.def.id];!k||Math.hypot((E-A)/(r/2+14),(M-x)/(i/2+14))>1||k===2&&(E*7+M*13)%4||C.push(k,...f(E,M))}const S=M=>{const E=[];for(const D of M){const k=a[D]??[];for(let I=0;I<k.length;I+=2)y[k[I+1]*s+k[I]]===0&&E.push(k[I+1]*s+k[I])}return E},b=nS.map(([M,E])=>({kind:M,goals:S(E)})),w=S("n").filter(M=>{const E=M%s-e,D=Math.floor(M/s)-n;return E>12&&E<36&&D>11&&D<22}),g=a.p??[];return{map:{size:s,solid:p,npcSolid:_,opaque:l,doorAt:m,doors:o,spawnX:(e+(r>>1))*1e3,spawnZ:(n+i+6)*1e3,hunterX:u("A").x-3e3,hunterZ:u("A").z,cages:[[-2,5],[r+1,5],[-2,i-6],[r+1,i-6]].map(([M,E])=>({x:(e+M)*1e3+500,z:(n+E)*1e3+500})),spots:C,pieces:g.flatMap((M,E)=>E%2?[]:f(M,g[E+1])),keySpots:h,throne:u("K"),well:u("W"),bell:u("A"),racks:c,npcs:b,hall:w}}}const rS=[["W A S D","Move"],["Space / F","Use what is near: door, pick up, gather, throne, well, clothes rack, free a friend"],["1 2 3","Use an item (or click it); right click drops it"],["C","Melt into a puddle / back (a puddle slips under doors and changes clothes)"],["Q E","Turn the camera"],["Wheel","Zoom"],["Esc","Menu"]],sS=[["W A S D","Move"],["Shift","Run"],["Space / F","Use what is near: door, grab a slime, put it in a cage, ring the bell"],["R","Put down a torch (slimes melt near it)"],["Q E","Turn the camera"],["Wheel","Zoom"],["Esc","Menu"]],oS={[wt]:"Find the crown, the sceptre and the seal, bring them to the throne, then sit on it wearing a mask.",[vt]:"Catch the slimes and burn them in the cages before time runs out."};function fi(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function km(t){const e=fi("div","vs-help"),n=(i,r,s)=>{const o=fi("div","vs-help-side");o.append(fi("div","vs-help-title",r),fi("div","vs-help-goal",oS[i]));for(const[a,c]of s){const l=fi("div","vs-help-row");l.append(fi("span","vs-key",a),fi("span","",c)),o.append(l)}return o};return t!==vt&&e.append(n(wt,"Slime",rS)),t!==wt&&e.append(n(vt,"Hunter",sS)),e}class aS{constructor(){q(this,"btn",fi("button","vs-help-btn","?"));q(this,"card",fi("div","vs-panel vs-help-pop"));q(this,"role",-1);document.body.append(this.btn,this.card),this.card.style.display="none",this.btn.title="Controls",this.btn.onclick=()=>this.toggle()}toggle(){this.card.style.display=this.card.style.display==="none"?"flex":"none"}update(e,n){this.btn.style.display=e?"block":"none",e||(this.card.style.display="none"),n!==this.role&&(this.role=n,this.card.replaceChildren(km(n)))}}const pf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",iu=5;function cS(){let t="";for(let e=0;e<iu;e++)t+=pf[Math.floor(Math.random()*pf.length)];return t}function Fm(t){const e=t.toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===iu&&[...e].every(n=>pf.includes(n))?e:null}const lS=t=>`svh${t}#5648`,Om="vs-name",gh=["Wobble","Jelly","Puddin","Gloop","Squish","Blub","Mochi","Drip","Goo","Bloop"];function mf(){return localStorage.getItem(Om)||gh[Math.floor(Math.random()*gh.length)]}const vh=t=>_m(t).toDataURL();let Ua="",ru="";function Bm(){Ua||(Ua=vh("player"),ru=vh("vs_hunter"))}function ct(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function fS(t){Bm();const e=ct("div","vs-panel vs-start"),n=ct("div","vs-logo");n.innerHTML=`<img src="${Ua}"><span>vs</span><img src="${ru}">`;const i=ct("input","vs-input");i.maxLength=ff,i.placeholder="Your name",i.value=mf();const r=ct("button","vs-btn big","Create room"),s=ct("div","vs-row"),o=ct("input","vs-input code");o.maxLength=iu+2,o.placeholder="Code";const a=ct("button","vs-btn","Join");s.append(o,a),e.append(n,i,r,s),document.body.append(e);const c=()=>{const f=i.value.trim().slice(0,ff)||mf();return localStorage.setItem(Om,f),f};r.onclick=()=>t(c(),null);const l=()=>{const f=Fm(o.value);if(!f){o.classList.remove("bad"),o.offsetWidth,o.classList.add("bad");return}t(c(),f)};a.onclick=l,o.onkeydown=f=>{f.key==="Enter"&&l()},i.onkeydown=f=>{f.key==="Enter"&&t(c(),null)},i.focus()}class uS{constructor(e,n,i,r){q(this,"panel",ct("div","vs-panel vs-lobby"));q(this,"menu",ct("div","vs-panel vs-menu"));q(this,"sig","");q(this,"menuOpen",!1);q(this,"mins",60);q(this,"help",ct("div","vs-panel vs-lobby-help"));q(this,"helpRole",-1);this.code=e,this.pid=n,this.act=i,this.dev=r,Bm(),document.body.append(this.panel,this.menu,this.help),this.menu.style.display="none"}link(){return`${location.origin}${location.pathname}?code=${this.code}`}toggleMenu(e){if(this.menuOpen=!this.menuOpen,this.menu.style.display=this.menuOpen?"flex":"none",!this.menuOpen)return;if(this.menu.replaceChildren(),mi(e)===this.pid&&e.phase!==xn){const r=ct("button","vs-btn","Back to lobby");r.onclick=()=>{this.act.toLobby(),this.toggleMenu(e)},this.menu.append(r)}const n=ct("button","vs-btn","Leave room");n.onclick=()=>this.act.leave();const i=ct("button","vs-btn ghost","Back");i.onclick=()=>this.toggleMenu(e),this.menu.append(n,i)}update(e){var A;if(e.phase!==xn){this.panel.style.display="none",this.help.style.display="none",this.sig="";return}this.panel.style.display="flex",this.help.style.display="flex";const n=((A=e.players[this.pid])==null?void 0:A.role)??Pt;n!==this.helpRole&&(this.helpRole=n,this.help.replaceChildren(km(n)));const i=JSON.stringify([e.order,e.order.map(x=>{var S,b;return[(S=e.players[x])==null?void 0:S.role,(b=e.players[x])==null?void 0:b.name]})]);if(i===this.sig)return;this.sig=i;const r=e.players[this.pid],s=mi(e)===this.pid,o=this.panel;o.replaceChildren();const a=ct("div","vs-code");a.append(ct("span","",this.code));const c=ct("button","vs-btn small","🔗");c.title="Copy link",c.onclick=()=>{var x;(x=navigator.clipboard)==null||x.writeText(this.link()),c.textContent="✓",setTimeout(()=>c.textContent="🔗",1200)},a.append(c),o.append(a);const l=(x,S,b)=>{const w=ct("div","vs-team"+((r==null?void 0:r.role)===x?" mine":"")),g=e.order.filter(E=>{var D;return((D=e.players[E])==null?void 0:D.role)===x}),v=ct("div","vs-team-head");v.innerHTML=`<img src="${S}"><b>${g.length}/${b}</b>`,w.append(v);for(let E=0;E<b;E++){const D=g[E],k=ct("div","vs-slot"+(D?"":" empty"));D&&(k.textContent=e.players[D].name,D===mi(e)&&k.prepend(ct("i","crown","👑")),D===this.pid&&k.classList.add("me")),w.append(k)}const M=g.length>=b;return r&&r.role!==x&&!M&&(w.classList.add("pick"),w.title=x===vt?"Be the hunter":"Be a slime",w.onclick=()=>this.act.team(x)),w},f=ct("div","vs-teams");f.append(l(wt,Ua,cf),l(vt,ru,1)),o.append(f);const u=e.order.filter(x=>{var S;return((S=e.players[x])==null?void 0:S.role)===Pt}),p=ct("div","vs-watch"+((r==null?void 0:r.role)===Pt?" mine":""));p.append(ct("span","eye","👁"));for(const x of u){const S=ct("span","vs-chip"+(x===this.pid?" me":""),e.players[x].name);x===mi(e)&&S.prepend(ct("i","crown","👑")),p.append(S)}r&&r.role!==Pt&&(p.classList.add("pick"),p.title="Watch",p.onclick=()=>this.act.team(Pt)),o.append(p);const m=e.order.filter(x=>{var S;return((S=e.players[x])==null?void 0:S.role)===wt}).length,_=e.order.filter(x=>{var S;return((S=e.players[x])==null?void 0:S.role)===vt}).length,y=this.dev||m>=1&&_===1,h=ct("div","vs-len");for(const x of Im){const S=ct("button","vs-btn small"+(x===this.mins?" on":""),`${x} min`);S.title=`${x} min`,S.disabled=!s,S.onclick=()=>{this.mins=x,this.sig=""},h.append(S)}o.append(h);const d=ct("button","vs-btn big","Start");d.disabled=!s||!y,s||(d.title="The host starts"),d.onclick=()=>this.act.start(this.mins);const R=ct("button","vs-btn ghost","Leave");R.onclick=()=>this.act.leave();const C=ct("div","vs-row");C.append(R,d),o.append(C)}}const dS=["Did that man just... jiggle?","Sir, you're dripping on the carpet.","Strange. My pudding has legs.","Is it raining indoors again?","That guard is wobbling. Must be the wine.","Excuse me, your face is sliding.","Who let the jelly out of the kitchen?","I could swear that barrel blinked.","Hmm. Smells like wet bread.","Your shoes are... where are your shoes?","Mother always said never trust a shiny nobleman.","Did someone spill the soup? It's moving.","Odd fellow. Very... round.","He ate the doormat. The whole doormat.","Was that a squelch? I heard a squelch.","Sir, your mask is upside down.","I'm telling the cook her jelly escaped again.","Funny, I don't remember hiring anyone blue.","That's no way to walk up stairs. Or to walk at all.","Bless you. Wait, was that a sneeze or a bubble?","I've seen slimes before, you know. Not that you are one. Are you?","Lovely complexion. Very... translucent.","Hey! Stop melting on the tapestry!","Somebody fetch a bucket. And maybe a guard.","The floor is sticky. Why is the floor sticky?"],hS=["Sir, my face is my own, thank you.","Poke me again and I'm calling my mother.","Yes, I'm solid. Want to check my teeth too?","I am a cook. That's gravy, not slime.","Personal space, hunter. Personal space.","Twenty years in this castle and nobody ever poked me before.","If I were a slime, would I be this sweaty?","Careful, that nose is real and it bruises.","I'm ticklish! Stop it!","You missed a spot. The slime went that way. Probably.","Do I look wobbly to you? Don't answer that.","I'll have you know I'm mostly bones.","Another inspection? I'll start charging.","The only thing green here is your judgement.","Not a slime. Just had a long day."],pS=["Step back from the fire, friend, you're getting runny.","Is he sweating or is he... leaking?","Close the window, the duke is evaporating.","Too much soup, not enough man.","He's going all gooey by the hearth again."],mS=["Did he just eat the candle?","That was my hat!","Manners! We use plates here!","He swallowed the key. Whole. Without chewing.","Is that... chewing? With his whole body?"],pr={1:"item_twig",2:"item_cut_grass",3:"item_berries",4:"item_stone",5:"item_crude_mask",6:"item_painted_mask",7:"item_lockpick",8:"item_water_bucket",9:"item_bait",10:"item_key_red",11:"item_key_blue",12:"item_key_yellow",13:"item_crown",14:"item_sceptre",15:"item_seal"},Os={1:"Twig",2:"Grass",3:"Berries",4:"Stone",5:"Crude mask",6:"Painted mask",7:"Lockpick",8:"Bucket of water",9:"Pudding bait",10:"Red key",11:"Blue key",12:"Yellow key",13:"Crown",14:"Sceptre",15:"Royal seal"},xh={slippery:["💧","Slippery: opens doors in 1 s"],deep_pocket:["👝","Deep pocket: a puddle keeps 2 things"],cool:["❄️","Cool: melts slower"],discreet:["🤫","Discreet: people notice from half as far"],quick:["💨","Quick: a bit faster"],cheeky:["😜","Cheeky: slips out of the hunter’s hand once"],dry_goo:["🏜️","Dry goo: the trail lasts 10 s"],locksmith:["🗝️","Locksmith: the first lockpick doesn’t break"],nose:["👃","Nose: the trail lasts twice as long"],torchbearer:["🔥","Torchbearer: one more torch"],strong_arm:["💪","Strong arm: runs while carrying"],lungs:["🫁","Lungs: runs longer"],bell_ringer:["🔔","Bell ringer: the bell comes back twice as fast"],watchman:["👁️","Watchman: people notice from farther"]},_S=["","vs_rack_guard","vs_rack_cook","vs_rack_noble"],gS=["","Guard’s clothes","Cook’s clothes","Noble’s clothes"],bh=new Map;function qr(t){let e=bh.get(t);return e||bh.set(t,e=_m(t).toDataURL()),e}function Lt(t,e="",n){const i=document.createElement(t);return e&&(i.className=e),n==null||n.append(i),i}const vS=t=>{const e=Math.ceil(t/bi);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};class xS{constructor(e){q(this,"top",Lt("div","vs-top",document.body));q(this,"clock",Lt("span","vs-clock",this.top));q(this,"pieces",lo.map(e=>{const n=Lt("img","vs-piece",this.top);return n.src=qr(pr[e]),n.title=Os[e],n}));q(this,"feast",Lt("span","vs-flag",this.top));q(this,"bottom",Lt("div","vs-bottom",document.body));q(this,"end",Lt("div","vs-panel vs-end",document.body));q(this,"sig","");q(this,"endSig","");this.act=e,this.feast.textContent="🍰",this.feast.title="The banquet: everyone in the hall",this.end.style.display="none"}update(e,n,i){const r=e.players[n],s=e.phase!==0&&!!r;if(this.top.style.display=e.phase===0?"none":"flex",this.bottom.style.display=s&&r.role!==2?"flex":"none",e.phase===0){this.end.style.display="none",this.endSig="";return}if(this.clock.textContent=vS(e.phase===os?YM(e):0),this.pieces.forEach((c,l)=>c.classList.toggle("got",!!(e.delivered&1<<l))),this.feast.style.display=Nm(e)?"inline":"none",this.endBanner(e,n),!r||r.role===2)return;const o=JSON.stringify([r.role,r.bag,r.mask,r.outfit,r.perks,r.form,r.charges,r.role===vt?0:eo.map((c,l)=>this.can(r,l))]);o!==this.sig&&(this.sig=o,this.build(e,n));const a=(c,l)=>{const f=this.bottom.querySelector(c);f&&f.style.setProperty("--f",String(Math.max(0,Math.min(1,l))))};if(r.role===wt)a(".melt",r.melt/$s),a(".sus",r.sus/va);else{a(".breath",r.stam/hf(r));const c=Math.max(0,r.nextCharge-e.tick);a(".torch-next",r.charges>=Zr(r)?1:1-c/(20*bi)),a(".bell",r.bellReady<=e.tick?1:1-(r.bellReady-e.tick)/(60*bi))}}can(e,n){return eo[n].need.every(([i,r])=>e.bag.filter(s=>s===i).length+(i===fn&&e.mask===fn?1:0)>=r)}build(e,n){const i=e.players[n],r=this.bottom;r.replaceChildren();const s=(a,c,l="")=>{const f=Lt("div","vs-slot2 "+l,r);if(a){const u=Lt("img","",f);u.src=qr(a)}return f.title=c,f},o=(a,c,l)=>{const f=Lt("div","vs-meter "+a,r);return f.title=l,Lt("span","",f).textContent=c,Lt("i","",f),f};if(i.role===wt){s(i.mask?pr[i.mask]:"",i.mask?Os[i.mask]:"Mask","mask"+(i.mask?"":" empty-mask")),s(_S[i.outfit],i.outfit?gS[i.outfit]:"Clothes","outfit"),Lt("div","vs-gap",r);for(let a=0;a<Qf;a++){const c=i.bag[a],l=s(c?pr[c]:"",c?Os[c]:"","bag");Lt("b","num",l).textContent=String(a+1),l.onclick=()=>this.act.use(a),l.oncontextmenu=f=>{f.preventDefault(),this.act.drop(a)}}Lt("div","vs-gap",r),eo.forEach((a,c)=>{const l=s(pr[a.out],Os[a.out]+" ← "+a.need.map(([f,u])=>(u>1?u+" ":"")+Os[f]).join(" + "),"craft");this.can(i,c)?l.onclick=()=>this.act.craft(c):l.classList.add("off")}),Lt("div","vs-gap",r),o("melt","🫠","Melting"),o("sus","👀","Suspicion")}else{for(let a=0;a<Zr(i);a++)s("item_torch","Torch (R)","torch"+(a<i.charges?"":" off"));o("torch-next","🔥","Next torch"),o("breath","💨","Breath (Shift)"),o("bell","🔔","Alarm bell")}Lt("div","vs-gap",r);for(const a of i.perks){const c=(i.role===vt?tu:eu)[a],l=Lt("div","vs-perk",r);l.textContent=xh[c][0],l.title=xh[c][1]}}endBanner(e,n){if(e.phase!==_a){this.end.style.display="none",this.endSig="";return}const i=`${e.winner}:${mi(e)===n}`;if(this.end.style.display="flex",i===this.endSig)return;this.endSig=i;const r=this.end;r.replaceChildren();const s=Lt("div","vs-logo",r);if(s.innerHTML=e.winner===lf?`<img src="${qr("vs_hunter")}">`:`<img src="${qr("vs_masked_painted")}"><img src="${qr("item_crown")}">`,Lt("div","vs-end-title",r).textContent=e.winner===lf?"The hunter wins":"A slime is king!",mi(e)===n){const o=Lt("button","vs-btn big",r);o.textContent="Back to lobby",o.onclick=()=>this.act.toLobby()}}}const nc=new URLSearchParams(location.search),Na=nc.get("dev")==="1",ka=Fm(nc.get("code")??""),fo=ka?lS(ka):nc.get("room");fo||fS((t,e)=>{const n=new URLSearchParams(location.search);n.delete("room"),n.set("code",e??cS()),localStorage.setItem("vs-name",t),location.search="?"+n.toString()});let uo=0;for(const t of fo??"svhSTART#0000")uo=Math.imul(uo,31)+t.charCodeAt(0)|0;uo=Math.abs(uo)%1e5;const Qt=Hy(112,uo);var Uh;for(let t=0;t<Qt.objects.length;t++)((Uh=Qt.objects[t])==null?void 0:Uh.def.id)==="mine_entrance"&&(Qt.objects[t]=null);const bS=Math.floor(Qt.size/2)-(Jr[0].length>>1),yS=Math.floor(Qt.size/2)-(Jr.length>>1)-6,MS=iS(Qt,bS,yS),Mt=MS.map,yh=ZM(Mt);let lt=Number(sessionStorage.getItem("vs-pid"));lt||(lt=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(lt)));const SS="wss://d3vuwrhag9ia0q.cloudfront.net",wS=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),qs=nc.get("server")??(wS?"local":"cloud"),ES=qs==="official"?void 0:qs==="local"?`ws://${location.hostname}:8080`:qs==="cloud"?SS:qs,Ht=fo?new Jl.game({server:ES,room:fo,initial:Um(Mt),on_tick:yh.on_tick,on_post:yh.on_post,packer:qM,tick_rate:bi,tolerance:gM,on_desync:t=>console.error("desync",t),smooth:(t,e)=>{const n=e.players[lt];return n?{...t,players:{...t.players,[lt]:n}}:t}}):null;let ho=!1;Ht==null||Ht.on_sync(()=>{ho=!0,Ht.post({$:"join",pid:lt,name:mf()})});Ht&&setInterval(()=>ho&&Ht.post({$:"here",pid:lt}),5e3);const nn=t=>ho&&(Ht==null?void 0:Ht.post(t)),TS=()=>{nn({$:"leave",pid:lt}),setTimeout(()=>location.search="",150)},Bs=ka&&Ht?new uS(ka,lt,{team:t=>nn({$:"team",pid:lt,r:t}),start:t=>nn({$:"start",pid:lt,mins:t}),leave:TS,toLobby:()=>nn({$:"lobby",pid:lt})},Na):null,AS=new xS({use:t=>nn({$:"item",pid:lt,slot:t}),drop:t=>nn({$:"drop",pid:lt,slot:t}),craft:t=>nn({$:"craft",pid:lt,r:t}),toLobby:()=>nn({$:"lobby",pid:lt})}),zm=document.getElementById("game"),Fa=new vx({canvas:zm,antialias:!0});Fa.setPixelRatio(Math.min(devicePixelRatio,1.5));const Ln=new xx;Ln.background=new st("#1a1410");Ln.add(Zy(Qt));const Hm=new jy(Qt);Ln.add(Hm.mesh);const Mh=new nM(Ln,Qt,Hm),Vm=new mM(Qt),Oa=new dM(Qt);Ln.add(Vm.group,Oa.group);const Sh=Mt.doors.map(()=>0),wh=Mt.doors.map(()=>-1);for(const t of Mt.doors)t.lock&&Mm.set(`${t.tx},${t.tz}`,QM[t.lock]);function RS(t){t.locks.forEach((e,n)=>{if(e===wh[n])return;wh[n]=e;const i=`${Mt.doors[n].tx},${Mt.doors[n].tz}`;e?rf.add(i):rf.delete(i),Oa.dirty=!0}),t.doors.forEach((e,n)=>{if(e===Sh[n])return;Sh[n]=e;const i=Mt.doors[n],r=Qt.objectAt(i.tx,i.tz);r&&Qt.replace(r,e?"fence_gate_open":"fence_gate"),Oa.dirty=!0})}const Gm={twig_bush:"twig_bush_empty",berry_bush:"berry_bush_empty",grass:"grass_cut",stones:"stones_bare"},CS=Object.fromEntries(Object.entries(Gm).map(([t,e])=>[e,t])),Eh=[];function PS(t){for(let e=0;e*3<Mt.spots.length;e++){const n=t.spots[e]?1:0;if((Eh[e]??0)===n)continue;Eh[e]=n;const i=Qt.objectAt(Math.floor(Mt.spots[e*3+1]/1e3),Math.floor(Mt.spots[e*3+2]/1e3)),r=i&&(n?Gm[i.def.id]:CS[i.def.id]);if(!i||!r)continue;Mh.remove(i);const s=Qt.replace(i,r);s&&Mh.add(s)}}const Gt=new Sy(innerWidth/innerHeight);Gt.zoom(17/27);Gt.distance=17;Et.uStretch.value=.55+.45/Math.cos(Gt.pitch);Gt.focus.set(Mt.spawnX/1e3,0,Mt.spawnZ/1e3);const zt=new Iy(zm),IS=new Ey(document.getElementById("compass")),_f=document.getElementById("debug");Na||(_f.style.display="none");const LS=new Cy(.3),su=(t,e,n,i)=>new bo(Ln,t,1).add(e,0,n,i);su("vs_throne",Mt.throne.x/1e3,Mt.throne.z/1e3-.2,.95);const qi=document.createElement("div");qi.className="vs-throne-mark";qi.innerHTML='<span class="arrow">⬆</span>';const DS=lo.map(t=>{const e=document.createElement("img");return e.src=qr(pr[t]),qi.insertBefore(e,qi.lastChild),e});document.body.append(qi);const US=new aS;su("vs_bell",Mt.bell.x/1e3,Mt.bell.z/1e3,.85);for(const t of Mt.racks)su(`vs_rack_${["","guard","cook","noble"][t.kind]}`,t.x/1e3,t.z/1e3,.8);const xa=1.7,NS=new bo(Ln,"vs_cage",4),Wm=new bo(Ln,"fire_flame",12);for(const t of Mt.cages)NS.add(t.x/1e3,0,t.z/1e3,xa),Wm.add(t.x/1e3,0,t.z/1e3,0);class kS{constructor(){q(this,"batches",new Map)}begin(){for(const e of this.batches.values())e.used=0}put(e,n,i,r,s,o=1){let a=this.batches.get(e);a||this.batches.set(e,a={b:new bo(Ln,e,16),slots:[],used:0}),a.used>=a.slots.length&&a.slots.push(a.b.add(0,0,0,0));const c=a.slots[a.used++];a.b.set(c,n,i,r,s),a.b.setSquash(c,o)}end(){for(const e of this.batches.values())for(let n=e.used;n<e.slots.length;n++)e.b.set(e.slots[n],0,-50,0,0)}}const ai=new kS;function Mo(t,e=""){const n=new Map;return i=>{let r=n.get(i);return r||(r=document.createElement("div"),r.className=t,r.innerHTML=e,document.body.append(r),n.set(i,r)),r}}const FS=Mo("work-ring",`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`),OS=Mo("life-pips","<i></i><i></i><i></i><i></i>"),BS=Mo("name-tag"),zS=Mo("vs-bubble"),HS=Mo("vs-alert","!"),gf=new Set,zs=(t,e,n)=>{t.style.display="block",t.style.transform=`translate(${e}px, ${n}px)`,gf.add(t)},Gr=(t,e,n)=>{const i=new J(t,e,n).project(Gt.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},Zt=Qt.size,Th=5.5,Ba=new Uint8Array(Zt*Zt),Ah=new Float32Array(Zt*Zt),Xm=new Uint8Array(Zt*Zt*4),za=new Rf(Xm,Zt,Zt);za.magFilter=za.minFilter=zn;Et.uFog.value=za;Et.uFogSize.value=Zt;function VS(t){const e=Math.min(1,t*8);for(let n=0;n<Zt*Zt;n++)Xm[n*4]=Math.round((Ah[n]+=(Ba[n]-Ah[n])*e)*255);za.needsUpdate=!0}function GS(t,e,n){Ba.fill(0);const i=(a,c)=>{const l=c*Zt+a;if(Mt.opaque[l])return!0;const f=Mt.doorAt[l];return!!f&&!t.doors[f-1]},r=Math.floor(e),s=Math.floor(n),o=Math.ceil(Th);for(let a=s-o;a<=s+o;a++)for(let c=r-o;c<=r+o;c++){if(c<0||a<0||c>=Zt||a>=Zt)continue;const l=c+.5-e,f=a+.5-n,u=Math.hypot(l,f);if(u>Th)continue;const p=Math.ceil(u/.3);let m=!0;for(let _=1;_<p;_++){const y=Math.floor(e+l*_/p),h=Math.floor(n+f*_/p);if((y!==c||h!==a)&&(y!==r||h!==s)&&i(y,h)){m=!1;break}}m&&(Ba[a*Zt+c]=1)}}let $m=!1;const Rh=(t,e)=>!$m||Ba[Math.floor(e)*Zt+Math.floor(t)]===1,Yr=new eM(Ln,32),to=new Map;function Ch(t,e,n,i,r){let s=to.get(t);s||to.set(t,s={shadow:Yr.add(e,n,.36),x:e,z:n,y:0,facing:1,phase:0});const o=e-s.x,a=n-s.z;s.x+=o*i,s.z+=a*i;const c=o*r.rx+a*r.rz;return Math.abs(c)>.004&&(s.facing=c>0?1:-1),s}const WS=["","guard","cook","noble"],Ph=[dS,hS,pS,mS];function qm(){Fa.setSize(innerWidth,innerHeight,!1),Gt.camera.aspect=innerWidth/innerHeight,Gt.camera.updateProjectionMatrix()}addEventListener("resize",qm);qm();function XS(){const t=(zt.isDown("KeyW")?1:0)-(zt.isDown("KeyS")?1:0),e=(zt.isDown("KeyD")?1:0)-(zt.isDown("KeyA")?1:0);if(!t&&!e)return qt;const n=Gt.basis(),i=n.fx*t+n.rx*e,r=n.fz*t+n.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let Ih=qt,Lh=0,Dh=performance.now();function Ym(t){const e=Math.min(.05,(t-Dh)/1e3);Dh=t,zt.wasPressed("KeyQ")&&Gt.rotate(-1),zt.wasPressed("KeyE")&&Gt.rotate(1),zt.wheel&&Gt.zoom(zt.wheel>0?1.12:1/1.12);const n=document.activeElement instanceof HTMLInputElement;if(ho&&Ht&&!n){zt.wasPressed("Escape")&&Bs&&Bs.toggleMenu(Ht.compute_render_state()),(zt.wasPressed("KeyF")||zt.wasPressed("Space"))&&nn({$:"act",pid:lt}),zt.wasPressed("KeyC")&&nn({$:"melt",pid:lt}),zt.wasPressed("KeyR")&&nn({$:"torch",pid:lt});for(let h=0;h<Qf;h++)zt.wasPressed(`Digit${h+1}`)&&nn({$:"item",pid:lt,slot:h});const _=zt.isDown("ShiftLeft")||zt.isDown("ShiftRight")?1:0;if(_!==Lh&&(nn({$:"run",pid:lt,on:_}),Lh=_),Na&&zt.wasPressed("KeyH")){const h=Ht.compute_render_state().players[lt];h&&nn({$:"role",pid:lt,r:h.role===vt?wt:vt})}const y=XS();y!==Ih&&(nn({$:"dir",pid:lt,d:y}),Ih=y)}const i=ho&&Ht?Ht.compute_render_state():Um(Mt);Bs==null||Bs.update(i),RS(i),PS(i),Vm.update(),Oa.update();const r=Gt.basis(),s=1-Math.exp(-e*18),o=i.players[lt],a=(o==null?void 0:o.role)??Pt,c=a===vt;for(const _ of gf)_.style.display="none";gf.clear(),ai.begin();const l=new Set,f=Et.uStretch.value,u=i.phase!==xn&&!!o&&o.role!==Pt&&o.hp>0;if($m=u,u){const _=to.get(String(lt));GS(i,_?_.x:o.x/1e3,_?_.z:o.z/1e3),VS(e)}Et.uFogOn.value=u?1:0;for(const _ in i.players){const y=Number(_),h=i.players[y];if(h.role===Pt)continue;l.add(_);const d=Ch(_,h.x/1e3,h.z/1e3,s,r);if(d.y+=((h.by?1.15:0)-d.y)*s,y!==lt&&!Rh(d.x,d.z)){Yr.move(d.shadow,d.x,d.z,0);continue}const R=h.d!==qt&&!h.by&&h.cage<0&&h.hp>0,C=h.role===vt;let A,x,S=!1;C?(A="vs_hunter",x=.78,S=!0):h.hp<=0?(A="vs_ghost",x=.95):h.form===Rn?(A="vs_puddle",x=.95):h.outfit?(A=`vs_${WS[h.outfit]}_${h.mask===as?"painted":h.mask===fn?"crude":"jelly"}`,x=.72,S=!0):h.mask?(A=h.mask===as?"vs_masked_painted":"vs_masked",x=.82):(A="player",x=.82);const b=A==="vs_puddle"||A==="vs_ghost";let w=0,g=1+.035*Math.sin(t/420+y);if(R){d.phase=(d.phase+e/(b?.5:S?.3:.34))%1;const E=Math.sin(Math.PI*d.phase);b?g=1+.1*E:S?(w=E*.06,g=1):(w=E*.2,g=.84+.26*E)}i.tick<h.reformEnd&&(g*=.35+.65*(1-(h.reformEnd-i.tick)/bi)),h.by&&(g=1+.12*Math.sin(t/60)),h.act>=0&&(g=1+.08*Math.sin(t/70));const v=!b&&!S;ai.put(A,d.x,d.y+w,d.z,(v?x/Math.sqrt(g):x)*d.facing,v?g*Math.sqrt(g):g);const M=lo.filter(E=>h.bag.includes(E));if(M.forEach((E,D)=>ai.put(pr[E],d.x+(D-(M.length-1)/2)*.3,d.y+(S?1.25:.72)*f,d.z,.32)),Yr.move(d.shadow,d.x,d.z,b?0:.36-w*.4),h.act>=0){const E=Gr(d.x,(S?1.3:.9)*f,d.z),D=FS(y);D.querySelector(".arc").setAttribute("stroke-dashoffset",String(1-Math.min(1,(i.tick-h.actStart)/(h.actEnd-h.actStart)))),zs(D,E.x-26,E.y-52)}if(!C&&h.hp>0&&(h.hp<uf||h.cage>=0)){const E=Gr(d.x,d.y+(b?.45:.95)*f,d.z),D=OS(y);D.querySelectorAll("i").forEach((k,I)=>k.style.setProperty("--f",String(Math.max(0,Math.min(1,(h.hp-I*cs)/cs))))),zs(D,E.x-34,E.y-18),D.style.display="flex"}if(i.phase===xn||a===h.role&&y!==lt||a===Pt){const E=Gr(d.x,d.y,d.z),D=BS(y);D.textContent=h.name,zs(D,E.x,E.y+4),D.style.transform+=" translateX(-50%)"}}i.npcs.forEach((_,y)=>{const h="n"+y;l.add(h);const d=Ch(h,_.x/1e3,_.z/1e3,s,r);if(!Rh(d.x,d.z)){Yr.move(d.shadow,d.x,d.z,0);return}if(Math.abs(_.x/1e3-d.x)+Math.abs(_.z/1e3-d.z)>.01&&(d.phase=(d.phase+e/.36)%1),ai.put(`vs_${tS[_.kind]}`,d.x,Math.sin(Math.PI*d.phase)*.05,d.z,.72*d.facing),Yr.move(d.shadow,d.x,d.z,.36),i.tick-_.say<BM){const C=Gr(d.x,1.45*f,d.z),A=zS(y),x=Ph[_.set][_.line%Ph[_.set].length];A.textContent!==x&&(A.textContent=x),zs(A,C.x,C.y),A.style.transform+=" translate(-50%, -100%)"}});for(const[_,y]of to)l.has(_)||Yr.move(y.shadow,y.x,y.z,0);for(let _=0;_<i.items.length;_+=3){const y=i.items[_];ai.put(pr[y],i.items[_+1]/1e3,.05,i.items[_+2]/1e3,y>=10?.5:.42)}for(let _=0;_<i.torches.length;_+=3){const y=i.torches[_]/1e3,h=i.torches[_+1]/1e3;ai.put("vs_torch",y,0,h,.32),ai.put("fire_flame",y,.66*f,h,.42+.04*Math.sin(t/80+_))}if(c||Na){for(let _=0;_<i.trail.length;_+=3){const y=i.tick-i.trail[_+2],h=(o&&Vt(o,"nose")?60:30)*bi-y;h>0&&ai.put("vs_goo",i.trail[_]/1e3,.02,i.trail[_+1]/1e3,.45*Math.min(1,h/100))}for(let _=0;_<i.alerts.length;_+=3)if(i.tick-i.alerts[_+2]<Dm){const y=Gr(i.alerts[_]/1e3,1.2*f,i.alerts[_+1]/1e3);zs(HS(_),y.x-14,y.y-40)}}if(ai.end(),Mt.cages.forEach((_,y)=>{const d=Object.values(i.players).some(R=>R.cage===y&&R.hp>R.burnTo)?.7+.06*Math.sin(t/90+y):.28;Wm.set(y,_.x/1e3+r.rx*Zc.x*xa,Zc.y*(xa/1.9)*f,_.z/1e3+r.rz*Zc.x*xa,d)}),AS.update(i,lt,t),US.update(i.phase!==xn,(o==null?void 0:o.role)??Pt),i.phase!==xn){const _=Gr(Mt.throne.x/1e3,0,Mt.throne.z/1e3+.3);qi.style.display="flex",qi.style.transform=`translate(${_.x}px, ${_.y}px) translate(-50%, 0)`,DS.forEach((y,h)=>y.classList.toggle("on",!!(i.delivered&1<<h)))}else qi.style.display="none";const p=o&&o.role!==Pt?lt:[mi(i),...i.order].find(_=>i.players[_]&&i.players[_].role!==Pt),m=p?to.get(String(p)):void 0;Gt.update(e,m?new J(m.x,0,m.z):Gt.focus),LS.apply(Et.uTint.value,Et.uDesat,Ln.background,Et.uVig),Fa.getDrawingBufferSize(Et.uRes.value),Et.uYaw.value=Gt.yaw,IS.update(Gt.yaw),Fa.render(Ln,Gt.camera),_f.style.display!=="none"&&(_f.textContent=`room ${fo} · ${qs} · ${Object.keys(i.players).length} players · tick ${i.tick} · ping ${Math.round((Ht==null?void 0:Ht.ping())??0)} ms`),zt.endFrame(),requestAnimationFrame(Ym)}requestAnimationFrame(Ym);
