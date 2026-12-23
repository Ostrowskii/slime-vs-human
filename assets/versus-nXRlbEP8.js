var jm=Object.defineProperty;var Km=(t,e,n)=>e in t?jm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var j=(t,e,n)=>Km(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gf="170",Zm=0,hu=1,Jm=2,Dh=1,Qm=2,ai=3,Wi=0,an=1,On=2,zi=0,qr=1,pu=2,mu=3,_u=4,e0=5,sr=100,t0=101,n0=102,i0=103,r0=104,s0=200,o0=201,a0=202,c0=203,rl=204,sl=205,l0=206,f0=207,u0=208,d0=209,h0=210,p0=211,m0=212,_0=213,g0=214,ol=0,al=1,cl=2,is=3,ll=4,fl=5,ul=6,dl=7,Uh=0,v0=1,x0=2,Hi=0,b0=1,y0=2,M0=3,S0=4,w0=5,E0=6,T0=7,Nh=300,rs=301,ss=302,hl=303,pl=304,Ha=306,va=1e3,ar=1001,ml=1002,xn=1003,A0=1004,Mo=1005,zn=1006,ic=1007,cr=1008,mi=1009,kh=1010,Fh=1011,eo=1012,vf=1013,hr=1014,jn=1015,fo=1016,xf=1017,bf=1018,os=1020,Oh=35902,Bh=1021,zh=1022,Hn=1023,Hh=1024,Vh=1025,Yr=1026,as=1027,yf=1028,Mf=1029,Gh=1030,Sf=1031,wf=1033,ra=33776,sa=33777,oa=33778,aa=33779,_l=35840,gl=35841,vl=35842,xl=35843,bl=36196,yl=37492,Ml=37496,Sl=37808,wl=37809,El=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,kl=37821,ca=36492,Fl=36494,Ol=36495,Wh=36283,Bl=36284,zl=36285,Hl=36286,R0=3200,C0=3201,P0=0,I0=1,Ni="",Kt="srgb",ds="srgb-linear",Va="linear",ut="srgb",br=7680,gu=519,L0=512,D0=513,U0=514,Xh=515,N0=516,k0=517,F0=518,O0=519,vu=35044,xu="300 es",ui=2e3,xa=2001;class hs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const $s=Math.PI/180,to=180/Math.PI;function ps(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function rn(t,e,n){return Math.max(e,Math.min(n,t))}function Ef(t,e){return(t%e+e)%e}function B0(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function z0(t,e,n){return t!==e?(n-t)/(e-t):0}function qs(t,e,n){return(1-n)*t+n*e}function H0(t,e,n,i){return qs(t,e,1-Math.exp(-n*i))}function V0(t,e=1){return e-Math.abs(Ef(t,e*2)-e)}function G0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function W0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function X0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function $0(t,e){return t+Math.random()*(e-t)}function q0(t){return t*(.5-Math.random())}function Y0(t){t!==void 0&&(bu=t);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(t){return t*$s}function K0(t){return t*to}function Z0(t){return(t&t-1)===0&&t!==0}function J0(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Q0(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function e_(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),c=o(n/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),m=o((e-i)/2),_=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":t.set(a*f,c*u,c*m,a*l);break;case"YZY":t.set(c*m,a*f,c*u,a*l);break;case"ZXZ":t.set(c*u,c*m,a*f,a*l);break;case"XZX":t.set(a*f,c*g,c*_,a*l);break;case"YXY":t.set(c*_,a*f,c*g,a*l);break;case"ZYZ":t.set(c*g,c*_,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Fr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function tn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const yu={DEG2RAD:$s,RAD2DEG:to,generateUUID:ps,clamp:rn,euclideanModulo:Ef,mapLinear:B0,inverseLerp:z0,lerp:qs,damp:H0,pingpong:V0,smoothstep:G0,smootherstep:W0,randInt:X0,randFloat:$0,randFloatSpread:q0,seededRandom:Y0,degToRad:j0,radToDeg:K0,isPowerOfTwo:Z0,ceilPowerOfTwo:J0,floorPowerOfTwo:Q0,setQuaternionFromProperEuler:e_,normalize:tn,denormalize:Fr};class pt{constructor(e=0,n=0){pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,n,i,r,s,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l)}set(e,n,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],m=i[2],_=i[5],g=i[8],b=r[0],h=r[3],d=r[6],R=r[1],C=r[4],p=r[7],w=r[2],M=r[5],E=r[8];return s[0]=o*b+a*R+c*w,s[3]=o*h+a*C+c*M,s[6]=o*d+a*p+c*E,s[1]=l*b+f*R+u*w,s[4]=l*h+f*C+u*M,s[7]=l*d+f*p+u*E,s[2]=m*b+_*R+g*w,s[5]=m*h+_*C+g*M,s[8]=m*d+_*p+g*E,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return n*o*f-n*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,m=a*c-f*s,_=l*s-o*c,g=n*u+i*m+r*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(r*l-f*i)*b,e[2]=(a*i-r*o)*b,e[3]=m*b,e[4]=(f*n-r*c)*b,e[5]=(r*s-a*n)*b,e[6]=_*b,e[7]=(i*c-l*n)*b,e[8]=(o*n-i*s)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(rc.makeScale(e,n)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,n){return this.premultiply(rc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rc=new je;function $h(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ba(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function t_(){const t=ba("canvas");return t.style.display="block",t}const Mu={};function Bs(t){t in Mu||(Mu[t]=!0,console.warn(t))}function n_(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function i_(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function r_(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===ut&&(t.r=pi(t.r),t.g=pi(t.g),t.b=pi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ut&&(t.r=jr(t.r),t.g=jr(t.g),t.b=jr(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Ni?Va:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function pi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function jr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Su=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Eu=[.3127,.329],Tu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[ds]:{primaries:Su,whitePoint:Eu,transfer:Va,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Su,whitePoint:Eu,transfer:ut,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});let yr;class s_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=ba("canvas")),yr.width=e.width,yr.height=e.height;const i=yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=yr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ba("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(pi(n[i]/255)*255):n[i]=pi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let o_=0;class qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sc(r[o].image)):s.push(sc(r[o]))}else s=sc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function sc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?s_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a_=0;class Qt extends hs{constructor(e=Qt.DEFAULT_IMAGE,n=Qt.DEFAULT_MAPPING,i=ar,r=ar,s=zn,o=cr,a=Hn,c=mi,l=Qt.DEFAULT_ANISOTROPY,f=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ps(),this.name="",this.source=new qh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Nh;Qt.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,n=0,i=0,r=1){Tt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],m=c[1],_=c[5],g=c[9],b=c[2],h=c[6],d=c[10];if(Math.abs(f-m)<.01&&Math.abs(u-b)<.01&&Math.abs(g-h)<.01){if(Math.abs(f+m)<.1&&Math.abs(u+b)<.1&&Math.abs(g+h)<.1&&Math.abs(l+_+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const C=(l+1)/2,p=(_+1)/2,w=(d+1)/2,M=(f+m)/4,E=(u+b)/4,S=(g+h)/4;return C>p&&C>w?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=M/i,s=E/i):p>w?p<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(p),i=M/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=E/s,r=S/s),this.set(i,r,s,n),this}let R=Math.sqrt((h-g)*(h-g)+(u-b)*(u-b)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(h-g)/R,this.y=(u-b)/R,this.z=(m-f)/R,this.w=Math.acos((l+_+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c_ extends hs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Qt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new qh(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends c_{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Yh extends Qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l_ extends Qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const m=s[o+0],_=s[o+1],g=s[o+2],b=s[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u;return}if(a===1){e[n+0]=m,e[n+1]=_,e[n+2]=g,e[n+3]=b;return}if(u!==b||c!==m||l!==_||f!==g){let h=1-a;const d=c*m+l*_+f*g+u*b,R=d>=0?1:-1,C=1-d*d;if(C>Number.EPSILON){const w=Math.sqrt(C),M=Math.atan2(w,d*R);h=Math.sin(h*M)/w,a=Math.sin(a*M)/w}const p=a*R;if(c=c*h+m*p,l=l*h+_*p,f=f*h+g*p,u=u*h+b*p,h===1-a){const w=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=w,l*=w,f*=w,u*=w}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],m=s[o+1],_=s[o+2],g=s[o+3];return e[n]=a*g+f*u+c*_-l*m,e[n+1]=c*g+f*m+l*u-a*_,e[n+2]=l*g+f*_+a*m-c*u,e[n+3]=f*g-a*u-c*m-l*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),m=c(i/2),_=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=m*f*u+l*_*g,this._y=l*_*u-m*f*g,this._z=l*f*g+m*_*u,this._w=l*f*u-m*_*g;break;case"YXZ":this._x=m*f*u+l*_*g,this._y=l*_*u-m*f*g,this._z=l*f*g-m*_*u,this._w=l*f*u+m*_*g;break;case"ZXY":this._x=m*f*u-l*_*g,this._y=l*_*u+m*f*g,this._z=l*f*g+m*_*u,this._w=l*f*u-m*_*g;break;case"ZYX":this._x=m*f*u-l*_*g,this._y=l*_*u+m*f*g,this._z=l*f*g-m*_*u,this._w=l*f*u+m*_*g;break;case"YZX":this._x=m*f*u+l*_*g,this._y=l*_*u+m*f*g,this._z=l*f*g-m*_*u,this._w=l*f*u-m*_*g;break;case"XZY":this._x=m*f*u-l*_*g,this._y=l*_*u-m*f*g,this._z=l*f*g+m*_*u,this._w=l*f*u+m*_*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],c=n[9],l=n[2],f=n[6],u=n[10],m=i+a+u;if(m>0){const _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(f-c)*_,this._y=(s-l)*_,this._z=(o-r)*_}else if(i>a&&i>u){const _=2*Math.sqrt(1+i-a-u);this._w=(f-c)/_,this._x=.25*_,this._y=(r+o)/_,this._z=(s+l)/_}else if(a>u){const _=2*Math.sqrt(1+a-i-u);this._w=(s-l)/_,this._x=(r+o)/_,this._y=.25*_,this._z=(c+f)/_}else{const _=2*Math.sqrt(1+u-i-a);this._w=(o-r)/_,this._x=(s+l)/_,this._y=(c+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const _=1-n;return this._w=_*o+n*this._w,this._x=_*i+n*this._x,this._y=_*r+n*this._y,this._z=_*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-n)*f)/l,m=Math.sin(n*f)/l;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=r*u+this._y*m,this._z=s*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ru.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,c=n.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oc=new J,Ru=new uo;class _r{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Un.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Un.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Un.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),wo.subVectors(this.max,ys),Mr.subVectors(e.a,ys),Sr.subVectors(e.b,ys),wr.subVectors(e.c,ys),Mi.subVectors(Sr,Mr),Si.subVectors(wr,Sr),Ki.subVectors(Mr,wr);let n=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Ki.z,Ki.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Ki.z,0,-Ki.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Ki.y,Ki.x,0];return!ac(n,Mr,Sr,wr,wo)||(n=[1,0,0,0,1,0,0,0,1],!ac(n,Mr,Sr,wr,wo))?!1:(Eo.crossVectors(Mi,Si),n=[Eo.x,Eo.y,Eo.z],ac(n,Mr,Sr,wr,wo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new J,new J,new J,new J,new J,new J,new J,new J],Un=new J,So=new _r,Mr=new J,Sr=new J,wr=new J,Mi=new J,Si=new J,Ki=new J,ys=new J,wo=new J,Eo=new J,Zi=new J;function ac(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Zi.fromArray(t,s);const a=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),c=e.dot(Zi),l=n.dot(Zi),f=i.dot(Zi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const f_=new _r,Ms=new J,cc=new J;class ms{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):f_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const n=Ms.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(cc)),this.expandByPoint(Ms.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new J,lc=new J,To=new J,wi=new J,fc=new J,Ao=new J,uc=new J;class u_{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ti.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,n),ti.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){lc.copy(e).add(n).multiplyScalar(.5),To.copy(n).sub(e).normalize(),wi.copy(this.origin).sub(lc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(To),a=wi.dot(this.direction),c=-wi.dot(To),l=wi.lengthSq(),f=Math.abs(1-o*o);let u,m,_,g;if(f>0)if(u=o*c-a,m=o*a-c,g=s*f,u>=0)if(m>=-g)if(m<=g){const b=1/f;u*=b,m*=b,_=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=s,u=Math.max(0,-(o*m+a)),_=-u*u+m*(m+2*c)+l;else m=-s,u=Math.max(0,-(o*m+a)),_=-u*u+m*(m+2*c)+l;else m<=-g?(u=Math.max(0,-(-o*s+a)),m=u>0?-s:Math.min(Math.max(-s,-c),s),_=-u*u+m*(m+2*c)+l):m<=g?(u=0,m=Math.min(Math.max(-s,-c),s),_=m*(m+2*c)+l):(u=Math.max(0,-(o*s+a)),m=u>0?s:Math.min(Math.max(-s,-c),s),_=-u*u+m*(m+2*c)+l);else m=o>0?-s:s,u=Math.max(0,-(o*m+a)),_=-u*u+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lc).addScaledVector(To,m),_}intersectSphere(e,n){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),r=ti.dot(ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,r=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,r=(e.min.x-m.x)*l),f>=0?(s=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-m.z)*u,c=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,c=(e.min.z-m.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,n,i,r,s){fc.subVectors(n,e),Ao.subVectors(i,e),uc.crossVectors(fc,Ao);let o=this.direction.dot(uc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);const c=a*this.direction.dot(Ao.crossVectors(wi,Ao));if(c<0)return null;const l=a*this.direction.dot(fc.cross(wi));if(l<0||c+l>o)return null;const f=-a*wi.dot(uc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,n,i,r,s,o,a,c,l,f,u,m,_,g,b,h){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,c,l,f,u,m,_,g,b,h)}set(e,n,i,r,s,o,a,c,l,f,u,m,_,g,b,h){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=m,d[3]=_,d[7]=g,d[11]=b,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const m=o*f,_=o*u,g=a*f,b=a*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=_+g*l,n[5]=m-b*l,n[9]=-a*c,n[2]=b-m*l,n[6]=g+_*l,n[10]=o*c}else if(e.order==="YXZ"){const m=c*f,_=c*u,g=l*f,b=l*u;n[0]=m+b*a,n[4]=g*a-_,n[8]=o*l,n[1]=o*u,n[5]=o*f,n[9]=-a,n[2]=_*a-g,n[6]=b+m*a,n[10]=o*c}else if(e.order==="ZXY"){const m=c*f,_=c*u,g=l*f,b=l*u;n[0]=m-b*a,n[4]=-o*u,n[8]=g+_*a,n[1]=_+g*a,n[5]=o*f,n[9]=b-m*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const m=o*f,_=o*u,g=a*f,b=a*u;n[0]=c*f,n[4]=g*l-_,n[8]=m*l+b,n[1]=c*u,n[5]=b*l+m,n[9]=_*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const m=o*c,_=o*l,g=a*c,b=a*l;n[0]=c*f,n[4]=b-m*u,n[8]=g*u+_,n[1]=u,n[5]=o*f,n[9]=-a*f,n[2]=-l*f,n[6]=_*u+g,n[10]=m-b*u}else if(e.order==="XZY"){const m=o*c,_=o*l,g=a*c,b=a*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=m*u+b,n[5]=o*f,n[9]=_*u-g,n[2]=g*u-_,n[6]=a*f,n[10]=b*u+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d_,e,h_)}lookAt(e,n,i){const r=this.elements;return mn.subVectors(e,n),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ei.crossVectors(i,mn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ei.crossVectors(i,mn)),Ei.normalize(),Ro.crossVectors(mn,Ei),r[0]=Ei.x,r[4]=Ro.x,r[8]=mn.x,r[1]=Ei.y,r[5]=Ro.y,r[9]=mn.y,r[2]=Ei.z,r[6]=Ro.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],m=i[9],_=i[13],g=i[2],b=i[6],h=i[10],d=i[14],R=i[3],C=i[7],p=i[11],w=i[15],M=r[0],E=r[4],S=r[8],y=r[12],x=r[1],v=r[5],A=r[9],D=r[13],k=r[2],L=r[6],N=r[10],re=r[14],z=r[3],Y=r[7],B=r[11],he=r[15];return s[0]=o*M+a*x+c*k+l*z,s[4]=o*E+a*v+c*L+l*Y,s[8]=o*S+a*A+c*N+l*B,s[12]=o*y+a*D+c*re+l*he,s[1]=f*M+u*x+m*k+_*z,s[5]=f*E+u*v+m*L+_*Y,s[9]=f*S+u*A+m*N+_*B,s[13]=f*y+u*D+m*re+_*he,s[2]=g*M+b*x+h*k+d*z,s[6]=g*E+b*v+h*L+d*Y,s[10]=g*S+b*A+h*N+d*B,s[14]=g*y+b*D+h*re+d*he,s[3]=R*M+C*x+p*k+w*z,s[7]=R*E+C*v+p*L+w*Y,s[11]=R*S+C*A+p*N+w*B,s[15]=R*y+C*D+p*re+w*he,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],m=e[10],_=e[14],g=e[3],b=e[7],h=e[11],d=e[15];return g*(+s*c*u-r*l*u-s*a*m+i*l*m+r*a*_-i*c*_)+b*(+n*c*_-n*l*m+s*o*m-r*o*_+r*l*f-s*c*f)+h*(+n*l*u-n*a*_-s*o*u+i*o*_+s*a*f-i*l*f)+d*(-r*a*f-n*c*u+n*a*m+r*o*u-i*o*m+i*c*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],m=e[10],_=e[11],g=e[12],b=e[13],h=e[14],d=e[15],R=u*h*l-b*m*l+b*c*_-a*h*_-u*c*d+a*m*d,C=g*m*l-f*h*l-g*c*_+o*h*_+f*c*d-o*m*d,p=f*b*l-g*u*l+g*a*_-o*b*_-f*a*d+o*u*d,w=g*u*c-f*b*c-g*a*m+o*b*m+f*a*h-o*u*h,M=n*R+i*C+r*p+s*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=R*E,e[1]=(b*m*s-u*h*s-b*r*_+i*h*_+u*r*d-i*m*d)*E,e[2]=(a*h*s-b*c*s+b*r*l-i*h*l-a*r*d+i*c*d)*E,e[3]=(u*c*s-a*m*s-u*r*l+i*m*l+a*r*_-i*c*_)*E,e[4]=C*E,e[5]=(f*h*s-g*m*s+g*r*_-n*h*_-f*r*d+n*m*d)*E,e[6]=(g*c*s-o*h*s-g*r*l+n*h*l+o*r*d-n*c*d)*E,e[7]=(o*m*s-f*c*s+f*r*l-n*m*l-o*r*_+n*c*_)*E,e[8]=p*E,e[9]=(g*u*s-f*b*s-g*i*_+n*b*_+f*i*d-n*u*d)*E,e[10]=(o*b*s-g*a*s+g*i*l-n*b*l-o*i*d+n*a*d)*E,e[11]=(f*a*s-o*u*s-f*i*l+n*u*l+o*i*_-n*a*_)*E,e[12]=w*E,e[13]=(f*b*r-g*u*r+g*i*m-n*b*m-f*i*h+n*u*h)*E,e[14]=(g*a*r-o*b*r-g*i*c+n*b*c+o*i*h-n*a*h)*E,e[15]=(o*u*r-f*a*r+f*i*c-n*u*c-o*i*m+n*a*m)*E,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,c=n._w,l=s+s,f=o+o,u=a+a,m=s*l,_=s*f,g=s*u,b=o*f,h=o*u,d=a*u,R=c*l,C=c*f,p=c*u,w=i.x,M=i.y,E=i.z;return r[0]=(1-(b+d))*w,r[1]=(_+p)*w,r[2]=(g-C)*w,r[3]=0,r[4]=(_-p)*M,r[5]=(1-(m+d))*M,r[6]=(h+R)*M,r[7]=0,r[8]=(g+C)*E,r[9]=(h-R)*E,r[10]=(1-(m+b))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Er.set(r[0],r[1],r[2]).length();const o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);const l=1/s,f=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,n.setFromRotationMatrix(Nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=ui){const c=this.elements,l=2*s/(n-e),f=2*s/(i-r),u=(n+e)/(n-e),m=(i+r)/(i-r);let _,g;if(a===ui)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===xa)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=ui){const c=this.elements,l=1/(n-e),f=1/(i-r),u=1/(o-s),m=(n+e)*l,_=(i+r)*f;let g,b;if(a===ui)g=(o+s)*u,b=-2*u;else if(a===xa)g=s*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Er=new J,Nn=new vt,d_=new J(0,0,0),h_=new J(1,1,1),Ei=new J,Ro=new J,mn=new J,Cu=new vt,Pu=new uo;class _i{constructor(e=0,n=0,i=0,r=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],m=r[6],_=r[10];switch(n){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let p_=0;const Iu=new J,Tr=new uo,ni=new vt,Co=new J,Ss=new J,m_=new J,__=new uo,Lu=new J(1,0,0),Du=new J(0,1,0),Uu=new J(0,0,1),Nu={type:"added"},g_={type:"removed"},Ar={type:"childadded",child:null},dc={type:"childremoved",child:null};class bn extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new J,n=new _i,i=new uo,r=new J(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Tr.setFromAxisAngle(e,n),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,n){return Tr.setFromAxisAngle(e,n),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,n){return Iu.copy(e).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Co.copy(e):Co.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ss,Co,this.up):ni.lookAt(Co,Ss,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ni),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(g_),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),m=o(e.skeletons),_=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}bn.DEFAULT_UP=new J(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new J,ii=new J,hc=new J,ri=new J,Rr=new J,Cr=new J,ku=new J,pc=new J,mc=new J,_c=new J,gc=new Tt,vc=new Tt,xc=new Tt;class Bn{constructor(e=new J,n=new J,i=new J){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),kn.subVectors(e,n),r.cross(kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){kn.subVectors(r,n),ii.subVectors(i,n),hc.subVectors(e,n);const o=kn.dot(kn),a=kn.dot(ii),c=kn.dot(hc),l=ii.dot(ii),f=ii.dot(hc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const m=1/u,_=(l*c-a*f)*m,g=(o*f-a*c)*m;return s.set(1-_-g,g,_)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,n,i,r,s,o,a,c){return this.getBarycoord(e,n,i,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return gc.setScalar(0),vc.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gc,s.x),o.addScaledVector(vc,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(e,n,i,r){return kn.subVectors(i,n),ii.subVectors(e,n),kn.cross(ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),kn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Bn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Bn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Rr.subVectors(r,i),Cr.subVectors(s,i),pc.subVectors(e,i);const c=Rr.dot(pc),l=Cr.dot(pc);if(c<=0&&l<=0)return n.copy(i);mc.subVectors(e,r);const f=Rr.dot(mc),u=Cr.dot(mc);if(f>=0&&u<=f)return n.copy(r);const m=c*u-f*l;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),n.copy(i).addScaledVector(Rr,o);_c.subVectors(e,s);const _=Rr.dot(_c),g=Cr.dot(_c);if(g>=0&&_<=g)return n.copy(s);const b=_*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(Cr,a);const h=f*g-_*u;if(h<=0&&u-f>=0&&_-g>=0)return ku.subVectors(s,r),a=(u-f)/(u-f+(_-g)),n.copy(r).addScaledVector(ku,a);const d=1/(h+b+m);return o=b*d,a=m*d,n.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Po={h:0,s:0,l:0};function bc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class st{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=Ef(e,1),n=rn(n,0,1),i=rn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=bc(o,s,e+1/3),this.g=bc(o,s,e),this.b=bc(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,n=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kt){const i=Kh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return nt.fromWorkingColorSpace($t.copy(this),e),Math.round(rn($t.r*255,0,255))*65536+Math.round(rn($t.g*255,0,255))*256+Math.round(rn($t.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.fromWorkingColorSpace($t.copy(this),n);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=nt.workingColorSpace){return nt.fromWorkingColorSpace($t.copy(this),n),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Kt){nt.fromWorkingColorSpace($t.copy(this),e);const n=$t.r,i=$t.g,r=$t.b;return e!==Kt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+n,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ti),e.getHSL(Po);const i=qs(Ti.h,Po.h,n),r=qs(Ti.s,Po.s,n),s=qs(Ti.l,Po.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new st;st.NAMES=Kh;let v_=0;class Ga extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=ps(),this.name="",this.blending=qr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=sl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends Ga{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new J,Io=new pt;class yn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Io.fromBufferAttribute(this,n),Io.applyMatrix3(e),this.setXY(n,Io.x,Io.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ct.fromBufferAttribute(this,n),Ct.applyMatrix3(e),this.setXYZ(n,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ct.fromBufferAttribute(this,n),Ct.applyMatrix4(e),this.setXYZ(n,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ct.fromBufferAttribute(this,n),Ct.applyNormalMatrix(e),this.setXYZ(n,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ct.fromBufferAttribute(this,n),Ct.transformDirection(e),this.setXYZ(n,Ct.x,Ct.y,Ct.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Fr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Fr(n,this.array)),n}setX(e,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Fr(n,this.array)),n}setY(e,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Fr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Fr(n,this.array)),n}setW(e,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vu&&(e.usage=this.usage),e}}class Zh extends yn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Jh extends yn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Zn extends yn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let x_=0;const Sn=new vt,yc=new bn,Pr=new J,_n=new _r,ws=new _r,Bt=new J;class xi extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?Jh:Zh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,n,i){return Sn.makeTranslation(e,n,i),this.applyMatrix4(Sn),this}scale(e,n,i){return Sn.makeScale(e,n,i),this.applyMatrix4(Sn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zn(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(_n.min,ws.min),_n.expandByPoint(Bt),Bt.addVectors(_n.max,ws.max),_n.expandByPoint(Bt)):(_n.expandByPoint(ws.min),_n.expandByPoint(ws.max))}_n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Bt.fromBufferAttribute(a,l),c&&(Pr.fromBufferAttribute(e,l),Bt.add(Pr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new J,c[S]=new J;const l=new J,f=new J,u=new J,m=new pt,_=new pt,g=new pt,b=new J,h=new J;function d(S,y,x){l.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),m.fromBufferAttribute(s,S),_.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),f.sub(l),u.sub(l),_.sub(m),g.sub(m);const v=1/(_.x*g.y-g.x*_.y);isFinite(v)&&(b.copy(f).multiplyScalar(g.y).addScaledVector(u,-_.y).multiplyScalar(v),h.copy(u).multiplyScalar(_.x).addScaledVector(f,-g.x).multiplyScalar(v),a[S].add(b),a[y].add(b),a[x].add(b),c[S].add(h),c[y].add(h),c[x].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let S=0,y=R.length;S<y;++S){const x=R[S],v=x.start,A=x.count;for(let D=v,k=v+A;D<k;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const C=new J,p=new J,w=new J,M=new J;function E(S){w.fromBufferAttribute(r,S),M.copy(w);const y=a[S];C.copy(y),C.sub(w.multiplyScalar(w.dot(y))).normalize(),p.crossVectors(M,y);const v=p.dot(c[S])<0?-1:1;o.setXYZW(S,C.x,C.y,C.z,v)}for(let S=0,y=R.length;S<y;++S){const x=R[S],v=x.start,A=x.count;for(let D=v,k=v+A;D<k;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);const r=new J,s=new J,o=new J,a=new J,c=new J,l=new J,f=new J,u=new J;if(e)for(let m=0,_=e.count;m<_;m+=3){const g=e.getX(m+0),b=e.getX(m+1),h=e.getX(m+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,b),o.fromBufferAttribute(n,h),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,h),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let m=0,_=n.count;m<_;m+=3)r.fromBufferAttribute(n,m+0),s.fromBufferAttribute(n,m+1),o.fromBufferAttribute(n,m+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Bt.fromBufferAttribute(e,n),Bt.normalize(),e.setXYZ(n,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,m=new l.constructor(c.length*f);let _=0,g=0;for(let b=0,h=c.length;b<h;b++){a.isInterleavedBufferAttribute?_=c[b]*a.data.stride+a.offset:_=c[b]*f;for(let d=0;d<f;d++)m[g++]=l[_++]}return new yn(m,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new xi,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const m=l[f],_=e(m,i);c.push(_)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,m=l.length;u<m;u++){const _=l[u];f.push(_.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(n))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let m=0,_=u.length;m<_;m++)f.push(u[m].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fu=new vt,Ji=new u_,Lo=new ms,Ou=new J,Do=new J,Uo=new J,No=new J,Mc=new J,ko=new J,Bu=new J,Fo=new J;class on extends bn{constructor(e=new xi,n=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(Mc.fromBufferAttribute(u,e),o?ko.addScaledVector(Mc,f):ko.addScaledVector(Mc.sub(n),f))}n.add(ko)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(Lo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Lo,Ou)===null||Ji.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Fu.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(Fu),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ji)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,m=s.groups,_=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=m.length;g<b;g++){const h=m[g],d=o[h.materialIndex],R=Math.max(h.start,_.start),C=Math.min(a.count,Math.min(h.start+h.count,_.start+_.count));for(let p=R,w=C;p<w;p+=3){const M=a.getX(p),E=a.getX(p+1),S=a.getX(p+2);r=Oo(this,d,e,i,l,f,u,M,E,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const g=Math.max(0,_.start),b=Math.min(a.count,_.start+_.count);for(let h=g,d=b;h<d;h+=3){const R=a.getX(h),C=a.getX(h+1),p=a.getX(h+2);r=Oo(this,o,e,i,l,f,u,R,C,p),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=m.length;g<b;g++){const h=m[g],d=o[h.materialIndex],R=Math.max(h.start,_.start),C=Math.min(c.count,Math.min(h.start+h.count,_.start+_.count));for(let p=R,w=C;p<w;p+=3){const M=p,E=p+1,S=p+2;r=Oo(this,d,e,i,l,f,u,M,E,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=h.materialIndex,n.push(r))}}else{const g=Math.max(0,_.start),b=Math.min(c.count,_.start+_.count);for(let h=g,d=b;h<d;h+=3){const R=h,C=h+1,p=h+2;r=Oo(this,o,e,i,l,f,u,R,C,p),r&&(r.faceIndex=Math.floor(h/3),n.push(r))}}}}function b_(t,e,n,i,r,s,o,a){let c;if(e.side===an?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Wi,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Fo);return l<n.near||l>n.far?null:{distance:l,point:Fo.clone(),object:t}}function Oo(t,e,n,i,r,s,o,a,c,l){t.getVertexPosition(a,Do),t.getVertexPosition(c,Uo),t.getVertexPosition(l,No);const f=b_(t,e,n,i,Do,Uo,No,Bu);if(f){const u=new J;Bn.getBarycoord(Bu,Do,Uo,No,u),r&&(f.uv=Bn.getInterpolatedAttribute(r,a,c,l,u,new pt)),s&&(f.uv1=Bn.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(f.normal=Bn.getInterpolatedAttribute(o,a,c,l,u,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const m={a,b:c,c:l,normal:new J,materialIndex:0};Bn.getNormal(Do,Uo,No,m.normal),f.face=m,f.barycoord=u}return f}class ho extends xi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let m=0,_=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Zn(l,3)),this.setAttribute("normal",new Zn(f,3)),this.setAttribute("uv",new Zn(u,2));function g(b,h,d,R,C,p,w,M,E,S,y){const x=p/E,v=w/S,A=p/2,D=w/2,k=M/2,L=E+1,N=S+1;let re=0,z=0;const Y=new J;for(let B=0;B<N;B++){const he=B*v-D;for(let te=0;te<L;te++){const X=te*x-A;Y[b]=X*R,Y[h]=he*C,Y[d]=k,l.push(Y.x,Y.y,Y.z),Y[b]=0,Y[h]=0,Y[d]=M>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(te/E),u.push(1-B/S),re+=1}}for(let B=0;B<S;B++)for(let he=0;he<E;he++){const te=m+he+L*B,X=m+he+L*(B+1),U=m+(he+1)+L*(B+1),F=m+(he+1)+L*B;c.push(te,X,F),c.push(X,U,F),z+=6}a.addGroup(_,z,y),_+=z,m+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function nn(t){const e={};for(let n=0;n<t.length;n++){const i=cs(t[n]);for(const r in i)e[r]=i[r]}return e}function y_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Qh(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const M_={clone:cs,merge:nn};var S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Ga{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=y_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ep extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=ui}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new J,zu=new pt,Hu=new pt;class Rn extends ep{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,n){return this.getViewBounds(e,zu,Hu),n.subVectors(Hu,zu)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan($s*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ir=-90,Lr=1;class E_ extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Rn(Ir,Lr,e,n);r.layers=this.layers,this.add(r);const s=new Rn(Ir,Lr,e,n);s.layers=this.layers,this.add(s);const o=new Rn(Ir,Lr,e,n);o.layers=this.layers,this.add(o);const a=new Rn(Ir,Lr,e,n);a.layers=this.layers,this.add(a);const c=new Rn(Ir,Lr,e,n);c.layers=this.layers,this.add(c);const l=new Rn(Ir,Lr,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,c]=n;for(const l of n)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(u,m,_),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class tp extends Qt{constructor(e,n,i,r,s,o,a,c,l,f){e=e!==void 0?e:[],n=n!==void 0?n:rs,super(e,n,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class T_ extends pr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tp(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ho(5,5,5),s=new Xi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:zi});s.uniforms.tEquirect.value=n;const o=new on(r,s),a=n.minFilter;return n.minFilter===cr&&(n.minFilter=zn),new E_(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Sc=new J,A_=new J,R_=new je;class ir{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Sc.subVectors(i,n).cross(A_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||R_.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new ms,Bo=new J;class np{constructor(e=new ir,n=new ir,i=new ir,r=new ir,s=new ir,o=new ir){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ui){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],f=r[5],u=r[6],m=r[7],_=r[8],g=r[9],b=r[10],h=r[11],d=r[12],R=r[13],C=r[14],p=r[15];if(i[0].setComponents(c-s,m-l,h-_,p-d).normalize(),i[1].setComponents(c+s,m+l,h+_,p+d).normalize(),i[2].setComponents(c+o,m+f,h+g,p+R).normalize(),i[3].setComponents(c-o,m-f,h-g,p-R).normalize(),i[4].setComponents(c-a,m-u,h-b,p-C).normalize(),n===ui)i[5].setComponents(c+a,m+u,h+b,p+C).normalize();else if(n===xa)i[5].setComponents(a,u,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Bo.x=r.normal.x>0?e.max.x:e.min.x,Bo.y=r.normal.y>0?e.max.y:e.min.y,Bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ip(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function C_(t){const e=new WeakMap;function n(a,c){const l=a.array,f=a.usage,u=l.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,l,f),a.onUploadCallback();let _;if(l instanceof Float32Array)_=t.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?_=t.HALF_FLOAT:_=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=t.SHORT;else if(l instanceof Uint32Array)_=t.UNSIGNED_INT;else if(l instanceof Int32Array)_=t.INT;else if(l instanceof Int8Array)_=t.BYTE;else if(l instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(t.bindBuffer(l,a),u.length===0)t.bufferSubData(l,0,f);else{u.sort((_,g)=>_.start-g.start);let m=0;for(let _=1;_<u.length;_++){const g=u[m],b=u[_];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++m,u[m]=b)}u.length=m+1;for(let _=0,g=u.length;_<g;_++){const b=u[_];t.bufferSubData(l,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class qi extends xi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,m=n/c,_=[],g=[],b=[],h=[];for(let d=0;d<f;d++){const R=d*m-o;for(let C=0;C<l;C++){const p=C*u-s;g.push(p,-R,0),b.push(0,0,1),h.push(C/a),h.push(1-d/c)}}for(let d=0;d<c;d++)for(let R=0;R<a;R++){const C=R+l*d,p=R+l*(d+1),w=R+1+l*(d+1),M=R+1+l*d;_.push(C,p,M),_.push(p,w,M)}this.setIndex(_),this.setAttribute("position",new Zn(g,3)),this.setAttribute("normal",new Zn(b,3)),this.setAttribute("uv",new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}var P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G_=`#ifdef USE_IRIDESCENCE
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
#endif`,W_=`#ifdef USE_BUMPMAP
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,e2=`#define STANDARD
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
}`,t2=`#define TOON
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
}`,n2=`#define TOON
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
}`,i2=`uniform float size;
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
}`,r2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,o2=`uniform vec3 color;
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
}`,a2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:P_,alphahash_pars_fragment:I_,alphamap_fragment:L_,alphamap_pars_fragment:D_,alphatest_fragment:U_,alphatest_pars_fragment:N_,aomap_fragment:k_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:H_,bsdfs:V_,iridescence_fragment:G_,bumpmap_pars_fragment:W_,clipping_planes_fragment:X_,clipping_planes_pars_fragment:$_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:j_,color_pars_fragment:K_,color_pars_vertex:Z_,color_vertex:J_,common:Q_,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:rg,emissivemap_pars_fragment:sg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:fg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:dg,fog_vertex:hg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:_g,gradientmap_pars_fragment:gg,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:bg,lights_pars_begin:yg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:kg,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Vg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:$g,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:jg,normal_pars_vertex:Kg,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:r1,premultiplied_alpha_fragment:s1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:c1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:d1,shadowmap_vertex:h1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:_1,skinning_vertex:g1,skinnormal_vertex:v1,specularmap_fragment:x1,specularmap_pars_fragment:b1,tonemapping_fragment:y1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:U1,depth_vert:N1,depth_frag:k1,distanceRGBA_vert:F1,distanceRGBA_frag:O1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:H1,linedashed_frag:V1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:$1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:j1,meshnormal_frag:K1,meshphong_vert:Z1,meshphong_frag:J1,meshphysical_vert:Q1,meshphysical_frag:e2,meshtoon_vert:t2,meshtoon_frag:n2,points_vert:i2,points_frag:r2,shadow_vert:s2,shadow_frag:o2,sprite_vert:a2,sprite_frag:c2},be={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Yn={basic:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:nn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:nn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:nn([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:nn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:nn([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:nn([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:nn([be.common,be.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:nn([be.lights,be.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Yn.physical={uniforms:nn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const zo={r:0,b:0,g:0},er=new _i,l2=new vt;function f2(t,e,n,i,r,s,o){const a=new st(0);let c=s===!0?0:1,l,f,u=null,m=0,_=null;function g(R){let C=R.isScene===!0?R.background:null;return C&&C.isTexture&&(C=(R.backgroundBlurriness>0?n:e).get(C)),C}function b(R){let C=!1;const p=g(R);p===null?d(a,c):p&&p.isColor&&(d(p,1),C=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function h(R,C){const p=g(C);p&&(p.isCubeTexture||p.mapping===Ha)?(f===void 0&&(f=new on(new ho(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:cs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),er.copy(C.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),f.material.uniforms.envMap.value=p,f.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(er)),f.material.toneMapped=nt.getTransfer(p.colorSpace)!==ut,(u!==p||m!==p.version||_!==t.toneMapping)&&(f.material.needsUpdate=!0,u=p,m=p.version,_=t.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new on(new qi(2,2),new Xi({name:"BackgroundMaterial",uniforms:cs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=nt.getTransfer(p.colorSpace)!==ut,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||m!==p.version||_!==t.toneMapping)&&(l.material.needsUpdate=!0,u=p,m=p.version,_=t.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function d(R,C){R.getRGB(zo,Qh(t)),i.buffers.color.setClear(zo.r,zo.g,zo.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(R,C=1){a.set(R),c=C,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,d(a,c)},render:b,addToRenderList:h}}function u2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,o=!1;function a(x,v,A,D,k){let L=!1;const N=u(D,A,v);s!==N&&(s=N,l(s.object)),L=_(x,D,A,k),L&&g(x,D,A,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,p(x,v,A,D),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return t.createVertexArray()}function l(x){return t.bindVertexArray(x)}function f(x){return t.deleteVertexArray(x)}function u(x,v,A){const D=A.wireframe===!0;let k=i[x.id];k===void 0&&(k={},i[x.id]=k);let L=k[v.id];L===void 0&&(L={},k[v.id]=L);let N=L[D];return N===void 0&&(N=m(c()),L[D]=N),N}function m(x){const v=[],A=[],D=[];for(let k=0;k<n;k++)v[k]=0,A[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:A,attributeDivisors:D,object:x,attributes:{},index:null}}function _(x,v,A,D){const k=s.attributes,L=v.attributes;let N=0;const re=A.getAttributes();for(const z in re)if(re[z].location>=0){const B=k[z];let he=L[z];if(he===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),B===void 0||B.attribute!==he||he&&B.data!==he.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function g(x,v,A,D){const k={},L=v.attributes;let N=0;const re=A.getAttributes();for(const z in re)if(re[z].location>=0){let B=L[z];B===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(B=x.instanceColor));const he={};he.attribute=B,B&&B.data&&(he.data=B.data),k[z]=he,N++}s.attributes=k,s.attributesNum=N,s.index=D}function b(){const x=s.newAttributes;for(let v=0,A=x.length;v<A;v++)x[v]=0}function h(x){d(x,0)}function d(x,v){const A=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;A[x]=1,D[x]===0&&(t.enableVertexAttribArray(x),D[x]=1),k[x]!==v&&(t.vertexAttribDivisor(x,v),k[x]=v)}function R(){const x=s.newAttributes,v=s.enabledAttributes;for(let A=0,D=v.length;A<D;A++)v[A]!==x[A]&&(t.disableVertexAttribArray(A),v[A]=0)}function C(x,v,A,D,k,L,N){N===!0?t.vertexAttribIPointer(x,v,A,k,L):t.vertexAttribPointer(x,v,A,D,k,L)}function p(x,v,A,D){b();const k=D.attributes,L=A.getAttributes(),N=v.defaultAttributeValues;for(const re in L){const z=L[re];if(z.location>=0){let Y=k[re];if(Y===void 0&&(re==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),re==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){const B=Y.normalized,he=Y.itemSize,te=e.get(Y);if(te===void 0)continue;const X=te.buffer,U=te.type,F=te.bytesPerElement,q=U===t.INT||U===t.UNSIGNED_INT||Y.gpuType===vf;if(Y.isInterleavedBufferAttribute){const W=Y.data,ee=W.stride,ne=Y.offset;if(W.isInstancedInterleavedBuffer){for(let le=0;le<z.locationSize;le++)d(z.location+le,W.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<z.locationSize;le++)h(z.location+le);t.bindBuffer(t.ARRAY_BUFFER,X);for(let le=0;le<z.locationSize;le++)C(z.location+le,he/z.locationSize,U,B,ee*F,(ne+he/z.locationSize*le)*F,q)}else{if(Y.isInstancedBufferAttribute){for(let W=0;W<z.locationSize;W++)d(z.location+W,Y.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let W=0;W<z.locationSize;W++)h(z.location+W);t.bindBuffer(t.ARRAY_BUFFER,X);for(let W=0;W<z.locationSize;W++)C(z.location+W,he/z.locationSize,U,B,he*F,he/z.locationSize*W*F,q)}}else if(N!==void 0){const B=N[re];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(z.location,B);break;case 3:t.vertexAttrib3fv(z.location,B);break;case 4:t.vertexAttrib4fv(z.location,B);break;default:t.vertexAttrib1fv(z.location,B)}}}}R()}function w(){S();for(const x in i){const v=i[x];for(const A in v){const D=v[A];for(const k in D)f(D[k].object),delete D[k];delete v[A]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;const v=i[x.id];for(const A in v){const D=v[A];for(const k in D)f(D[k].object),delete D[k];delete v[A]}delete i[x.id]}function E(x){for(const v in i){const A=i[v];if(A[x.id]===void 0)continue;const D=A[x.id];for(const k in D)f(D[k].object),delete D[k];delete A[x.id]}}function S(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:h,disableUnusedAttributes:R}}function d2(t,e,n){let i;function r(l){i=l}function s(l,f){t.drawArrays(i,l,f),n.update(f,i,1)}function o(l,f,u){u!==0&&(t.drawArraysInstanced(i,l,f,u),n.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g];n.update(_,i,1)}function c(l,f,u,m){if(u===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<l.length;g++)o(l[g],f[g],m[g]);else{_.multiDrawArraysInstancedWEBGL(i,l,0,f,0,m,0,u);let g=0;for(let b=0;b<u;b++)g+=f[b]*m[b];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Hn&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const S=E===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==mi&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!S)}function c(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=n.logarithmicDepthBuffer===!0,m=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),h=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),R=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),C=t.getParameter(t.MAX_VARYING_VECTORS),p=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,M=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:_,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:p,vertexTextures:w,maxSamples:M}}function p2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new ir,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){const _=u.length!==0||m||i!==0||r;return r=m,i=u.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,m){n=f(u,m,0)},this.setState=function(u,m,_){const g=u.clippingPlanes,b=u.clipIntersection,h=u.clipShadows,d=t.get(u);if(!r||g===null||g.length===0||s&&!h)s?f(null):l();else{const R=s?0:i,C=R*4;let p=d.clippingState||null;c.value=p,p=f(g,m,C,_);for(let w=0;w!==C;++w)p[w]=n[w];d.clippingState=p,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,m,_,g){const b=u!==null?u.length:0;let h=null;if(b!==0){if(h=c.value,g!==!0||h===null){const d=_+b*4,R=m.matrixWorldInverse;a.getNormalMatrix(R),(h===null||h.length<d)&&(h=new Float32Array(d));for(let C=0,p=_;C!==b;++C,p+=4)o.copy(u[C]).applyMatrix4(R,a),o.normal.toArray(h,p),h[p+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,h}}function m2(t){let e=new WeakMap;function n(o,a){return a===hl?o.mapping=rs:a===pl&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===hl||a===pl)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new T_(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class _2 extends ep{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Vr=4,Vu=[.125,.215,.35,.446,.526,.582],or=20,wc=new _2,Gu=new st;let Ec=null,Tc=0,Ac=0,Rc=!1;const rr=(1+Math.sqrt(5))/2,Dr=1/rr,Wu=[new J(-rr,Dr,0),new J(rr,Dr,0),new J(-Dr,0,rr),new J(Dr,0,rr),new J(0,rr,-Dr),new J(0,rr,Dr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Xu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ec,Tc,Ac),this._renderer.xr.enabled=Rc,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:fo,format:Hn,colorSpace:ds,depthBuffer:!1},r=$u(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g2(s)),this._blurMaterial=v2(s,e,n)}return r}_compileMaterial(e){const n=new on(this._lodPlanes[0],e);this._renderer.compile(n,wc)}_sceneToCubeUV(e,n,i,r){const a=new Rn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Gu),f.toneMapping=Hi,f.autoClear=!1;const _=new sn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new on(new ho,_);let b=!1;const h=e.background;h?h.isColor&&(_.color.copy(h),e.background=null,b=!0):(_.color.copy(Gu),b=!0);for(let d=0;d<6;d++){const R=d%3;R===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):R===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const C=this._cubeSize;Ho(r,R*C,d>2?C:0,C,C),f.setRenderTarget(r),b&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=u,e.background=h}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new on(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Ho(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,wc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wu[(r-s-1)%Wu.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new on(this._lodPlanes[r],l),m=l.uniforms,_=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*or-1),b=s/g,h=isFinite(s)?1+Math.floor(f*b):or;h>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${or}`);const d=[];let R=0;for(let E=0;E<or;++E){const S=E/b,y=Math.exp(-S*S/2);d.push(y),E===0?R+=y:E<h&&(R+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/R;m.envMap.value=e.texture,m.samples.value=h,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:C}=this;m.dTheta.value=g,m.mipInt.value=C-i;const p=this._sizeLods[r],w=3*p*(r>C-Vr?r-C+Vr:0),M=4*(this._cubeSize-p);Ho(n,w,M,3*p,2*p),c.setRenderTarget(n),c.render(u,wc)}}function g2(t){const e=[],n=[],i=[];let r=t;const s=t-Vr+1+Vu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let c=1/a;o>t-Vr?c=Vu[o-t+Vr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,m=[f,f,u,f,u,u,f,f,u,u,f,u],_=6,g=6,b=3,h=2,d=1,R=new Float32Array(b*g*_),C=new Float32Array(h*g*_),p=new Float32Array(d*g*_);for(let M=0;M<_;M++){const E=M%3*2/3-1,S=M>2?0:-1,y=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];R.set(y,b*g*M),C.set(m,h*g*M);const x=[M,M,M,M,M,M];p.set(x,d*g*M)}const w=new xi;w.setAttribute("position",new yn(R,b)),w.setAttribute("uv",new yn(C,h)),w.setAttribute("faceIndex",new yn(p,d)),e.push(w),r>Vr&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function $u(t,e,n){const i=new pr(t,e,n);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ho(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function v2(t,e,n){const i=new Float32Array(or),r=new J(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function qu(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Yu(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function x2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===hl||c===pl,f=c===rs||c===ss;if(l||f){let u=e.get(a);const m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return n===null&&(n=new Xu(t)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const _=a.image;return l&&_&&_.height>0||f&&_&&r(_)?(n===null&&(n=new Xu(t)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function b2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Bs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function y2(t,e,n,i){const r={},s=new WeakMap;function o(u){const m=u.target;m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);for(const g in m.morphAttributes){const b=m.morphAttributes[g];for(let h=0,d=b.length;h<d;h++)e.remove(b[h])}m.removeEventListener("dispose",o),delete r[m.id];const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function a(u,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,n.memory.geometries++),m}function c(u){const m=u.attributes;for(const g in m)e.update(m[g],t.ARRAY_BUFFER);const _=u.morphAttributes;for(const g in _){const b=_[g];for(let h=0,d=b.length;h<d;h++)e.update(b[h],t.ARRAY_BUFFER)}}function l(u){const m=[],_=u.index,g=u.attributes.position;let b=0;if(_!==null){const R=_.array;b=_.version;for(let C=0,p=R.length;C<p;C+=3){const w=R[C+0],M=R[C+1],E=R[C+2];m.push(w,M,M,E,E,w)}}else if(g!==void 0){const R=g.array;b=g.version;for(let C=0,p=R.length/3-1;C<p;C+=3){const w=C+0,M=C+1,E=C+2;m.push(w,M,M,E,E,w)}}else return;const h=new($h(m)?Jh:Zh)(m,1);h.version=b;const d=s.get(u);d&&e.remove(d),s.set(u,h)}function f(u){const m=s.get(u);if(m){const _=u.index;_!==null&&m.version<_.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function M2(t,e,n){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function c(m,_){t.drawElements(i,_,s,m*o),n.update(_,i,1)}function l(m,_,g){g!==0&&(t.drawElementsInstanced(i,_,s,m*o,g),n.update(_,i,g))}function f(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,s,m,0,g);let h=0;for(let d=0;d<g;d++)h+=_[d];n.update(h,i,1)}function u(m,_,g,b){if(g===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<m.length;d++)l(m[d]/o,_[d],b[d]);else{h.multiDrawElementsInstancedWEBGL(i,_,0,s,m,0,b,0,g);let d=0;for(let R=0;R<g;R++)d+=_[R]*b[R];n.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function S2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function w2(t,e,n){const i=new WeakMap,r=new Tt;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let m=i.get(a);if(m===void 0||m.count!==u){let x=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var _=x;m!==void 0&&m.texture.dispose();const g=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let p=0;g===!0&&(p=1),b===!0&&(p=2),h===!0&&(p=3);let w=a.attributes.position.count*p,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*M*4*u),S=new Yh(E,w,M,u);S.type=jn,S.needsUpdate=!0;const y=p*4;for(let v=0;v<u;v++){const A=d[v],D=R[v],k=C[v],L=w*M*4*v;for(let N=0;N<A.count;N++){const re=N*y;g===!0&&(r.fromBufferAttribute(A,N),E[L+re+0]=r.x,E[L+re+1]=r.y,E[L+re+2]=r.z,E[L+re+3]=0),b===!0&&(r.fromBufferAttribute(D,N),E[L+re+4]=r.x,E[L+re+5]=r.y,E[L+re+6]=r.z,E[L+re+7]=0),h===!0&&(r.fromBufferAttribute(k,N),E[L+re+8]=r.x,E[L+re+9]=r.y,E[L+re+10]=r.z,E[L+re+11]=k.itemSize===4?r.w:1)}}m={count:u,texture:S,size:new pt(w,M)},i.set(a,m),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let h=0;h<l.length;h++)g+=l[h];const b=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(t,"morphTargetBaseInfluence",b),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:s}}function E2(t,e,n,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:o}}class rp extends Qt{constructor(e,n,i,r,s,o,a,c,l,f=Yr){if(f!==Yr&&f!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Yr&&(i=hr),i===void 0&&f===as&&(i=os),super(null,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const sp=new Qt,ju=new rp(1,1),op=new Yh,ap=new l_,cp=new tp,Ku=[],Zu=[],Ju=new Float32Array(16),Qu=new Float32Array(9),ed=new Float32Array(4);function _s(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ku[r];if(s===void 0&&(s=new Float32Array(r),Ku[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Ft(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Wa(t,e){let n=Zu[e];n===void 0&&(n=new Int32Array(e),Zu[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function T2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function A2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function R2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ft(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function C2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function P2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;ed.set(i),t.uniformMatrix2fv(this.addr,!1,ed),Ot(n,i)}}function I2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;Qu.set(i),t.uniformMatrix3fv(this.addr,!1,Qu),Ot(n,i)}}function L2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;Ju.set(i),t.uniformMatrix4fv(this.addr,!1,Ju),Ot(n,i)}}function D2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function N2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function k2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function F2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function O2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function B2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function H2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(ju.compareFunction=Xh,s=ju):s=sp,n.setTexture2D(e||s,r)}function V2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ap,r)}function G2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||cp,r)}function W2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||op,r)}function X2(t){switch(t){case 5126:return T2;case 35664:return A2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return I2;case 35676:return L2;case 5124:case 35670:return D2;case 35667:case 35671:return U2;case 35668:case 35672:return N2;case 35669:case 35673:return k2;case 5125:return F2;case 36294:return O2;case 36295:return B2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return W2}}function $2(t,e){t.uniform1fv(this.addr,e)}function q2(t,e){const n=_s(e,this.size,2);t.uniform2fv(this.addr,n)}function Y2(t,e){const n=_s(e,this.size,3);t.uniform3fv(this.addr,n)}function j2(t,e){const n=_s(e,this.size,4);t.uniform4fv(this.addr,n)}function K2(t,e){const n=_s(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Z2(t,e){const n=_s(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function J2(t,e){const n=_s(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Q2(t,e){t.uniform1iv(this.addr,e)}function ev(t,e){t.uniform2iv(this.addr,e)}function tv(t,e){t.uniform3iv(this.addr,e)}function nv(t,e){t.uniform4iv(this.addr,e)}function iv(t,e){t.uniform1uiv(this.addr,e)}function rv(t,e){t.uniform2uiv(this.addr,e)}function sv(t,e){t.uniform3uiv(this.addr,e)}function ov(t,e){t.uniform4uiv(this.addr,e)}function av(t,e,n){const i=this.cache,r=e.length,s=Wa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||sp,s[o])}function cv(t,e,n){const i=this.cache,r=e.length,s=Wa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ap,s[o])}function lv(t,e,n){const i=this.cache,r=e.length,s=Wa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||cp,s[o])}function fv(t,e,n){const i=this.cache,r=e.length,s=Wa(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||op,s[o])}function uv(t){switch(t){case 5126:return $2;case 35664:return q2;case 35665:return Y2;case 35666:return j2;case 35674:return K2;case 35675:return Z2;case 35676:return J2;case 5124:case 35670:return Q2;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return sv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return fv}}class dv{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=X2(n.type)}}class hv{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uv(n.type)}}class pv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Cc=/(\w+)(\])?(\[|\.)?/g;function td(t,e){t.seq.push(e),t.map[e.id]=e}function mv(t,e,n){const i=t.name,r=i.length;for(Cc.lastIndex=0;;){const s=Cc.exec(i),o=Cc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){td(n,l===void 0?new dv(a,t,e):new hv(a,t,e));break}else{let u=n.map[a];u===void 0&&(u=new pv(a),td(n,u)),n=u}}}class la{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);mv(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function nd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const _v=37297;let gv=0;function vv(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const id=new je;function xv(t){nt._getMatrix(id,nt.workingColorSpace,t);const e=`mat3( ${id.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Va:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function rd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+vv(t.getShaderSource(e),o)}else return r}function bv(t,e){const n=xv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function yv(t,e){let n;switch(e){case b0:n="Linear";break;case y0:n="Reinhard";break;case M0:n="Cineon";break;case S0:n="ACESFilmic";break;case E0:n="AgX";break;case T0:n="Neutral";break;case w0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Vo=new J;function Mv(){nt.getLuminanceCoefficients(Vo);const t=Vo.x.toFixed(4),e=Vo.y.toFixed(4),n=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function wv(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ev(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function zs(t){return t!==""}function sd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(t){return t.replace(Tv,Rv)}const Av=new Map;function Rv(t,e){let n=Ze[e];if(n===void 0){const i=Av.get(e);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vl(n)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(t){return t.replace(Cv,Pv)}function Pv(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function Iv(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Qm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Lv(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function Uv(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case v0:e="ENVMAP_BLENDING_MIX";break;case x0:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function kv(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=Iv(n),l=Lv(n),f=Dv(n),u=Uv(n),m=Nv(n),_=Sv(n),g=wv(s),b=r.createProgram();let h,d,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(zs).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(zs).join(`
`),d.length>0&&(d+=`
`)):(h=[cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),d=[cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hi?"#define TONE_MAPPING":"",n.toneMapping!==Hi?Ze.tonemapping_pars_fragment:"",n.toneMapping!==Hi?yv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,bv("linearToOutputTexel",n.outputColorSpace),Mv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zs).join(`
`)),o=Vl(o),o=sd(o,n),o=od(o,n),a=Vl(a),a=sd(a,n),a=od(a,n),o=ad(o),a=ad(a),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,h=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",n.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const C=R+h+o,p=R+d+a,w=nd(r,r.VERTEX_SHADER,C),M=nd(r,r.FRAGMENT_SHADER,p);r.attachShader(b,w),r.attachShader(b,M),n.index0AttributeName!==void 0?r.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function E(v){if(t.debug.checkShaderErrors){const A=r.getProgramInfoLog(b).trim(),D=r.getShaderInfoLog(w).trim(),k=r.getShaderInfoLog(M).trim();let L=!0,N=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,b,w,M);else{const re=rd(r,w,"vertex"),z=rd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+A+`
`+re+`
`+z)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(D===""||k==="")&&(N=!1);N&&(v.diagnostics={runnable:L,programLog:A,vertexShader:{log:D,prefix:h},fragmentShader:{log:k,prefix:d}})}r.deleteShader(w),r.deleteShader(M),S=new la(r,b),y=Ev(r,b)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(b,_v)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=M,this}let Fv=0;class Ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Bv(e),n.set(e,i)),i}}class Bv{constructor(e){this.id=Fv++,this.code=e,this.usedTimes=0}}function zv(t,e,n,i,r,s,o){const a=new jh,c=new Ov,l=new Set,f=[],u=r.logarithmicDepthBuffer,m=r.vertexTextures;let _=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function h(y,x,v,A,D){const k=A.fog,L=D.geometry,N=y.isMeshStandardMaterial?A.environment:null,re=(y.isMeshStandardMaterial?n:e).get(y.envMap||N),z=re&&re.mapping===Ha?re.image.height:null,Y=g[y.type];y.precision!==null&&(_=r.getMaxPrecision(y.precision),_!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",_,"instead."));const B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=B!==void 0?B.length:0;let te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let X,U,F,q;if(Y){const ft=Yn[Y];X=ft.vertexShader,U=ft.fragmentShader}else X=y.vertexShader,U=y.fragmentShader,c.update(y),F=c.getVertexShaderID(y),q=c.getFragmentShaderID(y);const W=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),ne=D.isInstancedMesh===!0,le=D.isBatchedMesh===!0,ve=!!y.map,Me=!!y.matcap,Ne=!!re,O=!!y.aoMap,Je=!!y.lightMap,Pe=!!y.bumpMap,Ue=!!y.normalMap,ue=!!y.displacementMap,Ae=!!y.emissiveMap,xe=!!y.metalnessMap,I=!!y.roughnessMap,T=y.anisotropy>0,$=y.clearcoat>0,oe=y.dispersion>0,se=y.iridescence>0,Q=y.sheen>0,Re=y.transmission>0,Se=T&&!!y.anisotropyMap,Ce=$&&!!y.clearcoatMap,et=$&&!!y.clearcoatNormalMap,me=$&&!!y.clearcoatRoughnessMap,Ie=se&&!!y.iridescenceMap,Ge=se&&!!y.iridescenceThicknessMap,Xe=Q&&!!y.sheenColorMap,Le=Q&&!!y.sheenRoughnessMap,Qe=!!y.specularMap,Ke=!!y.specularColorMap,_t=!!y.specularIntensityMap,H=Re&&!!y.transmissionMap,ye=Re&&!!y.thicknessMap,ie=!!y.gradientMap,fe=!!y.alphaMap,Te=y.alphaTest>0,we=!!y.alphaHash,qe=!!y.extensions;let wt=Hi;y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(wt=t.toneMapping);const Wt={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:U,defines:y.defines,customVertexShaderID:F,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:_,batching:le,batchingColor:le&&D._colorsTexture!==null,instancing:ne,instancingColor:ne&&D.instanceColor!==null,instancingMorph:ne&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:W===null?t.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ds,alphaToCoverage:!!y.alphaToCoverage,map:ve,matcap:Me,envMap:Ne,envMapMode:Ne&&re.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:Je,bumpMap:Pe,normalMap:Ue,displacementMap:m&&ue,emissiveMap:Ae,normalMapObjectSpace:Ue&&y.normalMapType===I0,normalMapTangentSpace:Ue&&y.normalMapType===P0,metalnessMap:xe,roughnessMap:I,anisotropy:T,anisotropyMap:Se,clearcoat:$,clearcoatMap:Ce,clearcoatNormalMap:et,clearcoatRoughnessMap:me,dispersion:oe,iridescence:se,iridescenceMap:Ie,iridescenceThicknessMap:Ge,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:Qe,specularColorMap:Ke,specularIntensityMap:_t,transmission:Re,transmissionMap:H,thicknessMap:ye,gradientMap:ie,opaque:y.transparent===!1&&y.blending===qr&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:Te,alphaHash:we,combine:y.combine,mapUv:ve&&b(y.map.channel),aoMapUv:O&&b(y.aoMap.channel),lightMapUv:Je&&b(y.lightMap.channel),bumpMapUv:Pe&&b(y.bumpMap.channel),normalMapUv:Ue&&b(y.normalMap.channel),displacementMapUv:ue&&b(y.displacementMap.channel),emissiveMapUv:Ae&&b(y.emissiveMap.channel),metalnessMapUv:xe&&b(y.metalnessMap.channel),roughnessMapUv:I&&b(y.roughnessMap.channel),anisotropyMapUv:Se&&b(y.anisotropyMap.channel),clearcoatMapUv:Ce&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:et&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&b(y.sheenRoughnessMap.channel),specularMapUv:Qe&&b(y.specularMap.channel),specularColorMapUv:Ke&&b(y.specularColorMap.channel),specularIntensityMapUv:_t&&b(y.specularIntensityMap.channel),transmissionMapUv:H&&b(y.transmissionMap.channel),thicknessMapUv:ye&&b(y.thicknessMap.channel),alphaMapUv:fe&&b(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ue||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ve||fe),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:te,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&v.length>0,shadowMapType:t.shadowMap.type,toneMapping:wt,decodeVideoTexture:ve&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===ut,decodeVideoTextureEmissive:Ae&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===On,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&y.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function d(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const v in y.defines)x.push(v),x.push(y.defines[v]);return y.isRawShaderMaterial===!1&&(R(x,y),C(x,y),x.push(t.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function R(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function C(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function p(y){const x=g[y.type];let v;if(x){const A=Yn[x];v=M_.clone(A.uniforms)}else v=y.uniforms;return v}function w(y,x){let v;for(let A=0,D=f.length;A<D;A++){const k=f[A];if(k.cacheKey===x){v=k,++v.usedTimes;break}}return v===void 0&&(v=new kv(t,x,y,s),f.push(v)),v}function M(y){if(--y.usedTimes===0){const x=f.indexOf(y);f[x]=f[f.length-1],f.pop(),y.destroy()}}function E(y){c.remove(y)}function S(){c.dispose()}return{getParameters:h,getProgramCacheKey:d,getUniforms:p,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:f,dispose:S}}function Hv(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,c){t.get(o)[a]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Vv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function ld(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function fd(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u,m,_,g,b,h){let d=t[e];return d===void 0?(d={id:u.id,object:u,geometry:m,material:_,groupOrder:g,renderOrder:u.renderOrder,z:b,group:h},t[e]=d):(d.id=u.id,d.object=u,d.geometry=m,d.material=_,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=b,d.group=h),e++,d}function a(u,m,_,g,b,h){const d=o(u,m,_,g,b,h);_.transmission>0?i.push(d):_.transparent===!0?r.push(d):n.push(d)}function c(u,m,_,g,b,h){const d=o(u,m,_,g,b,h);_.transmission>0?i.unshift(d):_.transparent===!0?r.unshift(d):n.unshift(d)}function l(u,m){n.length>1&&n.sort(u||Vv),i.length>1&&i.sort(m||ld),r.length>1&&r.sort(m||ld)}function f(){for(let u=e,m=t.length;u<m;u++){const _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function Gv(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new fd,t.set(i,[o])):r>=s.length?(o=new fd,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Wv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new st};break;case"SpotLight":n={position:new J,direction:new J,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new J,halfWidth:new J,halfHeight:new J};break}return t[e.id]=n,n}}}function Xv(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let $v=0;function qv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Yv(t){const e=new Wv,n=Xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);const r=new J,s=new vt,o=new vt;function a(l){let f=0,u=0,m=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let _=0,g=0,b=0,h=0,d=0,R=0,C=0,p=0,w=0,M=0,E=0;l.sort(qv);for(let y=0,x=l.length;y<x;y++){const v=l[y],A=v.color,D=v.intensity,k=v.distance,L=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)f+=A.r*D,u+=A.g*D,m+=A.b*D;else if(v.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(v.sh.coefficients[N],D);E++}else if(v.isDirectionalLight){const N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const re=v.shadow,z=n.get(v);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,i.directionalShadow[_]=z,i.directionalShadowMap[_]=L,i.directionalShadowMatrix[_]=v.shadow.matrix,R++}i.directional[_]=N,_++}else if(v.isSpotLight){const N=e.get(v);N.position.setFromMatrixPosition(v.matrixWorld),N.color.copy(A).multiplyScalar(D),N.distance=k,N.coneCos=Math.cos(v.angle),N.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),N.decay=v.decay,i.spot[b]=N;const re=v.shadow;if(v.map&&(i.spotLightMap[w]=v.map,w++,re.updateMatrices(v),v.castShadow&&M++),i.spotLightMatrix[b]=re.matrix,v.castShadow){const z=n.get(v);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,i.spotShadow[b]=z,i.spotShadowMap[b]=L,p++}b++}else if(v.isRectAreaLight){const N=e.get(v);N.color.copy(A).multiplyScalar(D),N.halfWidth.set(v.width*.5,0,0),N.halfHeight.set(0,v.height*.5,0),i.rectArea[h]=N,h++}else if(v.isPointLight){const N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),N.distance=v.distance,N.decay=v.decay,v.castShadow){const re=v.shadow,z=n.get(v);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,z.shadowCameraNear=re.camera.near,z.shadowCameraFar=re.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=v.shadow.matrix,C++}i.point[g]=N,g++}else if(v.isHemisphereLight){const N=e.get(v);N.skyColor.copy(v.color).multiplyScalar(D),N.groundColor.copy(v.groundColor).multiplyScalar(D),i.hemi[d]=N,d++}}h>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=m;const S=i.hash;(S.directionalLength!==_||S.pointLength!==g||S.spotLength!==b||S.rectAreaLength!==h||S.hemiLength!==d||S.numDirectionalShadows!==R||S.numPointShadows!==C||S.numSpotShadows!==p||S.numSpotMaps!==w||S.numLightProbes!==E)&&(i.directional.length=_,i.spot.length=b,i.rectArea.length=h,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=p,i.spotShadowMap.length=p,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=p+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,S.directionalLength=_,S.pointLength=g,S.spotLength=b,S.rectAreaLength=h,S.hemiLength=d,S.numDirectionalShadows=R,S.numPointShadows=C,S.numSpotShadows=p,S.numSpotMaps=w,S.numLightProbes=E,i.version=$v++)}function c(l,f){let u=0,m=0,_=0,g=0,b=0;const h=f.matrixWorldInverse;for(let d=0,R=l.length;d<R;d++){const C=l[d];if(C.isDirectionalLight){const p=i.directional[u];p.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(h),u++}else if(C.isSpotLight){const p=i.spot[_];p.position.setFromMatrixPosition(C.matrixWorld),p.position.applyMatrix4(h),p.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(h),_++}else if(C.isRectAreaLight){const p=i.rectArea[g];p.position.setFromMatrixPosition(C.matrixWorld),p.position.applyMatrix4(h),o.identity(),s.copy(C.matrixWorld),s.premultiply(h),o.extractRotation(s),p.halfWidth.set(C.width*.5,0,0),p.halfHeight.set(0,C.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),g++}else if(C.isPointLight){const p=i.point[m];p.position.setFromMatrixPosition(C.matrixWorld),p.position.applyMatrix4(h),m++}else if(C.isHemisphereLight){const p=i.hemi[b];p.direction.setFromMatrixPosition(C.matrixWorld),p.direction.transformDirection(h),b++}}}return{setup:a,setupView:c,state:i}}function ud(t){const e=new Yv(t),n=[],i=[];function r(f){l.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function a(){e.setup(n)}function c(f){e.setupView(n,f)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function jv(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ud(t),e.set(r,[a])):s>=o.length?(a=new ud(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class Kv extends Ga{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zv extends Ga{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function ex(t,e,n){let i=new np;const r=new pt,s=new pt,o=new Tt,a=new Kv({depthPacking:C0}),c=new Zv,l={},f=n.maxTextureSize,u={[Wi]:an,[an]:Wi,[On]:On},m=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),_=m.clone();_.defines.HORIZONTAL_PASS=1;const g=new xi;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new on(g,m),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let d=this.type;this.render=function(M,E,S){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;const y=t.getRenderTarget(),x=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),A=t.state;A.setBlending(zi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const D=d!==ai&&this.type===ai,k=d===ai&&this.type!==ai;for(let L=0,N=M.length;L<N;L++){const re=M[L],z=re.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const Y=z.getFrameExtents();if(r.multiply(Y),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Y.x),r.x=s.x*Y.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Y.y),r.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||D===!0||k===!0){const he=this.type!==ai?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new pr(r.x,r.y,he),z.map.texture.name=re.name+".shadowMap",z.camera.updateProjectionMatrix()}t.setRenderTarget(z.map),t.clear();const B=z.getViewportCount();for(let he=0;he<B;he++){const te=z.getViewport(he);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),A.viewport(o),z.updateMatrices(re,he),i=z.getFrustum(),p(E,S,z.camera,re,this.type)}z.isPointLightShadow!==!0&&this.type===ai&&R(z,S),z.needsUpdate=!1}d=this.type,h.needsUpdate=!1,t.setRenderTarget(y,x,v)};function R(M,E){const S=e.update(b);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new pr(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(E,null,S,m,b,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value=M.mapSize,_.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(E,null,S,_,b,null)}function C(M,E,S,y){let x=null;const v=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(v!==void 0)x=v;else if(x=S.isPointLight===!0?c:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const A=x.uuid,D=E.uuid;let k=l[A];k===void 0&&(k={},l[A]=k);let L=k[D];L===void 0&&(L=x.clone(),k[D]=L,E.addEventListener("dispose",w)),x=L}if(x.visible=E.visible,x.wireframe=E.wireframe,y===ai?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:u[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const A=t.properties.get(x);A.light=S}return x}function p(M,E,S,y,x){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===ai)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const D=e.update(M),k=M.material;if(Array.isArray(k)){const L=D.groups;for(let N=0,re=L.length;N<re;N++){const z=L[N],Y=k[z.materialIndex];if(Y&&Y.visible){const B=C(M,Y,y,x);M.onBeforeShadow(t,M,E,S,D,B,z),t.renderBufferDirect(S,null,D,B,M,z),M.onAfterShadow(t,M,E,S,D,B,z)}}}else if(k.visible){const L=C(M,k,y,x);M.onBeforeShadow(t,M,E,S,D,L,null),t.renderBufferDirect(S,null,D,L,M,null),M.onAfterShadow(t,M,E,S,D,L,null)}}const A=M.children;for(let D=0,k=A.length;D<k;D++)p(A[D],E,S,y,x)}function w(M){M.target.removeEventListener("dispose",w);for(const S in l){const y=l[S],x=M.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const tx={[ol]:al,[cl]:ul,[ll]:dl,[is]:fl,[al]:ol,[ul]:cl,[dl]:ll,[fl]:is};function nx(t,e){function n(){let H=!1;const ye=new Tt;let ie=null;const fe=new Tt(0,0,0,0);return{setMask:function(Te){ie!==Te&&!H&&(t.colorMask(Te,Te,Te,Te),ie=Te)},setLocked:function(Te){H=Te},setClear:function(Te,we,qe,wt,Wt){Wt===!0&&(Te*=wt,we*=wt,qe*=wt),ye.set(Te,we,qe,wt),fe.equals(ye)===!1&&(t.clearColor(Te,we,qe,wt),fe.copy(ye))},reset:function(){H=!1,ie=null,fe.set(-1,0,0,0)}}}function i(){let H=!1,ye=!1,ie=null,fe=null,Te=null;return{setReversed:function(we){if(ye!==we){const qe=e.get("EXT_clip_control");ye?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const wt=Te;Te=null,this.setClear(wt)}ye=we},getReversed:function(){return ye},setTest:function(we){we?W(t.DEPTH_TEST):ee(t.DEPTH_TEST)},setMask:function(we){ie!==we&&!H&&(t.depthMask(we),ie=we)},setFunc:function(we){if(ye&&(we=tx[we]),fe!==we){switch(we){case ol:t.depthFunc(t.NEVER);break;case al:t.depthFunc(t.ALWAYS);break;case cl:t.depthFunc(t.LESS);break;case is:t.depthFunc(t.LEQUAL);break;case ll:t.depthFunc(t.EQUAL);break;case fl:t.depthFunc(t.GEQUAL);break;case ul:t.depthFunc(t.GREATER);break;case dl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}fe=we}},setLocked:function(we){H=we},setClear:function(we){Te!==we&&(ye&&(we=1-we),t.clearDepth(we),Te=we)},reset:function(){H=!1,ie=null,fe=null,Te=null,ye=!1}}}function r(){let H=!1,ye=null,ie=null,fe=null,Te=null,we=null,qe=null,wt=null,Wt=null;return{setTest:function(ft){H||(ft?W(t.STENCIL_TEST):ee(t.STENCIL_TEST))},setMask:function(ft){ye!==ft&&!H&&(t.stencilMask(ft),ye=ft)},setFunc:function(ft,Ln,Jn){(ie!==ft||fe!==Ln||Te!==Jn)&&(t.stencilFunc(ft,Ln,Jn),ie=ft,fe=Ln,Te=Jn)},setOp:function(ft,Ln,Jn){(we!==ft||qe!==Ln||wt!==Jn)&&(t.stencilOp(ft,Ln,Jn),we=ft,qe=Ln,wt=Jn)},setLocked:function(ft){H=ft},setClear:function(ft){Wt!==ft&&(t.clearStencil(ft),Wt=ft)},reset:function(){H=!1,ye=null,ie=null,fe=null,Te=null,we=null,qe=null,wt=null,Wt=null}}}const s=new n,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},m=new WeakMap,_=[],g=null,b=!1,h=null,d=null,R=null,C=null,p=null,w=null,M=null,E=new st(0,0,0),S=0,y=!1,x=null,v=null,A=null,D=null,k=null;const L=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,re=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=re>=1):z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=re>=2);let Y=null,B={};const he=t.getParameter(t.SCISSOR_BOX),te=t.getParameter(t.VIEWPORT),X=new Tt().fromArray(he),U=new Tt().fromArray(te);function F(H,ye,ie,fe){const Te=new Uint8Array(4),we=t.createTexture();t.bindTexture(H,we),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let qe=0;qe<ie;qe++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(ye,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,Te):t.texImage2D(ye+qe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Te);return we}const q={};q[t.TEXTURE_2D]=F(t.TEXTURE_2D,t.TEXTURE_2D,1),q[t.TEXTURE_CUBE_MAP]=F(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[t.TEXTURE_2D_ARRAY]=F(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),q[t.TEXTURE_3D]=F(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(t.DEPTH_TEST),o.setFunc(is),Pe(!1),Ue(hu),W(t.CULL_FACE),O(zi);function W(H){f[H]!==!0&&(t.enable(H),f[H]=!0)}function ee(H){f[H]!==!1&&(t.disable(H),f[H]=!1)}function ne(H,ye){return u[H]!==ye?(t.bindFramebuffer(H,ye),u[H]=ye,H===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ye),H===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ye),!0):!1}function le(H,ye){let ie=_,fe=!1;if(H){ie=m.get(ye),ie===void 0&&(ie=[],m.set(ye,ie));const Te=H.textures;if(ie.length!==Te.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let we=0,qe=Te.length;we<qe;we++)ie[we]=t.COLOR_ATTACHMENT0+we;ie.length=Te.length,fe=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,fe=!0);fe&&t.drawBuffers(ie)}function ve(H){return g!==H?(t.useProgram(H),g=H,!0):!1}const Me={[sr]:t.FUNC_ADD,[t0]:t.FUNC_SUBTRACT,[n0]:t.FUNC_REVERSE_SUBTRACT};Me[i0]=t.MIN,Me[r0]=t.MAX;const Ne={[s0]:t.ZERO,[o0]:t.ONE,[a0]:t.SRC_COLOR,[rl]:t.SRC_ALPHA,[h0]:t.SRC_ALPHA_SATURATE,[u0]:t.DST_COLOR,[l0]:t.DST_ALPHA,[c0]:t.ONE_MINUS_SRC_COLOR,[sl]:t.ONE_MINUS_SRC_ALPHA,[d0]:t.ONE_MINUS_DST_COLOR,[f0]:t.ONE_MINUS_DST_ALPHA,[p0]:t.CONSTANT_COLOR,[m0]:t.ONE_MINUS_CONSTANT_COLOR,[_0]:t.CONSTANT_ALPHA,[g0]:t.ONE_MINUS_CONSTANT_ALPHA};function O(H,ye,ie,fe,Te,we,qe,wt,Wt,ft){if(H===zi){b===!0&&(ee(t.BLEND),b=!1);return}if(b===!1&&(W(t.BLEND),b=!0),H!==e0){if(H!==h||ft!==y){if((d!==sr||p!==sr)&&(t.blendEquation(t.FUNC_ADD),d=sr,p=sr),ft)switch(H){case qr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pu:t.blendFunc(t.ONE,t.ONE);break;case mu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _u:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case qr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pu:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case mu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _u:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}R=null,C=null,w=null,M=null,E.set(0,0,0),S=0,h=H,y=ft}return}Te=Te||ye,we=we||ie,qe=qe||fe,(ye!==d||Te!==p)&&(t.blendEquationSeparate(Me[ye],Me[Te]),d=ye,p=Te),(ie!==R||fe!==C||we!==w||qe!==M)&&(t.blendFuncSeparate(Ne[ie],Ne[fe],Ne[we],Ne[qe]),R=ie,C=fe,w=we,M=qe),(wt.equals(E)===!1||Wt!==S)&&(t.blendColor(wt.r,wt.g,wt.b,Wt),E.copy(wt),S=Wt),h=H,y=!1}function Je(H,ye){H.side===On?ee(t.CULL_FACE):W(t.CULL_FACE);let ie=H.side===an;ye&&(ie=!ie),Pe(ie),H.blending===qr&&H.transparent===!1?O(zi):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const fe=H.stencilWrite;a.setTest(fe),fe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ae(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(t.SAMPLE_ALPHA_TO_COVERAGE):ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(H){x!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),x=H)}function Ue(H){H!==Zm?(W(t.CULL_FACE),H!==v&&(H===hu?t.cullFace(t.BACK):H===Jm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ee(t.CULL_FACE),v=H}function ue(H){H!==A&&(N&&t.lineWidth(H),A=H)}function Ae(H,ye,ie){H?(W(t.POLYGON_OFFSET_FILL),(D!==ye||k!==ie)&&(t.polygonOffset(ye,ie),D=ye,k=ie)):ee(t.POLYGON_OFFSET_FILL)}function xe(H){H?W(t.SCISSOR_TEST):ee(t.SCISSOR_TEST)}function I(H){H===void 0&&(H=t.TEXTURE0+L-1),Y!==H&&(t.activeTexture(H),Y=H)}function T(H,ye,ie){ie===void 0&&(Y===null?ie=t.TEXTURE0+L-1:ie=Y);let fe=B[ie];fe===void 0&&(fe={type:void 0,texture:void 0},B[ie]=fe),(fe.type!==H||fe.texture!==ye)&&(Y!==ie&&(t.activeTexture(ie),Y=ie),t.bindTexture(H,ye||q[H]),fe.type=H,fe.texture=ye)}function $(){const H=B[Y];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function oe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{t.compressedTexImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{t.texSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{t.texStorage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{t.texImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{t.texImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(H){X.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function Le(H){U.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),U.copy(H))}function Qe(H,ye){let ie=l.get(ye);ie===void 0&&(ie=new WeakMap,l.set(ye,ie));let fe=ie.get(H);fe===void 0&&(fe=t.getUniformBlockIndex(ye,H.name),ie.set(H,fe))}function Ke(H,ye){const fe=l.get(ye).get(H);c.get(ye)!==fe&&(t.uniformBlockBinding(ye,fe,H.__bindingPointIndex),c.set(ye,fe))}function _t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Y=null,B={},u={},m=new WeakMap,_=[],g=null,b=!1,h=null,d=null,R=null,C=null,p=null,w=null,M=null,E=new st(0,0,0),S=0,y=!1,x=null,v=null,A=null,D=null,k=null,X.set(0,0,t.canvas.width,t.canvas.height),U.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:ee,bindFramebuffer:ne,drawBuffers:le,useProgram:ve,setBlending:O,setMaterial:Je,setFlipSided:Pe,setCullFace:Ue,setLineWidth:ue,setPolygonOffset:Ae,setScissorTest:xe,activeTexture:I,bindTexture:T,unbindTexture:$,compressedTexImage2D:oe,compressedTexImage3D:se,texImage2D:Ie,texImage3D:Ge,updateUBOMapping:Qe,uniformBlockBinding:Ke,texStorage2D:et,texStorage3D:me,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:Xe,viewport:Le,reset:_t}}function dd(t,e,n,i){const r=ix(i);switch(n){case Bh:return t*e;case Hh:return t*e;case Vh:return t*e*2;case yf:return t*e/r.components*r.byteLength;case Mf:return t*e/r.components*r.byteLength;case Gh:return t*e*2/r.components*r.byteLength;case Sf:return t*e*2/r.components*r.byteLength;case zh:return t*e*3/r.components*r.byteLength;case Hn:return t*e*4/r.components*r.byteLength;case wf:return t*e*4/r.components*r.byteLength;case ra:case sa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(t,16)*Math.max(e,8)/4;case _l:case vl:return Math.max(t,8)*Math.max(e,8)/2;case bl:case yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ca:case Fl:case Ol:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Wh:case Bl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case zl:case Hl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ix(t){switch(t){case mi:case kh:return{byteLength:1,components:1};case eo:case Fh:case fo:return{byteLength:2,components:1};case xf:case bf:return{byteLength:2,components:4};case hr:case vf:case jn:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function rx(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,f=new WeakMap;let u;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return _?new OffscreenCanvas(I,T):ba("canvas")}function b(I,T,$){let oe=1;const se=xe(I);if((se.width>$||se.height>$)&&(oe=$/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Q=Math.floor(oe*se.width),Re=Math.floor(oe*se.height);u===void 0&&(u=g(Q,Re));const Se=T?g(Q,Re):u;return Se.width=Q,Se.height=Re,Se.getContext("2d").drawImage(I,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Re+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function h(I){return I.generateMipmaps}function d(I){t.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(I,T,$,oe,se=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=T;if(T===t.RED&&($===t.FLOAT&&(Q=t.R32F),$===t.HALF_FLOAT&&(Q=t.R16F),$===t.UNSIGNED_BYTE&&(Q=t.R8)),T===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.R8UI),$===t.UNSIGNED_SHORT&&(Q=t.R16UI),$===t.UNSIGNED_INT&&(Q=t.R32UI),$===t.BYTE&&(Q=t.R8I),$===t.SHORT&&(Q=t.R16I),$===t.INT&&(Q=t.R32I)),T===t.RG&&($===t.FLOAT&&(Q=t.RG32F),$===t.HALF_FLOAT&&(Q=t.RG16F),$===t.UNSIGNED_BYTE&&(Q=t.RG8)),T===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RG8UI),$===t.UNSIGNED_SHORT&&(Q=t.RG16UI),$===t.UNSIGNED_INT&&(Q=t.RG32UI),$===t.BYTE&&(Q=t.RG8I),$===t.SHORT&&(Q=t.RG16I),$===t.INT&&(Q=t.RG32I)),T===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),$===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),$===t.UNSIGNED_INT&&(Q=t.RGB32UI),$===t.BYTE&&(Q=t.RGB8I),$===t.SHORT&&(Q=t.RGB16I),$===t.INT&&(Q=t.RGB32I)),T===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),$===t.UNSIGNED_INT&&(Q=t.RGBA32UI),$===t.BYTE&&(Q=t.RGBA8I),$===t.SHORT&&(Q=t.RGBA16I),$===t.INT&&(Q=t.RGBA32I)),T===t.RGB&&$===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),T===t.RGBA){const Re=se?Va:nt.getTransfer(oe);$===t.FLOAT&&(Q=t.RGBA32F),$===t.HALF_FLOAT&&(Q=t.RGBA16F),$===t.UNSIGNED_BYTE&&(Q=Re===ut?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(I,T){let $;return I?T===null||T===hr||T===os?$=t.DEPTH24_STENCIL8:T===jn?$=t.DEPTH32F_STENCIL8:T===eo&&($=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hr||T===os?$=t.DEPTH_COMPONENT24:T===jn?$=t.DEPTH_COMPONENT32F:T===eo&&($=t.DEPTH_COMPONENT16),$}function w(I,T){return h(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){const T=I.target;T.removeEventListener("dispose",M),S(T),T.isVideoTexture&&f.delete(T)}function E(I){const T=I.target;T.removeEventListener("dispose",E),x(T)}function S(I){const T=i.get(I);if(T.__webglInit===void 0)return;const $=I.source,oe=m.get($);if(oe){const se=oe[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(I),Object.keys(oe).length===0&&m.delete($)}i.remove(I)}function y(I){const T=i.get(I);t.deleteTexture(T.__webglTexture);const $=I.source,oe=m.get($);delete oe[T.__cacheKey],o.memory.textures--}function x(I){const T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let se=0;se<T.__webglFramebuffer[oe].length;se++)t.deleteFramebuffer(T.__webglFramebuffer[oe][se]);else t.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)t.deleteFramebuffer(T.__webglFramebuffer[oe]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=I.textures;for(let oe=0,se=$.length;oe<se;oe++){const Q=i.get($[oe]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove($[oe])}i.remove(I)}let v=0;function A(){v=0}function D(){const I=v;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),v+=1,I}function k(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function L(I,T){const $=i.get(I);if(I.isVideoTexture&&ue(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U($,I,T);return}}n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+T)}function N(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){U($,I,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+T)}function re(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){U($,I,T);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+T)}function z(I,T){const $=i.get(I);if(I.version>0&&$.__version!==I.version){F($,I,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+T)}const Y={[va]:t.REPEAT,[ar]:t.CLAMP_TO_EDGE,[ml]:t.MIRRORED_REPEAT},B={[xn]:t.NEAREST,[A0]:t.NEAREST_MIPMAP_NEAREST,[Mo]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[ic]:t.LINEAR_MIPMAP_NEAREST,[cr]:t.LINEAR_MIPMAP_LINEAR},he={[L0]:t.NEVER,[O0]:t.ALWAYS,[D0]:t.LESS,[Xh]:t.LEQUAL,[U0]:t.EQUAL,[F0]:t.GEQUAL,[N0]:t.GREATER,[k0]:t.NOTEQUAL};function te(I,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===ic||T.magFilter===Mo||T.magFilter===cr||T.minFilter===zn||T.minFilter===ic||T.minFilter===Mo||T.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,Y[T.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,Y[T.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,Y[T.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,B[T.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Mo&&T.minFilter!==cr||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function X(I,T){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));const oe=T.source;let se=m.get(oe);se===void 0&&(se={},m.set(oe,se));const Q=k(T);if(Q!==I.__cacheKey){se[Q]===void 0&&(se[Q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,$=!0),se[Q].usedTimes++;const Re=se[I.__cacheKey];Re!==void 0&&(se[I.__cacheKey].usedTimes--,Re.usedTimes===0&&y(T)),I.__cacheKey=Q,I.__webglTexture=se[Q].texture}return $}function U(I,T,$){let oe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=t.TEXTURE_3D);const se=X(I,T),Q=T.source;n.bindTexture(oe,I.__webglTexture,t.TEXTURE0+$);const Re=i.get(Q);if(Q.version!==Re.__version||se===!0){n.activeTexture(t.TEXTURE0+$);const Se=nt.getPrimaries(nt.workingColorSpace),Ce=T.colorSpace===Ni?null:nt.getPrimaries(T.colorSpace),et=T.colorSpace===Ni||Se===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let me=b(T.image,!1,r.maxTextureSize);me=Ae(T,me);const Ie=s.convert(T.format,T.colorSpace),Ge=s.convert(T.type);let Xe=C(T.internalFormat,Ie,Ge,T.colorSpace,T.isVideoTexture);te(oe,T);let Le;const Qe=T.mipmaps,Ke=T.isVideoTexture!==!0,_t=Re.__version===void 0||se===!0,H=Q.dataReady,ye=w(T,me);if(T.isDepthTexture)Xe=p(T.format===as,T.type),_t&&(Ke?n.texStorage2D(t.TEXTURE_2D,1,Xe,me.width,me.height):n.texImage2D(t.TEXTURE_2D,0,Xe,me.width,me.height,0,Ie,Ge,null));else if(T.isDataTexture)if(Qe.length>0){Ke&&_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,Qe[0].width,Qe[0].height);for(let ie=0,fe=Qe.length;ie<fe;ie++)Le=Qe[ie],Ke?H&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ie,Ge,Le.data):n.texImage2D(t.TEXTURE_2D,ie,Xe,Le.width,Le.height,0,Ie,Ge,Le.data);T.generateMipmaps=!1}else Ke?(_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,me.width,me.height),H&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me.width,me.height,Ie,Ge,me.data)):n.texImage2D(t.TEXTURE_2D,0,Xe,me.width,me.height,0,Ie,Ge,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Xe,Qe[0].width,Qe[0].height,me.depth);for(let ie=0,fe=Qe.length;ie<fe;ie++)if(Le=Qe[ie],T.format!==Hn)if(Ie!==null)if(Ke){if(H)if(T.layerUpdates.size>0){const Te=dd(Le.width,Le.height,T.format,T.type);for(const we of T.layerUpdates){const qe=Le.data.subarray(we*Te/Le.data.BYTES_PER_ELEMENT,(we+1)*Te/Le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,we,Le.width,Le.height,1,Ie,qe)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,me.depth,Ie,Le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,Xe,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?H&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,me.depth,Ie,Ge,Le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,Xe,Le.width,Le.height,me.depth,0,Ie,Ge,Le.data)}else{Ke&&_t&&n.texStorage2D(t.TEXTURE_2D,ye,Xe,Qe[0].width,Qe[0].height);for(let ie=0,fe=Qe.length;ie<fe;ie++)Le=Qe[ie],T.format!==Hn?Ie!==null?Ke?H&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ie,Le.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,Xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?H&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ie,Ge,Le.data):n.texImage2D(t.TEXTURE_2D,ie,Xe,Le.width,Le.height,0,Ie,Ge,Le.data)}else if(T.isDataArrayTexture)if(Ke){if(_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Xe,me.width,me.height,me.depth),H)if(T.layerUpdates.size>0){const ie=dd(me.width,me.height,T.format,T.type);for(const fe of T.layerUpdates){const Te=me.data.subarray(fe*ie/me.data.BYTES_PER_ELEMENT,(fe+1)*ie/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,fe,me.width,me.height,1,Ie,Ge,Te)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Ge,me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Xe,me.width,me.height,me.depth,0,Ie,Ge,me.data);else if(T.isData3DTexture)Ke?(_t&&n.texStorage3D(t.TEXTURE_3D,ye,Xe,me.width,me.height,me.depth),H&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Ge,me.data)):n.texImage3D(t.TEXTURE_3D,0,Xe,me.width,me.height,me.depth,0,Ie,Ge,me.data);else if(T.isFramebufferTexture){if(_t)if(Ke)n.texStorage2D(t.TEXTURE_2D,ye,Xe,me.width,me.height);else{let ie=me.width,fe=me.height;for(let Te=0;Te<ye;Te++)n.texImage2D(t.TEXTURE_2D,Te,Xe,ie,fe,0,Ie,Ge,null),ie>>=1,fe>>=1}}else if(Qe.length>0){if(Ke&&_t){const ie=xe(Qe[0]);n.texStorage2D(t.TEXTURE_2D,ye,Xe,ie.width,ie.height)}for(let ie=0,fe=Qe.length;ie<fe;ie++)Le=Qe[ie],Ke?H&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Ie,Ge,Le):n.texImage2D(t.TEXTURE_2D,ie,Xe,Ie,Ge,Le);T.generateMipmaps=!1}else if(Ke){if(_t){const ie=xe(me);n.texStorage2D(t.TEXTURE_2D,ye,Xe,ie.width,ie.height)}H&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ie,Ge,me)}else n.texImage2D(t.TEXTURE_2D,0,Xe,Ie,Ge,me);h(T)&&d(oe),Re.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function F(I,T,$){if(T.image.length!==6)return;const oe=X(I,T),se=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+$);const Q=i.get(se);if(se.version!==Q.__version||oe===!0){n.activeTexture(t.TEXTURE0+$);const Re=nt.getPrimaries(nt.workingColorSpace),Se=T.colorSpace===Ni?null:nt.getPrimaries(T.colorSpace),Ce=T.colorSpace===Ni||Re===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const et=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let fe=0;fe<6;fe++)!et&&!me?Ie[fe]=b(T.image[fe],!0,r.maxCubemapSize):Ie[fe]=me?T.image[fe].image:T.image[fe],Ie[fe]=Ae(T,Ie[fe]);const Ge=Ie[0],Xe=s.convert(T.format,T.colorSpace),Le=s.convert(T.type),Qe=C(T.internalFormat,Xe,Le,T.colorSpace),Ke=T.isVideoTexture!==!0,_t=Q.__version===void 0||oe===!0,H=se.dataReady;let ye=w(T,Ge);te(t.TEXTURE_CUBE_MAP,T);let ie;if(et){Ke&&_t&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Qe,Ge.width,Ge.height);for(let fe=0;fe<6;fe++){ie=Ie[fe].mipmaps;for(let Te=0;Te<ie.length;Te++){const we=ie[Te];T.format!==Hn?Xe!==null?Ke?H&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,0,0,we.width,we.height,Xe,we.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,Qe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,0,0,we.width,we.height,Xe,Le,we.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,Qe,we.width,we.height,0,Xe,Le,we.data)}}}else{if(ie=T.mipmaps,Ke&&_t){ie.length>0&&ye++;const fe=xe(Ie[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Qe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){Ke?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ie[fe].width,Ie[fe].height,Xe,Le,Ie[fe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Qe,Ie[fe].width,Ie[fe].height,0,Xe,Le,Ie[fe].data);for(let Te=0;Te<ie.length;Te++){const qe=ie[Te].image[fe].image;Ke?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,0,0,qe.width,qe.height,Xe,Le,qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,Qe,qe.width,qe.height,0,Xe,Le,qe.data)}}else{Ke?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Xe,Le,Ie[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Qe,Xe,Le,Ie[fe]);for(let Te=0;Te<ie.length;Te++){const we=ie[Te];Ke?H&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,0,0,Xe,Le,we.image[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,Qe,Xe,Le,we.image[fe])}}}h(T)&&d(t.TEXTURE_CUBE_MAP),Q.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,$,oe,se,Q){const Re=s.convert($.format,$.colorSpace),Se=s.convert($.type),Ce=C($.internalFormat,Re,Se,$.colorSpace),et=i.get(T),me=i.get($);if(me.__renderTarget=T,!et.__hasExternalTextures){const Ie=Math.max(1,T.width>>Q),Ge=Math.max(1,T.height>>Q);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,Q,Ce,Ie,Ge,T.depth,0,Re,Se,null):n.texImage2D(se,Q,Ce,Ie,Ge,0,Re,Se,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,se,me.__webglTexture,0,Pe(T)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,se,me.__webglTexture,Q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function W(I,T,$){if(t.bindRenderbuffer(t.RENDERBUFFER,I),T.depthBuffer){const oe=T.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,Q=p(T.stencilBuffer,se),Re=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=Pe(T);Ue(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Se,Q,T.width,T.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,Se,Q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Q,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Re,t.RENDERBUFFER,I)}else{const oe=T.textures;for(let se=0;se<oe.length;se++){const Q=oe[se],Re=s.convert(Q.format,Q.colorSpace),Se=s.convert(Q.type),Ce=C(Q.internalFormat,Re,Se,Q.colorSpace),et=Pe(T);$&&Ue(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,et,Ce,T.width,T.height):Ue(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et,Ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ee(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(T.depthTexture);oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);const se=oe.__webglTexture,Q=Pe(T);if(T.depthTexture.format===Yr)Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0);else if(T.depthTexture.format===as)Ue(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ne(I){const T=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const oe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=oe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ee(T.__webglFramebuffer,I)}else if($){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=t.createRenderbuffer(),W(T.__webglDepthbuffer[oe],I,!1);else{const se=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,Q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),W(T.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(I,T,$){const oe=i.get(I);T!==void 0&&q(oe.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&ne(I)}function ve(I){const T=I.texture,$=i.get(I),oe=i.get(T);I.addEventListener("dispose",E);const se=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=T.version,o.memory.textures++),Q){$.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Se]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)$.__webglFramebuffer[Se][Ce]=t.createFramebuffer()}else $.__webglFramebuffer[Se]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Se=0;Se<T.mipmaps.length;Se++)$.__webglFramebuffer[Se]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Re)for(let Se=0,Ce=se.length;Se<Ce;Se++){const et=i.get(se[Se]);et.__webglTexture===void 0&&(et.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&Ue(I)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Se=0;Se<se.length;Se++){const Ce=se[Se];$.__webglColorRenderbuffer[Se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[Se]);const et=s.convert(Ce.format,Ce.colorSpace),me=s.convert(Ce.type),Ie=C(Ce.internalFormat,et,me,Ce.colorSpace,I.isXRRenderTarget===!0),Ge=Pe(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,Ie,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,$.__webglColorRenderbuffer[Se])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),W($.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),te(t.TEXTURE_CUBE_MAP,T);for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)q($.__webglFramebuffer[Se][Ce],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce);else q($.__webglFramebuffer[Se],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);h(T)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Re){for(let Se=0,Ce=se.length;Se<Ce;Se++){const et=se[Se],me=i.get(et);n.bindTexture(t.TEXTURE_2D,me.__webglTexture),te(t.TEXTURE_2D,et),q($.__webglFramebuffer,I,et,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,0),h(et)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let Se=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Se,oe.__webglTexture),te(Se,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)q($.__webglFramebuffer[Ce],I,T,t.COLOR_ATTACHMENT0,Se,Ce);else q($.__webglFramebuffer,I,T,t.COLOR_ATTACHMENT0,Se,0);h(T)&&d(Se),n.unbindTexture()}I.depthBuffer&&ne(I)}function Me(I){const T=I.textures;for(let $=0,oe=T.length;$<oe;$++){const se=T[$];if(h(se)){const Q=R(I),Re=i.get(se).__webglTexture;n.bindTexture(Q,Re),d(Q),n.unbindTexture()}}}const Ne=[],O=[];function Je(I){if(I.samples>0){if(Ue(I)===!1){const T=I.textures,$=I.width,oe=I.height;let se=t.COLOR_BUFFER_BIT;const Q=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Re=i.get(I),Se=T.length>1;if(Se)for(let Ce=0;Ce<T.length;Ce++)n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),Se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);const et=i.get(T[Ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,et,0)}t.blitFramebuffer(0,0,$,oe,0,0,$,oe,se,t.NEAREST),c===!0&&(Ne.length=0,O.length=0,Ne.push(t.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ne.push(Q),O.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,O)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Se)for(let Ce=0;Ce<T.length;Ce++){n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);const et=i.get(T[Ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,et,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const T=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Pe(I){return Math.min(r.maxSamples,I.samples)}function Ue(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ue(I){const T=o.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function Ae(I,T){const $=I.colorSpace,oe=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==ds&&$!==Ni&&(nt.getTransfer($)===ut?(oe!==Hn||se!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=A,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=re,this.setTextureCube=z,this.rebindTextures=le,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ue}function sx(t,e){function n(i,r=Ni){let s;const o=nt.getTransfer(r);if(i===mi)return t.UNSIGNED_BYTE;if(i===xf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return t.BYTE;if(i===Fh)return t.SHORT;if(i===eo)return t.UNSIGNED_SHORT;if(i===vf)return t.INT;if(i===hr)return t.UNSIGNED_INT;if(i===jn)return t.FLOAT;if(i===fo)return t.HALF_FLOAT;if(i===Bh)return t.ALPHA;if(i===zh)return t.RGB;if(i===Hn)return t.RGBA;if(i===Hh)return t.LUMINANCE;if(i===Vh)return t.LUMINANCE_ALPHA;if(i===Yr)return t.DEPTH_COMPONENT;if(i===as)return t.DEPTH_STENCIL;if(i===yf)return t.RED;if(i===Mf)return t.RED_INTEGER;if(i===Gh)return t.RG;if(i===Sf)return t.RG_INTEGER;if(i===wf)return t.RGBA_INTEGER;if(i===ra||i===sa||i===oa||i===aa)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===gl||i===vl||i===xl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===yl||i===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bl||i===yl)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ml)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===kl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===Fl||i===Ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ca)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Bl||i===zl||i===Hl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ca)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class ox extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Gr extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ax={type:"move"};class Pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const h=n.getJointPose(b,i),d=this._getHandJoint(l,b);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=f.position.distanceTo(u.position),_=.02,g=.005;l.inputState.pinching&&m>_+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=_-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Gr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Qt,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Xi({vertexShader:cx,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new on(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ux extends hs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,m=null,_=null,g=null;const b=new fx,h=n.getContextAttributes();let d=null,R=null;const C=[],p=[],w=new pt;let M=null;const E=new Rn;E.viewport=new Tt;const S=new Rn;S.viewport=new Tt;const y=[E,S],x=new ox;let v=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let F=C[U];return F===void 0&&(F=new Pc,C[U]=F),F.getTargetRaySpace()},this.getControllerGrip=function(U){let F=C[U];return F===void 0&&(F=new Pc,C[U]=F),F.getGripSpace()},this.getHand=function(U){let F=C[U];return F===void 0&&(F=new Pc,C[U]=F),F.getHandSpace()};function D(U){const F=p.indexOf(U.inputSource);if(F===-1)return;const q=C[F];q!==void 0&&(q.update(U.inputSource,U.frame,l||o),q.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",L);for(let U=0;U<C.length;U++){const F=p[U];F!==null&&(p[U]=null,C[U].disconnect(F))}v=null,A=null,b.reset(),e.setRenderTarget(d),_=null,m=null,u=null,r=null,R=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",k),r.addEventListener("inputsourceschange",L),h.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){const F={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,n,F),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new pr(_.framebufferWidth,_.framebufferHeight,{format:Hn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let F=null,q=null,W=null;h.depth&&(W=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,F=h.stencil?as:Yr,q=h.stencil?os:hr);const ee={colorFormat:n.RGBA8,depthFormat:W,scaleFactor:s};u=new XRWebGLBinding(r,n),m=u.createProjectionLayer(ee),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),R=new pr(m.textureWidth,m.textureHeight,{format:Hn,type:mi,depthTexture:new rp(m.textureWidth,m.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function L(U){for(let F=0;F<U.removed.length;F++){const q=U.removed[F],W=p.indexOf(q);W>=0&&(p[W]=null,C[W].disconnect(q))}for(let F=0;F<U.added.length;F++){const q=U.added[F];let W=p.indexOf(q);if(W===-1){for(let ne=0;ne<C.length;ne++)if(ne>=p.length){p.push(q),W=ne;break}else if(p[ne]===null){p[ne]=q,W=ne;break}if(W===-1)break}const ee=C[W];ee&&ee.connect(q)}}const N=new J,re=new J;function z(U,F,q){N.setFromMatrixPosition(F.matrixWorld),re.setFromMatrixPosition(q.matrixWorld);const W=N.distanceTo(re),ee=F.projectionMatrix.elements,ne=q.projectionMatrix.elements,le=ee[14]/(ee[10]-1),ve=ee[14]/(ee[10]+1),Me=(ee[9]+1)/ee[5],Ne=(ee[9]-1)/ee[5],O=(ee[8]-1)/ee[0],Je=(ne[8]+1)/ne[0],Pe=le*O,Ue=le*Je,ue=W/(-O+Je),Ae=ue*-O;if(F.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ae),U.translateZ(ue),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ee[10]===-1)U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const xe=le+ue,I=ve+ue,T=Pe-Ae,$=Ue+(W-Ae),oe=Me*ve/I*xe,se=Ne*ve/I*xe;U.projectionMatrix.makePerspective(T,$,oe,se,xe,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Y(U,F){F===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(F.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let F=U.near,q=U.far;b.texture!==null&&(b.depthNear>0&&(F=b.depthNear),b.depthFar>0&&(q=b.depthFar)),x.near=S.near=E.near=F,x.far=S.far=E.far=q,(v!==x.near||A!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),v=x.near,A=x.far),E.layers.mask=U.layers.mask|2,S.layers.mask=U.layers.mask|4,x.layers.mask=E.layers.mask|S.layers.mask;const W=U.parent,ee=x.cameras;Y(x,W);for(let ne=0;ne<ee.length;ne++)Y(ee[ne],W);ee.length===2?z(x,E,S):x.projectionMatrix.copy(E.projectionMatrix),B(U,x,W)};function B(U,F,q){q===null?U.matrix.copy(F.matrixWorld):(U.matrix.copy(q.matrixWorld),U.matrix.invert(),U.matrix.multiply(F.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=to*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(m===null&&_===null))return c},this.setFoveation=function(U){c=U,m!==null&&(m.fixedFoveation=U),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=U)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(x)};let he=null;function te(U,F){if(f=F.getViewerPose(l||o),g=F,f!==null){const q=f.views;_!==null&&(e.setRenderTargetFramebuffer(R,_.framebuffer),e.setRenderTarget(R));let W=!1;q.length!==x.cameras.length&&(x.cameras.length=0,W=!0);for(let ne=0;ne<q.length;ne++){const le=q[ne];let ve=null;if(_!==null)ve=_.getViewport(le);else{const Ne=u.getViewSubImage(m,le);ve=Ne.viewport,ne===0&&(e.setRenderTargetTextures(R,Ne.colorTexture,m.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(R))}let Me=y[ne];Me===void 0&&(Me=new Rn,Me.layers.enable(ne),Me.viewport=new Tt,y[ne]=Me),Me.matrix.fromArray(le.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(le.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ve.x,ve.y,ve.width,ve.height),ne===0&&(x.matrix.copy(Me.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),W===!0&&x.cameras.push(Me)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")){const ne=u.getDepthInformation(q[0]);ne&&ne.isValid&&ne.texture&&b.init(e,ne,r.renderState)}}for(let q=0;q<C.length;q++){const W=p[q],ee=C[q];W!==null&&ee!==void 0&&ee.update(W,F,l||o)}he&&he(U,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),g=null}const X=new ip;X.setAnimationLoop(te),this.setAnimationLoop=function(U){he=U},this.dispose=function(){}}}const tr=new _i,dx=new vt;function hx(t,e){function n(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function i(h,d){d.color.getRGB(h.fogColor.value,Qh(t)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function r(h,d,R,C,p){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(h,d):d.isMeshToonMaterial?(s(h,d),u(h,d)):d.isMeshPhongMaterial?(s(h,d),f(h,d)):d.isMeshStandardMaterial?(s(h,d),m(h,d),d.isMeshPhysicalMaterial&&_(h,d,p)):d.isMeshMatcapMaterial?(s(h,d),g(h,d)):d.isMeshDepthMaterial?s(h,d):d.isMeshDistanceMaterial?(s(h,d),b(h,d)):d.isMeshNormalMaterial?s(h,d):d.isLineBasicMaterial?(o(h,d),d.isLineDashedMaterial&&a(h,d)):d.isPointsMaterial?c(h,d,R,C):d.isSpriteMaterial?l(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,n(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,n(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===an&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,n(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===an&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,n(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,n(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);const R=e.get(d),C=R.envMap,p=R.envMapRotation;C&&(h.envMap.value=C,tr.copy(p),tr.x*=-1,tr.y*=-1,tr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(tr)),h.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,h.aoMapTransform))}function o(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,n(d.map,h.mapTransform))}function a(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function c(h,d,R,C){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*R,h.scale.value=C*.5,d.map&&(h.map.value=d.map,n(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function l(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,n(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,n(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function f(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function u(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function m(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function _(h,d,R){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=R.texture,h.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,d){d.matcap&&(h.matcap.value=d.matcap)}function b(h,d){const R=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(R.matrixWorld),h.nearDistance.value=R.shadow.camera.near,h.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function px(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,C){const p=C.program;i.uniformBlockBinding(R,p)}function l(R,C){let p=r[R.id];p===void 0&&(g(R),p=f(R),r[R.id]=p,R.addEventListener("dispose",h));const w=C.program;i.updateUBOMapping(R,w);const M=e.render.frame;s[R.id]!==M&&(m(R),s[R.id]=M)}function f(R){const C=u();R.__bindingPointIndex=C;const p=t.createBuffer(),w=R.__size,M=R.usage;return t.bindBuffer(t.UNIFORM_BUFFER,p),t.bufferData(t.UNIFORM_BUFFER,w,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,C,p),p}function u(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(R){const C=r[R.id],p=R.uniforms,w=R.__cache;t.bindBuffer(t.UNIFORM_BUFFER,C);for(let M=0,E=p.length;M<E;M++){const S=Array.isArray(p[M])?p[M]:[p[M]];for(let y=0,x=S.length;y<x;y++){const v=S[y];if(_(v,M,y,w)===!0){const A=v.__offset,D=Array.isArray(v.value)?v.value:[v.value];let k=0;for(let L=0;L<D.length;L++){const N=D[L],re=b(N);typeof N=="number"||typeof N=="boolean"?(v.__data[0]=N,t.bufferSubData(t.UNIFORM_BUFFER,A+k,v.__data)):N.isMatrix3?(v.__data[0]=N.elements[0],v.__data[1]=N.elements[1],v.__data[2]=N.elements[2],v.__data[3]=0,v.__data[4]=N.elements[3],v.__data[5]=N.elements[4],v.__data[6]=N.elements[5],v.__data[7]=0,v.__data[8]=N.elements[6],v.__data[9]=N.elements[7],v.__data[10]=N.elements[8],v.__data[11]=0):(N.toArray(v.__data,k),k+=re.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,A,v.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(R,C,p,w){const M=R.value,E=C+"_"+p;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{const S=w[E];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return w[E]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function g(R){const C=R.uniforms;let p=0;const w=16;for(let E=0,S=C.length;E<S;E++){const y=Array.isArray(C[E])?C[E]:[C[E]];for(let x=0,v=y.length;x<v;x++){const A=y[x],D=Array.isArray(A.value)?A.value:[A.value];for(let k=0,L=D.length;k<L;k++){const N=D[k],re=b(N),z=p%w,Y=z%re.boundary,B=z+Y;p+=Y,B!==0&&w-B<re.storage&&(p+=w-B),A.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=p,p+=re.storage}}}const M=p%w;return M>0&&(p+=w-M),R.__size=p,R.__cache={},this}function b(R){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function h(R){const C=R.target;C.removeEventListener("dispose",h);const p=o.indexOf(C.__bindingPointIndex);o.splice(p,1),t.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function d(){for(const R in r)t.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class mx{constructor(e={}){const{canvas:n=t_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const g=new Uint32Array(4),b=new Int32Array(4);let h=null,d=null;const R=[],C=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=Hi,this.toneMappingExposure=1;const p=this;let w=!1,M=0,E=0,S=null,y=-1,x=null;const v=new Tt,A=new Tt;let D=null;const k=new st(0);let L=0,N=n.width,re=n.height,z=1,Y=null,B=null;const he=new Tt(0,0,N,re),te=new Tt(0,0,N,re);let X=!1;const U=new np;let F=!1,q=!1;const W=new vt,ee=new vt,ne=new J,le=new Tt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function Ne(){return S===null?z:1}let O=i;function Je(P,V){return n.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gf}`),n.addEventListener("webglcontextlost",fe,!1),n.addEventListener("webglcontextrestored",Te,!1),n.addEventListener("webglcontextcreationerror",we,!1),O===null){const V="webgl2";if(O=Je(V,P),O===null)throw Je(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Pe,Ue,ue,Ae,xe,I,T,$,oe,se,Q,Re,Se,Ce,et,me,Ie,Ge,Xe,Le,Qe,Ke,_t,H;function ye(){Pe=new b2(O),Pe.init(),Ke=new sx(O,Pe),Ue=new h2(O,Pe,e,Ke),ue=new nx(O,Pe),Ue.reverseDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),Ae=new S2(O),xe=new Hv,I=new rx(O,Pe,ue,xe,Ue,Ke,Ae),T=new m2(p),$=new x2(p),oe=new C_(O),_t=new u2(O,oe),se=new y2(O,oe,Ae,_t),Q=new E2(O,se,oe,Ae),Xe=new w2(O,Ue,I),me=new p2(xe),Re=new zv(p,T,$,Pe,Ue,_t,me),Se=new hx(p,xe),Ce=new Gv,et=new jv(Pe),Ge=new f2(p,T,$,ue,Q,_,c),Ie=new ex(p,Q,Ue),H=new px(O,Ae,Ue,ue),Le=new d2(O,Pe,Ae),Qe=new M2(O,Pe,Ae),Ae.programs=Re.programs,p.capabilities=Ue,p.extensions=Pe,p.properties=xe,p.renderLists=Ce,p.shadowMap=Ie,p.state=ue,p.info=Ae}ye();const ie=new ux(p,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=Pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(N,re,!1))},this.getSize=function(P){return P.set(N,re)},this.setSize=function(P,V,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,re=V,n.width=Math.floor(P*z),n.height=Math.floor(V*z),K===!0&&(n.style.width=P+"px",n.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(N*z,re*z).floor()},this.setDrawingBufferSize=function(P,V,K){N=P,re=V,z=K,n.width=Math.floor(P*K),n.height=Math.floor(V*K),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(v)},this.getViewport=function(P){return P.copy(he)},this.setViewport=function(P,V,K,Z){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,V,K,Z),ue.viewport(v.copy(he).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(te)},this.setScissor=function(P,V,K,Z){P.isVector4?te.set(P.x,P.y,P.z,P.w):te.set(P,V,K,Z),ue.scissor(A.copy(te).multiplyScalar(z).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(P){ue.setScissorTest(X=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(P=!0,V=!0,K=!0){let Z=0;if(P){let G=!1;if(S!==null){const _e=S.texture.format;G=_e===wf||_e===Sf||_e===Mf}if(G){const _e=S.texture.type,Ee=_e===mi||_e===hr||_e===eo||_e===os||_e===xf||_e===bf,ke=Ge.getClearColor(),Fe=Ge.getClearAlpha(),$e=ke.r,Ye=ke.g,Oe=ke.b;Ee?(g[0]=$e,g[1]=Ye,g[2]=Oe,g[3]=Fe,O.clearBufferuiv(O.COLOR,0,g)):(b[0]=$e,b[1]=Ye,b[2]=Oe,b[3]=Fe,O.clearBufferiv(O.COLOR,0,b))}else Z|=O.COLOR_BUFFER_BIT}V&&(Z|=O.DEPTH_BUFFER_BIT),K&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",fe,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",we,!1),Ce.dispose(),et.dispose(),xe.dispose(),T.dispose(),$.dispose(),Q.dispose(),_t.dispose(),H.dispose(),Re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",su),ie.removeEventListener("sessionend",ou),ji.stop()};function fe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=Ae.autoReset,V=Ie.enabled,K=Ie.autoUpdate,Z=Ie.needsUpdate,G=Ie.type;ye(),Ae.autoReset=P,Ie.enabled=V,Ie.autoUpdate=K,Ie.needsUpdate=Z,Ie.type=G}function we(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){const V=P.target;V.removeEventListener("dispose",qe),wt(V)}function wt(P){Wt(P),xe.remove(P)}function Wt(P){const V=xe.get(P).programs;V!==void 0&&(V.forEach(function(K){Re.releaseProgram(K)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,K,Z,G,_e){V===null&&(V=ve);const Ee=G.isMesh&&G.matrixWorld.determinant()<0,ke=$m(P,V,K,Z,G);ue.setMaterial(Z,Ee);let Fe=K.index,$e=1;if(Z.wireframe===!0){if(Fe=se.getWireframeAttribute(K),Fe===void 0)return;$e=2}const Ye=K.drawRange,Oe=K.attributes.position;let rt=Ye.start*$e,gt=(Ye.start+Ye.count)*$e;_e!==null&&(rt=Math.max(rt,_e.start*$e),gt=Math.min(gt,(_e.start+_e.count)*$e)),Fe!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Fe.count)):Oe!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Oe.count));const xt=gt-rt;if(xt<0||xt===1/0)return;_t.setup(G,Z,ke,K,Fe);let cn,at=Le;if(Fe!==null&&(cn=oe.get(Fe),at=Qe,at.setIndex(cn)),G.isMesh)Z.wireframe===!0?(ue.setLineWidth(Z.wireframeLinewidth*Ne()),at.setMode(O.LINES)):at.setMode(O.TRIANGLES);else if(G.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),ue.setLineWidth(Be*Ne()),G.isLineSegments?at.setMode(O.LINES):G.isLineLoop?at.setMode(O.LINE_LOOP):at.setMode(O.LINE_STRIP)}else G.isPoints?at.setMode(O.POINTS):G.isSprite&&at.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)at.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))at.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Be=G._multiDrawStarts,Qn=G._multiDrawCounts,ct=G._multiDrawCount,Dn=Fe?oe.get(Fe).bytesPerElement:1,xr=xe.get(Z).currentProgram.getUniforms();for(let pn=0;pn<ct;pn++)xr.setValue(O,"_gl_DrawID",pn),at.render(Be[pn]/Dn,Qn[pn])}else if(G.isInstancedMesh)at.renderInstances(rt,xt,G.count);else if(K.isInstancedBufferGeometry){const Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Qn=Math.min(K.instanceCount,Be);at.renderInstances(rt,xt,Qn)}else at.render(rt,xt)};function ft(P,V,K){P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,yo(P,V,K),P.side=Wi,P.needsUpdate=!0,yo(P,V,K),P.side=On):yo(P,V,K)}this.compile=function(P,V,K=null){K===null&&(K=P),d=et.get(K),d.init(V),C.push(d),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),P!==K&&P.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();const Z=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _e=G.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){const ke=_e[Ee];ft(ke,K,G),Z.add(ke)}else ft(_e,K,G),Z.add(_e)}),C.pop(),d=null,Z},this.compileAsync=function(P,V,K=null){const Z=this.compile(P,V,K);return new Promise(G=>{function _e(){if(Z.forEach(function(Ee){xe.get(Ee).currentProgram.isReady()&&Z.delete(Ee)}),Z.size===0){G(P);return}setTimeout(_e,10)}Pe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ln=null;function Jn(P){Ln&&Ln(P)}function su(){ji.stop()}function ou(){ji.start()}const ji=new ip;ji.setAnimationLoop(Jn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(P){Ln=P,ie.setAnimationLoop(P),P===null?ji.stop():ji.start()},ie.addEventListener("sessionstart",su),ie.addEventListener("sessionend",ou),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(V),V=ie.getCamera()),P.isScene===!0&&P.onBeforeRender(p,P,V,S),d=et.get(P,C.length),d.init(V),C.push(d),ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U.setFromProjectionMatrix(ee),q=this.localClippingEnabled,F=me.init(this.clippingPlanes,q),h=Ce.get(P,R.length),h.init(),R.push(h),ie.enabled===!0&&ie.isPresenting===!0){const _e=p.xr.getDepthSensingMesh();_e!==null&&nc(_e,V,-1/0,p.sortObjects)}nc(P,V,0,p.sortObjects),h.finish(),p.sortObjects===!0&&h.sort(Y,B),Me=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Me&&Ge.addToRenderList(h,P),this.info.render.frame++,F===!0&&me.beginShadows();const K=d.state.shadowsArray;Ie.render(K,P,V),F===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=h.opaque,G=h.transmissive;if(d.setupLights(),V.isArrayCamera){const _e=V.cameras;if(G.length>0)for(let Ee=0,ke=_e.length;Ee<ke;Ee++){const Fe=_e[Ee];cu(Z,G,P,Fe)}Me&&Ge.render(P);for(let Ee=0,ke=_e.length;Ee<ke;Ee++){const Fe=_e[Ee];au(h,P,Fe,Fe.viewport)}}else G.length>0&&cu(Z,G,P,V),Me&&Ge.render(P),au(h,P,V);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(p,P,V),_t.resetDefaultState(),y=-1,x=null,C.pop(),C.length>0?(d=C[C.length-1],F===!0&&me.setGlobalState(p.clippingPlanes,d.state.camera)):d=null,R.pop(),R.length>0?h=R[R.length-1]:h=null};function nc(P,V,K,Z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||U.intersectsSprite(P)){Z&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);const Ee=Q.update(P),ke=P.material;ke.visible&&h.push(P,Ee,ke,K,le.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||U.intersectsObject(P))){const Ee=Q.update(P),ke=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),le.copy(Ee.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(ke)){const Fe=Ee.groups;for(let $e=0,Ye=Fe.length;$e<Ye;$e++){const Oe=Fe[$e],rt=ke[Oe.materialIndex];rt&&rt.visible&&h.push(P,Ee,rt,K,le.z,Oe)}}else ke.visible&&h.push(P,Ee,ke,K,le.z,null)}}const _e=P.children;for(let Ee=0,ke=_e.length;Ee<ke;Ee++)nc(_e[Ee],V,K,Z)}function au(P,V,K,Z){const G=P.opaque,_e=P.transmissive,Ee=P.transparent;d.setupLightsView(K),F===!0&&me.setGlobalState(p.clippingPlanes,K),Z&&ue.viewport(v.copy(Z)),G.length>0&&bo(G,V,K),_e.length>0&&bo(_e,V,K),Ee.length>0&&bo(Ee,V,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function cu(P,V,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new pr(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?fo:mi,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const _e=d.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||v;_e.setSize(Ee.z,Ee.w);const ke=p.getRenderTarget();p.setRenderTarget(_e),p.getClearColor(k),L=p.getClearAlpha(),L<1&&p.setClearColor(16777215,.5),p.clear(),Me&&Ge.render(K);const Fe=p.toneMapping;p.toneMapping=Hi;const $e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),F===!0&&me.setGlobalState(p.clippingPlanes,Z),bo(P,K,Z),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Oe=0,rt=V.length;Oe<rt;Oe++){const gt=V[Oe],xt=gt.object,cn=gt.geometry,at=gt.material,Be=gt.group;if(at.side===On&&xt.layers.test(Z.layers)){const Qn=at.side;at.side=an,at.needsUpdate=!0,lu(xt,K,Z,cn,at,Be),at.side=Qn,at.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}p.setRenderTarget(ke),p.setClearColor(k,L),$e!==void 0&&(Z.viewport=$e),p.toneMapping=Fe}function bo(P,V,K){const Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,_e=P.length;G<_e;G++){const Ee=P[G],ke=Ee.object,Fe=Ee.geometry,$e=Z===null?Ee.material:Z,Ye=Ee.group;ke.layers.test(K.layers)&&lu(ke,V,K,Fe,$e,Ye)}}function lu(P,V,K,Z,G,_e){P.onBeforeRender(p,V,K,Z,G,_e),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(p,V,K,Z,P,_e),G.transparent===!0&&G.side===On&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,p.renderBufferDirect(K,V,Z,G,P,_e),G.side=Wi,G.needsUpdate=!0,p.renderBufferDirect(K,V,Z,G,P,_e),G.side=On):p.renderBufferDirect(K,V,Z,G,P,_e),P.onAfterRender(p,V,K,Z,G,_e)}function yo(P,V,K){V.isScene!==!0&&(V=ve);const Z=xe.get(P),G=d.state.lights,_e=d.state.shadowsArray,Ee=G.state.version,ke=Re.getParameters(P,G.state,_e,V,K),Fe=Re.getProgramCacheKey(ke);let $e=Z.programs;Z.environment=P.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(P.isMeshStandardMaterial?$:T).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",qe),$e=new Map,Z.programs=$e);let Ye=$e.get(Fe);if(Ye!==void 0){if(Z.currentProgram===Ye&&Z.lightsStateVersion===Ee)return uu(P,ke),Ye}else ke.uniforms=Re.getUniforms(P),P.onBeforeCompile(ke,p),Ye=Re.acquireProgram(ke,Fe),$e.set(Fe,Ye),Z.uniforms=ke.uniforms;const Oe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=me.uniform),uu(P,ke),Z.needsLights=Ym(P),Z.lightsStateVersion=Ee,Z.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Ye,Z.uniformsList=null,Ye}function fu(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=la.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function uu(P,V){const K=xe.get(P);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function $m(P,V,K,Z,G){V.isScene!==!0&&(V=ve),I.resetTextureUnits();const _e=V.fog,Ee=Z.isMeshStandardMaterial?V.environment:null,ke=S===null?p.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ds,Fe=(Z.isMeshStandardMaterial?$:T).get(Z.envMap||Ee),$e=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,gt=!!K.morphAttributes.color;let xt=Hi;Z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(xt=p.toneMapping);const cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=cn!==void 0?cn.length:0,Be=xe.get(Z),Qn=d.state.lights;if(F===!0&&(q===!0||P!==x)){const Mn=P===x&&Z.id===y;me.setState(Z,P,Mn)}let ct=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Qn.state.version||Be.outputColorSpace!==ke||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==Fe||Z.fog===!0&&Be.fog!==_e||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==me.numPlanes||Be.numIntersection!==me.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==Ye||Be.morphTargets!==Oe||Be.morphNormals!==rt||Be.morphColors!==gt||Be.toneMapping!==xt||Be.morphTargetsCount!==at)&&(ct=!0):(ct=!0,Be.__version=Z.version);let Dn=Be.currentProgram;ct===!0&&(Dn=yo(Z,V,G));let xr=!1,pn=!1,xs=!1;const bt=Dn.getUniforms(),Wn=Be.uniforms;if(ue.useProgram(Dn.program)&&(xr=!0,pn=!0,xs=!0),Z.id!==y&&(y=Z.id,pn=!0),xr||x!==P){ue.buffers.depth.getReversed()?(W.copy(P.projectionMatrix),i_(W),r_(W),bt.setValue(O,"projectionMatrix",W)):bt.setValue(O,"projectionMatrix",P.projectionMatrix),bt.setValue(O,"viewMatrix",P.matrixWorldInverse);const bi=bt.map.cameraPosition;bi!==void 0&&bi.setValue(O,ne.setFromMatrixPosition(P.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&bt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,pn=!0,xs=!0)}if(G.isSkinnedMesh){bt.setOptional(O,G,"bindMatrix"),bt.setOptional(O,G,"bindMatrixInverse");const Mn=G.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),bt.setValue(O,"boneTexture",Mn.boneTexture,I))}G.isBatchedMesh&&(bt.setOptional(O,G,"batchingTexture"),bt.setValue(O,"batchingTexture",G._matricesTexture,I),bt.setOptional(O,G,"batchingIdTexture"),bt.setValue(O,"batchingIdTexture",G._indirectTexture,I),bt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(O,"batchingColorTexture",G._colorsTexture,I));const bs=K.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Xe.update(G,K,Dn),(pn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,bt.setValue(O,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Wn.envMap.value=Fe,Wn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Wn.envMapIntensity.value=V.environmentIntensity),pn&&(bt.setValue(O,"toneMappingExposure",p.toneMappingExposure),Be.needsLights&&qm(Wn,xs),_e&&Z.fog===!0&&Se.refreshFogUniforms(Wn,_e),Se.refreshMaterialUniforms(Wn,Z,z,re,d.state.transmissionRenderTarget[P.id]),la.upload(O,fu(Be),Wn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(la.upload(O,fu(Be),Wn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&bt.setValue(O,"center",G.center),bt.setValue(O,"modelViewMatrix",G.modelViewMatrix),bt.setValue(O,"normalMatrix",G.normalMatrix),bt.setValue(O,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Mn=Z.uniformsGroups;for(let bi=0,yi=Mn.length;bi<yi;bi++){const du=Mn[bi];H.update(du,Dn),H.bind(du,Dn)}}return Dn}function qm(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Ym(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,V,K){xe.get(P.texture).__webglTexture=V,xe.get(P.depthTexture).__webglTexture=K;const Z=xe.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const K=xe.get(P);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,K=0){S=P,M=V,E=K;let Z=!0,G=null,_e=!1,Ee=!1;if(P){const Fe=xe.get(P);if(Fe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(O.FRAMEBUFFER,null),Z=!1;else if(Fe.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Fe.__hasExternalTextures)I.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Oe=P.depthTexture;if(Fe.__boundDepthTexture!==Oe){if(Oe!==null&&xe.has(Oe)&&(P.width!==Oe.image.width||P.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ee=!0);const Ye=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][K]:G=Ye[V],_e=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?G=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[K]:G=Ye,v.copy(P.viewport),A.copy(P.scissor),D=P.scissorTest}else v.copy(he).multiplyScalar(z).floor(),A.copy(te).multiplyScalar(z).floor(),D=X;if(ue.bindFramebuffer(O.FRAMEBUFFER,G)&&Z&&ue.drawBuffers(P,G),ue.viewport(v),ue.scissor(A),ue.setScissorTest(D),_e){const Fe=xe.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,K)}else if(Ee){const Fe=xe.get(P.texture),$e=V||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,K||0,$e)}y=-1},this.readRenderTargetPixels=function(P,V,K,Z,G,_e,Ee){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(ke=ke[Ee]),ke){ue.bindFramebuffer(O.FRAMEBUFFER,ke);try{const Fe=P.texture,$e=Fe.format,Ye=Fe.type;if(!Ue.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Z&&K>=0&&K<=P.height-G&&O.readPixels(V,K,Z,G,Ke.convert($e),Ke.convert(Ye),_e)}finally{const Fe=S!==null?xe.get(S).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(P,V,K,Z,G,_e,Ee){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(ke=ke[Ee]),ke){const Fe=P.texture,$e=Fe.format,Ye=Fe.type;if(!Ue.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-Z&&K>=0&&K<=P.height-G){ue.bindFramebuffer(O.FRAMEBUFFER,ke);const Oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(V,K,Z,G,Ke.convert($e),Ke.convert(Ye),0);const rt=S!==null?xe.get(S).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,rt);const gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await n_(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(Oe),O.deleteSync(gt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,K=0){P.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const Z=Math.pow(2,-K),G=Math.floor(P.image.width*Z),_e=Math.floor(P.image.height*Z),Ee=V!==null?V.x:0,ke=V!==null?V.y:0;I.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ee,ke,G,_e),ue.unbindTexture()},this.copyTextureToTexture=function(P,V,K=null,Z=null,G=0){P.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],V=arguments[2],G=arguments[3]||0,K=null);let _e,Ee,ke,Fe,$e,Ye,Oe,rt,gt;const xt=P.isCompressedTexture?P.mipmaps[G]:P.image;K!==null?(_e=K.max.x-K.min.x,Ee=K.max.y-K.min.y,ke=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,$e=K.min.y,Ye=K.isBox3?K.min.z:0):(_e=xt.width,Ee=xt.height,ke=xt.depth||1,Fe=0,$e=0,Ye=0),Z!==null?(Oe=Z.x,rt=Z.y,gt=Z.z):(Oe=0,rt=0,gt=0);const cn=Ke.convert(V.format),at=Ke.convert(V.type);let Be;V.isData3DTexture?(I.setTexture3D(V,0),Be=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),Be=O.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),Be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const Qn=O.getParameter(O.UNPACK_ROW_LENGTH),ct=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Dn=O.getParameter(O.UNPACK_SKIP_PIXELS),xr=O.getParameter(O.UNPACK_SKIP_ROWS),pn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,xt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye);const xs=P.isDataArrayTexture||P.isData3DTexture,bt=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Wn=xe.get(P),bs=xe.get(V),Mn=xe.get(Wn.__renderTarget),bi=xe.get(bs.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let yi=0;yi<ke;yi++)xs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,G,Ye+yi),P.isDepthTexture?(bt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,G,gt+yi),O.blitFramebuffer(Fe,$e,_e,Ee,Oe,rt,_e,Ee,O.DEPTH_BUFFER_BIT,O.NEAREST)):bt?O.copyTexSubImage3D(Be,G,Oe,rt,gt+yi,Fe,$e,_e,Ee):O.copyTexSubImage2D(Be,G,Oe,rt,gt+yi,Fe,$e,_e,Ee);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bt?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Be,G,Oe,rt,gt,_e,Ee,ke,cn,at,xt.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,G,Oe,rt,gt,_e,Ee,ke,cn,xt.data):O.texSubImage3D(Be,G,Oe,rt,gt,_e,Ee,ke,cn,at,xt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,G,Oe,rt,_e,Ee,cn,at,xt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,G,Oe,rt,xt.width,xt.height,cn,xt.data):O.texSubImage2D(O.TEXTURE_2D,G,Oe,rt,_e,Ee,cn,at,xt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Qn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Dn),O.pixelStorei(O.UNPACK_SKIP_ROWS,xr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,pn),G===0&&V.generateMipmaps&&O.generateMipmap(Be),ue.unbindTexture()},this.copyTextureToTexture3D=function(P,V,K=null,Z=null,G=0){return P.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],V=arguments[3],G=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,K,Z,G)},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),ue.unbindTexture()},this.resetState=function(){M=0,E=0,S=null,ue.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}class _x extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Af extends Qt{constructor(e=null,n=1,i=1,r,s,o,a,c,l=xn,f=xn,u,m){super(null,o,a,c,l,f,r,s,u,m),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya extends yn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ur=new vt,hd=new vt,Go=[],pd=new _r,gx=new vt,Es=new on,Ts=new ms;class lp extends on{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gx)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new _r),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ur),pd.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(pd)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ur),Ts.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Ts)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),e.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ur),hd.multiplyMatrices(i,Ur),Es.matrixWorld=hd,Es.raycast(e,Go);for(let o=0,a=Go.length;o<a;o++){const c=Go[o];c.instanceId=s,c.object=this,n.push(c)}Go.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Af(new Float32Array(r*this.count),r,this.count,yf,jn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class po extends Qt{constructor(e,n,i,r,s,o,a,c,l){super(e,n,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gf);const vx=t=>t/2**32|0,xx=t=>t>>>0;function bx(t,e,n,i){const r=vx(n),s=xx(n);t.setUint32(e,i?s:r,i),t.setUint32(e+4,i?r:s,i)}function Gl(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}const no=t=>t?`"${t}" `:"";function Pn(t,e=""){if(typeof t!="number")throw new TypeError(no(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(no(e)+"expected integer >= 0, got "+t);return t}function Rf(t,e="outputLen"){if(Pn(t,e),t>=2**29)throw new RangeError(no(e)+"expected fewer than 2^29 bytes");return t}function yx(t,e=""){if(typeof t!="boolean")throw new TypeError(no(e)+"expected boolean, got type="+typeof t);return t}function Yi(t,e,n=""){if(Gl(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Pn(e,"length");const i=Gl(t),r=e!==void 0?` of length ${e}`:"",s=i?`length=${t.length}`:`type=${typeof t}`,o=no(n)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(o):new TypeError(o)}function fp(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(Pn(t.outputLen),Pn(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Vi(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Cf(t,e){Yi(t,void 0,"output");const n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function Mx(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function Wl(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function md(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}const up=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Sx(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function wx(t){for(let e=0;e<t.length;e++)t[e]=Sx(t[e]);return t}const Ma=up?t=>t:wx,dp=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Ex=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function $i(t){if(Yi(t),dp)return t.toHex();const e=[];let n="";for(const i of t)e.push(Ex[i]),e.length===4096&&(n+=e.join(""),e.length=0);return n+e.join("")}function _d(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function gs(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(dp)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=t.length,n=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(n);for(let r=0,s=0;r<n;r++,s+=2){const o=_d(t.charCodeAt(s)),a=_d(t.charCodeAt(s+1));if(o===void 0||a===void 0){const c=t[s]+t[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function Tx(...t){let e=0;for(let i=0;i<t.length;i++){const r=t[i];Yi(r),e+=r.length}const n=new Uint8Array(e);for(let i=0,r=0;i<t.length;i++){const s=t[i];n.set(s,r),r+=s.length}return n}function Ax(t,e){try{return Rf(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function Rx(t){let e;try{return e=new Uint8Array(Rf(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&Wl(e),t.destroy(),n}}function hp(t,e,n,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,o=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>i&&u!==void 0||!o(f)||s(f)!==r||c.call(f)!=="Uint8Array"||a.call(f,"length")||a.call(f,"buffer")||a.call(f,"byteOffset")||a.call(f,"byteLength")||f.length>e?t(f,u):n(f,f.length),t))}function Cx(t,e,n){const i=e(void 0);return t.outputLen=i.outputLen,t.blockLen=i.blockLen,t.canXOF=i.canXOF,t.create=r=>e(r),n&&Object.assign(t,n),Object.freeze(t)}function pp(t,e){return Cx((i,r)=>{const s=t(r);try{return s.update(i).digest()}catch(o){throw s.destroy(),o}},t,e)}function Px(t=32){Pn(t,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}const Ix=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});class Lx{constructor(e,n,i,r){j(this,"blockLen");j(this,"outputLen");j(this,"canXOF",!1);j(this,"padOffset");j(this,"isLE");j(this,"buffer");j(this,"view");j(this,"finished",!1);j(this,"length",0);j(this,"pos",0);j(this,"destroyed",!1);Pn(e,"blockLen"),Pn(n,"outputLen"),Pn(i,"padOffset"),yx(r,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=md(this.buffer)}update(e){Vi(this),Yi(e);const{view:n,buffer:i,blockLen:r}=this,s=e.length;let o=!1;for(let a=0;a<s;){const c=Math.min(r-this.pos,s-a);if(c===r){if(s-a<2*r&&e.byteLength-a>=r){i.set(s===r?e:e.subarray(a,a+r)),this.process(n,0),i.fill(0),a+=r,o=!0;continue}const l=md(e);for(;r<=s-a;a+=r)this.process(l,a);o=!0;continue}i.set(a===0&&c===s?e:e.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===r&&(this.process(n,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Vi(this),Cf(e,this),this.finished=!0;const{buffer:n,view:i,blockLen:r,isLE:s}=this;let{pos:o}=this;n[o++]=128,n.fill(0,o),this.padOffset>r-o&&(this.process(i,0),n.fill(0)),bx(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const a=this.outputLen,c=a/4,l=this.get();if(a%4||c>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<c;f++,u+=4){const m=l[f];s?(e[u]=m,e[u+1]=m>>>8,e[u+2]=m>>>16,e[u+3]=m>>>24):(e[u]=m>>>24,e[u+1]=m>>>16,e[u+2]=m>>>8,e[u+3]=m)}}digest(){const{buffer:e,outputLen:n}=this;this.digestInto(e);const i=e.slice(0,n);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:n,length:i,finished:r,destroyed:s,pos:o}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=o,o&&e.buffer.set(n),e}clone(){return this._cloneInto()}}function mp(t,e,n){let i=0;for(let r=2,s=0;s<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){const a=e(r)%1*4294967296|0;t[s++]=a,i=(i<<5)-i+a|0}}if(i!==n)throw new Error("invalid SHA2 constants");return t}const _p=mp(new Uint32Array(8),Math.sqrt,-1516613119),gd=mp(new Int32Array(64),Math.cbrt,-366505483),fa=new Int32Array(new ArrayBuffer(64));let Ic=!1;function Dx(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}const Ux=new Int32Array(8);function gp(t,e){let n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=0,u=0;for(let m=0;m<64;m+=2){const _=m&15;let g=e[_];if(m>=16){const d=e[_+1&15],R=e[_+14&15];g=(g+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[_+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,e[_]=g}f=((l+gd[m]|0)+g|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0;const b=m+1&15;let h=e[b];if(m>=16){const d=e[b+1&15],R=e[b+14&15];h=(h+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[b+9&15]+((R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10)|0)|0,e[b]=h}f=((l+gd[m+1]|0)+h|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&i^r&(n^i))|0,l=c,c=a,a=o,o=s+f|0,s=r,r=i,i=n,n=f+u|0}t[0]=n+t[0]|0,t[1]=i+t[1]|0,t[2]=r+t[2]|0,t[3]=s+t[3]|0,t[4]=o+t[4]|0,t[5]=a+t[5]|0,t[6]=c+t[6]|0,t[7]=l+t[7]|0}function Nx(t,e,n,i,r,s){s.set(n);for(let a=0;;a+=64){const c=Math.min(64,Math.max(0,e-a));let l=0;for(;l+4<=c;l+=4){const _=a+l;r[l>>>2]=t[_]<<24|t[_+1]<<16|t[_+2]<<8|t[_+3]}for(let _=l>>>2;_<16;_++)r[_]=0;let f=0,u=24;for(;l<c;l++,u-=8)f|=t[a+l]<<u;e>=a&&c<64&&(r[l>>>2]=f|128<<u);const m=e-a<56;if(m&&(r[15]=e*8),gp(s,r),m)break}const o=new Uint8Array(i);for(let a=0;a<i;a+=4)Dx(o,a,s[a>>>2]);return o}function kx(t,e,n,i){const r=!Ic,s=r?fa:new Int32Array(16),o=r?Ux:new Int32Array(8);r&&(Ic=!0);try{return Nx(t,e,n,i,s,o)}finally{for(let a=0;a<16;a++)s[a]=0;for(let a=0;a<8;a++)o[a]=0;r&&(Ic=!1)}}function Fx(t,e){const n=t.outputLen;return hp(t,119,(i,r)=>kx(i,r,e,n))}class Ox extends Lx{constructor(n,i){super(64,n,8,!1);j(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,i){for(let r=0;r<16;r++,i+=4)fa[r]=n.getInt32(i,!1);gp(this.S,fa)}roundClean(){for(let n=0;n<16;n++)fa[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}}class Bx extends Ox{constructor(){super(32,_p)}}const vp=Fx(pp(()=>new Bx,Ix(1)),_p);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function xp(t,e,n=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let i=0;i<t.length;i++)n(t[i],`${e}[${i}]`);return t}const Zt=(t,e,n)=>Yi(t,e,n),mo=Pn;function zx(t,e=""){if(typeof t!="string"){const n=e&&`"${e}" `;throw new TypeError(n+"expected string, got type="+typeof t)}return t}function Kr(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}const vd=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function Rt(t,e){const n=t;if(vd(n,e))return t[e];if(e in n){for(let i=Object.getPrototypeOf(n);i!==null;i=Object.getPrototypeOf(i))if(vd(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Ys(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}const bp=$i,Fi=(...t)=>Tx(...t),Xl=t=>gs(t),Xa=Gl,Pf=t=>Px(t),Sa=BigInt(0),xd=BigInt(1),Hx=t=>t?`"${t}" `:"";function Vn(t,e=""){if(typeof t!="boolean")throw new TypeError(Hx(e)+"expected boolean, got type="+typeof t);return t}function If(t){if(typeof t=="bigint"){if(!fr(t))throw new RangeError("positive bigint expected, got "+t)}else mo(t);return t}function $l(t,e=""){if(typeof t!="number"){const n=e&&`"${e}" `;throw new TypeError(n+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){const n=e&&`"${e}" `;throw new RangeError(n+"expected safe integer, got "+t)}}function Wo(t){const e=If(t).toString(16);return e.length&1?"0"+e:e}function yp(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?Sa:BigInt("0x"+t)}function ls(t){return yp($i(t))}function Mp(t){return yp($i(Vx(Yi(t)).reverse()))}function Lf(t,e){if(Pn(e),e===0)throw new Error("zero output length is invalid");t=If(t);const n=e*2,i=t.toString(16);if(i.length>n)throw new RangeError("number is too large");return gs(i.padStart(n,"0"))}function Sp(t,e){return Lf(t,e).reverse()}function Vx(t){return Uint8Array.from(Zt(t))}function fr(t){return typeof t=="bigint"&&Sa<=t}function wp(t,e,n){return fr(t)&&fr(e)&&fr(n)&&e<=t&&t<n}function Ep(t,e,n,i){if(!wp(e,n,i))throw new RangeError("expected valid "+t+": "+n+" <= n < "+i+", got "+e)}function Df(t){if(t<Sa)throw new Error("expected non-negative bigint, got "+t);return t===Sa?0:t.toString(2).length}const Uf=t=>(mo(t,"n"),(xd<<BigInt(t))-xd);function Gx(t,e,n){if(Pn(t,"hashLen"),Pn(e,"qByteLen"),typeof n!="function")throw new TypeError("hmacFn must be a function");const i=h=>new Uint8Array(h),r=Uint8Array.of(),s=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3;let c=i(t),l=i(t),f=0;const u=()=>{c.fill(1),l.fill(0),f=0},m=(...h)=>n(l,Fi(c,...h)),_=(h=r)=>{l=m(s,h),c=m(),h.length!==0&&(l=m(o,h),c=m())},g=()=>{if(f++>=a)throw new Error("drbg: tried max amount of iterations");let h=0;const d=[];for(;h<e;){c=m();const R=c.slice();d.push(R),h+=c.length}return Fi(...d)};return(h,d)=>{u(),_(h);let R;for(;(R=d(g()))===void 0;)_();return u(),R}}function gr(t,e={},n={},i="object"){Kr(t,i),Kr(e,"fields"),Kr(n,"optFields");function r(o,a,c){const l=i==="object"?`param "${String(o)}"`:`"${i}.${String(o)}"`;let f;if(!c&&a==="function")f=t[o];else try{f=Rt(t,o)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&f===void 0)return;const u=typeof f;if(u!==a||f===null)throw new TypeError(`${l} is invalid: expected ${a}, got ${u}`)}const s=(o,a)=>Object.entries(o).forEach(([c,l])=>r(c,l,a));s(e,!1),s(n,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const kt=BigInt(0),ht=BigInt(1),Oi=BigInt(2),Tp=BigInt(3),Nf=BigInt(4),Ap=BigInt(5),Wx=BigInt(7),Rp=BigInt(8),Xx=BigInt(9),$x=BigInt(15),Cp=BigInt(16),qx=BigInt("0x10000000000000000");function gn(t,e){if(e<=kt)throw new Error("mod: expected positive modulus, got "+e);const n=t%e;return n>=kt?n:e+n}function Pp(t,e,n){if(n<=ht)throw new Error("pow: expected modulus > 1, got "+n);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<kt)throw new Error("invalid exponent, negatives unsupported");if(e===kt)return ht;if(e===ht)return t;let i=t%n;if(i<kt&&(i+=n),e<qx){let a=ht;for(;e>kt;)e&ht&&(a=a*i%n),i=i*i%n,e>>=ht;return a}const r=[];for(;e>kt;)r.push(Number(e&$x)),e>>=Nf;const s=new Array(16);s[0]=ht,s[1]=i;for(let a=2;a<16;a++)s[a]=s[a-1]*i%n;let o=s[r[r.length-1]];for(let a=r.length-2;a>=0;a--){o=o*o%n,o=o*o%n,o=o*o%n,o=o*o%n;const c=r[a];c!==0&&(o=o*s[c]%n)}return o}function wn(t,e,n){if(n<=ht)throw new Error("pow2: expected modulus > 1, got "+n);if(e<kt)throw new Error("pow2: expected non-negative exponent, got "+e);let i=t;for(;e-- >kt;)i*=i,i%=n;return i}function bd(t,e){if(t===kt)throw new Error("invert: expected non-zero number");if(e<=ht)throw new Error("invert: expected modulus > 1, got "+e);let n=gn(t,e),i=e,r=kt,s=ht;for(;n!==kt;){const a=i/n,c=i-n*a,l=r-s*a;i=n,n=c,r=s,s=l}if(i!==ht)throw new Error("invert: does not exist");return gn(r,e)}function Yx(t,e){if(e<=ht)throw new Error("invertCt: expected prime modulus > 1, got "+e);const n=gn(t,e);if(n===kt)throw new Error("invertCt: expected non-zero number");const i=Pp(n,e-Oi,e);if(gn(n*i,e)!==ht)throw new Error("invertCt: does not exist");return i}function kf(t,e,n){const i=t;if(!i.eql(i.sqr(e),n))throw new Error("Cannot find square root")}function Ff(t,e){if((t&ht)===kt)throw new Error(e+": expected odd modulus, got "+t)}function Ip(t,e){const n=t,i=(n.ORDER+ht)/Nf,r=n.pow(e,i);return kf(n,r,e),r}function jx(t,e){const n=t,i=(n.ORDER-Ap)/Rp,r=n.mul(e,Oi),s=n.pow(r,i),o=n.mul(e,s),a=n.mul(n.mul(o,Oi),s),c=n.mul(o,n.sub(a,n.ONE));return kf(n,c,e),c}function Kx(t){const e=$a(t),n=Lp(t),i=n(e,e.neg(e.ONE)),r=n(e,i),s=n(e,e.neg(i)),o=(t+Wx)/Cp;return(a,c)=>{const l=a;let f=l.pow(c,o),u=l.mul(f,i);const m=l.mul(f,r),_=l.mul(f,s),g=l.eql(l.sqr(u),c),b=l.eql(l.sqr(m),c);f=l.cmov(f,u,g),u=l.cmov(_,m,b);const h=l.eql(l.sqr(u),c),d=l.cmov(f,u,h);return kf(l,d,c),d}}function Lp(t){if(t<Tp)throw new Error("sqrt is not defined for small field");Ff(t,"tonelliShanks");let e=t-ht,n=0;for(;e%Oi===kt;)e/=Oi,n++;let i=Oi;const r=$a(t);for(;yd(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(n===1)return Ip;let s=r.pow(i,e);const o=(e+ht)/Oi;return function(c,l){const f=c;if(f.is0(l))return l;if(yd(f,l)!==1)throw new Error("Cannot find square root");let u=n,m=f.mul(f.ONE,s),_=f.pow(l,e),g=f.pow(l,o);for(;!f.eql(_,f.ONE);){if(f.is0(_))throw new Error("Cannot find square root: probably non-prime P");let b=1,h=f.sqr(_);for(;!f.eql(h,f.ONE);)if(b++,h=f.sqr(h),b===u)throw new Error("Cannot find square root");const d=ht<<BigInt(u-b-1),R=f.pow(m,d);u=b,m=f.sqr(R),_=f.mul(_,m),g=f.mul(g,R)}return g}}function Zx(t){return Ff(t,"Fp.sqrt"),t%Nf===Tp?Ip:t%Rp===Ap?jx:t%Cp===Xx?Kx(t):Lp(t)}const Jx=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function io(t){if(Kr(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);$l(t.BYTES,"BYTES"),$l(t.BITS,"BITS");for(const e of Jx)Ys(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=ht)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Dp(t,e,n=!1){io(t),xp(e,"nums"),Vn(n,"passZero");const i=t,r=new Array(e.length).fill(n?i.ZERO:void 0),s=e.reduce((a,c,l)=>i.is0(c)?a:(r[l]=a,i.mul(a,c)),i.ONE),o=i.inv(s);return e.reduceRight((a,c,l)=>i.is0(c)?a:(r[l]=i.mul(a,r[l]),i.mul(a,c)),o),r}function yd(t,e){io(t);const n=t;Ff(n.ORDER,"FpLegendre");const i=(n.ORDER-ht)/Oi,r=n.pow(e,i),s=n.eql(r,n.ONE),o=n.eql(r,n.ZERO),a=n.eql(r,n.neg(n.ONE));if(!s&&!o&&!a)throw new Error("invalid Legendre symbol result");return s?1:o?0:-1}function Qx(t,e){if(e!==void 0&&mo(e),t<=kt)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const n=Df(t);if(e!==void 0&&e<n)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${n})`);const i=e!==void 0?e:n,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const Md=new WeakMap;class Sd{constructor(e,n={}){j(this,"ORDER");j(this,"BITS");j(this,"BYTES");j(this,"isLE");j(this,"ZERO",kt);j(this,"ONE",ht);j(this,"_lengths");j(this,"_mod");if(e<=ht)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,gr(n,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=Rt(n,"BITS"),s=Rt(n,"sqrt"),o=Rt(n,"isLE"),a=Rt(n,"allowedLengths"),c=Rt(n,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),a&&(this._lengths=Object.freeze(a.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:f}=Qx(e,i);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=f,Object.freeze(this)}create(e){return gn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return kt<=e&&e<this.ORDER}is0(e){return e===kt}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ht)===ht}neg(e){return gn(-e,this.ORDER)}eql(e,n){return e===n}sqr(e){return gn(e*e,this.ORDER)}add(e,n){return gn(e+n,this.ORDER)}sub(e,n){return gn(e-n,this.ORDER)}mul(e,n){return gn(e*n,this.ORDER)}pow(e,n){return Pp(e,n,this.ORDER)}div(e,n){return gn(e*bd(n,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,n){return e+n}subN(e,n){return e-n}mulN(e,n){return e*n}inv(e){return bd(e,this.ORDER)}sqrt(e){let n=Md.get(this);return n||Md.set(this,n=Zx(this.ORDER)),n(this,e)}toBytes(e){return this.isLE?Sp(e,this.BYTES):Lf(e,this.BYTES)}fromBytes(e,n=!1){Zt(e),Vn(n,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:o,_mod:a}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?Mp(e):ls(e);if(a&&(c=gn(c,o)),!n&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Dp(this,e,!0)}cmov(e,n,i){return Vn(i,"condition"),i?n:e}}function $a(t,e={}){return Object.freeze(Sd.prototype),new Sd(t,e)}function Up(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=ht)throw new Error("field order must be greater than 1");const e=Df(t-ht);return Math.ceil(e/8)}function Of(t){const e=Up(t);return e+Math.ceil(e/2)}function Np(t,e,n=!1){Zt(t),Vn(n,"isLE");const i=t.length,r=Up(e),s=Math.max(Of(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const o=n?Mp(t):ls(t),a=gn(o,e-ht)+ht;return n?Sp(a,r):Lf(a,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Bf=BigInt(0),ro=BigInt(1),eb=BigInt(4),Lc=16,wd=128,tb=5,Ed=2**31;function _o(t){const e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);Ys(e.fromAffine,"Point.fromAffine"),Ys(e.fromBytes,"Point.fromBytes"),Ys(e.fromHex,"Point.fromHex"),Kr(e.BASE,"Point.BASE"),Kr(e.ZERO,"Point.ZERO"),io(e.Fp),io(e.Fn)}function nb(t,e){_o(t),Fp(e,t);const n=Dp(t.Fp,e.map(i=>i.Z));return e.map((i,r)=>t.fromAffine(i.toAffine(n[r])))}function ib(t,e,n=1){if(mo(t,"windowSize"),t<n||t>e)throw new RangeError("invalid window size, expected ["+n+".."+e+"], got W="+t)}function rb(t,e){const n=t*(4*e+128);if(n>Ed)throw new RangeError("invalid window size: table would need ~"+Math.ceil(n/2**20)+" MiB, max "+Ed/2**20+" MiB")}function kp(t,e){if(t!==void 0){Ys(t,"randomBytes");try{const n=t(e);if(!Xa(n)||n.length!==e)return}catch{return}return t}}function Fp(t,e){xp(t,"points"),t.forEach((n,i)=>{if(!(n instanceof e))throw new Error("invalid point at index "+i)})}function sb(t,e,n){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((i,r)=>{if(!(n===void 0?e.isValid(i):fr(i)&&i<n))throw new Error("invalid scalar at index "+r)})}const Op=new WeakMap;function Dc(t){return Op.get(t)||1}function ob(t,e){const n=t.double(),i=[t];for(let r=1;r<e;r++)i.push(i[r-1].add(n));return i}function ab(t,e){const n=2**e,i=n/2,r=BigInt(n-1),s=[];for(;t>Bf;){let o=0;t&ro&&(o=Number(t&r),o>=i&&(o-=n),t-=BigInt(o)),s.push(o),t>>=ro}return s}function cb(t,e,n){const i=2**e,r=i/2,s=BigInt(i-1),o=BigInt(e),a=[];for(let c=0;c<n;c++){let l=Number(t&s);t>>=o,l>r&&(l-=i,t+=ro),a.push(l)}if(t!==Bf)throw new Error("invalid wnaf");return a}function lb(t,e,n){let i=0;for(const s of n)i=Math.max(i,s.length);let r=t;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let o=0;o<n.length;o++){const a=n[o][s];if(a){const c=e[o][Math.abs(a)-1>>1];r=r.add(a<0?c.negate():c)}}}return r}class fb{constructor(e,n){j(this,"Point");j(this,"BASE");j(this,"ZERO");j(this,"randomBytes");j(this,"wnafPrecomputes",new WeakMap);j(this,"baseCanBeBlinded");j(this,"bits");_o(e),this.randomBytes=kp(n,Lc),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,n,i){const r=Math.ceil(i/n)+1,s=2**(n-1),o=[];let a=e;for(let c=0;c<r;c++){let l=a;for(let f=0;f<s;f++)o.push(l),l=l.add(a);a=o[o.length-1].double()}return{W:n,bits:i,windows:r,comp:o}}wnafCachedCT(e,n){const{W:i,windows:r,comp:s}=e,o=2**(i-1),a=cb(n,i,r);let c=this.ZERO,l=this.BASE;for(let f=0;f<r;f++){const u=a[f],m=f*o,_=Math.abs(u)-1;let g=s[m];for(let h=1;h<o;h++)g=h===_?s[m+h]:g;const b=g.negate();u===0?l=l.add(s[m]):c=c.add(u<0?b:g)}return{p:c,f:l}}getWnafPrecomputes(e,n,i,r){let s=this.wnafPrecomputes.get(n),o=s==null?void 0:s.find(a=>a.W===e&&a.bits===i);return o||(o=this.buildWnafTable(n,e,i),typeof r=="function"&&(o={...o,comp:r(o.comp)}),s||(s=[],this.wnafPrecomputes.set(n,s)),s.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,n){if(this.assertPoint(e),!wp(n,ro,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,n,i,r){const s=Dc(e);return s===1?this.fixedWindowCT(e,n,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),n)}mulCT(e,n,i){return this.validateMulInput(e,n),this.runCT(e,n,this.bits,i)}mulCTBlinded(e,n,i){if(this.validateMulInput(e,n),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+wd,s=this.randomBytes(Lc);if(!Xa(s)||s.length!==Lc)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const o=n+ls(s)*this.Point.Fn.ORDER;return this.runCT(e,o,r,i)}fixedWindowCT(e,n,i){const r=tb,s=1<<r,o=Uf(r),a=new Array(s);a[0]=this.ZERO;for(let f=1;f<s;f++)a[f]=a[f-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let f=c-1;f>=0;f--){if(f!==c-1)for(let _=0;_<r;_++)l=l.double();const u=Number(n>>BigInt(f*r)&o);let m=a[0];for(let _=1;_<s;_++)m=_===u?a[_]:m;l=l.add(m)}return{p:l,f:l}}shouldBlind(e,n){return this.randomBytes===void 0?!1:n===ro?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,n,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,n,r):this.mulCT(e,n,r)}mulUnsafe(e,n,i){if(this.assertPoint(e),!fr(n))throw new Error("invalid scalar");const r=Dc(e);if(r===1||n>=this.Point.Fn.ORDER)return ql(this.Point,[e],[n],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,n).p}setWindowSize(e,n){this.assertPoint(e),ib(n,this.bits);const i=Math.ceil((this.bits+wd)/n)+1;rb(i*2**(n-1),this.Point.Fp.BYTES),Op.set(e,n),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Dc(e)!==1}}function ql(t,e,n,i=!1){if(_o(t),Fp(e,t),Vn(i,"allowOversized"),sb(n,t.Fn,i?t.Fn.ORDER**eb:void 0),e.length!==n.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(o=>ob(o,4)),s=n.map(o=>ab(o,4));return lb(t.ZERO,r,s)}function Td(t,e,n){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return io(e),e}else return $a(t,{isLE:n})}function ub(t,e,n={},i){if(i===void 0&&(i=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);gr(n);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=Rt(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(fr(l)&&l!==Bf))throw new Error(`CURVE.${c} must be positive bigint`)}const o=Td(s.p,Rt(n,"Fp"),i),a=Td(s.n,Rt(n,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!o.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:o,Fn:a}}function db(t,e){return function(i){const r=t(i);return{secretKey:r,publicKey:e(r)}}}class Ad{constructor(e,n){j(this,"oHash");j(this,"iHash");j(this,"blockLen");j(this,"outputLen");j(this,"canXOF",!1);j(this,"finished",!1);j(this,"destroyed",!1);if(fp(e),Yi(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,o;try{if(n.length>i){const a=e.create();try{s=new Uint8Array(Rf(a.outputLen)),a.update(n).digestInto(s)}finally{a.destroy()}}r.set(s??n);for(let a=0;a<r.length;a++)r[a]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let a=0;a<r.length;a++)r[a]^=106;o.update(r)}catch(a){throw this.iHash.destroy(),o==null||o.destroy(),a}finally{Wl(r),s&&Wl(s)}}update(e){return Vi(this),this.iHash.update(e),this}digestInto(e){Vi(this),Cf(e,this),this.finished=!0;const n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return Vi(this),Rx(this)}_cloneInto(e){const n=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:o,blockLen:a,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=o,e.blockLen=a,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(n==null?void 0:n.oHash),e.iHash=r._cloneInto(n==null?void 0:n.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const hb=(()=>{const t=(e,n,i)=>Ax(new Ad(e,n),i);return t.create=(e,n)=>new Ad(e,n),t})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const pb=BigInt(0);class mb extends Error{constructor(e=""){super(e)}}const li={Err:mb,_tlv:{encode:(t,e)=>{const{Err:n}=li;if($l(t,"tag"),t<0||t>255)throw new n("tlv.encode: wrong tag");if(zx(e,"data"),e.length&1)throw new n("tlv.encode: unpadded data");const i=e.length/2,r=Wo(i);if(r.length/2&128)throw new n("tlv.encode: long form length too big");const s=i>127?Wo(r.length/2|128):"";return Wo(t)+s+r+e},decode(t,e){const{Err:n}=li;e=Zt(e,void 0,"DER data");let i=0;if(t<0||t>255)throw new n("tlv.decode: wrong tag");if(e.length<2||e[i++]!==t)throw new n("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let o=0;if(!s)o=r;else{const c=r&127;if(!c)throw new n("tlv.decode(long): indefinite length not supported");if(c>4)throw new n("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new n("tlv.decode: length bytes not complete");if(l[0]===0)throw new n("tlv.decode(long): zero leftmost byte");for(const f of l)o=o<<8|f;if(i+=c,o<128)throw new n("tlv.decode(long): not minimal encoding")}const a=e.subarray(i,i+o);if(a.length!==o)throw new n("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(t){const{Err:e}=li;if(If(t),t<pb)throw new e("integer: negative integers are not allowed");let n=Wo(t);if(Number.parseInt(n[0],16)&8&&(n="00"+n),n.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return n},decode(t){const{Err:e}=li;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ls(t)}},toSig(t,e){const{Err:n,_int:i,_tlv:r}=li;if(e!==void 0&&(mo(e,"maxScalarBytes"),e<1))throw new n("invalid signature: maxScalarBytes must be positive");const s=Zt(t,void 0,"signature"),{v:o,l:a}=r.decode(48,s);if(a.length)throw new n("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,o),{v:f,l:u}=r.decode(2,l);if(u.length)throw new n("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||f.length>e))throw new n("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(f)}},hexFromSig(t){const{_tlv:e,_int:n}=li;gr(t,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,n.encode(t.r)),r=e.encode(2,n.encode(t.s)),s=i+r;return e.encode(48,s)}},Uc=(Object.freeze(li._tlv),Object.freeze(li._int),Object.freeze(li));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Rd=(t,e)=>(t+(t>=0?e:-e)/Bp)/e;function _b(t,e,n){Ep("scalar",t,fi,n);const[[i,r],[s,o]]=e,a=Rd(o*t,n),c=Rd(-r*t,n);let l=t-a*i-c*s,f=-a*r-c*o;const u=l<fi,m=f<fi;u&&(l=-l),m&&(f=-f);const _=Uf(Math.ceil(Df(n)/2))+lr;if(l<fi||l>=_||f<fi||f>=_)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:u,k1:l,k2neg:m,k2:f}}function Yl(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function Nc(t,e){gr(t);const n={};for(let i of Object.keys(e)){const r=Rt(t,i);n[i]=r===void 0?e[i]:r}return Vn(n.lowS,"lowS"),Vn(n.prehash,"prehash"),n.format!==void 0&&Yl(n.format),n}const fi=BigInt(0),lr=BigInt(1),Bp=BigInt(2),Xo=BigInt(3),gb=BigInt(4);function vb(t,e={}){const n=ub("weierstrass",t,e),i=n.Fp,r=n.Fn;let s=n.CURVE;const{h:o,n:a}=s;gr(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=Rt(e,"endo"),l=Rt(e,"allowInfinityPoint"),f=Rt(e,"clearCofactor"),u=Rt(e,"isTorsionFree"),m=Rt(e,"fromBytes"),_=Rt(e,"toBytes"),g=Rt(e,"randomBytes")??Pf;let b;if(c){const X=Rt(c,"beta"),U=Rt(c,"basises");if(!i.is0(s.a)||typeof X!="bigint"||!Array.isArray(U))throw new Error('invalid endo: expected "beta": bigint and "basises": array');b={beta:X,basises:U.map(F=>[...F])}}const h=Hp(i,r);function d(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function R(X,U,F){if(U.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:q,y:W}=U.toAffine(),ee=i.toBytes(q);if(Vn(F,"isCompressed"),F){d();const ne=!i.isOdd(W);return Fi(zp(ne),ee)}else return Fi(Uint8Array.of(4),ee,i.toBytes(W))}function C(X){Zt(X,void 0,"Point");const{publicKey:U,publicKeyUncompressed:F}=h,q=X.length,W=X[0],ee=X.subarray(1);if(l&&q===1&&W===0)return{x:i.ZERO,y:i.ZERO};if(q===U&&(W===2||W===3)){const ne=i.fromBytes(ee);if(!i.isValid(ne))throw new RangeError("bad point: is not on curve, wrong x");const le=x(ne);let ve;try{ve=i.sqrt(le)}catch(O){const Je=O instanceof Error?": "+O.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Je)}if(i.is0(ve))throw new RangeError("bad point: y=0");d();const Me=i.isOdd(ve);return(W&1)===1!==Me&&(ve=i.neg(ve)),{x:ne,y:ve}}else if(q===F&&W===4){const ne=i.BYTES,le=i.fromBytes(ee.subarray(0,ne)),ve=i.fromBytes(ee.subarray(ne,ne*2));if(!v(le,ve))throw new RangeError("bad point: is not on curve");if(i.is0(ve))throw new RangeError("bad point: y=0");return{x:le,y:ve}}else throw new RangeError(`bad point: got length ${q}, expected compressed=${U} or uncompressed=${F}`)}const p=_===void 0?R:_,w=m===void 0?C:m,M=i.mul(s.b,Xo),E=i.is0(s.a)?X=>i.ZERO:X=>i.mul(s.a,X),S=i.eql(s.a,i.neg(i.mul(i.ONE,Xo))),y=s.b;function x(X){const U=i.sqr(X),F=i.mul(U,X);return i.add(i.add(F,i.mul(X,s.a)),s.b)}function v(X,U){const F=i.sqr(U),q=x(X);return i.eql(F,q)}if(!v(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const A=i.mul(i.pow(s.a,Xo),gb),D=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(A,D)))throw new Error("bad curve params: a or b");function k(X,U,F=!1){if(!i.isValid(U)||F&&i.is0(U))throw new RangeError(`bad point coordinate ${X}`);return typeof U=="object"&&U!==null?i.create(U):U}function L(X){if(!(X instanceof Y))throw new Error("Weierstrass Point expected")}function N(X){if(!b||!b.basises)throw new Error("no endo");return _b(X,b.basises,r.ORDER)}function re(X,U,F,q){if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(b){const{k1neg:W,k1:ee,k2neg:ne,k2:le}=N(q),ve=new Y(i.mul(F.X,b.beta),F.Y,F.Z);X.push(W?F.negate():F,ne?ve.negate():ve),U.push(ee,le)}else X.push(F),U.push(q)}const z=new WeakSet,te=class te{constructor(U,F,q){j(this,"X");j(this,"Y");j(this,"Z");this.X=k("x",U),this.Y=k("y",F,!0),this.Z=k("z",q),Object.freeze(this)}static CURVE(){return s}static fromAffine(U){const{x:F,y:q}=U||{};if(!U||!i.isValid(F)||!i.isValid(q))throw new Error("invalid affine point");if(U instanceof te)throw new Error("projective point not allowed");return i.is0(F)&&i.is0(q)?te.ZERO:new te(F,q,i.ONE)}static fromBytes(U){const F=te.fromAffine(w(Zt(U,void 0,"point")));return F.assertValidity(),F}static fromHex(U){return te.fromBytes(Xl(U))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(U=6,F=!0){return Vn(F,"isLazy"),he.setWindowSize(this,U),F||this.multiply(Xo),this}assertValidity(){const U=this;if(U.is0()){if(l&&i.is0(U.X)&&i.is0(U.Z))return;throw new RangeError("bad point: ZERO")}if(z.has(U))return;const{X:F,Y:q,Z:W}=U,ee=i.sqr(W),ne=i.mul(i.sqr(q),W),le=i.mul(i.sqr(F),F),ve=i.add(i.add(le,E(i.mul(F,ee))),i.mul(s.b,i.mul(ee,W)));if(!i.eql(ne,ve))throw new RangeError("bad point: equation left != right");if(!U.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");z.add(U)}hasEvenY(){const{y:U}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(U)}equals(U){L(U);const{X:F,Y:q,Z:W}=this,{X:ee,Y:ne,Z:le}=U,ve=i.eql(i.mul(F,le),i.mul(ee,W)),Me=i.eql(i.mul(q,le),i.mul(ne,W));return ve&&Me}negate(){return new te(this.X,i.neg(this.Y),this.Z)}double(){const{X:U,Y:F,Z:q}=this;if(S){let O=i.sqr(U),Je=i.sqr(F),Pe=i.sqr(q),Ue=i.mul(U,F);Ue=i.addN(Ue,Ue);let ue=i.mul(U,q);ue=i.addN(ue,ue);let Ae=i.mul(y,Pe);Ae=i.subN(Ae,ue);let xe=i.addN(Ae,Ae);return Ae=i.addN(xe,Ae),xe=i.subN(Je,Ae),Ae=i.addN(Je,Ae),Ae=i.mul(xe,Ae),xe=i.mul(xe,Ue),Ue=i.addN(Pe,Pe),Pe=i.addN(Pe,Ue),ue=i.mul(y,ue),ue=i.subN(ue,Pe),ue=i.subN(ue,O),Ue=i.addN(ue,ue),ue=i.addN(ue,Ue),Ue=i.addN(O,O),O=i.addN(Ue,O),O=i.subN(O,Pe),O=i.mul(O,ue),Ae=i.add(Ae,O),O=i.mul(F,q),O=i.addN(O,O),ue=i.mul(O,ue),xe=i.sub(xe,ue),ue=i.mul(O,Je),ue=i.add(ue,ue),ue=i.add(ue,ue),new te(xe,Ae,ue)}let W=i.ZERO,ee=i.ZERO,ne=i.ZERO,le=i.mul(U,U),ve=i.mul(F,F),Me=i.mul(q,q),Ne=i.mul(U,F);return Ne=i.add(Ne,Ne),ne=i.mul(U,q),ne=i.add(ne,ne),W=E(ne),ee=i.mul(M,Me),ee=i.add(W,ee),W=i.sub(ve,ee),ee=i.add(ve,ee),ee=i.mul(W,ee),W=i.mul(Ne,W),ne=i.mul(M,ne),Me=E(Me),Ne=i.sub(le,Me),Ne=E(Ne),Ne=i.add(Ne,ne),ne=i.add(le,le),le=i.add(ne,le),le=i.add(le,Me),le=i.mul(le,Ne),ee=i.add(ee,le),Me=i.mul(F,q),Me=i.add(Me,Me),le=i.mul(Me,Ne),W=i.sub(W,le),ne=i.mul(Me,ve),ne=i.add(ne,ne),ne=i.add(ne,ne),new te(W,ee,ne)}add(U){L(U);const{X:F,Y:q,Z:W}=this,{X:ee,Y:ne,Z:le}=U;if(S){let xe=i.mul(F,ee),I=i.mul(q,ne),T=i.mul(W,le),$=i.addN(F,q),oe=i.addN(ee,ne);$=i.mul($,oe),oe=i.addN(xe,I),$=i.subN($,oe),oe=i.addN(q,W);let se=i.addN(ne,le);oe=i.mul(oe,se),se=i.addN(I,T),oe=i.subN(oe,se),se=i.addN(F,W);let Q=i.addN(ee,le);se=i.mul(se,Q),Q=i.addN(xe,T),Q=i.subN(se,Q);let Re=i.mul(y,T);return se=i.subN(Q,Re),Re=i.addN(se,se),se=i.addN(se,Re),Re=i.subN(I,se),se=i.addN(I,se),Q=i.mul(y,Q),I=i.addN(T,T),T=i.addN(I,T),Q=i.subN(Q,T),Q=i.subN(Q,xe),I=i.addN(Q,Q),Q=i.addN(I,Q),I=i.addN(xe,xe),xe=i.addN(I,xe),xe=i.subN(xe,T),I=i.mul(oe,Q),T=i.mul(xe,Q),Q=i.mul(se,Re),Q=i.add(Q,T),se=i.mul($,se),se=i.sub(se,I),Re=i.mul(oe,Re),I=i.mul($,xe),Re=i.add(Re,I),new te(se,Q,Re)}let ve=i.ZERO,Me=i.ZERO,Ne=i.ZERO,O=i.mul(F,ee),Je=i.mul(q,ne),Pe=i.mul(W,le),Ue=i.add(F,q),ue=i.add(ee,ne);Ue=i.mul(Ue,ue),ue=i.add(O,Je),Ue=i.sub(Ue,ue),ue=i.add(F,W);let Ae=i.add(ee,le);return ue=i.mul(ue,Ae),Ae=i.add(O,Pe),ue=i.sub(ue,Ae),Ae=i.add(q,W),ve=i.add(ne,le),Ae=i.mul(Ae,ve),ve=i.add(Je,Pe),Ae=i.sub(Ae,ve),Ne=E(ue),ve=i.mul(M,Pe),Ne=i.add(ve,Ne),ve=i.sub(Je,Ne),Ne=i.add(Je,Ne),Me=i.mul(ve,Ne),Je=i.add(O,O),Je=i.add(Je,O),Pe=E(Pe),ue=i.mul(M,ue),Je=i.add(Je,Pe),Pe=i.sub(O,Pe),Pe=E(Pe),ue=i.add(ue,Pe),O=i.mul(Je,ue),Me=i.add(Me,O),O=i.mul(Ae,ue),ve=i.mul(Ue,ve),ve=i.sub(ve,O),O=i.mul(Ue,Je),Ne=i.mul(Ae,Ne),Ne=i.add(Ne,O),new te(ve,Me,Ne)}subtract(U){return L(U),this.add(U.negate())}is0(){return this.equals(te.ZERO)}multiply(U){if(!r.isValidNot0(U))throw new RangeError("invalid scalar: out of range");const{p:F,f:q}=he.mulSecret(this,U,o,B);return B([F,q])[0]}multiplyUnsafe(U){const F=this,q=U;if(!r.isValid(q))throw new RangeError("invalid scalar: out of range");if(q===fi||F.is0())return te.ZERO;if(q===lr)return F;if(he.hasWindowSize(this))return he.mulUnsafe(F,q,B);const W=[],ee=[];return re(W,ee,F,q),ql(te,W,ee)}mulAddUnsafe(U,F,q){L(F);const W=[],ee=[];return re(W,ee,this,U),re(W,ee,F,q),ql(te,W,ee)}toAffine(U){const F=this;let q=U;if(q!=null&&!i.isValid(q))throw new RangeError('"invertedZ" expected valid field element');const{X:W,Y:ee,Z:ne}=F;if(i.eql(ne,i.ONE))return{x:W,y:ee};const le=F.is0();q==null&&(q=le?i.ONE:i.inv(ne));const ve=i.mul(W,q),Me=i.mul(ee,q),Ne=i.mul(ne,q);if(le)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Ne,i.ONE))throw new Error("invZ was invalid");return{x:ve,y:Me}}isTorsionFree(){return o===lr?!0:u?u(te,this):he.mulUnsafe(this,a).is0()}clearCofactor(){return o===lr?this:f?f(te,this):o<r.ORDER?this.multiplyUnsafe(o):he.mulUnsafe(this,o,B)}isSmallOrder(){return o===lr?this.is0():this.clearCofactor().is0()}toBytes(U=!0){return Vn(U,"isCompressed"),this.assertValidity(),p(te,this,U)}toHex(U=!0){return bp(this.toBytes(U))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};j(te,"BASE",new te(s.Gx,s.Gy,i.ONE)),j(te,"ZERO",new te(i.ZERO,i.ONE,i.ZERO)),j(te,"Fp",i),j(te,"Fn",r);let Y=te;const B=X=>nb(Y,X),he=new fb(Y,g);return he.bits>=6&&Y.BASE.precompute(6),Object.freeze(Y.prototype),Object.freeze(Y),Y}function zp(t){return Uint8Array.of(t?2:3)}function Hp(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function xb(t,e={}){_o(t),gr(e,{},{randomBytes:"function"});const{Fn:n}=t,i=Rt(e,"randomBytes")??Pf,r=Object.assign(Hp(t.Fp,n),{seed:Math.max(Of(n.ORDER),16)});function s(_){try{const g=n.fromBytes(_);return n.isValidNot0(g)}catch{return!1}}function o(_,g){const{publicKey:b,publicKeyUncompressed:h}=r;g!==void 0&&Vn(g,"isCompressed");try{const d=_.length;return g===!0&&d!==b||g===!1&&d!==h?!1:!t.fromBytes(_).is0()}catch{return!1}}function a(_){return _=_===void 0?i(r.seed):_,Np(Zt(_,r.seed,"seed"),n.ORDER)}function c(_,g=!0){return t.BASE.multiply(n.fromBytes(_)).toBytes(g)}function l(_){const{secretKey:g,publicKey:b,publicKeyUncompressed:h}=r,d=n._lengths;if(!Xa(_))return;const R=Zt(_,void 0,"key").length,C=R===b||R===h,p=R===g||!!(d!=null&&d.includes(R));if(!(C&&p))return C}function f(_,g,b=!0){if(l(_)===!0)throw new Error("first arg must be private key");if(l(g)===!1)throw new Error("second arg must be public key");const h=n.fromBytes(_),d=t.fromBytes(g);if(d.is0())throw new Error("invalid public key: point at infinity");return d.multiply(h).toBytes(b)}const u={isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a},m=db(a,c);return Object.freeze(u),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:f,keygen:m,Point:t,utils:u,lengths:r})}function bb(t,e,n={}){_o(t);const i=e;fp(i),gr(n,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const te of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const X=Rt(n,te);X!==void 0&&(r[te]=X)}const s=r.randomBytes===void 0?Pf:r.randomBytes,o=r.hmac===void 0?(te,X)=>hb(i,te,X):r.hmac,{Fp:a,Fn:c}=t,{ORDER:l,BITS:f}=c,u=Of(l),m=kp(s,u),{keygen:_,getPublicKey:g,getSharedSecret:b,utils:h,lengths:d}=xb(t,r),R={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},C=l*Bp+lr<a.ORDER;function p(te){const X=l>>lr;return te>X}function w(te,X){if(!c.isValidNot0(X))throw new Error(`invalid signature ${te}: out of range 1..Point.Fn.ORDER`);return X}function M(){if(!a.isOdd)throw new Error("Field doesn't support isOdd")}function E(te,X,U){return M(),(te===U?0:2)|Number(a.isOdd(X))}function S(){if(C)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function y(te,X){Yl(X);const U=d.signature,F=X==="compact"?U:X==="recovered"?U+1:void 0;return Zt(te,F)}class x{constructor(X,U,F){j(this,"r");j(this,"s");j(this,"recovery");if(this.r=w("r",X),this.s=w("s",U),F!=null){if(S(),![0,1,2,3].includes(F))throw new Error("invalid recovery id");this.recovery=F}Object.freeze(this)}static fromBytes(X,U=R.format){y(X,U);let F;if(U==="der"){if(X.length>2*c.BYTES+16)throw new Uc.Err("invalid signature: DER signature too long");const{r:ne,s:le}=Uc.toSig(Zt(X),c.BYTES+1);return new x(ne,le)}U==="recovered"&&(F=X[0],U="compact",X=X.subarray(1));const q=d.signature/2,W=X.subarray(0,q),ee=X.subarray(q,q*2);return new x(c.fromBytes(W),c.fromBytes(ee),F)}static fromHex(X,U){return this.fromBytes(Xl(X),U)}assertRecovery(){const{recovery:X}=this;if(X==null)throw new Error("invalid recovery id: must be present");return X}addRecoveryBit(X){return new x(this.r,this.s,X)}recoverPublicKey(X){const{r:U,s:F}=this,q=this.assertRecovery(),W=q===2||q===3?U+l:U;if(!a.isValid(W))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const ee=a.toBytes(W),ne=t.fromBytes(Fi(zp((q&1)===0),ee)),le=c.inv(W),ve=A(Zt(X,void 0,"msgHash")),Me=c.create(-ve*le),Ne=c.create(F*le),O=t.BASE.mulAddUnsafe(Me,ne,Ne);if(O.is0())throw new Error("invalid recovery: point at infinify");return O.assertValidity(),O}hasHighS(){return p(this.s)}toBytes(X=R.format){if(Yl(X),X==="der")return Xl(Uc.hexFromSig(this));const{r:U,s:F}=this,q=c.toBytes(U),W=c.toBytes(F);return X==="recovered"?(S(),Fi(Uint8Array.of(this.assertRecovery()),q,W)):Fi(q,W)}toHex(X){return bp(this.toBytes(X))}}Object.freeze(x.prototype),Object.freeze(x);const v=r.bits2int===void 0?function(X){if(X.length>8192)throw new Error("input is too large");const U=ls(X),F=X.length*8-f;return F>0?U>>BigInt(F):U}:r.bits2int,A=r.bits2int_modN===void 0?function(X){return c.create(v(X))}:r.bits2int_modN,D=Uf(f);function k(te){return Ep("num < 2^"+f,te,fi,D),c.toBytes(te)}function L(te,X){return Zt(te,void 0,"message"),X?Zt(i(te),void 0,"prehashed message"):te}function N(te,X,U){const{lowS:F,prehash:q,extraEntropy:W,format:ee}=Nc(U,R);te=L(te,q);const ne=A(te),le=c.fromBytes(X);if(!c.isValidNot0(le))throw new Error("invalid private key");const ve=[k(le),k(ne)];if(W!==!1){const Je=W===!0?s(d.secretKey):W;ve.push(Zt(Je,void 0,"extraEntropy"))}const Me=Fi(...ve),Ne=ne;function O(Je){const Pe=v(Je);if(!c.isValidNot0(Pe))return;const Ue=t.BASE.multiply(Pe).toAffine(),ue=c.create(Ue.x);if(ue===fi)return;let Ae;if(m!==void 0){const T=ls(Np(m(u),l)),$=c.inv(c.mul(T,Pe)),oe=c.mul(T,Ne),se=c.mul(T,le);Ae=c.create($*c.create(oe+se*ue))}else{const T=Yx(Pe,l);Ae=c.create(T*c.create(Ne+ue*le))}if(Ae===fi)return;let xe=E(Ue.x,Ue.y,ue),I=Ae;return F&&p(Ae)&&(I=c.neg(Ae),xe^=1),new x(ue,I,C?void 0:xe)}return{seed:Me,k2sig:O,format:ee}}function re(te,X,U={}){const{seed:F,k2sig:q,format:W}=N(te,X,U);return Gx(i.outputLen,c.BYTES,o)(F,q).toBytes(W)}let z;function Y(){if(z!==void 0)return z;const te=[],X=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(const[U,F]of X)try{const q=U.toBytes(F).length;te.includes(q)||te.push(q)}catch{}return z=te}function B(te,X,U,F={}){const{lowS:q,prehash:W,format:ee}=Nc(F,R);U=Zt(U,void 0,"publicKey");const ne=Y();if(!ne.includes(U.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${ne.join(" or ")}, got length=${U.length}`);if(X=L(X,W),!Xa(te)){const le=te instanceof x?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+le)}y(te,ee);try{const le=x.fromBytes(te,ee),ve=t.fromBytes(U);if(ve.is0()||q&&le.hasHighS())return!1;const{r:Me,s:Ne}=le,O=A(X),Je=c.inv(Ne),Pe=c.create(O*Je),Ue=c.create(Me*Je),ue=t.BASE.mulAddUnsafe(Pe,ve,Ue);if(ue.is0())return!1;const Ae=ue.toAffine();return!(c.create(Ae.x)!==Me||ee==="recovered"&&le.recovery!==E(Ae.x,Ae.y,Me))}catch{return!1}}function he(te,X,U={}){const{prehash:F}=Nc(U,R);return X=L(X,F),x.fromBytes(te,"recovered").recoverPublicKey(X).toBytes()}return Object.freeze({keygen:_,getPublicKey:g,getSharedSecret:b,utils:h,lengths:d,Point:t,sign:re,verify:B,recoverPublicKey:he,Signature:x,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const zf={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},yb={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Cd=BigInt(2);function Mb(t){const e=zf.p,n=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,u=wn(f,n,e)*f%e,m=wn(u,n,e)*f%e,_=wn(m,Cd,e)*l%e,g=wn(_,r,e)*_%e,b=wn(g,s,e)*g%e,h=wn(b,a,e)*b%e,d=wn(h,c,e)*h%e,R=wn(d,a,e)*b%e,C=wn(R,n,e)*f%e,p=wn(C,o,e)*g%e,w=wn(p,i,e)*l%e,M=wn(w,Cd,e);if(!jl.eql(jl.sqr(M),t))throw new Error("Cannot find square root");return M}const jl=$a(zf.p,{sqrt:Mb}),Sb=vb(zf,{Fp:jl,endo:yb}),Hf=bb(Sb,vp),$o=(()=>{const t=new Int32Array(48);for(let e=0,n=1;e<24;e++)for(let i=0;i<7;i++)n=(n<<1^(n>>7)*113)&255,n&2&&(i===0?t[e]^=1:t[e+24]^=1<<(1<<i-1)-1);return t})(),de=(t,e)=>t<<e|t>>>32-e;function Vf(t,e,n=24){let i,r,s,o,a,c,l,f,u,m,_,g,b,h,d,R,C,p,w,M,E,S,y,x,v,A;r=t[0]^t[10]^t[20]^t[30]^t[40],s=t[1]^t[11]^t[21]^t[31]^t[41],o=t[2]^t[12]^t[22]^t[32]^t[42],a=t[3]^t[13]^t[23]^t[33]^t[43],c=t[4]^t[14]^t[24]^t[34]^t[44],l=t[5]^t[15]^t[25]^t[35]^t[45],f=t[6]^t[16]^t[26]^t[36]^t[46],u=t[7]^t[17]^t[27]^t[37]^t[47],m=t[8]^t[18]^t[28]^t[38]^t[48],_=t[9]^t[19]^t[29]^t[39]^t[49];const D=24-n;for(let k=D&-2;k<24;k++){if(k<D)e.set(t);else{const L=t,N=e;g=de(a,1)^m,b=o^_,h=de(l,1)^r,d=c^s,R=de(u,1)^o,C=f^a,p=de(_,1)^c,w=m^l,M=de(s,1)^f,E=r^u,S=L[0]^g,y=de(L[12]^h,22),x=de(L[25]^C,22),v=de(L[37]^w,11),A=de(L[48]^M,7),i=S^y&x^$o[k],N[0]=i,r=i,i=y^~x&v,N[2]=i,o=i,i=~x^(v|A),N[4]=i,c=i,i=v^A&S,N[6]=i,f=i,i=A^(S|y),N[8]=i,m=i,S=de(L[6]^p,14),y=de(L[18]^M,10),x=de(L[21]^b,2),v=de(L[33]^d,23),A=de(L[45]^C,31),i=S^y&x,N[10]=i,r^=i,i=y^(x|v),N[12]=i,o^=i,i=x^(~v|A),N[14]=i,c^=i,i=v^A&S,N[16]=i,f^=i,i=A^(S|y),N[18]=i,m^=i,S=de(L[3]^d,1),y=de(L[14]^R,3),x=de(L[27]^w,13),v=de(L[38]^M,4),A=de(L[40]^g,9),i=S^y&x,N[20]=i,r^=i,i=y^(x|v),N[22]=i,o^=i,i=x^v&A,N[24]=i,c^=i,i=v^(A|~S),N[26]=i,f^=i,i=A^(S|y),N[28]=i,m^=i,S=de(L[9]^E,14),y=de(L[10]^g,18),x=de(L[22]^h,5),v=de(L[35]^C,8),A=de(L[46]^p,28),i=S^(y|x),N[30]=i,r^=i,i=y^x&~v,N[32]=i,o^=i,i=x^v&A,N[34]=i,c^=i,i=v^(A|S),N[36]=i,f^=i,i=A^S&y,N[38]=i,m^=i,S=de(L[4]^R,31),y=de(L[17]^w,28),x=de(L[29]^E,20),v=de(L[31]^b,21),A=de(L[42]^h,1),i=S^y&x,N[40]=i,r^=i,i=y^(x|~v),N[42]=i,o^=i,i=x^(v|A),N[44]=i,c^=i,i=v^A&S,N[46]=i,f^=i,i=A^(S|y),N[48]=i,m^=i,S=L[1]^b,y=de(L[13]^d,22),x=de(L[24]^R,21),v=de(L[36]^p,10),A=de(L[49]^E,7),i=S^y&x^$o[k+24],N[1]=i,s=i,i=y^~x&v,N[3]=i,a=i,i=~x^(v|A),N[5]=i,l=i,i=v^A&S,N[7]=i,u=i,i=A^(S|y),N[9]=i,_=i,S=de(L[7]^w,14),y=de(L[19]^E,10),x=de(L[20]^g,1),v=de(L[32]^h,22),A=de(L[44]^R,30),i=S^y&x,N[11]=i,s^=i,i=y^(x|v),N[13]=i,a^=i,i=x^(~v|A),N[15]=i,l^=i,i=v^A&S,N[17]=i,u^=i,i=A^(S|y),N[19]=i,_^=i,S=L[2]^h,y=de(L[15]^C,3),x=de(L[26]^p,12),v=de(L[39]^E,4),A=de(L[41]^b,9),i=S^y&x,N[21]=i,s^=i,i=y^(x|v),N[23]=i,a^=i,i=x^v&A,N[25]=i,l^=i,i=v^(A|~S),N[27]=i,u^=i,i=A^(S|y),N[29]=i,_^=i,S=de(L[8]^M,13),y=de(L[11]^b,18),x=de(L[23]^d,5),v=de(L[34]^R,7),A=de(L[47]^w,28),i=S^(y|x),N[31]=i,s^=i,i=y^x&~v,N[33]=i,a^=i,i=x^v&A,N[35]=i,l^=i,i=v^(A|S),N[37]=i,u^=i,i=A^S&y,N[39]=i,_^=i,S=de(L[5]^C,31),y=de(L[16]^p,27),x=de(L[28]^M,19),v=de(L[30]^g,20),A=de(L[43]^d,1),i=S^y&x,N[41]=i,s^=i,i=y^(x|~v),N[43]=i,a^=i,i=x^(v|A),N[45]=i,l^=i,i=v^A&S,N[47]=i,u^=i,i=A^(S|y),N[49]=i,_^=i}k++;{const L=e,N=t;g=de(a,1)^m,b=o^_,h=de(l,1)^r,d=c^s,R=de(u,1)^o,C=f^a,p=de(_,1)^c,w=m^l,M=de(s,1)^f,E=r^u,S=L[0]^g,y=de(L[12]^h,22),x=de(L[25]^C,22),v=de(L[37]^w,11),A=de(L[48]^M,7),i=S^y&x^$o[k],N[0]=i,r=i,i=y^~x&v,N[2]=i,o=i,i=~x^(v|A),N[4]=i,c=i,i=v^A&S,N[6]=i,f=i,i=A^(S|y),N[8]=i,m=i,S=de(L[6]^p,14),y=de(L[18]^M,10),x=de(L[21]^b,2),v=de(L[33]^d,23),A=de(L[45]^C,31),i=S^y&x,N[10]=i,r^=i,i=y^(x|v),N[12]=i,o^=i,i=x^(~v|A),N[14]=i,c^=i,i=v^A&S,N[16]=i,f^=i,i=A^(S|y),N[18]=i,m^=i,S=de(L[3]^d,1),y=de(L[14]^R,3),x=de(L[27]^w,13),v=de(L[38]^M,4),A=de(L[40]^g,9),i=S^y&x,N[20]=i,r^=i,i=y^(x|v),N[22]=i,o^=i,i=x^v&A,N[24]=i,c^=i,i=v^(A|~S),N[26]=i,f^=i,i=A^(S|y),N[28]=i,m^=i,S=de(L[9]^E,14),y=de(L[10]^g,18),x=de(L[22]^h,5),v=de(L[35]^C,8),A=de(L[46]^p,28),i=S^(y|x),N[30]=i,r^=i,i=y^x&~v,N[32]=i,o^=i,i=x^v&A,N[34]=i,c^=i,i=v^(A|S),N[36]=i,f^=i,i=A^S&y,N[38]=i,m^=i,S=de(L[4]^R,31),y=de(L[17]^w,28),x=de(L[29]^E,20),v=de(L[31]^b,21),A=de(L[42]^h,1),i=S^y&x,N[40]=i,r^=i,i=y^(x|~v),N[42]=i,o^=i,i=x^(v|A),N[44]=i,c^=i,i=v^A&S,N[46]=i,f^=i,i=A^(S|y),N[48]=i,m^=i,S=L[1]^b,y=de(L[13]^d,22),x=de(L[24]^R,21),v=de(L[36]^p,10),A=de(L[49]^E,7),i=S^y&x^$o[k+24],N[1]=i,s=i,i=y^~x&v,N[3]=i,a=i,i=~x^(v|A),N[5]=i,l=i,i=v^A&S,N[7]=i,u=i,i=A^(S|y),N[9]=i,_=i,S=de(L[7]^w,14),y=de(L[19]^E,10),x=de(L[20]^g,1),v=de(L[32]^h,22),A=de(L[44]^R,30),i=S^y&x,N[11]=i,s^=i,i=y^(x|v),N[13]=i,a^=i,i=x^(~v|A),N[15]=i,l^=i,i=v^A&S,N[17]=i,u^=i,i=A^(S|y),N[19]=i,_^=i,S=L[2]^h,y=de(L[15]^C,3),x=de(L[26]^p,12),v=de(L[39]^E,4),A=de(L[41]^b,9),i=S^y&x,N[21]=i,s^=i,i=y^(x|v),N[23]=i,a^=i,i=x^v&A,N[25]=i,l^=i,i=v^(A|~S),N[27]=i,u^=i,i=A^(S|y),N[29]=i,_^=i,S=de(L[8]^M,13),y=de(L[11]^b,18),x=de(L[23]^d,5),v=de(L[34]^R,7),A=de(L[47]^w,28),i=S^(y|x),N[31]=i,s^=i,i=y^x&~v,N[33]=i,a^=i,i=x^v&A,N[35]=i,l^=i,i=v^(A|S),N[37]=i,u^=i,i=A^S&y,N[39]=i,_^=i,S=de(L[5]^C,31),y=de(L[16]^p,27),x=de(L[28]^M,19),v=de(L[30]^g,20),A=de(L[43]^d,1),i=S^y&x,N[41]=i,s^=i,i=y^(x|~v),N[43]=i,a^=i,i=x^(v|A),N[45]=i,l^=i,i=v^A&S,N[47]=i,u^=i,i=A^(S|y),N[49]=i,_^=i}}}function wa(t){let e=(t^t>>>1)&572662306;return t^=e^e<<1,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>8)&65280,t^e^e<<8}function Pd(t){let e=(t^t>>>8)&65280;return t^=e^e<<8,e=(t^t>>>4)&15728880,t^=e^e<<4,e=(t^t>>>2)&202116108,t^=e^e<<2,e=(t^t>>>1)&572662306,t^e^e<<1}function Gf(t,e){for(let n=0;n<e;n+=2){const i=wa(t[n]),r=wa(t[n+1]);t[n]=i&65535|r<<16,t[n+1]=i>>>16|r&4294901760}}function Wf(t,e){for(let n=0;n<e;n+=2){const i=t[n],r=t[n+1];t[n]=Pd(i&65535|r<<16),t[n+1]=Pd(i>>>16|r&4294901760)}}function fs(t){t[2]=~t[2],t[3]=~t[3],t[14]=~t[14],t[15]=~t[15],t[16]=~t[16],t[17]=~t[17],t[28]=~t[28],t[29]=~t[29],t[34]=~t[34],t[35]=~t[35],t[44]=~t[44],t[45]=~t[45]}const qa=new Int32Array(50);function Xf(){for(let t=0;t<50;t++)qa[t]=0}function wb(t,e){Gf(t,50),fs(t),Vf(t,qa,e),fs(t),Wf(t,50),Xf()}function Eb(t,e,n,i,r,s){Gf(t,50),fs(t);for(let o=0;o<i;o++,n+=r){for(let a=0;a<r;a+=2){const c=wa(e[n+a]),l=wa(e[n+a+1]);t[a]^=c&65535|l<<16,t[a+1]^=c>>>16|l&4294901760}Vf(t,qa,s)}fs(t),Wf(t,50),Xf()}function Tb(t,e,n,i,r,s,o,a){for(let u=0;u<e;u++)s[u]=t[u];s[e]^=n;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),Ma(o),Gf(a,c),l||(a[(i>>>2)-1]=-2147483648),fs(a),Vf(a,qa,24),fs(a),Wf(a,r+7>>>3<<1),Ma(o),Xf();const f=new Uint8Array(r);for(let u=0;u<r;u++)f[u]=s[u];return f}class $f{constructor(e,n,i){j(this,"state");j(this,"pos",0);j(this,"posOut",0);j(this,"finished",!1);j(this,"state32");j(this,"stateI32");j(this,"destroyed",!1);j(this,"blockLen");j(this,"suffix");j(this,"outputLen");j(this,"canXOF",!1);this.blockLen=e,this.suffix=n,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;Ma(e),wb(this.stateI32,24),Ma(e),this.posOut=0,this.pos=0}update(e){Vi(this),Yi(e);const{blockLen:n,state:i,stateI32:r}=this,s=e.length,o=n>>>2,a=e.byteOffset%4===0&&s>=n?Mx(e):void 0;for(let c=0;c<s;){if(a!==void 0&&this.pos===0&&c%4===0&&s-c>=n){const f=Math.floor((s-c)/n);if(up&&f>=2){Eb(r,a,c/4,f,o,24),c+=f*n,this.posOut=0;continue}for(let u=0,m=c/4;u<o;u++)r[u]^=a[m+u];c+=n,this.keccak();continue}const l=Math.min(n-this.pos,s-c);for(let f=0;f<l;f++)i[this.pos++]^=e[c++];this.pos===n&&this.keccak()}return this}digestInto(e){Vi(this),Cf(e,this),this.finished=!0;const{state:n,suffix:i,pos:r,blockLen:s,outputLen:o}=this;n[r]^=i,n[s-1]^=128,this.keccak();for(let a=0;a<o;a++)e[a]=n[a];this.destroy()}digest(){Vi(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:n,suffix:i,outputLen:r}=this;return e||(e=new $f(n,i,r)),e.blockLen=n,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const Ab=(t,e,n,i)=>{const r=pp(()=>new $f(e,t,n),i),s=new ArrayBuffer(200),o=new Uint8Array(s),a=new Uint32Array(s),c=new Int32Array(s);let l=!1;const f=(u,m)=>{const _=!l,g=_?s:new ArrayBuffer(200),b=_?o:new Uint8Array(g),h=_?a:new Uint32Array(g),d=_?c:new Int32Array(g);_&&(l=!0);try{return Tb(u,m,t,e,n,b,h,d)}finally{for(let R=0;R<50;R++)d[R]=0;_&&(l=!1)}};return hp(r,e-1,f)},Vp=Ab(1,136,32),Kl=53;function Rb(t){return{buf:new Uint8Array(t+7>>>3),pos:0}}function At(t,e){e&&(t.buf[t.pos>>>3]|=1<<(t.pos&7)),t.pos++}function Yt(t,e,n){if(n!==0){if(typeof e=="number"){if(n<=32){if((t.pos&7)===0&&(n&7)===0){let s=e>>>0,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=s&255,s>>>=8;t.pos+=n;return}let r=e>>>0;for(let s=0;s<n;s++)At(t,r&1),r>>>=1;return}Id(t,BigInt(e),n);return}Id(t,e,n)}}function Id(t,e,n){if(n===0)return;if((t.pos&7)===0&&(n&7)===0){let s=e,o=t.pos>>>3;for(let a=0;a<n;a+=8)t.buf[o++]=Number(s&0xffn),s>>=8n;t.pos+=n;return}let r=e;for(let s=0;s<n;s++)At(t,(r&1n)===0n?0:1),r>>=1n}function Cb(t,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let n=0;n<e.length;n++){let i=e.charCodeAt(n);if(i<128){At(t,1),Yt(t,i,8);continue}if(i<2048){At(t,1),Yt(t,192|i>>>6,8),At(t,1),Yt(t,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=n+1<e.length?e.charCodeAt(n+1):0;if(r>=56320&&r<=57343){n++;const s=(i-55296<<10)+(r-56320)+65536;At(t,1),Yt(t,240|s>>>18,8),At(t,1),Yt(t,128|s>>>12&63,8),At(t,1),Yt(t,128|s>>>6&63,8),At(t,1),Yt(t,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);At(t,1),Yt(t,224|i>>>12,8),At(t,1),Yt(t,128|i>>>6&63,8),At(t,1),Yt(t,128|i&63,8)}At(t,0)}const Pb=new TextDecoder;function Ib(t){return{buf:t,pos:0,len:t.length*8}}function Gp(t,e){if(t.pos+e>t.len)throw new RangeError("decode read past end of buffer")}function ur(t){Gp(t,1);const e=t.buf[t.pos>>>3]>>>(t.pos&7)&1;return t.pos++,e}function Hs(t,e){if(e===0)return 0;if(Gp(t,e),e<=32){if((t.pos&7)===0&&(e&7)===0){let r=0,s=0,o=t.pos>>>3;for(let a=0;a<e;a+=8)r|=t.buf[o++]<<s,s+=8;return t.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)ur(t)&&(i|=1<<r);return i>>>0}if(e<=Kl){let n=0,i=1;for(let r=0;r<e;r++)ur(t)&&(n+=i),i*=2;return n}return Lb(t,e)}function Lb(t,e){if(e===0)return 0n;if((t.pos&7)===0&&(e&7)===0){let s=0n,o=0n,a=t.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(t.buf[a++])<<o,o+=8n;return t.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)ur(t)&&(i+=r),r<<=1n;return i}function Db(t){let e=new Uint8Array(16),n=0;for(;ur(t);){const i=Hs(t,8);if(n===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[n++]=i}return Pb.decode(e.subarray(0,n))}function Ub(t){if(typeof t!="string")throw new TypeError("String value must be a string");let e=0;for(let n=0;n<t.length;n++){const i=t.charCodeAt(n);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=n+1<t.length?t.charCodeAt(n+1):0;r>=56320&&r<=57343?(n++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function js(t,e){if(!Number.isInteger(t))throw new TypeError(`${e} must be an integer`)}function Ea(t,e){if(!Array.isArray(t))throw new TypeError(`${e} value must be an Array`);return t}function Wp(t,e){if(t&&typeof t=="object")return t[e];throw new TypeError("Struct value must be an object")}function Xp(t,e){if(!Array.isArray(t))throw new TypeError("List value must be an Array");for(let n=0;n<t.length;n++)e(t[n])}function $p(t,e){if(t!=null){if(t instanceof Map){for(const[n,i]of t)e(n,i);return}if(typeof t=="object"){for(const n of Object.keys(t))e(n,t[n]);return}throw new TypeError("Map value must be a Map or object")}}const Ld=new WeakMap,Dd=new WeakMap;function qf(t){const e=Ld.get(t);if(e)return e;const n=Object.keys(t.variants).sort();if(n.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let o=0;o<n.length;o++)i.set(n[o],o);const r=n.length<=1?0:Math.ceil(Math.log2(n.length)),s={keys:n,index_by_tag:i,tag_bits:r};return Ld.set(t,s),s}function qp(t){if(!t||typeof t!="object")throw new TypeError("Union value must be an object with a $ tag");const e=t.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function Yp(t,e){return e.$!=="Struct"&&t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"value")?t.value:t}function Yf(t){const e=Dd.get(t);if(e)return e;const n=Object.keys(t);return Dd.set(t,n),n}function Kn(t){if(js(t,"size"),t<0)throw new RangeError("size must be >= 0")}function Ii(t,e){switch(t.$){case"UInt":case"Int":return Kn(t.size),t.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if(js(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const n=t.fields,i=Ea(e,"Tuple");let r=0;for(let s=0;s<n.length;s++)r+=Ii(n[s],i[s]);return r}case"Vector":{Kn(t.size);const n=Ea(e,"Vector");if(n.length!==t.size)throw new RangeError(`vector size mismatch: expected ${t.size}, got ${n.length}`);let i=0;for(let r=0;r<t.size;r++)i+=Ii(t.type,n[r]);return i}case"Struct":{let n=0;const i=Yf(t.fields);for(let r=0;r<i.length;r++){const s=i[r];n+=Ii(t.fields[s],Wp(e,s))}return n}case"List":{let n=1;return Xp(e,i=>{n+=1,n+=Ii(t.type,i)}),n}case"Map":{let n=1;return $p(e,(i,r)=>{n+=1,n+=Ii(t.key,i),n+=Ii(t.value,r)}),n}case"Union":{const n=qf(t),i=qp(e),r=t.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=Yp(e,r);return n.tag_bits+Ii(r,s)}case"String":return 1+Ub(e)*9;case"Hex":return Kn(t.size),t.size*8}}function Li(t,e,n){switch(e.$){case"UInt":{if(Kn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("UInt out of range")}if(typeof n=="bigint"){if(n<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(n>=i)throw new RangeError("UInt out of range");Yt(t,n,e.size);return}if(js(n,"UInt"),n<0)throw new RangeError("UInt must be >= 0");if(e.size>Kl)throw new RangeError("UInt too large for number; use bigint");if(n>=2**e.size)throw new RangeError("UInt out of range");Yt(t,n,e.size);return}case"Int":{if(Kn(e.size),e.size===0){if(n===0||n===0n)return;throw new RangeError("Int out of range")}if(typeof n=="bigint"){const o=BigInt(e.size),a=-(1n<<o-1n),c=(1n<<o-1n)-1n;if(n<a||n>c)throw new RangeError("Int out of range");let l=n;n<0n&&(l=(1n<<o)+n),Yt(t,l,e.size);return}if(js(n,"Int"),e.size>Kl)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(n<i||n>r)throw new RangeError("Int out of range");let s=n;n<0&&(s=2**e.size+n),Yt(t,s,e.size);return}case"Nat":{if(typeof n=="bigint"){if(n<0n)throw new RangeError("Nat must be >= 0");let i=n;for(;i>0n;)At(t,1),i-=1n;At(t,0);return}if(js(n,"Nat"),n<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<n;i++)At(t,1);At(t,0);return}case"Tuple":{const i=e.fields,r=Ea(n,"Tuple");for(let s=0;s<i.length;s++)Li(t,i[s],r[s]);return}case"Vector":{Kn(e.size);const i=Ea(n,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)Li(t,e.type,i[r]);return}case"Struct":{const i=Yf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];Li(t,e.fields[s],Wp(n,s))}return}case"List":{Xp(n,i=>{At(t,1),Li(t,e.type,i)}),At(t,0);return}case"Map":{$p(n,(i,r)=>{At(t,1),Li(t,e.key,i),Li(t,e.value,r)}),At(t,0);return}case"Union":{const i=qf(e),r=qp(n),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&Yt(t,s,i.tag_bits);const o=e.variants[r];Li(t,o,Yp(n,o));return}case"String":{Cb(t,n);return}case"Hex":{if(Kn(e.size),typeof n!="string"||n.length!==e.size*2||!kb.test(n))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)Yt(t,parseInt(n.slice(i*2,i*2+2),16),8);return}}}function Di(t,e){switch(e.$){case"UInt":return Kn(e.size),Hs(t,e.size);case"Int":{if(Kn(e.size),e.size===0)return 0;const n=Hs(t,e.size);if(typeof n=="bigint"){const r=1n<<BigInt(e.size-1);return n&r?n-(1n<<BigInt(e.size)):n}const i=2**(e.size-1);return n>=i?n-2**e.size:n}case"Nat":{let n=0,i=null;for(;ur(t);)i!==null?i+=1n:n===Number.MAX_SAFE_INTEGER?i=BigInt(n)+1n:n++;return i??n}case"Tuple":{const n=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)n[i]=Di(t,e.fields[i]);return n}case"Vector":{const n=new Array(e.size);for(let i=0;i<e.size;i++)n[i]=Di(t,e.type);return n}case"Struct":{const n={},i=Yf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];n[s]=Di(t,e.fields[s])}return n}case"List":{const n=[];for(;ur(t);)n.push(Di(t,e.type));return n}case"Map":{const n=new Map;for(;ur(t);){const i=Di(t,e.key),r=Di(t,e.value);n.set(i,r)}return n}case"Union":{const n=qf(e);let i=0;n.tag_bits>0&&(i=Hs(t,n.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=n.keys.length)throw new RangeError("Union tag index out of range");const s=n.keys[r],o=e.variants[s],a=Di(t,o);return o.$==="Struct"&&a&&typeof a=="object"?(a.$=s,a):{$:s,value:a}}case"String":return Db(t);case"Hex":{Kn(e.size);let n="";for(let i=0;i<e.size;i++)n+=Hs(t,8).toString(16).padStart(2,"0");return n}}}function jp(t,e){const n=Rb(Ii(t,e));return Li(n,t,e),n.buf}function Kp(t,e){return Di(Ib(e),t)}const Zp="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",Nb=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,kb=/^[0-9a-fA-F]*$/;function Jp(t){const e=Nb.exec(t);if(!e)return null;const n=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(Zp.indexOf(n[r]));return i<<16n|BigInt(parseInt(e[2],16))}function so(t){if(t<0n||t>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",n=t>>16n;for(let r=0;r<8;r++)e=Zp[Number(n&63n)]+e,n>>=6n;const i=(t&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function Fb(t){const e=Jp(t);return e===null?null:so(e)}function Ob(t){return t===null?{$:"none"}:{$:"some",tick:t.tick,hash:t.hash}}function Bb(t){return t.$==="none"?null:{tick:t.tick,hash:t.hash}}const As=53,Rs=64,Ud={$:"List",type:{$:"UInt",size:8}},Nd={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},Qp={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:As}}},post:{$:"Struct",fields:{room:{$:"UInt",size:Rs},time:{$:"UInt",size:As},name:{$:"String"},check:Nd,payload:Ud}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:Rs},index:{$:"UInt",size:32},server_time:{$:"UInt",size:As},client_time:{$:"UInt",size:As},name:{$:"String"},check:Nd,payload:Ud}},watch:{$:"Struct",fields:{room:{$:"UInt",size:Rs},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:Rs}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:Rs},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:As}}}}};function zb(t){const e=new Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n];return e}function Hb(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]&255;return e}function kd(t){const e=Jp(t);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(t)}`);return e}function Vb(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:kd(t.room),payload:zb(t.payload)};default:return{...t,room:kd(t.room)}}}function Gb(t){switch(t.$){case"get_time":case"info_time":return t;case"post":case"info_post":return{...t,room:so(t.room),payload:Hb(t.payload)};default:return{...t,room:so(t.room)}}}function qo(t){return jp(Qp,Vb(t))}function Wb(t){return Gb(Kp(Qp,t))}function Ya(t,e){return Math.floor(t*e/1e3)}function Xb(t,e){const n=t.server_time-e.tolerance;return t.client_time<=n?n:t.client_time}function ja(t,e){return Ya(Xb(t,e),e.tick_rate)}function $b(t){const e=JSON.stringify(t);let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0}function em(t,e,n){let i=n.on_tick(t);if(e){for(const r of e.remote)r.data!==void 0&&(i=n.on_post(r.data,i));for(const r of e.local)i=n.on_post(r.data,i)}return i}const qb=64,kc=4,Yb=5e3;function jb(t){return{base_state:t.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function Fc(t,e,n){switch(e.$){case"post":return Jb(t,e.post,n);case"local_post":return Qb(t,e.post);case"checkpoint":return ey(t,e,n)}}function Kb(t,e,n,i){if(t.base_tick===null||t.initial_tick===null||e<t.initial_tick)return n.initial;let r=t.base_tick,s=t.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const o=nm(t,r+1,e,!0,n);for(let a=r+1;a<=e;a++)s=em(s,o.get(a),n);return s}function Zb(t){return t.checks.length===0?null:t.checks[t.checks.length-1]}function Jb(t,e,n){if(e.index<t.next_index||t.posts.has(e.index))return t;const i=new Map(t.posts);i.set(e.index,e);let r=t.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=t.next_index,o=t.frontier_ms;for(;i.has(s);){const f=i.get(s);o=Math.max(o,f.server_time-n.tolerance),s+=1}let a=t.desync;if(a===null&&e.check!==null){const f=t.checks.find(u=>u.tick===e.check.tick);f&&f.hash!==e.check.hash&&(a={tick:f.tick,ours:f.hash,theirs:e.check.hash})}let c=t.initial_tick,l=t.base_tick;return e.index===0&&c===null&&(c=ja(e,n),l=c-1),tm({...t,posts:i,locals:r,next_index:s,max_index:Math.max(t.max_index,e.index),frontier_ms:o,initial_tick:c,base_tick:l,desync:a},n)}function Qb(t,e){const n=new Map(t.locals);return n.set(e.name,e),{...t,locals:n}}function ey(t,e,n){if(e.latest_index>=t.next_index)return t;const i=Math.max(t.frontier_ms,e.server_time-n.tolerance);return i===t.frontier_ms?t:tm({...t,frontier_ms:i},n)}function tm(t,e){if(t.base_tick===null||t.initial_tick===null)return Oc(t);const n=Ya(t.frontier_ms,e.tick_rate)-1;if(n<=t.base_tick)return Oc(t);const i=nm(t,t.base_tick+1,n,!1,e),r=e.check_stride??qb,s=n-r*kc;let o=t.base_state,a=t.checks;for(let l=t.base_tick+1;l<=n;l++)o=em(o,i.get(l),e),l%r===0&&l>s&&(a=[...a,{tick:l,hash:$b(o)}],a.length>kc&&(a=a.slice(a.length-kc)));const c=new Map;for(const[l,f]of t.posts)Math.max(ja(f,e),t.initial_tick)>n&&c.set(l,f);return Oc({...t,base_state:o,base_tick:n,posts:c,checks:a})}function Oc(t){let e=null;for(const[i,r]of t.locals)r.client_time<t.frontier_ms-Yb&&(e??(e=[])).push(i);if(e===null)return t;const n=new Map(t.locals);for(const i of e)n.delete(i);return{...t,locals:n}}function nm(t,e,n,i,r){const s=t.initial_tick,o=new Map,a=c=>{let l=o.get(c);return l||(l={remote:[],local:[]},o.set(c,l)),l};for(const c of t.posts.values()){const l=Math.max(ja(c,r),s);l>=e&&l<=n&&a(l).remote.push(c)}for(const c of o.values())c.remote.sort((l,f)=>l.index-f.index);if(i){const c=(t.base_tick??s-1)+1;for(const l of t.locals.values()){const f=Math.max(Ya(l.client_time,r.tick_rate),c);f>=e&&f<=n&&a(f).local.push(l)}}return o}function Ta(t){const e=new Uint8Array(t);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<t;i++)e[i]=Math.floor(Math.random()*256);return e}function im(){const t="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=Ta(8);let n="";for(let i=0;i<8;i++)n+=t[e[i]%64];return n}function ty(){const t=Ta(8);let e=0n;for(let n=0;n<8;n++)e=e<<8n|BigInt(t[n]);return so(e)}function ny(t){return rm(Hf.getPublicKey(gs(t.key),!1))}function rm(t){return"0x"+$i(Vp(t.subarray(1)).subarray(12))}function iy(t){return so(BigInt("0x"+t.slice(-16)))}function sm(t){const e=new TextEncoder().encode(t),n=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(n.length+e.length);return i.set(n,0),i.set(e,n.length),Vp(i)}function ry(t,e){const n=gs(t.key),i=Hf.sign(sm(e),n,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],$i(r)}function sy(t,e){try{const n=gs(t);if(n.length!==65)return null;const i=n[64]>=27?n[64]-27:n[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(n.subarray(0,64),1);const s=Hf.Signature.fromBytes(r,"recovered");return rm(s.recoverPublicKey(sm(e)).toBytes(!1))}catch{return null}}const Fd=16384;function om(t){return $i(vp(gs(t)).subarray(0,16))}function Od(t,e){const n=new Array(e+1);n[0]=t.toLowerCase();for(let i=1;i<=e;i++)n[i]=om(n[i-1]);return{list:n,next:e-1}}function oy(t){return t.list[t.list.length-1]}function ay(t){return t.next<0?null:[t.list[t.next],{list:t.list,next:t.next-1}]}function cy(t,e){return om(e)===t}const ly={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function fy(t){return{$:"Struct",fields:{auth:ly,body:t}}}function am(t,e,n){return`vibinet/join v1
room: ${t}
head: ${e}
time: ${n}`}function uy(){return{users:{}}}function dy(t,e,n){switch(n.$){case"Anon":return[e,null];case"Join":{const i=sy(n.sign,am(t,n.head,n.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&n.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:n.head,time:n.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(cy(e.users[i].head,n.link)){const r={head:n.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function hy(t,e){return{initial:{auth:uy(),game:e.initial},on_tick:n=>({auth:n.auth,game:e.on_tick(n.game)}),on_post:(n,i)=>{const[r,s]=dy(t,i.auth,n.auth),o={$user:s,$nick:s===null?null:iy(s)},a={...n.body,...o};return{auth:r,game:e.on_post(a,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const py="wss://net.studiovibi.com";function my(t){let e=t;try{const i=new URL(t);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=t}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function Bc(){return Math.floor(performance.now())}function _y(t){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},n=new Map,i=new Set,r=new Map;let s=!1;const o=[];let a=null,c=null,l=0,f=!1,u=null;const m=[],_=my(t??py);function g(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(Bc()+e.clock_offset)}function b(){a!==null&&(clearInterval(a),a=null)}function h(){c!==null&&(clearTimeout(c),c=null)}function d(){const D=Math.min(8e3,500*Math.pow(2,l)),k=Math.floor(Math.random()*250);return D+k}function R(){if(!(!u||u.readyState!==WebSocket.OPEN))for(;m.length>0;){if(!u||u.readyState!==WebSocket.OPEN)return;const v=m[0];try{u.send(v),m.shift()}catch{x();return}}}function C(){!u||u.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=Bc(),u.send(qo({$:"get_time",nonce:e.request_nonce})))}function p(v){return qo({$:"watch",room:v,from:r.get(v)??0})}function w(v){if(!u||u.readyState!==WebSocket.OPEN)return!1;try{return u.send(v),!0}catch{return!1}}function M(v){w(v)||x()}function E(v){m.push(v),x()}function S(v,A,D){const k=n.get(v);if(k){if(k.packer!==A)throw new Error(`Packed schema already registered for room: ${v}`);D&&(k.handler=D);return}n.set(v,{handler:D,packer:A})}function y(){if(f||c!==null)return;const v=d();c=setTimeout(()=>{c=null,l+=1,x()},v)}function x(){if(f||u&&(u.readyState===WebSocket.OPEN||u.readyState===WebSocket.CONNECTING))return;h();const v=new WebSocket(_);u=v,v.binaryType="arraybuffer",v.addEventListener("open",()=>{if(u===v){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,C(),b();for(const A of i.values())v.send(p(A));R(),a=setInterval(C,2e3)}}),v.addEventListener("message",A=>{const D=A.data instanceof ArrayBuffer?new Uint8Array(A.data):new Uint8Array(A.data),k=Wb(D);switch(k.$){case"info_time":{if(k.nonce!==e.request_nonce)break;const L=Bc(),N=L-e.request_sent_at;if(e.last_ping=N,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*N:N,N<e.lowest_ping){const re=Math.floor((e.request_sent_at+L)/2);e.clock_offset=k.time-re,e.lowest_ping=N}if(!s){s=!0;for(const re of o)re();o.length=0}break}case"info_post":{const L=r.get(k.room)??0;k.index>=L&&r.set(k.room,k.index+1);const N=n.get(k.room);if(N&&N.handler){let re;try{re=Kp(N.packer,k.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${k.room} at index ${k.index}; skipped.`)}N.handler({$:"post",post:{index:k.index,server_time:k.server_time,client_time:k.client_time,name:k.name,check:Bb(k.check),data:re}})}break}case"checkpoint":{const L=n.get(k.room);L&&L.handler&&L.handler({$:"checkpoint",latest_index:k.latest_index,server_time:k.server_time});break}}}),v.addEventListener("close",A=>{u===v&&(b(),u=null,!f&&(console.warn(`[WS] Disconnected (code=${A.code}); reconnecting...`),y()))}),v.addEventListener("error",()=>{})}return x(),{on_sync:v=>{if(s){v();return}o.push(v)},watch:(v,A,D)=>{S(v,A,D),i.add(v),M(p(v))},post:(v,A,D,k)=>{const L=im(),N=qo({$:"post",room:v,time:g(),name:L,check:Ob(k??null),payload:jp(D,A)});return m.length>0&&R(),w(N)||E(N),L},server_time:g,ping:()=>e.avg_ping,close:()=>{if(f=!0,h(),b(),u&&u.readyState===WebSocket.OPEN)for(const v of i.values())try{u.send(qo({$:"unwatch",room:v}))}catch{break}u&&u.close(),u=null},debug_dump:()=>({ws_url:_,ws_ready_state:u?u.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:m.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(n.keys()),sync_listener_count:o.length,time_sync:{...e}})}}const gy=4,za=class za{constructor(e){j(this,"room");j(this,"packer");j(this,"tick_rate");j(this,"tolerance");j(this,"smooth");j(this,"cfg");j(this,"engine");j(this,"client_api");j(this,"user");j(this,"memos");j(this,"unwrap");j(this,"auth_on");j(this,"chain");j(this,"join_ms");j(this,"on_desync_cb");j(this,"desync_fired");const n=Fb(e.room);if(n===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=n,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=hy(n,i),this.packer=fy(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Od($i(Ta(16)),Fd))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=jb(this.cfg),this.client_api=e.client??_y(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const n=this.auth_on?{auth:this.auth_next(),body:e}:e,i=Zb(this.engine),r=this.client_api.post(this.room,n,this.packer,i),s=this.server_time();this.engine=Fc(this.engine,{$:"local_post",post:{name:r,client_time:s,data:n}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),n=1e3/this.tick_rate,i=Math.ceil(this.tolerance/n),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/n):0,o=Math.max(i,s+1),a=this.finalized_tick()??0,c=Math.max(a,e-o,0),l=this.compute_state_at(c),f=this.compute_state_at(e);return this.smooth(l,f)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let n;for(const r of this.memos)r.tick<=e&&(!n||r.tick>n.tick)&&(n=r);const i=Kb(this.engine,e,this.cfg,n);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return Ya(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var n,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:ny(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(n=this.client_api).debug_dump)==null?void 0:i.call(n))??null}}static name_gen(){return im()}static nick_gen(){return ty()}on_event(e){if(e.$==="post"){let n=ja(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(n=Math.min(n,this.time_to_tick(r.client_time)))}this.engine=Fc(this.engine,e,this.cfg),this.invalidate(n),this.report_desync()}else this.engine=Fc(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(n=>n.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=ay(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Od($i(Ta(16)),Fd));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const n=oy(this.chain);return{$:"Join",sign:ry(this.user,am(this.room,n,e)),head:n,time:e}}remember(e,n){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:n}),this.memos.length>gy&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};j(za,"game",za);let Zl=za;const ua=8,vy=Math.PI*2/ua,xy=["N","NW","W","SW","S","SE","E","NE"];class by{constructor(e){j(this,"camera");j(this,"step",0);j(this,"yaw",0);j(this,"distance",27);j(this,"targetDistance",27);j(this,"pitch",yu.degToRad(48));j(this,"focus",new J);this.camera=new Rn(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=yu.clamp(this.targetDistance*e,12,60)}get facingName(){return xy[(this.step%ua+ua)%ua]}basis(){const e=Math.sin(this.yaw),n=Math.cos(this.yaw);return{fx:-e,fz:-n,rx:n,rz:-e}}update(e,n){const i=1-Math.exp(-e*10);this.yaw+=(this.step*vy-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(n,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const Dt={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let Bd=!1;function yy(){if(Bd)return;Bd=!0;const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("width","0"),t.setAttribute("height","0"),t.style.position="absolute",t.innerHTML=`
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
    <stop offset="0" stop-color="${Dt.woodLight}"/>
    <stop offset=".6" stop-color="${Dt.wood}"/>
    <stop offset="1" stop-color="${Dt.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${Dt.parchment}"/>
    <stop offset="1" stop-color="${Dt.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(t)}const zd=[["N",0],["E",90],["S",180],["W",270]],Hd=42;class My{constructor(e){j(this,"rose");j(this,"letters",[]);j(this,"lastDeg",NaN);yy();const n=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${Dt.parchmentDark}" stroke="${Dt.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${Dt.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${Dt.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${Dt.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${n}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${Dt.red}" stroke="${Dt.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${Dt.bone}" stroke="${Dt.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${Dt.woodLight}" stroke="${Dt.ink}" stroke-width="2"/>
</g></svg>
${zd.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const n=e*180/Math.PI;Math.abs(n-this.lastDeg)<.05||(this.lastDeg=n,this.rose.style.transform=`rotate(${n.toFixed(2)}deg)`,zd.forEach(([,i],r)=>{const s=(i+n)*Math.PI/180,o=Math.sin(s)*Hd,a=-Math.cos(s)*Hd;this.letters[r].style.transform=`translate(-50%, -50%) translate(${o.toFixed(2)}cqw, ${a.toFixed(2)}cqw)`}))}}const Yo=480,Vd=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],Vs=8,Jl=[.28,.37,.76],Sy=[.07,.085,.16],zc=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,Jl],[.94,Jl],[1,[.86,.74,.78]]],wy=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],Ey=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function Hc(t,e){for(let n=1;n<t.length;n++){const[i,r]=t[n];if(e<=i){const[s,o]=t[n-1],a=(e-s)/(i-s||1),c=a*a*(3-2*a);return typeof o=="number"?o+(r-o)*c:o.map((l,f)=>l+(r[f]-l)*c)}}return t[t.length-1][1]}class Ty{constructor(e=.08){j(this,"time");j(this,"moonOverride",null);this.time=e*Yo}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/Yo-(this.fraction<.1?1:0))%Vs+Vs)%Vs}get moonLight(){return(1+Math.cos(this.moon/Vs*Math.PI*2))/2}get day(){return Math.floor(this.time/Yo)+1}get fraction(){return this.time/Yo%1}get phase(){const e=this.fraction;return Vd.find(n=>e>=n.from&&e<n.to)??Vd[0]}update(e){this.time+=e}apply(e,n,i,r){const s=this.fraction,o=this.moonLight,a=Sy.map((_,g)=>_+(Jl[g]-_)*o);zc[5][1]=zc[6][1]=a;const[c,l,f]=Hc(zc,s);e.setRGB(c,l,f),n.value=Hc(wy,s),i.setRGB(.1*c,.08*l,.06*f+.02);const u=Hc(Ey,s),m=Math.min(1,Math.max(0,(u-.25)/.35));r.value=Math.min(1,u+.3*(1-o)*m)}}`${Array.from({length:8},(t,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${Dt.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${Dt.ink}`;function Ay(t,e){const n=(t/Vs+.5)%1,i=Math.cos(n*Math.PI*2),r=-1,s=[];for(let o=0;o<=24;o++){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}for(let o=24;o>=0;o--){const a=-Math.PI/2+o/24*Math.PI;s.push(`${(r*i*e*Math.cos(a)).toFixed(2)} ${(e*Math.sin(a)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${Ay(0,11)}${Dt.ink}`;class Ry{constructor(e){j(this,"down",new Set);j(this,"pressed",new Set);j(this,"wheel",0);j(this,"mouseX",-1);j(this,"mouseY",-1);j(this,"pageX",-1);j(this,"pageY",-1);j(this,"clicked",!1);j(this,"rightClicked",!1);addEventListener("keydown",n=>{this.down.has(n.code)||this.pressed.add(n.code),this.down.add(n.code)}),addEventListener("keyup",n=>this.down.delete(n.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),addEventListener("mousemove",n=>{this.pageX=n.clientX,this.pageY=n.clientY}),e.addEventListener("mousemove",n=>{this.mouseX=n.clientX,this.mouseY=n.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",n=>{n.button===0&&(this.clicked=!0),n.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",n=>n.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function jf(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function di(t,e,n){let i=t*374761393+e*668265263+n*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const Gd=t=>t*t*(3-2*t);function Cy(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=Gd(t-i),o=Gd(e-r),a=di(i,r,n),c=di(i+1,r,n),l=di(i,r+1,n),f=di(i+1,r+1,n);return a+(c-a)*s+(l-a)*o+(a-c-l+f)*s*o}function Vc(t,e,n,i=4){let r=0,s=1,o=0,a=1;for(let c=0;c<i;c++)r+=Cy(t*a,e*a,n+c*101)*s,o+=s,s*=.5,a*=2;return r/o}function Nr(t,e,n,i,r,s,o=0){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,o,0,Math.PI*2),t.fill()}function Zr(t,e,n,i,r,s,o,a){t.save(),t.translate(e,n),t.rotate(s),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(r,-i*.5,0,-i),t.quadraticCurveTo(-r,-i*.5,0,0),t.fill(),a&&(t.strokeStyle=a,t.lineWidth=1,t.beginPath(),t.moveTo(0,-i*.1),t.lineTo(0,-i*.8),t.stroke()),t.restore()}function Gc(t,e,n,i,r,s,o,a){const c=(e+i)/2+s,l=(n+r)/2;t.strokeStyle=a,t.lineWidth=o,t.lineCap="round",t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(c,l,i,r),t.stroke()}function Wd(t,e,n,i,r,s){const o=(t+n)/2+r,a=(e+i)/2,c=1-s;return[c*c*t+2*c*s*o+s*s*n,c*c*e+2*c*s*a+s*s*i]}function Xd(t,e,n,i=!1){const r=jf(11),s=e/2,o=n-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;Zr(t,s+l*12,o,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const a=7;for(let c=0;c<2;c++)for(let l=0;l<a;l++){if(l%2!==c)continue;const f=l/(a-1),u=-.75+f*1.5+(r()-.5)*.15,m=(82+r()*22-Math.abs(u)*12)*(i?.32:1),_=s+(f-.5)*14,g=o-6,b=s+Math.sin(u)*m,h=o-Math.cos(u)*m,d=(r()-.5)*18,R=c===0?"#6b4a2e":"#8a6238";if(Gc(t,_,g,b,h,d,c===0?7:6.5,R),i){t.fillStyle="#c9a26a",t.beginPath(),t.ellipse(b,h,3.2,2.2,u,0,Math.PI*2),t.fill(),r(),r(),r(),r();continue}const[C,p]=Wd(_,g,b,h,d,.55+r()*.15),w=u+(r()<.5?-.6:.6),M=16+r()*12;Gc(t,C,p,C+Math.sin(w)*M,p-Math.cos(w)*M,0,4.5,R),Gc(t,...Wd(_,g,b,h,d,.82),b,h,0,4,"#b48a58"),r()<.6&&Zr(t,b,h+5,15,6,u+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;Zr(t,s+l*10,o+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function $d(t,e,n,i=!1){const r=jf(5),s=e/2,o=n-4,a=n*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[u,m,_]of l)for(let g=0;g<16;g++){const b=r()*Math.PI,h=.55+r()*.45,d=s-Math.cos(b)*c*h*_-(_<.7?8:0),R=o-16-Math.sin(b)*a*.6*h*_-(_<.7?14:0);Nr(t,d,R,20*_+7,17*_+6,u);for(let C=0;C<3;C++)Zr(t,d+(r()-.5)*18,R+(r()-.5)*10,14,6,(r()-.5)*2.4,u,m)}for(let u=0;u<13;u++){const m=.15+u/12*(Math.PI-.3),_=s-Math.cos(m)*c*.95,g=o-16-Math.sin(m)*a*.58;Zr(t,_,g,20,8,-Math.cos(m)*1.2+(r()-.5)*.5,u%3?"#3a6a2c":"#4f8a38","#24461f")}for(let u=0;u<7;u++)Zr(t,s-26+r()*30,o-a*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[u,m]of[[-30,-40],[18,-66],[4,-30]])Nr(t,s+u,o+m,3.6,3.6,"#6d8a3a"),Nr(t,s+u-.8,o+m-.8,2.4,2.4,"#94b052");return}const f=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[u,m]of f)for(const[_,g]of[[0,0],[7,3],[2,8]]){const b=s+u+_,h=o+m+g;Nr(t,b,h,5.5,5.5,"#8e1f35"),Nr(t,b-.8,h-.8,4.2,4.2,"#c23552"),Nr(t,b-2,h-2.2,1.5,1.3,"#f3a0ae")}}const Ka=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],qd="christmas_tree",Wc=t=>t?`${qd}_${t}`:qd,Xc=t=>t?`pine_xmas_${t}`:"pine",cm=Array.from({length:1<<Ka.length},(t,e)=>e),Aa=4,Ra=8,Py=["plain","dots","stripes"],lm={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},Za=Object.keys(lm),Yd=(t,e)=>`wrap_${t}_${e}`,jd=(t,e)=>`gift_${t}_${e}`,Kf=["plain","cross","slime","star"],Iy=Za,Ly=t=>lm[t],Jr=(t,e)=>`banner_${t}_${e}`,tt=40,dn=[{id:"twig",name:"Twig",icon:"item_twig",stack:tt},{id:"berries",name:"Berries",icon:"item_berries",stack:tt},{id:"stone",name:"Stone",icon:"item_stone",stack:tt},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:tt},{id:"reed",name:"Reed",icon:"item_reed",stack:tt},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:tt},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:tt},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:tt},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:tt},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:tt},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:tt},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:tt},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:tt},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:tt},{id:"plank",name:"Plank",icon:"item_plank",stack:tt},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:tt},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:tt},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:tt},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:tt},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:tt},{id:"leather",name:"Leather",icon:"item_leather",stack:tt},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:tt},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:tt},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[t,e,n,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,o]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,f)=>dn.push({id:`${t}_${r}${l}`,name:c[f],icon:f===3?`item_${t}_${r}_m`:`item_${t}_${r}`,stack:1,acts:o,tier:n,speed:i-.05*f,master:f===3||void 0}))}for(const[t,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])dn.push({id:t,name:e,icon:t,stack:tt,places:t});dn.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const t of Kf)for(const e of Za)dn.push({id:Jr(t,e),name:"Banner",icon:Jr(t,e),stack:tt,places:Jr(t,e)});dn.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:tt,floor:1});dn.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:tt,floor:2});dn.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:tt,roof:1});dn.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:tt,roof:2});for(const[t,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])dn.push({id:t,name:e,icon:t==="christmas_tree"?"christmas_tree":t,stack:tt,places:t});for(const t of Ka)dn.push({id:t.item,name:t.name,icon:"item_"+t.item,stack:tt});dn.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:tt,places:"gift_box"});for(const t of Py)for(const e of Za)dn.push({id:Yd(t,e),name:"Wrapping paper",icon:"item_"+Yd(t,e),stack:tt}),dn.push({id:jd(t,e),name:"Present",icon:jd(t,e),stack:1});const fm=Object.fromEntries(dn.map(t=>[t.id,t])),Gn=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const t of Kf)for(const e of Za)Gn.push({id:Jr(t,e),name:"Banner",sprite:Jr(t,e),width:1.1,radius:.15,shadow:.2});Gn.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const t of cm)Gn.push({id:Wc(t),name:"Christmas tree",sprite:Wc(t),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:t&Ra?4.5:t&Aa?3.5:void 0,holds:Ka.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Ra|Aa)?`${Wc(t)}_glow`:void 0,decor:{kind:"tree",mask:t}});const Dy=Gn.find(t=>t.id==="pine");for(const t of cm.slice(1))Gn.push({...Dy,id:Xc(t),sprite:Xc(t),light:t&Ra?4.5:t&Aa?3.5:void 0,holds:Ka.filter((e,n)=>t&1<<n).map(e=>e.item),glow:t&(Ra|Aa)?`${Xc(t)}_glow`:void 0,decor:{kind:"pine",mask:t}});Gn.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});Gn.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});Gn.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const t of Object.values(fm))Gn.push({id:Ny(t.id),name:t.name,sprite:t.icon,width:.55,radius:0,shadow:.22,drop:t.id});for(const t of Object.values(fm))t.bag&&t.iconFull&&Gn.push({id:Uy(t.id),name:t.name,sprite:t.iconFull,width:.75,radius:0,shadow:.3,bagFull:t.id});function Uy(t){return`full_${t}`}function Ny(t){return`drop_${t}`}const Ql=Object.fromEntries(Gn.map(t=>[t.id,t]));var Nt=(t=>(t[t.Water=0]="Water",t[t.Sand=1]="Sand",t[t.Grass=2]="Grass",t[t.Forest=3]="Forest",t[t.Rocky=4]="Rocky",t[t.MineFloor=5]="MineFloor",t[t.MineRock=6]="MineRock",t))(Nt||{}),vn=(t=>(t[t.None=0]="None",t[t.Wood=1]="Wood",t[t.Cobble=2]="Cobble",t))(vn||{});function ky(t,e,n,i){const r=n-(t+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class Fy{constructor(e,n){j(this,"ground");j(this,"objects");j(this,"floor");j(this,"roof");j(this,"mineFloor");this.size=e,this.seed=n,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,n){return e>=0&&n>=0&&e<this.size&&n<this.size}groundAt(e,n){return this.inBounds(e,n)?this.ground[n*this.size+e]:0}walkable(e,n){if(!this.inBounds(e,n))return!1;const i=this.ground[n*this.size+e];return i!==0&&i!==6}objectAt(e,n){return this.inBounds(e,n)?this.objects[n*this.size+e]:null}place(e,n,i,r=Math.random){const s=Ql[e];if(!s)throw new Error(`unknown object: ${e}`);const o=s.radius>0?.2:.35,a={def:s,tx:n,tz:i,x:n+.5+(r()-.5)*o,z:i+.5+(r()-.5)*o,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+n]=a,a}replace(e,n){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(n===null)return this.objects[i]=null,null;const r=Ql[n];if(!r)throw new Error(`unknown object: ${n}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,n,i,r){if(i<=0)return null;const s=2,o=Math.floor(e),a=Math.floor(n);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const f=this.objectAt(o+l,a+c);if(!f||f===r||!f.def.spacing)continue;const u=Math.max(i,f.def.spacing);if((f.x-e)**2+(f.z-n)**2<u*u)return f}return null}nearestTile(e,n,i,r){const s=Math.floor(e),o=Math.floor(n);let a=null,c=1/0;for(let l=-i;l<=i;l++)for(let f=-i;f<=i;f++){const u=s+f,m=o+l,_=(u+.5-e)**2+(m+.5-n)**2;_<c&&r(u,m)&&(c=_,a=[u,m])}return a}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function Oy(t,e){const n=new Fy(t,e),i=jf(e),r=t/2;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-r,c=s-r,l=Math.hypot(a,c)/r,f=Vc(o/28,s/28,e)-Math.max(0,l-.72)*2.2,u=Vc(o/22,s/22,e+77),m=Vc(o/18,s/18,e+155)+l*.35;let _;f<.3?_=0:f<.34?_=1:m>.78&&l>.18?_=4:u>.55&&l>.1?_=3:_=2,l<.05&&(_=2),n.ground[s*t+o]=_}for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=n.ground[s*t+o],c=Math.hypot(o-r,s-r)/r;if(c<.03)continue;const l=di(o,s,e+999);let f=null;switch(a){case 2:l<.02?f="tree":l<.04?f="twig_bush":l<.05?f="berry_bush":l<.06?f="stones":l<.11?f="grass":l<.14&&(f="flowers");break;case 3:l<.16?f="tree":l<.26?f="pine":l<.3?f="twig_bush":l<.32?f="berry_bush":l<.36&&(f="grass");break;case 4:l<.008?f="crag":l<.07?f="boulder":l<.1?f="stones":l<.125&&(f=By(c));break;case 1:l<.05?f="reeds":l<.07&&(f="stones");break}if(!f)continue;const u=Ql[f].spacing??0;u>0&&n.crowded(o+.5,s+.5,u)||n.place(f,o,s,i)}return zy(n),n}function By(t){return t<.4?"vein_copper":t<.6?"vein_iron":t<.75?"vein_gold":"vein_crystal"}function zy(t,e){const n=t.size/2;let i=null,r=1/0;for(let s=2;s<t.size-2;s++)for(let o=2;o<t.size-2;o++){let a;if(t.groundAt(o,s)!==4||(a=Math.hypot(o-n,s-n),a<18)||a>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let f=-2;f<=2;f++){const u=t.objectAt(o+f,s+l);(!t.walkable(o+f,s+l)||u&&(u.def.drop||u.def.station||u.def.chest||u.def.burns||u.kit||u.contents))&&(c=!1)}c&&([i,r]=[[o,s],a])}return i?Hy(t,"mine_entrance",i[0],i[1]):null}function Hy(t,e,n,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)t.inBounds(n+s,i+r)&&(t.objects[(i+r)*t.size+n+s]=null);return t.place(e,n,i,()=>.5)}const En=128;function ef(t,e,n=En){const i=n/En;if(t.save(),t.scale(i,i),t.beginPath(),t.rect(0,0,En,En),t.clip(),e===vn.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const o=s*43;t.fillStyle=r[s],t.fillRect(0,o,En,43),t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,o+3,En,6),t.strokeStyle="rgba(70,45,25,0.35)",t.lineWidth=1.5;for(const c of[14,26,34])t.beginPath(),t.moveTo(0,o+c),t.bezierCurveTo(40,o+c-3,80,o+c+3,En,o+c),t.stroke();t.fillStyle="#4a3220",t.fillRect(0,o,En,3);const a=[40,96,12][s];t.fillRect(a,o,3,43),t.fillStyle="#3a281a";for(const c of[a-7,a+9])t.beginPath(),t.arc(c,o+12,2.2,0,Math.PI*2),t.arc(c,o+32,2.2,0,Math.PI*2),t.fill()}}else{t.fillStyle="#6b6459",t.fillRect(0,0,En,En);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,o,a,c,l]of r)t.fillStyle="#4f4941",t.beginPath(),t.ellipse(s,o+2,a,c,0,0,Math.PI*2),t.fill(),t.fillStyle=l,t.beginPath(),t.ellipse(s,o,a-2,c-2,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,250,235,0.18)",t.beginPath(),t.ellipse(s-a*.25,o-c*.3,a*.45,c*.35,0,0,Math.PI*2),t.fill();t.fillStyle="rgba(28, 24, 20, 0.16)",t.fillRect(0,0,En,En)}t.restore()}const Or="#2b2118",da=5,Gs={axe:"#c4473a",pickaxe:"#3f7fc4"};function ge(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function ce(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function ae(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function dt(t,e,n,i,r,s,o,a){const c=e-i/2,l=e+i/2,f=n-r;ce(t,[c,n,c+i*.06,n-r*.55,c+i*.3,f,l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n],s),ce(t,[c+i*.3,f,l-i*.25,f+r*.05,e+i*.05,n-r*.5,c+i*.18,n-r*.55],o),ce(t,[l-i*.25,f+r*.05,l,n-r*.45,l-i*.04,n,e+i*.1,n,e+i*.05,n-r*.5],a)}function Ks(t,e,n,i){for(const[r,s]of e)ce(t,[r,s-9,r+7,s,r,s+8,r-7,s],n),ce(t,[r,s-9,r+7,s,r,s-1],i)}const Cs={peak:[92,52],foot:[112,228]};function Kd(t,e,n,i){const r=e/2,s=n-2,o=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];ce(t,o,"#7d766b"),ce(t,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),ce(t,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),ae(t,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),ae(t,[r+18,s-140,r+30,s-112],"#4b463f",3),ae(t,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const a of[-72,-58,64,76])ce(t,[r+a-5,s,r+a,s-14,r+a+5,s],"#7d8f3e");if(dt(t,Cs.peak[0],Cs.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[a,c]=Cs.foot,l=68,f=46;t.save(),t.translate(a,c),t.scale(1.1,1.12),t.translate(-a,-c),dt(t,a,c,l,f,"#2a2420","#2a2420","#2a2420"),t.restore(),dt(t,a,c,l,f,"#9a9386","#b8b1a4","#787166")}else dt(t,Cs.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),dt(t,Cs.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function Zd(t,e){t.save(),t.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),t.restore()}function Ps(t,e,n,i,r){const s=(o,a)=>{t.fillStyle=a,t.beginPath(),t.moveTo(e-i*o,n),t.bezierCurveTo(e-i*o*1.1,n-r*o*.5,e-i*o*.2,n-r*o*.6,e,n-r*o),t.bezierCurveTo(e+i*o*.3,n-r*o*.55,e+i*o*1.1,n-r*o*.45,e+i*o,n),t.quadraticCurveTo(e,n+r*.12*o,e-i*o,n),t.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function $c(t,e,n,i){const r=e/2,s=n-18;ge(t,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,f]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])dt(t,r+l,s+f,24,16,"#8d867a","#aea79a","#6e685f");const o=i?"#7f5a38":"#3b302a",a=i?"#c79a62":"#5a4a40";ae(t,[r-34,s+2,r+22,s-18],o,12),ae(t,[r+34,s+2,r-22,s-18],o,12),ge(t,r-34,s+2,6,6,a),ge(t,r+34,s+2,6,6,a);const c=i?"#f08a2e":"#d9772f";for(const[l,f]of[[-10,-4],[6,-8],[14,0],[-2,2]])ge(t,r+l,s+f,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,f]of[[-6,-2],[8,-4]])ge(t,r+l,s+f,2.5,1.5,"#ffe08a");for(const[l,f]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])dt(t,r+l,s+f,26,17,"#8d867a","#aea79a","#6e685f")}function Vy(t,e,n){const i=e/2,r=n-2;ce(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),ce(t,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),ce(t,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),ce(t,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),ae(t,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),ae(t,[i+70,r-160,i+84,r-126],"#4b463f",3),ae(t,[i+12,r-160,i+26,r-140],"#5b554d",3),t.fillStyle="#16110e",t.beginPath(),t.moveTo(i-46,r),t.lineTo(i-46,r-58),t.quadraticCurveTo(i-44,r-104,i,r-106),t.quadraticCurveTo(i+44,r-104,i+46,r-58),t.lineTo(i+46,r),t.closePath(),t.fill(),ge(t,i,r-4,34,8,"#2a211b");const s="#8a6440",o="#b48756";ce(t,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),ce(t,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),ae(t,[i-47,r-4,i-47,r-76],o,2),ae(t,[i+43,r-4,i+43,r-76],o,2),ce(t,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),ae(t,[i-54,r-86,i+54,r-89],o,2),dt(t,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),dt(t,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const a of[-112,-96,96,114])ce(t,[i+a-5,r,i+a,r-14,i+a+5,r],"#7d8f3e")}function um(t,e,n){const i=n-2;ce(t,[4,i,8,i-n*.5,22,i-n*.82,46,n*.04,78,2,100,n*.14,114,i-n*.55,e-2,i],"#4b453e"),ce(t,[8,i-n*.5,22,i-n*.82,46,n*.04,54,i-n*.45,40,i-20,14,i-10],"#625b52"),ce(t,[78,2,100,n*.14,114,i-n*.55,e-2,i,86,i,80,i-n*.5],"#383430"),ae(t,[44,n*.3,54,n*.46,48,n*.6],"#3a352f",3),ae(t,[88,n*.22,96,n*.4],"#2e2a26",3),dt(t,e*.26,i,e*.44,n*.3,"#5a534a","#726a5f","#423d36"),dt(t,e*.74,i,e*.42,n*.26,"#544d45","#6c645a","#3e3933")}function qc(t,e){return(n,i,r)=>{um(n,i,r),Ks(n,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],t,e)}}const Gi="#9a6f43",Qr="#c49562",Bi="#6e4b2c";function Jd(t,e,n){const i=n-4;for(const r of[i-46,i-22])ce(t,[4,r,e-4,r-2,e-4,r+9,4,r+11],Gi),ae(t,[8,r+3,e-8,r+1],Qr,2);for(const r of[14,e-14])ce(t,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],Bi),ae(t,[r-3,i-2,r-3,18],Gi,3)}function Qd(t,e,n,i){const r=n-4;for(const s of[8,e-8])ce(t,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],Bi),ae(t,[s-3,r-2,s-3,12],Gi,3);if(i)ce(t,[16,r-6,30,r-2,30,24,16,20],Gi),ae(t,[20,r-8,20,24],Qr,2);else{ce(t,[16,r-6,e-16,r-6,e-16,22,16,22],Gi);for(let s=30;s<e-18;s+=16)ae(t,[s,r-8,s,24],Bi,2);ae(t,[18,26,e-18,r-10],Bi,5),ae(t,[18,30,e-18,30],Qr,2),ge(t,e-24,n*.55,3,3,"#3a2a1c")}}function Gy(t,e,n){const i=n-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,o]of r)for(const a of o){const c=Math.max(2,a+2),l=Math.min(e-2,a+34);l-c<8||dt(t,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}ce(t,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),ae(t,[4,i-76,e-4,i-78],"#bdb6a8",3)}function De(t,e){us[t]||(us[t]=e)}const us={tree:{w:160,h:220,draw(t,e,n){ce(t,[e/2-14,n,e/2-9,n-90,e/2+9,n-90,e/2+15,n],"#6b4a2e"),ae(t,[e/2+3,n-8,e/2+4,n-80],"#7f5a38",4),ge(t,e/2,n-125,62,52,"#3f6b2f"),ge(t,e/2-34,n-105,38,32,"#3a632b"),ge(t,e/2+36,n-108,38,32,"#365c28"),ge(t,e/2-8,n-158,44,38,"#4d7d36"),ge(t,e/2-22,n-150,20,14,"#6a9a47"),ge(t,e/2+18,n-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(t,e,n){ce(t,[e/2-10,n,e/2-7,n-50,e/2+7,n-50,e/2+10,n],"#5e3f26");const i=[[n-40,58,60,"#2c5232"],[n-85,48,55,"#33603a"],[n-125,38,50,"#3a6c41"],[n-160,26,45,"#447a4a"]];for(const[r,s,o,a]of i)ce(t,[e/2-s,r,e/2,r-o,e/2+s,r],a)}},boulder:{w:150,h:110,draw(t,e,n){dt(t,e/2,n-2,e-14,n-14,"#8a8378","#a49d91","#6c665d"),ae(t,[e*.45,n*.35,e*.52,n*.55,e*.48,n*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(t,e,n)=>Kd(t,e,n,!0)},crag_empty:{w:170,h:230,draw:(t,e,n)=>Kd(t,e,n,!1)},crag_stone:{w:60,h:42,draw(t,e,n){dt(t,e/2,n-2,e-6,n-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(t,e,n){dt(t,e*.32,n-2,34,22,"#8d867a","#a8a194","#6e685f"),dt(t,e*.68,n-2,28,17,"#857e72","#a19a8d","#68625a"),dt(t,e*.52,n-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:Xd},twig_bush_empty:{w:160,h:125,draw:(t,e,n)=>Xd(t,e,n,!0)},berry_bush:{w:150,h:140,draw:$d},berry_bush_empty:{w:150,h:140,draw:(t,e,n)=>$d(t,e,n,!0)},stones_bare:{w:60,h:24,draw(t,e,n){dt(t,e*.35,n-2,14,9,"#8d867a","#a8a194","#6e685f"),dt(t,e*.66,n-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(t,e,n){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])ce(t,[e/2+i-4,n-2,e/2+i*1.2,n-16,e/2+i+4,n-2],r)}},reeds_cut:{w:90,h:100,draw(t,e,n){for(const i of[-12,-4,4,12])ae(t,[e/2+i,n-2,e/2+i*1.15,n-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(t,e,n){ge(t,e/2,n-4,16,5,"#6b4a2e"),ae(t,[e/2,n-4,e/2+2,n-44],"#7f5a38",4),ge(t,e/2-12,n-34,11,7,"#4d7d36"),ge(t,e/2+13,n-42,11,7,"#3f6b2f"),ge(t,e/2+2,n-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(t,e,n){ge(t,e/2,n-4,14,5,"#6b4a2e"),ae(t,[e/2,n-4,e/2,n-20],"#5e3f26",3),ce(t,[e/2-14,n-14,e/2,n-40,e/2+14,n-14],"#33603a"),ce(t,[e/2-10,n-26,e/2,n-50,e/2+10,n-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(t,e,n){ge(t,e-50,n-30,42,26,"#3a632b"),ge(t,e-30,n-40,26,20,"#4d7d36"),ge(t,e-64,n-44,22,16,"#365c28"),ce(t,[22,n-34,e-70,n-40,e-70,n-12,22,n-8],"#6b4a2e"),ae(t,[30,n-26,e-80,n-30],"#7f5a38",4),ae(t,[40,n-16,e-90,n-20],"#5a3d25",3),ge(t,22,n-21,10,14,"#c9a26a"),ge(t,22,n-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(t,e,n){ce(t,[e/2-28,n-2,e/2-22,n-38,e/2+22,n-38,e/2+28,n-2],"#6b4a2e"),ae(t,[e/2-34,n-2,e/2-24,n-10],"#5e3f26",6),ae(t,[e/2+34,n-2,e/2+24,n-10],"#5e3f26",6),ge(t,e/2,n-38,22,8,"#c9a26a"),t.strokeStyle="#a07a48",t.lineWidth=2,t.beginPath(),t.ellipse(e/2,n-38,12,4,0,0,Math.PI*2),t.stroke()}},workbench:{w:170,h:120,draw(t,e,n){for(const i of[22,e-34])ce(t,[i,n-2,i+4,n-62,i+16,n-62,i+12,n-2],"#5e3f26");ae(t,[30,n-26,e-26,n-26],"#6b4a2e",6),ce(t,[8,n-60,e-8,n-60,e-12,n-78,12,n-78],"#8a6340"),ce(t,[8,n-60,e-8,n-60,e-8,n-52,8,n-52],"#6b4a2e"),ae(t,[20,n-70,e-60,n-70],"#a07a50",3),dt(t,e-46,n-78,40,26,"#8d867a","#a8a194","#6e685f"),ae(t,[36,n-82,70,n-96],"#6b4a2e",5),ce(t,[64,n-104,82,n-96,76,n-86,58,n-94],"#7f5a38"),ce(t,[88,n-80,122,n-84,120,n-90,92,n-88],"#b7b2a8"),ae(t,[92,n-80,120,n-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(t,e,n){for(const i of[20,e-36])ce(t,[i,n-2,i+4,n-70,i+18,n-70,i+14,n-2],"#6b4a2e"),ae(t,[i+1,n-40,i+17,n-46],"#c9a865",4),ae(t,[i+1,n-34,i+17,n-40],"#c9a865",4);ce(t,[24,n-18,e-24,n-18,e-24,n-12,24,n-12],"#7f5a38"),ce(t,[6,n-68,e-6,n-68,e-10,n-88,10,n-88],"#b08455"),ce(t,[6,n-68,e-6,n-68,e-6,n-58,6,n-58],"#7f5a38");for(const i of[e/3,2*e/3])ae(t,[i,n-88,i-2,n-68],"#7f5a38",2);ce(t,[30,n-88,36,n-132,44,n-132,40,n-88],"#6b4a2e"),ce(t,[e-40,n-88,e-44,n-132,e-36,n-132,e-30,n-88],"#6b4a2e"),ae(t,[34,n-124,e-38,n-124],"#6b4a2e",6),ae(t,[70,n-124,66,n-98],"#8a6238",4),ce(t,[56,n-104,76,n-102,72,n-94,58,n-96],"#8d867a"),ae(t,[110,n-124,112,n-100],"#8a6238",4),ce(t,[100,n-100,112,n-108,124,n-100,112,n-104],"#8d867a"),dt(t,52,n-88,34,22,"#8d867a","#a8a194","#6e685f"),t.strokeStyle="#a9874c",t.lineWidth=6,t.beginPath(),t.ellipse(e-64,n-94,16,8,0,0,Math.PI*2),t.stroke()}},tool_maker:{w:180,h:140,draw(t,e,n){ce(t,[24,n-4,30,n-48,82,n-48,88,n-4],"#6b4a2e"),ge(t,56,n-48,28,8,"#c9a26a"),ce(t,[28,n-54,86,n-54,92,n-72,74,n-80,34,n-78,22,n-68],"#8d867a"),ce(t,[74,n-80,92,n-72,86,n-66],"#aea79a"),ce(t,[40,n-82,52,n-92,66,n-92,74,n-86,60,n-88,48,n-86],"#6e685f"),ce(t,[112,n-4,118,n-60,124,n-60,120,n-4],"#6b4a2e"),ce(t,[e-18,n-4,e-24,n-60,e-30,n-60,e-26,n-4],"#6b4a2e"),ge(t,(e+94)/2+2,n-70,26,26,"#a8a194"),ge(t,(e+94)/2+2,n-70,9,9,"#6e685f"),ae(t,[(e+94)/2+2,n-70,(e+94)/2+30,n-92],"#6b4a2e",4),ce(t,[86,n-4,90,n-30,112,n-30,108,n-4],"#7f5a38"),ge(t,101,n-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(t){t.fillStyle="#8a6340",t.beginPath();for(let e=0;e<16;e++){const n=e/16*Math.PI*2,i=e%2?15:20;t.lineTo(44+Math.cos(n)*i,22+Math.sin(n)*i)}t.closePath(),t.fill(),ge(t,44,22,6,6,"#5e3f26"),ce(t,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),ce(t,[16,40,38,40,46,54,8,54],"#5ec27a"),ge(t,22,46,3,3,"#9be3ae"),ge(t,30,34,2.5,2.5,"#9be3ae"),ae(t,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(t){ce(t,[10,50,28,10,54,40,40,56],"#8d867a"),ce(t,[28,10,54,40,34,36],"#aea79a"),ce(t,[10,50,28,10,34,36,40,56],"#7a7368"),ae(t,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(t){ae(t,[18,60,40,14],"#6b4a2e",7),ae(t,[20,56,38,18],"#8a6238",3),ce(t,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),ce(t,[40,6,58,12,60,18,46,12],"#aea79a"),ae(t,[32,16,42,20],Gs.pickaxe,5),ae(t,[30,22,40,26],Gs.pickaxe,4)}},item_rope:{w:64,h:64,draw(t){for(const[e,n,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])t.strokeStyle=i,t.lineWidth=7,t.beginPath(),t.ellipse(32,34,e,n,0,0,Math.PI*2),t.stroke();for(let e=0;e<10;e++){const n=e/10*Math.PI*2;ae(t,[32+Math.cos(n)*19,34+Math.sin(n)*14,32+Math.cos(n+.25)*25,34+Math.sin(n+.25)*19],"#c9a865",2)}ae(t,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(t){ce(t,[6,40,46,16,58,24,18,48],"#b08455"),ce(t,[6,40,18,48,18,54,6,46],"#7f5a38"),ce(t,[18,48,58,24,58,30,18,54],"#8f6740"),ae(t,[14,40,46,21],"#c99b66",2),ae(t,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:t=>Tn(t,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:t=>Tn(t,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!0)},item_torch:{w:64,h:64,draw(t){ae(t,[18,60,38,22],"#6b4a2e",7),ae(t,[20,56,36,25],"#8a6238",3),ce(t,[32,30,44,22,42,14,30,20],"#b8a05a"),Ps(t,40,18,13,22)}},fire_flame:{w:120,h:78,draw(t,e,n){const i=n-6;Ps(t,e/2-28,i,18,36),Ps(t,e/2+28,i,18,40),Ps(t,e/2-10,i,22,52),Ps(t,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(t,e,n){ge(t,e/2,n/2,5,5,"#ffb347"),ge(t,e/2,n/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(t,e,n)=>$c(t,e,n,1)},campfire_low:{w:150,h:80,draw:(t,e,n)=>$c(t,e,n,.5)},campfire_out:{w:150,h:80,draw:(t,e,n)=>$c(t,e,n,0)},item_hammer:{w:64,h:64,draw(t){ae(t,[14,58,40,20],"#6b4a2e",7),ae(t,[16,54,38,22],"#8a6238",3),ce(t,[24,14,46,2,60,22,38,36],"#8d867a"),ce(t,[46,2,60,22,54,24,42,8],"#6e685f"),ce(t,[24,14,46,2,42,8,28,18],"#aea79a"),ae(t,[34,18,46,28],"#b48a58",5),ae(t,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(t){ae(t,[44,8,26,40],"#6b4a2e",7),ae(t,[42,11,28,36],"#8a6238",3),ae(t,[37,4,52,12],"#6b4a2e",6),ce(t,[20,34,34,42,26,60,8,54],"#8d867a"),ce(t,[20,34,34,42,30,46,18,39],"#aea79a"),ae(t,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(t){ae(t,[24,52,20,60],"#8a6238",2),ae(t,[34,54,36,62],"#8a6238",2),ae(t,[42,52,48,59],"#8a6238",2),ge(t,32,48,20,9,"#6b4a2e"),ge(t,30,46,14,5,"#7f5a38");for(const[e,n,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])ce(t,[32+e-4,46,32+n,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(t){ae(t,[24,52,20,60],"#8a6238",2),ae(t,[40,53,44,61],"#8a6238",2),ge(t,32,48,20,9,"#6b4a2e"),ge(t,30,46,14,5,"#7f5a38");for(const[e,n,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])ae(t,[32+e,46,32+e,n],"#5b7a33",3),ge(t,32+e,n,7,7,i),ge(t,32+e,n,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(t){ae(t,[16,58,42,12],"#6b4a2e",7),ae(t,[18,54,40,16],"#8a6238",3),ce(t,[30,8,52,4,58,26,40,30],"#8d867a"),ce(t,[52,4,58,26,50,22],"#aea79a"),ae(t,[34,22,46,16],Gs.axe,5),ae(t,[36,28,48,22],Gs.axe,4)}},item_log:{w:64,h:64,draw(t){ce(t,[8,26,46,14,54,40,16,52],"#6b4a2e"),ae(t,[14,34,48,24],"#7f5a38",3),ge(t,50,27,9,13,"#c9a26a"),ge(t,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(t){ae(t,[32,60,32,24],"#7f5a38",4),ae(t,[32,60,24,56],"#6b4a2e",3),ae(t,[32,60,40,57],"#6b4a2e",3),ge(t,21,28,11,7,"#4d7d36"),ge(t,43,22,11,7,"#3f6b2f"),ge(t,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(t){t.strokeStyle="#a99a4e",t.lineWidth=6,t.beginPath(),t.ellipse(32,34,20,16,0,0,Math.PI*2),t.stroke(),t.strokeStyle="#c4b366",t.lineWidth=3,t.beginPath(),t.ellipse(32,34,13,10,0,0,Math.PI*2),t.stroke(),ae(t,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(t,e,n)=>Zd(t,()=>us.item_fiber_bag.draw(t,e,n))},item_leather_bag_full:{w:64,h:64,draw:(t,e,n)=>Zd(t,()=>us.item_fiber_bag_full.draw(t,e,n))},chest:{w:130,h:110,draw(t,e,n){const r=e-10,s=n-4,o=44;ce(t,[10,o,r,o,r-2,s,12,s],"#9b6b3f");for(const a of[o+18,o+38])ae(t,[12,a,r-2,a],"#7f5532",3);t.fillStyle="#b07a48",t.beginPath(),t.moveTo(8,o+4),t.bezierCurveTo(10,6,r,6,r+2,o+4),t.closePath(),t.fill(),ae(t,[14,o-10,r-4,o-10],"#c9935e",3),ce(t,[8,o,r+2,o,r+2,o+7,8,o+7],"#7f5532");for(const a of[28,r-24])ce(t,[a,o-26,a+7,o-27,a+7,s,a,s],"#5d6878"),ge(t,a+3.5,o+20,2,2,"#a9b6c6"),ge(t,a+3.5,o+44,2,2,"#a9b6c6");ce(t,[e/2-9,o-4,e/2+9,o-4,e/2+9,o+16,e/2-9,o+16],"#d8b237"),ge(t,e/2,o+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.moveTo(14,40),t.bezierCurveTo(10,22,30,18,34,34),t.stroke(),ce(t,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)ae(t,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)ae(t,[e,40,e-1,57],"#c4b366",2);ce(t,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(t){t.strokeStyle="#7d7034",t.lineWidth=5,t.beginPath(),t.arc(32,22,15,Math.PI,Math.PI*2),t.stroke(),ae(t,[24,26,18,8],"#6b4a2e",5),ge(t,40,20,7,7,"#c23552"),ge(t,31,19,6,5,"#8a8f96"),ge(t,32,44,25,18,"#a99a4e");for(const e of[38,45,52])ae(t,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)ae(t,[e,28,e+(e-32)*.15,60],"#c4b366",2);ce(t,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(t){ge(t,32,36,16,22,"#6b4a2e");for(const[e,n]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-n;i<=n;i+=8)ge(t,32+i,e,4.5,3.5,"#8a6238");ae(t,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(t){ae(t,[10,54,34,30,54,10],"#6b4a2e",7),ae(t,[30,34,22,14],"#6b4a2e",5),ae(t,[44,20,54,10],"#b48a58",5),ae(t,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(t){ae(t,[32,8,30,20],"#5b7a33",3);for(const[e,n]of[[22,34],[40,32],[30,48],[44,48],[18,50]])ge(t,e,n,10,10,"#8e1f35"),ge(t,e-1.5,n-1.5,7.5,7.5,"#c23552"),ge(t,e-4,n-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(t){dt(t,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(t){for(const[e,n,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])ce(t,[e-4,58,n,6,e+4,58],i);ae(t,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(t){for(const[e,n]of[[26,16],[32,32],[38,48]])ae(t,[e,60,n,14],"#8a8a4a",5),ge(t,n,14,5,11,"#6b4a2e");ae(t,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(t,e,n){for(const[i,r,s,o]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])ce(t,[e/2+i-5,n-2,e/2+r,s+6,e/2+i+5,n-2],o)}},flowers:{w:70,h:50,draw(t,e,n){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])ae(t,[e/2+i,n-2,e/2+i,r],"#5b7a33",3),ge(t,e/2+i,r,7,7,s),ge(t,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(t,e,n){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])ae(t,[e/2+i,n-2,e/2+r,s+10],"#8a8a4a",4),ge(t,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:kr("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:kr("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Ks(t,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Ks(t,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(t){dt(t,32,54,46,34,"#7d776d","#968f84","#615c54"),Ks(t,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(t){ce(t,[10,40,22,26,56,26,54,40],"#c3cad2"),ce(t,[10,40,54,40,52,52,12,52],"#8a929c"),ce(t,[54,40,56,26,58,38,52,52],"#5b626b"),ae(t,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:t=>Tn(t,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:t=>Tn(t,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(t){ce(t,[10,40,22,26,56,26,54,40],"#e7a066"),ce(t,[10,40,54,40,52,52,12,52],"#c47a3f"),ce(t,[54,40,56,26,58,38,52,52],"#9b5a2c"),ae(t,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:t=>Tn(t,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:t=>Tn(t,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:t=>Tn(t,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(t,e,n){const i=e/2,r=n-4;for(const[s,o]of[[-46,0],[-16,2],[16,2],[46,0]])dt(t,i+s,r+o,34,22,"#8d867a","#aea79a","#6e685f");ce(t,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),ce(t,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),t.fillStyle="#b97c55",t.beginPath(),t.moveTo(i-58,r-16),t.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),t.closePath(),t.fill(),ge(t,i-22,r-64,16,9,"#d39a70"),t.fillStyle="#3b241a",t.beginPath(),t.moveTo(i-22,r-18),t.quadraticCurveTo(i,r-62,i+22,r-18),t.closePath(),t.fill(),t.fillStyle="#f08a2e",t.beginPath(),t.moveTo(i-16,r-18),t.quadraticCurveTo(i,r-48,i+16,r-18),t.closePath(),t.fill(),ge(t,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:Vy},mine_wall:{w:120,h:170,draw:um},wall_copper:{w:120,h:170,draw:qc("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:qc("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:qc("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(t,e,n){ge(t,e/2,n-22,58,20,"#5a534a"),ge(t,e/2,n-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])dt(t,e/2+i,n-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");ae(t,[e/2-12,n-26,e/2-8,6],"#8a6440",5),ae(t,[e/2+12,n-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])ae(t,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(t,e,n){ge(t,e/2,n-6,30,8,"#3a342e"),ae(t,[e/2-16,n-6,e/2-12,4],"#8a6440",6),ae(t,[e/2+16,n-6,e/2+20,4],"#8a6440",6);for(let i=n-22;i>10;i-=22)ae(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(t,e,n){ge(t,e/2,n-10,50,13,"#d9c98f"),ge(t,e/2,n-10,34,8,"#efe3b0"),ae(t,[e/2-16,n-8,e/2-12,4],"#8a6440",6),ae(t,[e/2+16,n-8,e/2+20,4],"#8a6440",6);for(let i=n-24;i>10;i-=22)ae(t,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:Jd},fence_gate:{w:116,h:96,draw:(t,e,n)=>Qd(t,e,n,!1)},fence_gate_open:{w:116,h:96,draw:(t,e,n)=>Qd(t,e,n,!0)},stone_wall:{w:120,h:112,draw:Gy},lantern:{w:60,h:160,draw(t,e,n){const i=e/2;ce(t,[i-5,n-4,i-5,50,i+5,50,i+5,n-4],Bi),ge(t,i,n-6,14,5,"#6e685f"),ae(t,[i,50,i,40],"#3a3530",3),ce(t,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),ce(t,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),ge(t,i,38,5,8,"#fff2c0"),ce(t,[i-20,18,i,4,i+20,18],"#4a443d"),ae(t,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,o]of r)ae(t,[s,i-24,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,44],[66,40],[100,46]])ce(t,[s-10,i-22,s,o,s+10,i-22],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ge(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ge(t,s,o,3,3,"#f7e08a")}ce(t,[4,i-26,e-4,i-26,e-8,i,8,i],Gi),ce(t,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],Qr),ae(t,[10,i-10,e-10,i-10],Bi,2)}},pressure_plate:{w:80,h:40,draw(t,e,n){ce(t,[6,n-4,e-6,n-4,e-14,n-22,14,n-22],"#a39c8f"),ce(t,[6,n-4,e-6,n-4,e-6,n-1,6,n-1],"#6e685f"),ae(t,[22,n-13,e-22,n-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(t,e,n){const i=n-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,o]of r)ae(t,[s,i-6,s+2,o+6],"#5d8a3a",3);for(const[s,o]of[[30,50],[66,46],[100,52]])ce(t,[s-10,i-6,s,o,s+10,i-6],"#6f9a44");for(const[s,o,a]of r){for(let c=0;c<5;c++)ge(t,s+Math.cos(c*1.26)*5,o+Math.sin(c*1.26)*5,4,4,a);ge(t,s,o,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(t,e,n){const i=n-4;for(const r of[22,e-22])ce(t,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],Bi);for(const r of[16,e-16])ce(t,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],Bi);ce(t,[6,10,e-6,10,e-6,26,6,26],Gi),ae(t,[10,14,e-10,14],Qr,2),ce(t,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],Gi),ae(t,[8,i-37,e-8,i-37],Qr,3)}},item_wood_floor:{w:64,h:64,draw:t=>{t.translate(6,6),ef(t,vn.Wood,52)}},item_cobble_path:{w:64,h:64,draw:t=>{t.translate(6,6),ef(t,vn.Cobble,52)}},ui_build:{w:64,h:64,draw(t){Jd(t,54,44),t.save(),t.translate(18,14),ae(t,[10,44,32,10],"#8a6340",6),ce(t,[22,2,42,12,38,20,18,10],"#7d776d"),t.restore()}},vein_copper:{w:150,h:110,draw:kr("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:kr("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:kr("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:kr("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(t,e,n)=>ha(t,e,n,!1)},player_eat:{w:120,h:112,draw:(t,e,n)=>ha(t,e,n,!0)},player_strain:{w:120,h:112,draw:(t,e,n)=>ha(t,e,n,!1,!0)}};function Tn(t,e,n,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){ce(t,[14,58,19,61,45,14,40,11],"#c79a62"),ae(t,[18,57,42,14],"#e2bb83",2);const o=n?"#e8c44a":r;e==="axe"?(ce(t,[30,10,50,2,60,20,56,32,40,30],i),ce(t,[50,2,60,20,56,32,54,18],o),ae(t,[44,8,50,24],s,2)):(ce(t,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),ae(t,[42,7,60,11],o,3),ae(t,[8,22,20,12],o,3));for(const a of[0,1,2])ae(t,[31+a*2,24-a*4,41+a*2,28-a*4],Gs[e],4);if(n){const l=[];for(let f=0;f<10;f++){const u=f%2?4.5:10,m=-Math.PI/2+f*Math.PI/5;l.push(13+Math.cos(m)*u,12+Math.sin(m)*u)}ce(t,l,"#f2cf4a")}}function ha(t,e,n,i,r=!1){const s=e/2,o=n-6,a=()=>{const l=u=>s+u,f=u=>o-u;t.beginPath(),t.moveTo(l(-34),f(0)),t.bezierCurveTo(l(-58),f(2),l(-60),f(40),l(-46),f(64)),t.bezierCurveTo(l(-34),f(88),l(-16),f(98),l(0),f(98)),t.bezierCurveTo(l(16),f(98),l(34),f(88),l(46),f(64)),t.bezierCurveTo(l(60),f(40),l(58),f(2),l(34),f(0)),t.bezierCurveTo(l(20),f(-6),l(-20),f(-6),l(-34),f(0)),t.closePath()};t.fillStyle="#4b95ec",a(),t.fill(),t.save(),a(),t.clip(),t.fillStyle="#2f6fcc",t.beginPath(),t.rect(0,0,e,n),t.ellipse(s-12,o-58,58,56,0,0,Math.PI*2,!0),t.fill("evenodd"),t.restore(),t.fillStyle="#bfe0ff",t.beginPath(),t.ellipse(s-26,o-72,12,7,-.7,0,Math.PI*2),t.fill(),ge(t,s-10,o-86,4,4,"#bfe0ff");const c=l=>{ge(t,s-33,l,8,4.5,"#f39ab8"),ge(t,s+33,l,8,4.5,"#f39ab8")};if(r){t.strokeStyle=Or,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-1,1]){const f=s+l*18;t.beginPath(),t.moveTo(f-l*9,o-56),t.lineTo(f+l*6,o-49),t.lineTo(f-l*9,o-42),t.stroke()}ge(t,s-33,o-33,10,5.5,"#ee7f9f"),ge(t,s+33,o-33,10,5.5,"#ee7f9f"),t.lineWidth=3.5,t.beginPath(),t.moveTo(s-10,o-27);for(let l=1;l<=4;l++)t.lineTo(s-10+l*5,o-27+(l%2?-3:0));t.stroke();return}if(i){t.strokeStyle=Or,t.lineWidth=5,t.lineCap="round",t.lineJoin="round";for(const l of[-18,18])t.beginPath(),t.moveTo(s+l-9,o-46),t.lineTo(s+l,o-55),t.lineTo(s+l+9,o-46),t.stroke();c(o-36),ge(t,s,o-24,15,13,Or),ge(t,s,o-17,9,5,"#ef6f8e");return}for(const l of[-18,18])ge(t,s+l,o-48,11,15,Or),ge(t,s+l-4,o-54,4.6,5,"#ffffff"),ge(t,s+l+4,o-42,2.2,2.2,"#ffffff");c(o-30),t.strokeStyle=Or,t.lineWidth=3.5,t.lineCap="round",t.beginPath(),t.arc(s,o-32,6,.2*Math.PI,.8*Math.PI),t.stroke()}function kr(t,e){return(n,i,r)=>{dt(n,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),Ks(n,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],t,e)}}function dm(t){const e=da+2,n=document.createElement("canvas");n.width=t.w+e*2,n.height=t.h+e*2;const i=n.getContext("2d");i.translate(e,e),t.draw(i,t.w,t.h);const r=document.createElement("canvas");r.width=n.width,r.height=n.height;const s=r.getContext("2d");s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=Or,s.fillRect(0,0,r.width,r.height);const o=document.createElement("canvas");o.width=n.width,o.height=n.height;const a=o.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;a.drawImage(r,Math.cos(l)*da,Math.sin(l)*da)}return a.drawImage(n,0,0),o}const eh=new Map;function hm(t){let e=eh.get(t);if(e)return e;const n=us[t];if(!n)throw new Error(`unknown sprite: ${t}`);const i=dm(n),r=new po(i);return r.colorSpace=Kt,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(da+2)/i.height},eh.set(t,e),e}function pm(t){const e=us[t];if(!e)throw new Error(`unknown sprite: ${t}`);return dm(e)}const Zs=12,Mt={uYaw:{value:0},uStretch:{value:1},uTint:{value:new st(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:Zs},()=>new Tt)},uLightN:{value:0},uVig:{value:0},uRes:{value:new pt(1,1)},uLightCore:{value:new Array(Zs).fill(0)},uFog:{value:new Af(new Uint8Array([255,255,255,255]),1,1)},uFogOn:{value:0},uFogSize:{value:1}};Mt.uFog.value.needsUpdate=!0;function Cn(t,e){t.onBeforeCompile=n=>{n.uniforms.uTint=Mt.uTint,n.uniforms.uDesat=Mt.uDesat,n.uniforms.uLights=Mt.uLights,n.uniforms.uLightN=Mt.uLightN,n.uniforms.uLightCore=Mt.uLightCore,n.uniforms.uVig=Mt.uVig,n.uniforms.uRes=Mt.uRes,n.uniforms.uFog=Mt.uFog,n.uniforms.uFogOn=Mt.uFogOn,n.uniforms.uFogSize=Mt.uFogSize,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         uniform vec4 uLights[${Zs}];
         uniform int uLightN;
         uniform float uLightCore[${Zs}];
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
         for (int i = 0; i < ${Zs}; i++) {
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
         }`),e==null||e(n)}}const th=new Map,mm=new Set(["fire_flame","ember"]);function _m(t){mm.add(t)}function Wy(t,e=!1){const n=e?`${t}|ghost`:t,i=th.get(n);if(i)return i;const r=hm(t).texture,s=e?new sn({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:On}):new sn({map:r,alphaTest:.5,side:On});return mm.has(t)&&(s.defines={EMISSIVE:""}),Cn(s,o=>{o.uniforms.uYaw=Mt.uYaw,o.uniforms.uStretch=Mt.uStretch,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",th.set(n,s),s}const jo=new vt;class go{constructor(e,n,i=64,r,s=!1){j(this,"mesh");j(this,"scales");j(this,"squashes");j(this,"free",[]);j(this,"used",0);this.scene=e,this.key=n,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,n){const i=hm(this.key),r=new qi(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),o=new Float32Array(e).fill(1),a=new lp(r,Wy(this.key,this.ghost),e);if(n){const c=n.geometry.getAttribute("aScale");s.set(c.array),o.set(n.geometry.getAttribute("aSquash").array);for(let l=0;l<n.count;l++)n.getMatrixAt(l,jo),a.setMatrixAt(l,jo);this.scene.remove(n),n.geometry.dispose()}return r.setAttribute("aScale",new ya(s,1)),r.setAttribute("aSquash",new ya(o,1)),a.count=n?n.count:0,a.frustumCulled=!!this.bounds,this.bounds&&(a.boundingSphere=this.bounds.clone()),this.scene.add(a),a}add(e,n,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,n,i,r),s}set(e,n,i,r,s){jo.makeTranslation(n,i,r),this.mesh.setMatrixAt(e,jo),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,n){this.squashes.setX(e,n),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const un=8,gm={[Nt.Water]:[52,86,96],[Nt.Sand]:[196,172,122],[Nt.Grass]:[122,128,68],[Nt.Forest]:[78,92,52],[Nt.Rocky]:[128,116,98],[Nt.MineFloor]:[92,84,74],[Nt.MineRock]:[26,22,20]},Xy={[Nt.Water]:["rgba(120,170,180,0.25)"],[Nt.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[Nt.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[Nt.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[Nt.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[Nt.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[Nt.MineRock]:["rgba(10,8,8,0.5)"]};class $y{constructor(e){j(this,"mesh");j(this,"base");j(this,"canvas");j(this,"g");j(this,"texture");j(this,"onChange");this.world=e;const n=e.size;this.base=qy(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=n*un,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new po(this.canvas),this.texture.colorSpace=Kt,this.texture.anisotropy=8;const i=new qi(n,n);i.rotateX(-Math.PI/2),i.translate(n/2,0,n/2);const r=new sn({map:this.texture});Cn(r),this.mesh=new on(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const n=e.def.shadow*e.scale*.85*un,i=e.x*un,r=e.z*un,s=this.g.createRadialGradient(i,r,n*.1,i,r,n);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-n,r-n,n*2,n*2)}refreshAround(e,n){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*un,s=(n-i)*un,o=(i*2+1)*un,a=this.g;a.save(),a.beginPath(),a.rect(r,s,o,o),a.clip(),a.drawImage(this.base,r,s,o,o,r,s,o,o);for(let l=-i-2;l<=i+2;l++)for(let f=-i-2;f<=i+2;f++){const u=this.world.objectAt(e+f,n+l);u&&this.paintShadow(u)}a.restore(),this.texture.needsUpdate=!0}}function qy(t){const e=t.size,n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=t.groundAt(c,a),[f,u,m]=gm[l],_=(di(c,a,7)-.5)*14,g=(a*e+c)*4;r.data[g]=f+_,r.data[g+1]=u+_,r.data[g+2]=m+_,r.data[g+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*un;const o=s.getContext("2d");o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(n,0,0,e*un,e*un);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=Xy[t.groundAt(c,a)];for(let f=0;f<3;f++){const u=di(c*3+f,a,31);if(u>.55)continue;o.fillStyle=l[f%l.length];const m=c*un+di(c,a*3+f,5)*un,_=a*un+di(c+f,a,9)*un;o.fillRect(m,_,1+(u*4|0)%2,1)}}return s}function Yy(t){const e=new qi(t.size*6,t.size*6);e.rotateX(-Math.PI/2),e.translate(t.size/2,-.02,t.size/2);const n=gm[Nt.Water],i=new sn({color:new st(`rgb(${n[0]},${n[1]},${n[2]})`)});return Cn(i),new on(e,i)}function jy(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,32);return n.addColorStop(0,"rgba(20,14,8,0.55)"),n.addColorStop(.6,"rgba(20,14,8,0.35)"),n.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new po(t)}const Ko=new vt,Ky=new vt().makeScale(0,0,0);class Zy{constructor(e,n){j(this,"mesh");j(this,"free",[]);j(this,"used",0);j(this,"material");j(this,"geometry");this.scene=e,this.capacity=n,this.geometry=new qi(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new sn({map:jy(),transparent:!0,depthWrite:!1}),Cn(this.material),this.mesh=this.build(n)}build(e,n){const i=new lp(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,n){for(let r=0;r<n.count;r++)n.getMatrixAt(r,Ko),i.setMatrixAt(r,Ko);i.count=n.count,this.scene.remove(n)}return this.scene.add(i),i}add(e,n,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,n,i),r}move(e,n,i,r){Ko.makeScale(r*2,1,r*1.4).setPosition(n,.02,i),this.mesh.setMatrixAt(e,Ko),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,Ky),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const si=16,nh=5,Jy=1.6;class Qy{constructor(e,n,i){j(this,"chunks",new Map);j(this,"handles",new WeakMap);j(this,"lights",new Set);this.scene=e,this.world=n,this.ground=i;const r=new Map;for(const s of n.objects){if(!s)continue;const o=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(o,(r.get(o)??0)+1)}for(const[s,o]of r){const[a,c]=s.split("|");this.batch(Number(a),c,o+8)}for(const s of n.objects)s&&this.addSprite(s)}chunkId(e,n){const i=Math.ceil(this.world.size/si);return Math.floor(n/si)*i+Math.floor(e/si)}batch(e,n,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(n);if(!s){const o=Math.ceil(this.world.size/si),a=e%o*si+si/2,c=Math.floor(e/o)*si+si/2,l=si/2+Jy,f=new ms(new J(a,nh/2,c),Math.hypot(l,l,nh/2));r.set(n,s=new go(this.scene,n,i,f))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const n=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=n.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const o=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);o.mesh.renderOrder=1,s={batch:o,slot:o.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:n,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,n,i,r,s){var c;const o=this.handles.get(e);if(!o)return;const a=e.def.width*e.scale*s;o.batch.set(o.slot,n,i,r,e.flip?-a:a),(c=o.glow)==null||c.batch.set(o.glow.slot,n,i,r,e.flip?-a:a)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const n=this.handles.get(e);n&&(n.batch.remove(n.slot),(i=n.glow)==null||i.batch.remove(n.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ze=128;function vr(t){const e=document.createElement("canvas");e.width=e.height=ze,t(e.getContext("2d"));const n=new po(e);return n.colorSpace=Kt,n.wrapS=n.wrapT=va,n.anisotropy=8,n}function eM(){return vr(t=>{t.fillStyle="#5f594f",t.fillRect(0,0,ze,ze);const e=4,n=ze/e;for(let i=0;i<e;i++){const r=i%2?0:ze/4;for(let s=-ze/2+r;s<ze;s+=ze/2){const o=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];t.fillStyle=o,t.beginPath(),t.roundRect(s+3,i*n+3,ze/2-6,n-6,7),t.fill(),t.fillStyle="rgba(255,250,235,0.16)",t.fillRect(s+7,i*n+5,ze/2-18,4)}}})}function tM(){return vr(t=>{t.fillStyle="#9a6f43",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(70,45,25,0.4)",t.lineWidth=2;for(let e=10;e<ze;e+=18)t.beginPath(),t.moveTo(0,e),t.bezierCurveTo(ze/3,e-4,2*ze/3,e+4,ze,e),t.stroke();t.fillStyle="rgba(255,230,180,0.12)",t.fillRect(0,0,ze,10)})}function nM(){return vr(t=>{t.fillStyle="#a4784a",t.fillRect(0,0,ze,ze),t.fillStyle="#5e4026";for(let e=0;e<ze;e+=ze/4)t.fillRect(e,0,4,ze);t.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ze;e+=ze/4)t.fillRect(e,0,5,ze)})}function iM(){return vr(t=>{t.fillStyle="#ebe1cb",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)t.fillRect(i*53%ze,i*31%ze,3,2);const e="#5b3b22",n=9;t.fillStyle=e,t.fillRect(0,0,ze,n),t.fillRect(0,ze-n,ze,n),t.fillRect(0,ze/2-n/2,ze,n),t.fillRect(0,0,n/2,ze),t.fillRect(ze-n/2,0,n/2,ze),t.strokeStyle=e,t.lineWidth=n,t.beginPath(),t.moveTo(n,n),t.lineTo(ze/2,ze/2),t.moveTo(ze-n,n),t.lineTo(ze/2,ze/2),t.stroke()})}function rM(){return vr(t=>{t.fillStyle="#7a5434",t.fillRect(0,0,ze,ze),t.strokeStyle="rgba(50,30,15,0.45)",t.lineWidth=3;for(let e=6;e<ze;e+=14)t.beginPath(),t.moveTo(e,0),t.bezierCurveTo(e+4,ze/3,e-4,2*ze/3,e+2,ze),t.stroke();t.fillStyle="rgba(255,220,170,0.12)",t.fillRect(0,0,18,ze)})}function vm(t,e,n=ze){if(e===1){t.fillStyle="#c9a457",t.fillRect(0,0,n,n);for(let i=0;i<4;i++){const r=i*n/4;t.fillStyle=i%2?"#bf9a4d":"#d3ae60",t.fillRect(0,r,n,n/4-3),t.strokeStyle="rgba(120,85,35,0.5)",t.lineWidth=2;for(let s=2;s<n;s+=6)t.beginPath(),t.moveTo(s,r+2),t.lineTo(s+2,r+n/4-4),t.stroke();t.fillStyle="rgba(90,60,25,0.55)",t.fillRect(0,r+n/4-3,n,3)}}else{t.fillStyle="#7d3b26",t.fillRect(0,0,n,n);const i=5,r=n/i,s=6,o=n/s;for(let a=0;a<i;a++)for(let c=-1;c<s+1;c++){const l=c*o+(a%2?o/2:0),f=a*r;t.fillStyle=["#b65a3a","#a9512f","#bd6644"][(a+c+3)%3],t.beginPath(),t.moveTo(l+1,f),t.lineTo(l+o-1,f),t.lineTo(l+o-1,f+r*.6),t.quadraticCurveTo(l+o/2,f+r*1.05,l+1,f+r*.6),t.closePath(),t.fill(),t.fillStyle="rgba(255,220,190,0.18)",t.fillRect(l+3,f+2,o*.3,r*.35)}}}function sM(){return vr(t=>{t.fillStyle="#ffffff",t.fillRect(0,0,ze,ze),t.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ze;e+=6)t.fillRect(e,0,2,ze),t.fillRect(0,e+3,ze,2)})}const ln=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Is={top:1,px:.78,nx:.9,pz:.86,nz:.7};function ih(t,e,n,i,r,s,o,a=1,c=1,l=[1,1,1]){const f=(u,m,_)=>{for(const g of[0,1,2,0,2,3])t.pos.push(...u[g]),t.uv.push(m[g][0]/a,m[g][1]/c),t.col.push(_*l[0],_*l[1],_*l[2])};f([[e,r,s],[e,r,o],[n,r,o],[n,r,s]],[[e,s],[e,o],[n,o],[n,s]],Is.top),f([[e,i,o],[n,i,o],[n,r,o],[e,r,o]],[[e,i],[n,i],[n,r],[e,r]],Is.pz),f([[n,i,s],[e,i,s],[e,r,s],[n,r,s]],[[n,i],[e,i],[e,r],[n,r]],Is.nz),f([[n,i,o],[n,i,s],[n,r,s],[n,r,o]],[[o,i],[s,i],[s,r],[o,r]],Is.px),f([[e,i,s],[e,i,o],[e,r,o],[e,r,s]],[[s,i],[o,i],[o,r],[s,r]],Is.nx)}const rh=new Set(["wall","battlement","timber"]),xm={wall:1.35,battlement:1.55,timber:1.8,window:1.8},tf=.32;function ki(t,e,n,i,r,s,o){const a=xm[e];if(e==="timber"){t("timber",n,i,0,a,r,s,1,a),t("wood",n-.04,i+.04,a,a+.09,r-.04,s+.04,1,.5);return}const c=.08;if(t("stone",n,i,0,a,r,s,1,1),t("cap",n-c,i+c,a,a+.12,r-c,s+c),e==="battlement"){const l=o?n:r,f=o?i:s,u=f-l,m=Math.max(1,Math.round(u/.5)),_=u/m,g=Math.min(_*.56,.36);for(let b=0;b<m;b++){const h=l+_*(b+.5);o?t("stone",h-g/2,h+g/2,a+.12,a+.46,r-.02,s+.02,1,1):t("stone",n-.02,i+.02,a+.12,a+.46,h-g/2,h+g/2,1,1)}}}function Br(t,e,n,i,r){const s=Math.max(1,Math.round((n-e)/.2)+1),o=s>1?(n-e)/(s-1):0;for(let a=0;a<s;a++){const c=e+o*a,l=.095,f=1.42+Math.round(c*5)*37%11*.012,u=(m,_,g)=>r?t("bark",c-g,c+g,m,_,i-g,i+g,.3,1):t("bark",i-g,i+g,m,_,c-g,c+g,.3,1);u(0,f,l),u(f,f+.1,l*.62),u(f+.1,f+.18,l*.28)}}function Yc(t,e,n,i,r,s,o=0){const a=n+.5,c=i+.5,[l,f,u,m]=r;if(t==="table"||t==="stool"||t==="bookshelf"||t==="crate"||t==="bed"||t==="canopy_bed"||t==="stall"){const _=[0,1,0,-1][o],g=[1,0,-1,0][o],b=_===0,h=(R,C,p,w,M,E,S,y=1,x=1,v)=>{const A=b?g:_,D=A*w,k=A*M,L=Math.min(D,k),N=Math.max(D,k);b?s(R,a+C,a+p,E,S,c+L,c+N,y,x,v):s(R,a+L,a+N,E,S,c+C,c+p,y,x,v)},d=(R,C,p,w=.035)=>{for(const M of[-R+w,R-w])for(const E of[-C+w,C-w])h("wood",M-w,M+w,E-w,E+w,0,p,.2,.5)};if(t==="stall"){h("door",-.56,.56,.02,.32,0,.82,1.1,.82),h("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const S of[-.56,.56-.07])for(const y of[-.4,.3])h("wood",S,S+.07,y,y+.07,0,y<0?2.05:1.75,.2,1);const C=ln("#b8343c"),p=ln("#f1ead8"),w=7,M=(2*.56+.16)/w,E=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[S,y,x]of E)for(let v=0;v<w;v++)h("fabric",-.56-.08+v*M,-.56-.08+(v+1)*M,S,y,x,x+.07,1,1,v%2?p:C);for(let S=0;S<w;S++)h("fabric",-.56-.08+S*M,-.56-.08+(S+1)*M,.42,.45,1.66,1.78,1,1,S%2?p:C)}else if(t==="table")d(.46,.28,.7,.04),h("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(t==="stool")d(.16,.16,.42,.03),h("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(t==="bookshelf"){h("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),h("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),h("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const M=[0,.42,.84,1.26,1.7-.05];for(const S of M)h("wood",-.44,.44,-.18,.16,S,S+.05,1,.5);const E=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let S=0;S<4;S++){let y=-.38,x=S*5;for(;y<.44-.1;){const v=.045+x*13%5*.008,A=.24+x*7%4*.035;x*11%9!==0&&h("paint",y,y+v,-.18+.06,.16-.02,M[S]+.05,M[S]+.05+A,1,1,ln(E[x%E.length])),y+=v+.01,x++}}}else if(t==="crate"){h("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const p of[0,.68-.06])h("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,p,p+.06,.7,.3);h("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const w=ln("#a8323a"),M=ln("#efe8da");if(t==="bed")h("straw",-.32,.32,-.48,.46,0,.18,.8,.8),h("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,ln("#6f8a5a")),h("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,M);else{h("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),h("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,M),h("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,w),h("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,M),h("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const E of[-.32-.02,.32-.04])for(const S of[-.48-.04,.46-.06])h("wood",E,E+.06,S,S+.06,0,1.95,.2,1);h("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,w);for(const E of[-.32-.06,.32+.02])h("fabric",E,E+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,w)}}return}if(t==="bench"){const _=[0,1,0,-1][o],g=[1,0,-1,0][o],b=_===0,h=.55,d=.2,R=(w,M,E,S,y,x,v=1,A=.5)=>b?s("wood",a+w,a+M,y,x,c+E,c+S,v,A):s("wood",a+E,a+S,y,x,c+w,c+M,v,A),C=b?g:_;R(-h,h,-d,d,.36,.44);for(const w of[-h+.08,h-.14])for(const M of[-d+.04,d-.1])R(w,w+.06,M,M+.06,0,.36,.3,.4);const p=-C*(d-.03);for(const w of[-h+.06,h-.12])R(w,w+.06,Math.min(p,p-C*.06),Math.max(p,p-C*.06),.44,.86,.3,.4);R(-h,h,Math.min(p,p-C*.05),Math.max(p,p-C*.05),.64,.84);return}if(t==="planter"){const _=o%2===0,g=(E,S,y,x,v,A,D,k=1,L=1,N)=>_?s(E,a+S,a+y,A,D,c+x,c+v,k,L,N):s(E,a+x,a+v,A,D,c+S,c+y,k,L,N),b=.5,h=.32,d=.3,R=.06,C=d-.05;g("wood",-b,b,-h,-h+R,0,d,1,.5),g("wood",-b,b,h-R,h,0,d,1,.5),g("wood",-b,-b+R,-h+R,h-R,0,d,1,.5),g("wood",b-R,b,-h+R,h-R,0,d,1,.5),g("soil",-b+R,b-R,-h+R,h-R,0,C);const p=ln("#4f7f32"),w=ln("#6f9a44"),M=ln("#f7e08a");for(const[E,S,y,x]of oM){const v=ln(x),A=C+y;g("paint",E-.012,E+.012,S-.012,S+.012,C,A,1,1,p),g("paint",E-.07,E,S-.015,S+.015,C+y*.3,C+y*.3+.025,1,1,w),g("paint",E,E+.06,S-.015,S+.015,C+y*.5,C+y*.5+.025,1,1,w),g("paint",E-.055,E+.055,S-.055,S+.055,A,A+.035,1,1,v),g("paint",E-.02,E+.02,S-.02,S+.02,A+.035,A+.05,1,1,M)}return}if(t==="plate"){const g=e?.022:.07;s("cap",a-.36,a+.36,0,g,c-.36,c+.36);return}if(t==="battlement"||t==="timber"){const _=tf;l&&ki(s,t,a,a+.5,c-_,c+_,!0),f&&ki(s,t,a-.5,a,c-_,c+_,!0),u&&ki(s,t,a-_,a+_,c,c+.5,!1),m&&ki(s,t,a-_,a+_,c-.5,c,!1),ki(s,t,a-_,a+_,c-_,c+_,!0);return}if(t==="tower"){s("stone",a-.6,a+.6,0,2.5,c-.6,c+.6,1,1),s("cap",a-.6-.08,a+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const b=.11,h=.09;for(const R of[-.6+.05+b,0,.6-.05-b])s("stone",a+R-b,a+R+b,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*h,1,1),s("stone",a+R-b,a+R+b,2.5+.12,2.5+.5,c+.6+.06-2*h,c+.6+.06,1,1),!(Math.abs(R)>.01)&&(s("stone",a-.6-.06,a-.6-.06+2*h,2.5+.12,2.5+.5,c+R-b,c+R+b,1,1),s("stone",a+.6+.06-2*h,a+.6+.06,2.5+.12,2.5+.5,c+R-b,c+R+b,1,1));const d=ln("#2a2420");s("paint",a-.035,a+.035,1.4,1.85,c+.6,c+.6+.012,1,1,d),s("paint",a-.035,a+.035,1.4,1.85,c-.6-.012,c-.6,1,1,d),s("paint",a+.6,a+.6+.012,1.4,1.85,c-.035,c+.035,1,1,d),s("paint",a-.6-.012,a-.6,1.4,1.85,c-.035,c+.035,1,1,d);return}if(t==="palisade"){const _=l||f||u||m;l&&Br(s,a,a+.5,c,!0),f&&Br(s,a-.5,a,c,!0),u&&Br(s,c,c+.5,a,!1),m&&Br(s,c-.5,c,a,!1),_||Br(s,a-.3,a+.3,c,!0);return}if(t==="window"){const _=!l&&!f&&(u||m),g=tf,b=xm.window,h=.7,d=1.36,R=.3,C=(w,M,E,S)=>_?s("timber",a-g,a+g,E,S,c+w,c+M,1,b):s("timber",a+w,a+M,E,S,c-g,c+g,1,b);C(-.5,.5,0,h),C(-.5,.5,d,b),C(-.5,-R,h,d),C(R,.5,h,d);const p=(w,M,E,S,y,x,v="wood")=>_?s(v,a+y,a+x,E,S,c+w,c+M,.5,.5):s(v,a+w,a+M,E,S,c+y,c+x,.5,.5);if(p(-.54,.54,b,b+.09,-g-.04,g+.04),p(-R-.04,R+.04,h-.05,h,-g-.07,g+.07),!e)p(-R,0,h,d,-.03,.03,"door"),p(0,R,h,d,-.03,.03,"door");else for(const w of[-1,1])p(-R-.3,-R,h,d,w*(g+.01),w*(g+.05),"door"),p(R,R+.3,h,d,w*(g+.01),w*(g+.05),"door");return}if(t==="wall"){const h=[];l&&h.push([a,a+.5,c-.32,c+.32]),f&&h.push([a-.5,a,c-.32,c+.32]),u&&h.push([a-.32,a+.32,c,c+.5]),m&&h.push([a-.32,a+.32,c-.5,c]),h.push([a-.32,a+.32,c-.32,c+.32]);for(const[d,R,C,p]of h)s("stone",d,R,0,1.35,C,p,1,1),s("cap",d-(d===a-.32?.08:0),R+(R===a+.32?.08:0),1.35,1.35+.12,C-(C===c-.32?.08:0),p+(p===c+.32?.08:0))}else if(t==="fence"){s("wood",a-.07,a+.07,0,1.1,c-.07,c+.07,.3,1.1);const g=[];l&&g.push([1,0]),f&&g.push([-1,0]),u&&g.push([0,1]),m&&g.push([0,-1]),g.length||g.push([1,0],[-1,0]);for(const[b,h]of g)for(const d of[.42,.82]){const p=g.length===2&&!l&&!f&&!u&&!m?.45:.5,w=a+Math.min(0,b)*p,M=a+Math.max(0,b)*p,E=c+Math.min(0,h)*p,S=c+Math.max(0,h)*p;s("wood",b?w:a-.035,b?M:a+.035,d-.07,d+.07,h?E:c-.035,h?S:c+.035,1,.5)}}else{const _=!l&&!f&&(u||m),g=.08,b=.04;for(const R of[-.46,.46]){const C=_?a:a+R,p=_?c+R:c;s("wood",C-g,C+g,0,1.2,p-g,p+g,.3,1.2)}const h=bm.get(`${n},${i}`),d=h?ln(h):void 0;if(e)_?s("door",a,a+.76,.12,1,c-.38-b,c-.38+b,.76,.88,d):s("door",a-.38-b,a-.38+b,.12,1,c,c+.76,.76,.88,d);else if(_?s("door",a-b,a+b,.12,1,c-.38,c+.38,.76,.88,d):s("door",a-.38,a+.38,.12,1,c-b,c+b,.76,.88,d),nf.has(`${n},${i}`)){const R=ln(h??"#c9a040"),C=ln("#2a2420");for(const p of[-1,1]){const w=p*(b+.005),M=p*(b+.05),E=Math.min(w,M),S=Math.max(w,M),y=(x,v,A,D,k)=>_?s("paint",a+E,a+S,A,D,c+x,c+v,1,1,k):s("paint",a+x,a+v,A,D,c+E,c+S,1,1,k);y(-.11,.11,.42,.62,C),y(-.08,.08,.45,.59,R),y(-.08,-.05,.62,.74,C),y(.05,.08,.62,.74,C),y(-.08,.08,.72,.76,C)}}}}const oM=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],bm=new Map,nf=new Set,aM=new Set,rf=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function cM(t,e){let n=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const o=t.objectAt(e.tx+s,e.tz+r);o!=null&&o.def.burns&&s*s+r*r<i&&(n=o,i=s*s+r*r)}return n?ky(e.tx,e.tz,n.x,n.z):0}const Zo=.035;class lM{constructor(e){j(this,"group",new Gr);j(this,"dirty",!0);j(this,"meshes",[]);j(this,"mats");j(this,"ink");this.world=e;const n=o=>{const a=new sn({map:o,vertexColors:!0});return Cn(a),a},i=new sn({color:"#a39c8f",vertexColors:!0});Cn(i);const r=new sn({color:"#5a3d26",vertexColors:!0});Cn(r);const s=new sn({vertexColors:!0});Cn(s),this.mats={stone:n(eM()),cap:i,wood:n(tM()),door:n(nM()),soil:r,paint:s,timber:n(iM()),bark:n(rM()),fabric:n(sM()),straw:n(vr(o=>vm(o,1)))},this.ink=new sn({color:"#2a2420",side:an}),Cn(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const u of this.meshes)this.group.remove(u),u.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},n={pos:[],uv:[],col:[]},i=(u,m,_,g,b,h,d,R=1,C=1,p)=>{ih(e[u],m,_,g,b,h,d,R,C,p),u!=="paint"&&ih(n,m-Zo,_+Zo,g,b-.002,h-Zo,d+Zo)},r=this.world,s=u=>u&&rf.has(u.def.structure)?u.def.structure:void 0,o=(u,m)=>s(r.objectAt(u,m)),a=new Set,c=tf,l=(u,m,_,g)=>{for(const b of[.42,.82])i("wood",u,m,b-.07,b+.07,_,g,1,.5)},f=r.objects.filter(u=>!!s(u));for(const u of[!0,!1]){const m=(_,g)=>u?[_.tx+g,_.tz]:[_.tx,_.tz+g];for(const _ of f){const g=s(_);if(g==="gate"||g==="window"||g==="tower")continue;const b=(M,E)=>o(M,E)===g;if(b(...m(_,-1)))continue;let h=1;for(;b(...m(_,h));)h++;const d=!!o(...m(_,-1)),R=!!o(...m(_,h));if(h<2&&!d&&!R)continue;const C=(u?_.tx:_.tz)+.5,p=C+h-1,w=(u?_.tz:_.tx)+.5;if(rh.has(g)){const M=d?C-.5:C-c,E=R?p+.5:p+c;u?ki(i,g,M,E,w-c,w+c,!0):ki(i,g,w-c,w+c,M,E,!1)}else if(g==="palisade")Br(i,d?C-.5+.1:C,R?p+.5-.1:p,w,u);else{const M=d?C-.5:C,E=R?p+.5:p,S=.035;u?l(M,E,w-S,w+S):l(w-S,w+S,M,E)}for(let M=0;M<h;M++)a.add(m(_,M).join())}}for(const u of f){const m=s(u),_=u.tx+.5,g=u.tz+.5;if(rh.has(m))a.has(`${u.tx},${u.tz}`)||ki(i,m,_-c,_+c,g-c,g+c,!0);else if(m==="palisade"){if(!a.has(`${u.tx},${u.tz}`)){const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,d])=>!!o(u.tx+h,u.tz+d));Yc(m,!1,u.tx,u.tz,b,i)}}else if(m==="fence")i("wood",_-.07,_+.07,0,1.1,g-.07,g+.07,.3,1.1),a.has(`${u.tx},${u.tz}`)||l(_-.45,_+.45,g-.035,g+.035);else{const b=[[1,0],[-1,0],[0,1],[0,-1]].map(([h,d])=>!!o(u.tx+h,u.tz+d));Yc(m,u.def.id.endsWith("_open"),u.tx,u.tz,b,i)}}for(const u of r.objects){const m=u==null?void 0:u.def.structure;!u||!m||rf.has(m)||Yc(m,aM.has(u),u.tx,u.tz,[!1,!1,!1,!1],i,u.rot??cM(r,u))}for(const u of Object.keys(e))e[u].pos.length&&this.mesh(e[u],this.mats[u]);n.pos.length&&this.mesh(n,this.ink)}mesh(e,n){const i=new xi;i.setAttribute("position",new Zn(e.pos,3)),i.setAttribute("uv",new Zn(e.uv,2)),i.setAttribute("color",new Zn(e.col,3));const r=new on(i,n);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const fM="#2a2420",Ui=128;function ym(t){const e=document.createElement("canvas");e.width=e.height=Ui,t(e.getContext("2d"));const n=new po(e);return n.colorSpace=Kt,n.anisotropy=8,n}function uM(){return ym(t=>{const e=t.createRadialGradient(Ui/2,Ui/2,6,Ui/2,Ui/2,Ui/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),t.fillStyle=e,t.fillRect(0,0,Ui,Ui)})}const Ri=.012,Ci=.07;class dM{constructor(e){j(this,"group",new Gr);j(this,"meshes",[]);j(this,"materials",{});j(this,"edgeMat");j(this,"shadowMat");j(this,"dirty",!0);this.world=e;for(const n of[vn.Wood,vn.Cobble]){const i=new sn({map:ym(r=>ef(r,n))});Cn(i),this.materials[n]=i}this.edgeMat=new sn({color:new st(fM)}),Cn(this.edgeMat),this.shadowMat=new sn({map:uM(),transparent:!0,depthWrite:!1}),Cn(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,n=e.size,i={[vn.Wood]:[],[vn.Cobble]:[]},r=[],s=[],o=(c,l)=>e.inBounds(c,l)?e.floor[l*n+c]:vn.None,a=(c,l)=>{var u;if(!e.inBounds(c,l)||e.floor[l*n+c])return!1;const f=(u=e.objectAt(c,l))==null?void 0:u.def.structure;return!!f&&rf.has(f)};for(let c=0;c<n;c++)for(let l=0;l<n;l++){const f=e.floor[c*n+l];if(!f)continue;i[f].push(l,c,l+1,c+1,Ri);const u=.5,m=Ri+.002,_=a(l,c-1),g=a(l,c+1),b=a(l-1,c),h=a(l+1,c);_?(i[f].push(l,c-u,l+1,c,Ri),r.push(l,c-u,l+1,c-u+Ci,m)):o(l,c-1)!==f&&r.push(l,c,l+1,c+Ci,m),g?(i[f].push(l,c+1,l+1,c+1+u,Ri),r.push(l,c+1+u-Ci,l+1,c+1+u,m)):o(l,c+1)!==f&&r.push(l,c+1-Ci,l+1,c+1,m),b?(i[f].push(l-u,c,l,c+1,Ri),r.push(l-u,c,l-u+Ci,c+1,m)):o(l-1,c)!==f&&r.push(l,c,l+Ci,c+1,m),h?(i[f].push(l+1,c,l+1+u,c+1,Ri),r.push(l+1+u-Ci,c,l+1+u,c+1,m)):o(l+1,c)!==f&&r.push(l+1-Ci,c,l+1,c+1,m);for(const[R,C,p,w]of[[_,b,-1,-1],[_,h,1,-1],[g,b,-1,1],[g,h,1,1]])if(R&&C&&a(l+p,c+w)){const M=p<0?l-u:l+1,E=w<0?c-u:c+1;i[f].push(M,E,M+u,E+u,Ri)}const d=e.objectAt(l,c);if(d&&d.def.shadow>0){const R=d.def.shadow*d.scale*.85;s.push(d.x-R,d.z-R,d.x+R,d.z+R,Ri+.004)}}for(const c of[vn.Wood,vn.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,n,i,r=!1){const s=e.length/5,o=new Float32Array(s*12),a=new Float32Array(s*8),c=[];for(let u=0;u<s;u++){const[m,_,g,b,h]=e.slice(u*5,u*5+5);if(o.set([m,h,_,g,h,_,g,h,b,m,h,b],u*12),r){const R=Math.floor(m+1e-6),C=Math.floor(_+1e-6),p=m-R,w=g-R,M=1-(_-C),E=1-(b-C);a.set([p,M,w,M,w,E,p,E],u*8)}else a.set([0,1,1,1,1,0,0,0],u*8);const d=u*4;c.push(d,d+2,d+1,d,d+3,d+2)}const l=new xi;l.setAttribute("position",new yn(o,3)),l.setAttribute("uv",new yn(a,2)),l.setIndex(c);const f=new on(l,n);f.renderOrder=i,f.frustumCulled=!1,this.group.add(f),this.meshes.push(f)}}function pe(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function It(t,e,n,i,r,s){t.fillStyle=s,t.fillRect(e,n,i,r)}De("palisade",{w:120,h:130,draw(t,e,n){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;pe(t,[r,n-2,r,s+14,r+9,s,r+18,s+14,r+18,n-2],i%2?"#7a5434":"#8a6040"),It(t,r+3,s+16,3,n-s-20,"rgba(255,220,170,0.18)")}It(t,4,n-52,e-8,9,"#5e4026")}});De("battlement_wall",{w:120,h:124,draw(t,e,n){It(t,6,40,e-12,n-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),o=44+i*20;s+24>e-6||It(t,s,o,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}It(t,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])It(t,i,6,28,28,"#8d867a");for(const i of[8,50,92])It(t,i,10,20,6,"#b3ac9e")}});De("timber_wall",{w:120,h:124,draw(t,e,n){It(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";It(t,2,6,e-4,10,"#7a5232"),It(t,6,n-12,e-12,10,i),It(t,6,62,e-12,8,i);for(const r of[6,56,e-16])It(t,r,12,10,n-14,i);t.strokeStyle=i,t.lineWidth=8,t.beginPath(),t.moveTo(16,18),t.lineTo(56,62),t.moveTo(e-16,18),t.lineTo(66,62),t.stroke()}});De("window",{w:120,h:124,draw(t,e,n){It(t,6,12,e-12,n-14,"#ebe1cb");const i="#5b3b22";It(t,2,6,e-4,10,"#7a5232"),It(t,6,n-12,e-12,10,i);for(const r of[6,e-16])It(t,r,12,10,n-14,i);It(t,38,34,44,46,"#3a3f4a"),It(t,58,34,4,46,i),It(t,38,55,44,4,i),It(t,34,80,52,7,"#8a6238"),pe(t,[18,32,36,34,36,80,18,84],"#a4784a"),pe(t,[102,32,84,34,84,80,102,84],"#a4784a")}});function Mm(t){return e=>{const n=document.createElement("canvas");n.width=n.height=128,vm(n.getContext("2d"),t),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(n,0,0,64,64),e.restore(),pe(e,[10,50,54,50,54,60,10,60],t===1?"#ebe1cb":"#8d867a")}}De("item_thatch_roof",{w:64,h:64,draw:Mm(1)});De("item_tile_roof",{w:64,h:64,draw:Mm(2)});function We(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function Ve(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}const hn="#9a6f43",mt="#6b4a2e",Zf="#b8895a";function Sm(t,e,n,i){We(t,e,n-i*.9,i*.7,i*1.2,"#ffb347"),We(t,e,n-i*.7,i*.38,i*.7,"#fff1b8")}De("table",{w:110,h:90,draw(t,e,n){for(const i of[14,e-24])pe(t,[i,34,i+10,34,i+10,n-4,i,n-4],mt);pe(t,[6,22,e-6,22,e-2,38,2,38],hn),pe(t,[6,22,e-6,22,e-8,27,8,27],Zf)}});De("stool",{w:64,h:64,draw(t,e,n){Ve(t,[18,30,12,n-4],mt,6),Ve(t,[46,30,52,n-4],mt,6),Ve(t,[32,30,32,n-6],mt,6),We(t,32,26,22,9,hn),We(t,32,24,17,5,Zf)}});De("bookshelf",{w:96,h:140,draw(t,e,n){pe(t,[8,4,e-8,4,e-8,n-2,8,n-2],mt),pe(t,[14,10,e-14,10,e-14,n-8,14,n-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;pe(t,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],hn);let o=16,a=r*3;for(;o<e-22;){const c=7+a*13%4*2,l=18+a*7%3*4;pe(t,[o,s+28,o+c,s+28,o+c,s+28-l,o,s+28-l],i[a%i.length]),o+=c+1,a++}}}});De("crate",{w:80,h:80,draw(t,e,n){pe(t,[8,10,e-8,10,e-8,n-4,8,n-4],"#a4784a");for(const i of[26,44])pe(t,[i,10,i+3,10,i+3,n-4,i,n-4],"#7a5232");for(const[i,r]of[[8,10],[8,n-14]])pe(t,[i,r,e-8,r,e-8,r+10,i,r+10],mt);pe(t,[8,10,18,10,18,n-4,8,n-4],mt),pe(t,[e-18,10,e-8,10,e-8,n-4,e-18,n-4],mt),Ve(t,[18,n-14,e-18,20],mt,7)}});De("barrel",{w:80,h:100,draw(t,e,n){pe(t,[14,12,e-14,12,e-6,n/2,e-14,n-6,14,n-6,6,n/2],"#9a6a3c");for(const i of[26,40,54])Ve(t,[i,14,i+(i-40)*.25,n/2,i,n-8],"#7a5232",2);for(const i of[24,n-20])Ve(t,[10,i,e-10,i],"#6e685f",6);We(t,e/2,12,e/2-14,6,"#b8895a")}});De("straw_bed",{w:110,h:64,draw(t,e,n){pe(t,[4,30,e-4,30,e-6,n-4,6,n-4],"#c9a457");for(let i=10;i<e-8;i+=7)Ve(t,[i,32,i+3,n-8],"#a8843f",2);pe(t,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),We(t,22,30,14,8,"#efe8da")}});De("canopy_bed",{w:120,h:140,draw(t,e,n){for(const i of[8,e-16])pe(t,[i,14,i+8,14,i+8,n-4,i,n-4],mt);pe(t,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),pe(t,[16,24,28,24,24,80,16,90],"#8e2a31"),pe(t,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),pe(t,[14,96,e-14,96,e-14,118,14,118],hn),pe(t,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),pe(t,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),We(t,30,88,12,7,"#ffffff")}});function wm(t){return(e,n,i)=>{pe(e,[n/2-22,4,n/2+22,4,n/2+26,60,n/2-26,60],"#8d867a"),pe(e,[6,60,n-6,60,n-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const o=10+s*24+(r%2?12:0),a=64+r*15;o+20>n-8||a+12>i-2||pe(e,[o,a,o+20,a,o+20,a+12,o,a+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}pe(e,[2,54,n-2,54,n-2,64,2,64],"#a39c8f"),pe(e,[n/2-30,i-2,n/2-30,i-46,n/2,i-58,n/2+30,i-46,n/2+30,i-2],"#2a2420"),We(e,n/2,i-8,24,6,t?"#ff9a3a":"#4a443d"),Ve(e,[n/2-16,i-10,n/2+14,i-14],"#6b4a2e",6),Ve(e,[n/2-12,i-15,n/2+16,i-8],"#5e3f26",6)}}De("fireplace",{w:140,h:150,draw:wm(!0)});De("fireplace_out",{w:140,h:150,draw:wm(!1)});function Em(t){return(e,n,i)=>{const r=n/2,s=[[r-20,34],[r,26],[r+20,34]];if(!t){We(e,r,i-6,16,5,"#b8733f"),Ve(e,[r,i-6,r,46],"#c47a3f",5),Ve(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[o,a]of s)pe(e,[o-4,a,o+4,a,o+4,a+14,o-4,a+14],"#f2ead6")}for(const[o,a]of s)Sm(e,o,a,5)}}De("candelabra",{w:60,h:110,draw:Em(!1)});De("candelabra_glow",{w:60,h:110,draw:Em(!0)});_m("candelabra_glow");function Tm(t){return(e,n)=>{const i=n/2;t||(Ve(e,[i-10,70,i,62,i+10,70],"#3a3530",4),Ve(e,[i,40,i,78],"#6b4a2e",7),We(e,i,40,7,6,"#4a3220")),Sm(e,i,38,9)}}De("wall_torch",{w:40,h:120,draw:Tm(!1)});De("wall_torch_glow",{w:40,h:120,draw:Tm(!0)});_m("wall_torch_glow");const gi="#8d867a",mr="#a8a194",Ja="#6e685f",Ca="#4b5058",Pa="#7b828c",oo="#33373d";De("anvil",{w:150,h:120,draw(t,e,n){pe(t,[44,n-2,48,66,102,66,106,n-2],mt),We(t,75,66,28,8,"#b48a58");for(const i of[56,74,92])Ve(t,[i,72,i+2,n-6],"#5e3f26",2);pe(t,[58,62,62,48,90,48,94,62],oo),pe(t,[20,30,116,30,112,50,50,50,32,42],Ca),pe(t,[116,30,132,32,128,44,112,50],Ca),pe(t,[20,30,116,30,114,35,26,35],Pa),Ve(t,[118,84,136,n-6],hn,6),pe(t,[108,74,128,72,130,84,110,86],oo)}});De("loom",{w:160,h:150,draw(t,e,n){for(const i of[18,e-28])pe(t,[i,10,i+10,10,i+10,n-2,i,n-2],mt);pe(t,[10,10,e-10,10,e-10,22,10,22],hn),pe(t,[24,96,e-24,96,e-24,112,24,112],hn),pe(t,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)Ve(t,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)Ve(t,[i,22,i,70],"#efe3c6",1.5);pe(t,[28,54,e-28,54,e-28,60,28,60],Zf),pe(t,[24,118,e-24,118,e-24,128,24,128],mt)}});De("tannery",{w:170,h:140,draw(t,e,n){for(const i of[14,92])Ve(t,[i,n-2,i+6,16],mt,7);Ve(t,[10,22,100,22],hn,7),pe(t,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),pe(t,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])Ve(t,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);pe(t,[104,84,164,84,158,n-4,110,n-4],"#8a6238");for(const i of[96,120])Ve(t,[106,i,162,i],oo,4);We(t,134,84,30,8,"#5e3f26"),We(t,134,84,24,5,"#7a5a34")}});De("mason_table",{w:160,h:130,draw(t,e,n){for(const i of[18,e-30])pe(t,[i,70,i+12,70,i+12,n-2,i,n-2],mt);pe(t,[8,60,e-8,60,e-4,76,4,76],hn),pe(t,[24,30,78,26,82,60,22,60],gi),pe(t,[24,30,78,26,76,34,26,36],mr),Ve(t,[54,30,50,58],Ja,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),o=46-i*14;pe(t,[s,o,s+24,o,s+24,o+13,s,o+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Ve(t,[36,18,50,2],Pa,4),Ve(t,[64,12,86,4],hn,5),pe(t,[56,4,66,2,70,18,60,20],mt)}});De("armor_stand",{w:110,h:140,draw(t,e,n){const i=e/2;We(t,i,n-8,30,8,mt),Ve(t,[i,n-8,i,70],hn,8),We(t,i,92,42,30,Ca),We(t,i-10,84,22,14,Pa),pe(t,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])We(t,i+r,100,3,3,"#d8b237");We(t,i,52,30,26,Ca),pe(t,[i-30,52,i+30,52,i+30,62,i-30,62],oo),We(t,i-10,42,12,8,Pa),pe(t,[i-3,52,i+3,52,i+2,70,i-2,70],oo),pe(t,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});De("item_cloth",{w:64,h:64,draw(t){pe(t,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)Ve(t,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);pe(t,[14,52,58,42,58,48,16,58],"#c9b58a")}});De("item_leather",{w:64,h:64,draw(t){pe(t,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),pe(t,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});De("item_stone_brick",{w:64,h:64,draw(t){pe(t,[6,30,40,24,58,32,24,40],mr),pe(t,[6,30,24,40,24,56,6,46],Ja),pe(t,[24,40,58,32,58,48,24,56],gi),Ve(t,[30,46,52,41],"#7d776d",2)}});function Qa(t,e,n,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";pe(t,[4,n-4,12,n-22,e-12,n-22,e-4,n-4],r);for(let o=0;o<4;o++){const a=n-20+o*4.5;Ve(t,[14+o*2,a,e-14-o*2,a],s,3)}if(i)for(const o of[24,52,80])We(t,o,n-12,5,2,"rgba(160,200,230,0.5)")}function vo(t,e){return(n,i,r)=>{n.save(),n.translate(0,r-30),Qa(n,i,30,e),n.restore();const s=r-14,o=t===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],a=t===1?14:t===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),f=c*5%3-1,u=s-a+c*7%3*4;Ve(n,[l,s,l+f*4,u],o[c%3],t===1?3:2.5),t>=2&&Ve(n,[l,s-a*.4,l-6,s-a*.55],o[(c+1)%3],2),t===3&&We(n,l+f*4,u-6,3.5,9,"#e8c766")}}}De("farmland",{w:110,h:30,draw:(t,e,n)=>Qa(t,e,n,!1)});De("farmland_wet",{w:110,h:30,draw:(t,e,n)=>Qa(t,e,n,!0)});De("wheat_1",{w:110,h:46,draw:vo(1,!1)});De("wheat_1_wet",{w:110,h:46,draw:vo(1,!0)});De("wheat_2",{w:110,h:70,draw:vo(2,!1)});De("wheat_2_wet",{w:110,h:70,draw:vo(2,!0)});De("wheat_ripe",{w:110,h:96,draw:vo(3,!1)});De("wheat_stubble",{w:110,h:34,draw(t,e,n){Qa(t,e,n,!1);for(let i=0;i<9;i++)Ve(t,[16+i*((e-32)/8),n-12,16+i*((e-32)/8),n-22],"#c9a03c",2.5)}});De("item_hoe",{w:64,h:64,draw(t){Ve(t,[16,58,44,10],mt,7),Ve(t,[18,54,42,14],"#8a6238",3),pe(t,[36,8,58,14,56,22,40,18],gi),pe(t,[36,8,58,14,57,17,38,12],mr),Ve(t,[40,12,46,18],"#b48a58",4)}});De("item_wheat_seeds",{w:64,h:64,draw(t){for(const[e,n]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])We(t,e,n,4.5,7,"#d9b24a")}});De("item_wheat",{w:64,h:64,draw(t){for(const e of[14,32,50]){Ve(t,[32,60,e,16],"#c9a03c",3);for(let n=0;n<4;n++)We(t,e+(32-e)*.08*n,14+n*6,4,6,"#e3c25e")}Ve(t,[24,44,40,44],"#a8323a",4)}});function Am(t){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),pe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const n of[32,50])Ve(e,[13,n,51,n],"#6e685f",4);We(e,32,24,20,6,t?"#5b9bd5":"#5e3f26"),t&&We(e,26,23,7,2,"#a8d4f5")}}De("item_bucket",{w:64,h:64,draw:Am(!1)});De("item_water_bucket",{w:64,h:64,draw:Am(!0)});De("well",{w:160,h:170,draw(t,e,n){const i=e/2;for(const r of[i-52,i+44])pe(t,[r,40,r+8,40,r+8,n-40,r,n-40],mt);pe(t,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),Ve(t,[i-52,64,i+52,64],hn,6),Ve(t,[i,64,i,96],"#c9b58a",2),pe(t,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),pe(t,[i-62,n-50,i+62,n-50,i+62,n-4,i-62,n-4],gi);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const o=i-60+s*25+(r%2?12:0),a=n-48+r*14;o+22>i+62||pe(t,[o,a,o+22,a,o+22,a+11,o,a+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}We(t,i,n-50,62,10,mr),We(t,i,n-50,50,6,"#2b3a48")}});De("scarecrow",{w:100,h:160,draw(t,e,n){const i=e/2;Ve(t,[i,n-2,i,30],mt,7),Ve(t,[8,62,e-8,62],mt,6),pe(t,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),pe(t,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])Ve(t,[i+r*26,60,i+r*44,70],"#d9b24a",4);We(t,i,38,17,17,"#e2c98f"),We(t,i-6,36,2.5,2.5,"#2a2420"),We(t,i+6,36,2.5,2.5,"#2a2420"),Ve(t,[i-6,45,i+6,45],"#2a2420",2),pe(t,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});De("wheelbarrow",{w:130,h:90,draw(t,e,n){Ve(t,[70,50,122,30],mt,5),Ve(t,[70,58,124,40],mt,5),pe(t,[14,30,92,30,84,60,26,60],"#a4784a"),pe(t,[14,30,92,30,90,36,16,36],"#c09060"),Ve(t,[86,60,92,n-4],mt,5),We(t,30,n-18,15,15,mt),We(t,30,n-18,6,6,"#6e685f")}});De("market_stall",{w:150,h:160,draw(t,e,n){for(const i of[10,e-18])pe(t,[i,30,i+8,30,i+8,n-2,i,n-2],mt);for(let i=0;i<7;i++)pe(t,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)We(t,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");pe(t,[12,96,e-12,96,e-12,n-4,12,n-4],"#a4784a"),pe(t,[6,90,e-6,90,e-6,100,6,100],hn);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])We(t,i,84,9,8,r)}});De("statue",{w:120,h:170,draw(t,e,n){const i=e/2;pe(t,[i-40,n-4,i-40,n-44,i+40,n-44,i+40,n-4],Ja),pe(t,[i-46,n-44,i+46,n-44,i+42,n-54,i-42,n-54],gi),We(t,i,n-92,40,38,"#a8a194"),We(t,i-14,n-106,14,10,"#bdb6a8"),We(t,i-12,n-92,5,7,"#6e685f"),We(t,i+12,n-92,5,7,"#6e685f"),pe(t,[i-20,n-128,i-14,n-146,i-4,n-132,i+4,n-150,i+12,n-132,i+20,n-146,i+22,n-126],"#bdb6a8")}});De("fountain",{w:200,h:150,draw(t,e,n){const i=e/2;We(t,i,n-26,92,24,Ja),pe(t,[i-92,n-26,i-88,n-48,i+88,n-48,i+92,n-26],gi),We(t,i,n-48,88,20,mr),We(t,i,n-48,76,14,"#4f8fc0"),We(t,i-20,n-52,30,5,"#8cc4ea"),pe(t,[i-8,n-50,i+8,n-50,i+6,n-100,i-6,n-100],gi),We(t,i,n-100,26,8,mr),We(t,i,n-100,20,5,"#4f8fc0"),Ve(t,[i,n-104,i,n-134],"#bfe2f7",5),t.strokeStyle="#9fd0f0",t.lineWidth=3;for(const r of[-1,1])t.beginPath(),t.moveTo(i,n-132),t.quadraticCurveTo(i+r*30,n-140,i+r*40,n-58),t.stroke()}});for(const t of Kf)for(const e of Iy)De(Jr(t,e),{w:90,h:180,draw(n,i,r){const[s,o]=Ly(e),a=i/2;if(Ve(n,[a,r-2,a,8],mt,6),We(n,a,8,5,5,"#d8b237"),Ve(n,[a-32,22,a+32,22],hn,5),pe(n,[a-28,24,a+28,24,a+28,104,a,120,a-28,104],s),pe(n,[a-28,24,a+28,24,a+28,30,a-28,30],o),Ve(n,[a-28,104,a,120,a+28,104],o,4),t==="cross")pe(n,[a-5,34,a+5,34,a+5,106,a-5,106],o),pe(n,[a-24,58,a+24,58,a+24,68,a-24,68],o);else if(t==="slime")pe(n,[a-16,84,a-16,68,a-12,56,a,50,a+12,56,a+16,68,a+16,84],o),We(n,a-6,68,3,4,s),We(n,a+6,68,3,4,s);else if(t==="star"){const c=[];for(let l=0;l<10;l++){const f=-Math.PI/2+l*Math.PI/5,u=l%2?8:19;c.push(a+Math.cos(f)*u,68+Math.sin(f)*u)}pe(n,c,o)}}});De("tower",{w:110,h:150,draw(t,e,n){pe(t,[14,36,e-14,36,e-14,n-2,14,n-2],gi);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),o=42+i*18;s+19>e-14||pe(t,[s,o,s+19,o,s+19,o+15,s,o+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}pe(t,[8,28,e-8,28,e-8,38,8,38],mr);for(const i of[8,46,e-32])pe(t,[i,6,i+24,6,i+24,30,i,30],gi);pe(t,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const dr="#1e150e";function He(t,e,n,i,r,s){t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,r,0,0,Math.PI*2),t.fill()}function it(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.stroke()}function sf(t,e,n,i,r,s=!1){s&&He(t,e,n,32*i,28*i,"#d9a640"),He(t,e,n,30*i,26*i,s?"#f6dcc0":"#f0d2b0"),s||He(t,e+8*i,n+6*i,18*i,16*i,"#e6c09c");for(const o of[-1,1])He(t,e+o*12*i,n-5*i,6*i,4.5*i,r),it(t,[e+o*19*i,n-13*i,e+o*6*i,n-14*i],"#5a3a22",3*i),He(t,e+o*20*i,n+6*i,5*i,3*i,"#e88a8a");it(t,[e,n-2*i,e+3*i,n+6*i,e-1*i,n+7*i],"#b48a68",2.5*i),t.fillStyle="#5a3a22";for(const o of[-1,1])t.beginPath(),t.ellipse(e+o*8*i,n+12*i,9*i,3.5*i,o*.25,0,Math.PI*2),t.fill(),He(t,e+o*17*i,n+9*i,3*i,3*i,"#5a3a22");it(t,[e-30*i,n-4*i,e-38*i,n-2*i],"#c9b38a",2*i),it(t,[e+30*i,n-4*i,e+38*i,n-2*i],"#c9b38a",2*i)}for(const t of[!1,!0])De(t?"vs_masked_painted":"vs_masked",{w:120,h:112,draw(e,n,i){ha(e,n,i,!1),sf(e,n/2,i-52,1,dr,t);for(const r of[-1,1])He(e,n/2+r*12-1.5,i-59,1.8,1.8,"#fff")}}),De(t?"item_painted_mask":"item_crude_mask",{w:90,h:70,draw(e,n,i){sf(e,n/2,i-34,1.1,"#3b2a1e",t)}});const sh="#f0c9a0",oh="#4b95ec",hM="#2f6fcc",Ia={servant:{body:"#8a6a48",trim:"#6b4f33",legs:"#4a3a2a",hat:(t,e,n)=>{He(t,e,n+4,17,8,"#6b4f33")}},cook:{body:"#f2efe6",trim:"#c9c3b2",legs:"#5a4a3a",apron:!0,hat:(t,e,n)=>{He(t,e,n-10,15,14,"#ffffff"),He(t,e-9,n-4,8,8,"#ffffff"),He(t,e+9,n-4,8,8,"#ffffff"),t.fillStyle="#ece7da",t.fillRect(e-14,n-2,28,9)}},noble:{body:"#6e3c8c",trim:"#e0b84a",legs:"#3a2440",cloak:"#a8344a",hat:(t,e,n)=>{He(t,e,n+2,22,7,"#2e1f38"),He(t,e,n-4,14,9,"#2e1f38"),it(t,[e+6,n-8,e+24,n-24],"#f3e6c0",4)}},guard:{body:"#8d939a",trim:"#5f666e",legs:"#3d4248",hat:(t,e,n)=>{t.fillStyle="#7d848b",t.beginPath(),t.ellipse(e,n+8,17,15,0,Math.PI,2*Math.PI),t.fill(),t.fillRect(e-18,n+6,36,5),it(t,[e,n-8,e,n+6],"#5f666e",3)}},hunter:{body:"#3f5a36",trim:"#2c3f26",legs:"#2a2a2a",cloak:"#26341f",hat:(t,e,n)=>{t.fillStyle="#26341f",t.beginPath(),t.moveTo(e-20,n+22),t.quadraticCurveTo(e-20,n-10,e+4,n-12),t.quadraticCurveTo(e+22,n-6,e+20,n+22),t.closePath(),t.fill()}}};function of(t,e,n,i,r,s){var f;const o=e/2,a=n-4,c=r==="skin"?sh:oh;i.cloak&&(t.fillStyle=i.cloak,t.beginPath(),t.moveTo(o-24,70),t.lineTo(o+24,70),t.lineTo(o+30,a-18),t.lineTo(o-30,a-18),t.closePath(),t.fill());for(const u of[-1,1])it(t,[o+u*9,a-40,o+u*10,a-8],i.legs,11),He(t,o+u*12,a-5,9,5,"#2b2118");t.fillStyle=i.body,t.beginPath(),t.moveTo(o-20,66),t.lineTo(o+20,66),t.lineTo(o+27,a-34),t.lineTo(o-27,a-34),t.closePath(),t.fill(),t.fillStyle=i.trim,t.fillRect(o-27,a-40,54,7),t.fillRect(o-3,68,6,a-108),i.apron&&(t.fillStyle="#ffffff",t.fillRect(o-15,86,30,a-122),it(t,[o-15,86,o-10,70],"#e0dccf",3),it(t,[o+15,86,o+10,70],"#e0dccf",3));for(const u of[-1,1])it(t,[o+u*19,72,o+u*27,108],i.body,10),He(t,o+u*28,113,6.5,6.5,c);const l=46;if(r==="skin"){He(t,o,l,17,19,sh);for(const u of[-1,1])He(t,o+u*6,l-2,2.6,3,dr);He(t,o+9,l+6,4,2.5,"#e8a090"),He(t,o-9,l+6,4,2.5,"#e8a090"),it(t,[o-4,l+9,o+4,l+9],"#8a5a40",2)}else if(He(t,o,l+2,21,21,oh),He(t,o+6,l+8,13,11,hM),He(t,o-9,l-8,5,3,"#bfe0ff"),r==="jelly"){for(const u of[-1,1])He(t,o+u*7,l,4,5.5,dr);He(t,o-8,l-2,1.6,1.8,"#fff"),He(t,o+6,l-2,1.6,1.8,"#fff")}else sf(t,o,l+2,.62,dr,r==="painted");(f=i.hat)==null||f.call(i,t,o,l-20),s==null||s(t,o)}for(const t of["servant","cook","noble","guard"]){De(`vs_${t}`,{w:100,h:170,draw:(e,n,i)=>of(e,n,i,Ia[t],"skin")});for(const e of["jelly","crude","painted"])De(`vs_${t}_${e}`,{w:100,h:170,draw:(n,i,r)=>of(n,i,r,Ia[t],e)})}De("vs_hunter",{w:110,h:180,draw(t,e,n){of(t,e,n-6,Ia.hunter,"skin",(i,r)=>{it(i,[r+30,116,r+40,56],"#6b4a2e",6),He(i,r+41,50,9,12,"#f0a030"),He(i,r+41,54,5,7,"#fff0a0")})}});const jc=64;function vs(t,e){De(t,{w:jc,h:jc,draw:n=>e(n,jc/2)})}const Jo=["#e8453c","#3f7fe0","#f2c43a"];["red","blue","yellow"].forEach((t,e)=>vs(`item_key_${t}`,(n,i)=>{n.strokeStyle=Jo[e],n.lineWidth=6,n.beginPath(),n.arc(i-12,i,10,0,Math.PI*2),n.stroke(),it(n,[i-2,i,i+22,i],Jo[e],6),it(n,[i+14,i,i+14,i+9],Jo[e],5),it(n,[i+21,i,i+21,i+8],Jo[e],5)}));vs("item_crown",(t,e)=>{t.fillStyle="#e8c040",t.beginPath(),t.moveTo(e-22,e+14),t.lineTo(e-24,e-12),t.lineTo(e-11,e+2),t.lineTo(e,e-18),t.lineTo(e+11,e+2),t.lineTo(e+24,e-12),t.lineTo(e+22,e+14),t.closePath(),t.fill(),He(t,e,e+6,4,4,"#c8344a"),He(t,e-13,e+8,3,3,"#3a7fd0"),He(t,e+13,e+8,3,3,"#3a9a50")});vs("item_sceptre",(t,e)=>{it(t,[e-18,e+22,e+12,e-10],"#c9a040",6),He(t,e+15,e-14,9,9,"#c8344a"),He(t,e+12,e-17,3,3,"#ffd0d8")});vs("item_seal",(t,e)=>{He(t,e,e+6,18,12,"#b8343c"),He(t,e,e+4,11,7,"#d4484e"),it(t,[e,e-4,e,e-22],"#6b4a2e",7),He(t,e,e-22,6,5,"#6b4a2e")});vs("item_lockpick",(t,e)=>{it(t,[e-20,e+16,e+10,e-10],"#7a5434",6),it(t,[e+10,e-10,e+20,e-14,e+22,e-6],"#8d867a",5)});vs("item_bait",(t,e)=>{He(t,e,e+12,22,8,"#e0e0e8"),t.fillStyle="#f0c060",t.beginPath(),t.moveTo(e-16,e+10),t.lineTo(e-12,e-10),t.quadraticCurveTo(e,e-18,e+12,e-10),t.lineTo(e+16,e+10),t.closePath(),t.fill(),t.fillStyle="#7a3a1a",t.beginPath(),t.ellipse(e,e-11,13,5,0,0,Math.PI*2),t.fill(),He(t,e,e-18,4,4,"#d4343c")});De("vs_throne",{w:120,h:170,draw(t,e,n){const i=e/2;t.fillStyle="#c9a040",t.fillRect(i-34,20,68,n-50),t.fillStyle="#a8344a",t.fillRect(i-24,32,48,n-80),He(t,i,18,16,14,"#e8c040"),He(t,i,14,6,6,"#c8344a"),t.fillStyle="#c9a040",t.fillRect(i-46,n-70,92,22),t.fillStyle="#a8344a",t.fillRect(i-40,n-76,80,10);for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46);t.fillStyle="#c9a040";for(const r of[-1,1])t.fillRect(i+r*38-5,n-50,10,46)}});De("vs_bell",{w:100,h:150,draw(t,e,n){const i=e/2;for(const r of[-1,1])it(t,[i+r*32,n-4,i+r*26,18],"#6b4a2e",8);it(t,[i-34,20,i+34,20],"#5b3b22",9),t.fillStyle="#c9a040",t.beginPath(),t.moveTo(i-8,26),t.quadraticCurveTo(i-22,30,i-26,76),t.lineTo(i+26,76),t.quadraticCurveTo(i+22,30,i+8,26),t.closePath(),t.fill(),He(t,i,78,6,5,"#8a6a20"),it(t,[i+14,30,i+20,70],"#e8d080",3)}});["guard","cook","noble"].forEach(t=>De(`vs_rack_${t}`,{w:100,h:150,draw(e,n,i){var o;const r=n/2,s=Ia[t];it(e,[r,i-6,r,14],"#6b4a2e",6),it(e,[r-22,i-4,r+22,i-4],"#5b3b22",7),it(e,[r-24,22,r+24,22],"#6b4a2e",5),e.fillStyle=s.body,e.beginPath(),e.moveTo(r-18,28),e.lineTo(r+18,28),e.lineTo(r+26,96),e.lineTo(r-26,96),e.closePath(),e.fill(),e.fillStyle=s.trim,e.fillRect(r-26,90,52,6),s.apron&&(e.fillStyle="#ffffff",e.fillRect(r-13,44,26,46)),(o=s.hat)==null||o.call(s,e,r,-4)}}));De("vs_torch",{w:40,h:110,draw(t,e,n){it(t,[e/2,n-4,e/2,26],"#6b4a2e",7),t.fillStyle="#3a3330",t.fillRect(e/2-9,18,18,12)}});De("vs_goo",{w:60,h:24,draw(t,e,n){He(t,e/2,n/2,26,8,"#7fc0ff"),He(t,e/2+8,n/2+2,10,4,"#4b95ec")}});function Rm(t,e,n,i,r,s){const o=e/2,a=n-12;He(t,o,a,54,13,i),He(t,o+22,a+3,22,8,r),He(t,o-30,a+4,12,6,i),He(t,o-18,a-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(it(t,[o+c-5,a-12,o+c+5,a-4],dr,3.5),it(t,[o+c+5,a-12,o+c-5,a-4],dr,3.5)):(He(t,o+c,a-9,6,8,dr),He(t,o+c-2,a-12,2.4,2.6,"#fff"))}De("vs_puddle",{w:120,h:50,draw:(t,e,n)=>Rm(t,e,n,"#4b95ec","#2f6fcc",!1)});De("vs_ghost",{w:120,h:50,draw:(t,e,n)=>Rm(t,e,n,"#b9c8d8","#9aaabb",!0)});const Kc={x:.43,y:1.55};De("vs_cage",{w:150,h:190,draw(t,e,n){const i=e/2-10,r=40,s=n-18;it(t,[e-18,n-4,e-18,34],"#5b3b22",7),t.fillStyle="#3a3330",t.beginPath(),t.moveTo(e-32,34),t.lineTo(e-4,34),t.lineTo(e-12,46),t.lineTo(e-24,46),t.closePath(),t.fill(),He(t,i,s,54,12,"#8d867a"),He(t,i,s-4,50,9,"#a39c8f"),t.strokeStyle="#3a3330",t.lineWidth=6,t.beginPath(),t.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),t.stroke();for(let o=-3;o<=3;o++){const a=i+o*14,c=r+22-Math.sqrt(Math.max(0,1-(o*14/46)**2))*22;it(t,[a,c,a,s-6],o%2?"#4a4440":"#3a3330",5)}it(t,[i-46,r+22,i+46,r+22],"#3a3330",6),it(t,[i-48,s-10,i+48,s-10],"#3a3330",7),it(t,[i,r-2,i,r-16],"#3a3330",5),He(t,i,r-18,6,6,"#3a3330")}});const vi=20,pM=300,yt=t=>Math.round(t*vi),qt=8,mM=[1e3,707,0,-707,-1e3,-707,0,707,0],_M=[0,707,1e3,707,0,-707,-1e3,-707,0],ec=t=>Math.round(t*1e3/vi),gM=ec(4.5),vM=ec(4),xM=ec(6),bM=ec(1.6),Ls=280,Lt=0,Et=1,Ut=2,af=3,Fn=0,es=1,pa=2,yM=1,cf=2,MM=yt(15),lf=14,Cm=[10,20,30,60],ah=1,SM=2,Zc=3,wM=4,fn=5,ts=6,ma=7,ch=8,Pm=9,Qo=10,EM=13,TM=14,AM=15,La=[EM,TM,AM],Jf=3,Js=[{out:fn,need:[[ah,1],[SM,1],[Zc,1]]},{out:ts,need:[[fn,1],[Zc,2]]},{out:ma,need:[[wM,1],[ah,1]]},{out:Pm,need:[[Zc,2]]}],Qf=["slippery","deep_pocket","cool","discreet","quick","cheeky","dry_goo","locksmith"],eu=["nose","torchbearer","strong_arm","lungs","bell_ringer","watchman"],RM=yt(1.5),CM=yt(3),PM=yt(2),IM=yt(1),Jc=1800,ea=1300,ta=1600,ns=yt(10),LM=yt(30),ff=4*ns,DM=yt(3),tu=3,lh=yt(20),UM=3e3,Ws=1e3,fh=7,NM=3,_a=1e3,Im=yt(5),kM=yt(3),Qc=yt(30),FM=10,uf=yt(5),OM=1500,BM=2,zM=yt(3),HM=yt(20),uh=yt(60),VM=yt(60),GM=yt(10),el=1e3,tl=2e3,ci=0,An=1,qn={$:"UInt",size:32},nr={$:"Struct",fields:{pid:qn}},WM={$:"Union",variants:{join:{$:"Struct",fields:{pid:qn,name:{$:"String"}}},team:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:2}}},start:{$:"Struct",fields:{pid:qn,mins:{$:"UInt",size:8}}},lobby:nr,leave:nr,here:nr,door:nr,act:nr,melt:nr,torch:nr,dir:{$:"Struct",fields:{pid:qn,d:{$:"UInt",size:4}}},run:{$:"Struct",fields:{pid:qn,on:{$:"UInt",size:1}}},item:{$:"Struct",fields:{pid:qn,slot:{$:"UInt",size:2}}},drop:{$:"Struct",fields:{pid:qn,slot:{$:"UInt",size:2}}},craft:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:3}}},role:{$:"Struct",fields:{pid:qn,r:{$:"UInt",size:2}}}}};function Xn(...t){let e=2654435769;for(const n of t)e=Math.imul(e^(n|0),2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16;return e>>>0}function Lm(t){return{tick:0,players:{},doors:t.doors.map(()=>0),locks:t.doors.map(e=>e.lock),items:[],spots:[],torches:[],trail:[],alerts:[],npcs:[],delivered:0,bellUntil:0,phase:Fn,started:0,length:0,winner:0,ended:0,order:[]}}const Pi=(t,e)=>t.role!==Ut&&!t.by&&t.cage<0&&t.hp>0&&e>=t.reformEnd&&e>=t.stunUntil,hi=t=>t.order[0]??0,nl=(t,e)=>Object.values(t.players).filter(n=>n.role===e).length,zr=(t,e,n,i)=>(t-n)*(t-n)+(e-i)*(e-i),$n=(t,e,n,i,r)=>zr(t,e,n,i)<=r*r,Vt=(t,e)=>t.perks.some(n=>(t.role===Et?eu:Qf)[n]===e),Wr=t=>tu+(Vt(t,"torchbearer")?1:0),df=t=>Vt(t,"lungs")?uf*3>>1:uf,Dm=t=>t.phase===es&&t.tick>=t.started+Math.floor(t.length*5/6),XM=t=>t.phase===es?Math.max(0,t.started+t.length-t.tick):0;function $M(t){return t.replace(/[\u0000-\u001f]/g,"").trim().slice(0,lf)||"Slime"}function dh(t,e){return{name:t,seen:e,x:0,z:0,d:qt,role:Lt,act:-1,actStart:0,actEnd:0,form:ci,reformEnd:0,mask:0,outfit:0,bag:[0,0,0],melt:0,sus:0,trailUntil:0,run:0,stam:uf,held:0,charges:tu,nextCharge:0,bellReady:0,stunUntil:0,by:0,cage:-1,hp:ff,burnTo:ff,nextBurn:0,perks:[],used:0}}const qM=t=>t.bag.filter(e=>e).length,na=(t,e)=>t.bag.includes(e);function ia(t,e){const n=t.indexOf(0);return n<0?null:t.map((i,r)=>r===n?e:i)}function il(t,e){const n=t.indexOf(e);return n<0?t:t.map((i,r)=>r===n?0:i)}function YM(t){const e=t.size;function n(p,w,M,E=!1){const S=Ls;for(const[y,x]of[[-S,-S],[S,-S],[-S,S],[S,S]]){const v=Math.floor((w+y)/1e3),A=Math.floor((M+x)/1e3);if(v<0||A<0||v>=e||A>=e)return!0;const D=A*e+v;if(t.solid[D])return!0;const k=t.doorAt[D];if(k&&!p.doors[k-1]&&!E)return!0}return!1}function i(p,w,M){for(const E in p.players){const S=p.players[E];if(S.role!==Ut&&S.x+Ls>w*1e3&&S.x-Ls<w*1e3+1e3&&S.z+Ls>M*1e3&&S.z-Ls<M*1e3+1e3)return!0}return!1}function r(p){let w=-1,M=Jc*Jc+1;return t.doors.forEach((E,S)=>{const y=zr(E.tx*1e3+500,E.tz*1e3+500,p.x,p.z);y<M&&(M=y,w=S)}),w}const s=new globalThis.Map;function o(p){let w=s.get(p);if(w)return w;w=new Int16Array(e*e).fill(-1);const M=[p];w[p]=0;for(let E=0;E<M.length;E++){const S=M[E],y=S%e,x=S/e|0;for(const[v,A]of[[1,0],[-1,0],[0,1],[0,-1]]){const D=y+v,k=x+A;if(D<0||k<0||D>=e||k>=e)continue;const L=k*e+D;w[L]>=0||t.npcSolid[L]||(w[L]=w[S]+1,M.push(L))}}return s.set(p,w),w}function a(p,w,M){for(let E=0;E<p.torches.length;E+=3)if($n(w,M,p.torches[E],p.torches[E+1],UM))return!0;for(const E in p.players){const S=p.players[E];if(S.cage>=0&&$n(w,M,t.cages[S.cage].x,t.cages[S.cage].z,2e3))return!0}return!1}const c=p=>{for(const w in p.players)if(p.players[w].role===Et)return p.players[w]};function l(p){const w=p.tick+1;if(p.phase===Fn)for(const Y in p.players)w-p.players[Y].seen>MM&&(p=hh(p,Number(Y)));let M=p.players,E=p.doors,S=p.locks,y=p.items,x=p.trail,v=p.alerts,A=p.npcs,D=p.spots;const k=(Y,B)=>{M===p.players&&(M={...M}),M[Y]=B},L=p.phase===es,N=c(p),re=N&&Vt(N,"nose")?Qc*2:Qc;for(const Y in p.players){let B=M[Y];if(B.role===Ut)continue;if(B.act>=tl)w>=B.actEnd&&k(Y,B=u(B,B.act-tl));else if(B.act>=el){const ee=B.act-el,ne=Object.keys(M).find(le=>M[le].cage===ee);if(!ne)k(Y,B={...B,act:-1});else if(w>=B.actEnd){const le=M[ne];k(ne,{...le,cage:-1,burnTo:le.hp,x:B.x,z:B.z}),k(Y,B={...B,act:-1})}}else if(B.act>=0){if(E[B.act]||w<p.bellUntil)k(Y,B={...B,act:-1});else if(w>=B.actEnd){const ee=B.act;if(E=E.map((ne,le)=>le===ee?1:ne),S[ee]){const ne=Qo+S[ee]-1;!na(B,ne)&&na(B,ma)&&(Vt(B,"locksmith")&&!(B.used&2)?B={...B,used:B.used|2}:B={...B,bag:il(B.bag,ma)}),S=S.map((le,ve)=>ve===ee?0:le)}k(Y,B={...B,act:-1})}}if(B.cage>=0){if(B.hp>B.burnTo){const ee=B.hp-1;k(Y,B=ee>0?{...B,hp:ee,nextBurn:ee===B.burnTo?w+LM:B.nextBurn}:{...B,hp:0,cage:-1,form:An})}else w>=B.nextBurn&&k(Y,B={...B,burnTo:Math.max(0,B.hp-ns)});continue}if(B.role===Et){const ne=B.run&&(!B.held||Vt(B,"strong_arm"))&&B.d!==qt&&B.stam>0?B.stam-1:w%2?Math.min(df(B),B.stam+1):B.stam;ne!==B.stam&&k(Y,B={...B,stam:ne}),B.charges<Wr(B)&&w>=B.nextCharge&&k(Y,B={...B,charges:B.charges+1,nextCharge:w+lh})}else if(B.hp>0&&!B.by&&L){const ee=a(p,B.x,B.z),ne=Vt(B,"cool")?fh-2:fh,le=ee?Math.min(Ws,B.melt+ne):Math.max(0,B.melt-(w%2?NM:0)),ve=ee?w+(Vt(B,"dry_goo")?yt(10):re):B.trailUntil;if((le!==B.melt||ve!==B.trailUntil)&&k(Y,B={...B,melt:le,trailUntil:ve}),B.melt>=Ws&&B.form===ci){const Me=f(B,y);y=Me.items,k(Y,B=Me.p)}B.trailUntil>w&&B.d!==qt&&w%FM===0&&(x=[...x,B.x,B.z,w])}if(B.role===Lt&&B.cage<0&&!B.by)for(let ee=0;ee<S.length;ee++)S[ee]&&B.bag.includes(Qo+S[ee]-1)&&$n(B.x,B.z,t.doors[ee].tx*1e3+500,t.doors[ee].tz*1e3+500,OM)&&(S=S.map((ne,le)=>le===ee?0:ne));if(B.d===qt||!Pi(B,w))continue;let he;B.role===Et?he=B.run&&(!B.held||Vt(B,"strong_arm"))&&B.stam>0?xM:vM:(he=gM,Vt(B,"quick")&&(he=he*110/100),B.form===An&&(he=he*60/100),B.melt>=Ws/2&&(he=he*80/100),L&&a(p,B.x,B.z)&&(he=he*60/100),he=Math.trunc(he));const te=Math.trunc(mM[B.d]*he/1e3),X=Math.trunc(_M[B.d]*he/1e3),U=E===p.doors?p:{...p,doors:E},F=B.form===An;let q=B.x,W=B.z;n(U,q+te,W+X,F)?(n(U,q+te,W,F)||(q+=te),n(U,q,W+X,F)||(W+=X)):(q+=te,W+=X),(q!==B.x||W!==B.z)&&k(Y,B={...B,x:q,z:W})}for(const Y in M){const B=M[Y];if(!B.by)continue;const he=M[B.by];!he||he.held!==Number(Y)?k(Y,{...B,by:0}):(he.x!==B.x||he.z!==B.z)&&k(Y,{...B,x:he.x,z:he.z})}if(L){const Y=[];for(let X=0;X<y.length;X+=3)y[X]===Pm&&Y.push(X);const B=N&&Vt(N,"watchman")?6e3:4e3;let he=-1;A=A.map((X,U)=>{let F=X,q=-1,W=-1;for(const I of Y)if($n(F.x,F.z,y[I+1],y[I+2],7e3)){W=I,q=Math.floor(y[I+2]/1e3)*e+Math.floor(y[I+1]/1e3);break}if(W>=0&&$n(F.x,F.z,y[W+1],y[W+2],700))return F.set!==3||F.wait<w-1?{...F,wait:w+GM,say:w,set:3,line:Xn(w,U)%5}:w>=F.wait?(he=W,{...F,set:0,wait:w}):F;if(q<0){if(w<F.wait)return F;if(Math.floor(F.z/1e3)*e+Math.floor(F.x/1e3)===F.goal){const T=Dm(p)?t.hall:t.npcs[U].goals,$=T[Xn(w,U,7)%T.length];return{...F,goal:$,wait:w+yt(3)+Xn(w,U)%yt(6)}}q=F.goal}const ee=o(q),ne=Math.floor(F.x/1e3),le=Math.floor(F.z/1e3);let ve=ne,Me=le,Ne=ee[le*e+ne]<0?16384:ee[le*e+ne];for(const[I,T]of[[1,0],[-1,0],[0,1],[0,-1]]){const $=ee[(le+T)*e+ne+I];$>=0&&$<Ne&&(Ne=$,ve=ne+I,Me=le+T)}const O=t.doorAt[Me*e+ve];O&&!E[O-1]&&(E=E.map((I,T)=>T===O-1?1:I));const Je=ve*1e3+500,Pe=Me*1e3+500,Ue=Je-F.x,ue=Pe-F.z,Ae=Math.abs(Ue)+Math.abs(ue);if(Ae===0)return F;const xe=Math.min(bM,Ae);return{...F,x:F.x+Math.trunc(Ue*xe/Ae),z:F.z+Math.trunc(ue*xe/Ae)}}),he>=0&&(y=y.filter((X,U)=>U<he||U>=he+3));const te={};A=A.map((X,U)=>{let F=X;for(const q in M){const W=M[q];if(W.role!==Lt||W.hp<=0||W.by||W.cage>=0||W.d===qt)continue;const ee=Vt(W,"discreet")?B>>1:B;let ne=0;W.form===An||!W.mask?ne=$n(F.x,F.z,W.x,W.z,ee)?40:0:W.outfit?ne=0:W.mask===fn?ne=$n(F.x,F.z,W.x,W.z,2e3)?8:0:ne=$n(F.x,F.z,W.x,W.z,1500)?4:0,ne&&(te[q]=(te[q]??0)+ne,W.sus+te[q]>=_a&&w>=F.cool&&(v=[...v,W.x,W.z,w],F={...F,say:w,set:W.form===An?2:0,line:Xn(w,U,Number(q))%(W.form===An?5:25),cool:w+yt(10)},te[q]=-_a))}return F});for(const X in M){const U=M[X];if(U.role!==Lt)continue;const F=te[X]===void 0?Math.max(0,U.sus-(w%2?5:0)):Math.max(0,Math.min(_a,U.sus+te[X]));F!==U.sus&&k(X,{...U,sus:F})}D.some(X=>X&&X<=w)&&(D=D.map(X=>X&&X<=w?0:X)),x.length&&x[2]<w-Qc*2&&(x=x.slice(3)),v.length&&v[2]<w-Im&&(v=v.slice(3))}let z={...p,tick:w,players:M,doors:E,locks:S,items:y,trail:x,alerts:v,npcs:A,spots:D};if(L){const Y=Object.values(M).filter(B=>B.role===Lt);(w>=p.started+p.length||Y.length&&Y.every(B=>B.hp<=0))&&(z={...z,phase:pa,winner:cf,ended:w})}return z}function f(p,w){const M=Vt(p,"deep_pocket")?2:1,E=[...w];p.mask&&E.push(p.mask,p.x,p.z);let S=0;const y=p.bag.map((x,v)=>x?S<M?(S++,x):(E.push(x,p.x+(v-1)*400,p.z+400),0):0);return{p:{...p,form:An,act:-1,mask:0,bag:y},items:E}}function u(p,w){if(!m(p,w))return{...p,act:-1};const M=Js[w];let E=p.bag,S=p.mask;for(const[y,x]of M.need)for(let v=0;v<x;v++)y===fn&&!E.includes(fn)&&S===fn?S=0:E=il(E,y);return(M.out===fn||M.out===ts)&&!S?S=M.out:E=ia(E,M.out)??E,{...p,act:-1,bag:E,mask:S}}function m(p,w){const M=Js[w];if(!M)return!1;for(const[E,S]of M.need)if(p.bag.filter(x=>x===E).length+(E===fn&&p.mask===fn?1:0)<S)return!1;return!0}function _(p,w){if(p.$==="join"){const S=$M(p.name),y=w.players[p.pid];if(y)return y.name===S?w:{...w,players:{...w.players,[p.pid]:{...y,name:S,seen:w.tick}}};const x=w.phase===Fn&&nl(w,Lt)<af?Lt:Ut,v={...dh(S,w.tick),role:x},A={...w,players:{...w.players,[p.pid]:v},order:[...w.order,p.pid]};return{...A,players:{...A.players,[p.pid]:b(A,p.pid,v)}}}if(!w.players[p.pid])return w;w.players[p.pid].seen!==w.tick&&(w={...w,players:{...w.players,[p.pid]:{...w.players[p.pid],seen:w.tick}}});const M=w.players[p.pid],E=(S,y={})=>({...w,...y,players:{...w.players,[p.pid]:S}});switch(p.$){case"here":return w;case"leave":return hh(w,p.pid);case"team":{if(w.phase!==Fn||M.role===p.r||p.r>Ut||p.r===Lt&&nl(w,Lt)>=af||p.r===Et&&nl(w,Et)>=1)return w;const S=E({...M,role:p.r});return{...S,players:{...S.players,[p.pid]:b(S,p.pid,S.players[p.pid])}}}case"start":return w.phase!==Fn||hi(w)!==p.pid?w:h({...w,phase:es,started:w.tick,length:(Cm.includes(p.mins)?p.mins:60)*60*vi,winner:0},!0);case"lobby":return w.phase!==Fn&&hi(w)===p.pid?h({...w,phase:Fn,winner:0},!1):w;case"role":return p.r>Et||M.role===Ut||M.held||M.by||M.cage>=0||M.hp<=0?w:E({...M,role:p.r,act:-1,form:ci,mask:0,charges:tu});case"dir":return M.d===p.d||p.d>qt?w:E({...M,d:p.d,act:p.d===qt?M.act:-1});case"run":return M.run===p.on?w:E({...M,run:p.on})}if(M.role===Ut||w.phase===pa)return w;switch(p.$){case"melt":return d(w,p.pid,M);case"act":return C(w,p.pid,M);case"door":return g(w,p.pid,M);case"torch":{if(M.role!==Et||!Pi(M,w.tick)||!M.charges||w.phase!==es)return w;let S=[...w.torches,M.x,M.z,w.tick];S.length/3>Wr(M)&&(S=S.slice(3));const y=M.charges===Wr(M)?w.tick+lh:M.nextCharge;return E({...M,charges:M.charges-1,nextCharge:y},{torches:S})}case"craft":return M.role!==Lt||!Pi(M,w.tick)||M.form!==ci||!m(M,p.r)?w:E({...M,d:qt,act:tl+p.r,actStart:w.tick,actEnd:w.tick+PM});case"drop":{const S=M.bag[p.slot];return!S||M.role!==Lt||!Pi(M,w.tick)?w:E({...M,bag:M.bag.map((y,x)=>x===p.slot?0:y)},{items:[...w.items,S,M.x,M.z]})}case"item":return R(w,p.pid,M,p.slot)}return w}function g(p,w,M){if(!Pi(M,p.tick)||M.form===An)return p;const E=r(M);if(E<0)return p;if(p.doors[E]){const x=t.doors[E];return i(p,x.tx,x.tz)?p:{...p,doors:p.doors.map((v,A)=>A===E?0:v)}}if(M.role===Et)return{...p,doors:p.doors.map((x,v)=>v===E?1:x)};if(p.tick<p.bellUntil||M.act===E)return p;let S=Vt(M,"slippery")?yt(1):RM;const y=p.locks[E];if(y&&!na(M,Qo+y-1)){if(!na(M,ma))return p;S=CM}return{...p,players:{...p.players,[w]:{...M,d:qt,act:E,actStart:p.tick,actEnd:p.tick+S}}}}function b(p,w,M){let E=t.spawnX+500,S=t.spawnZ+500;if(M.role===Et)E=t.hunterX,S=t.hunterZ;else{const y=p.order.filter(x=>p.players[x]&&p.players[x].role===M.role).indexOf(w);for(let x=Math.max(0,y)+(M.role===Ut?10:0);x<y+60;x++){const v=x%5,A=v%2?1:-1,D=t.spawnX+500+A*(v+1>>1)*1200,k=t.spawnZ+500+Math.floor(x/5)%6*1200;if(!n(p,D,k)){E=D,S=k;break}}}return{...M,x:E,z:S}}function h(p,w){const M={...p,doors:t.doors.map(()=>0),locks:t.doors.map(S=>S.lock),torches:[],trail:[],alerts:[],delivered:0,bellUntil:0,spots:[],items:[],npcs:[]};if(w){const S=[],y=new Set;for(let v=1;v<=3;v++){const A=[];for(let D=0;D<t.keySpots.length;D+=3)t.keySpots[D+2]<v&&!y.has(D)&&A.push(D);for(let D=0;D<BM&&A.length;D++){const k=A.splice(Xn(p.tick,v,D)%A.length,1)[0];y.add(k),S.push(Qo+v-1,t.keySpots[k],t.keySpots[k+1])}}const x=Array.from({length:t.pieces.length/2},(v,A)=>A);for(const v of La){const A=x.splice(Xn(p.tick,v)%x.length,1)[0];S.push(v,t.pieces[A*2],t.pieces[A*2+1])}M.items=S,M.spots=t.spots.filter((v,A)=>A%3===0).map(()=>0),M.npcs=t.npcs.map((v,A)=>{const D=v.goals[Xn(p.tick,A)%v.goals.length];return{kind:v.kind,x:D%t.size*1e3+500,z:Math.floor(D/t.size)*1e3+500,goal:D,wait:0,say:-999,set:0,line:0,cool:0}})}const E={};for(const S in p.players){const y=p.players[S],x=y.role===Et?eu.length:Qf.length,v=Xn(p.tick,Number(S))%x,A=(v+1+Xn(p.tick,Number(S),3)%(x-1))%x;let D={...dh(y.name,y.seen),role:y.role,perks:w&&y.role!==Ut?[v,A]:[]};D=b(M,Number(S),D),y.role===Et&&(D={...D,stam:df(D),charges:Wr(D)}),E[S]=D}return{...M,players:E}}function d(p,w,M){if(M.role!==Lt||!Pi(M,p.tick))return p;if(M.form===ci){const E=f(M,p.items);return{...p,items:E.items,players:{...p.players,[w]:E.p}}}return n(p,M.x,M.z)||M.melt>=Ws*6/10?p:{...p,players:{...p.players,[w]:{...M,form:ci,reformEnd:p.tick+IM}}}}function R(p,w,M,E){const S=M.bag[E];if(!S||M.role!==Lt||!Pi(M,p.tick))return p;const y=M.bag.map((v,A)=>A===E?0:v),x=(v,A={})=>({...p,...A,players:{...p.players,[w]:v}});if(S===fn||S===ts)return M.form===An?p:x({...M,mask:S,bag:M.mask?y.map((v,A)=>A===E?M.mask:v):y});if(S===ch){for(let v=0;v<p.torches.length;v+=3)if($n(M.x,M.z,p.torches[v],p.torches[v+1],2e3))return x({...M,bag:y},{torches:p.torches.filter((A,D)=>D<v||D>=v+3)});return x({...M,bag:y,melt:0})}return x({...M,bag:y},{items:[...p.items,S,M.x,M.z]})}function C(p,w,M){if(!Pi(M,p.tick))return p;const E={...p.players},S=(z,Y,B)=>$n(M.x,M.z,z,Y,B),y=()=>t.cages.findIndex(z=>S(z.x,z.z,Jc)),x=z=>Object.keys(p.players).find(Y=>p.players[Y].cage===z);if(M.role===Et){if(M.held){const te=p.players[M.held];if(E[w]={...M,held:0},!te)return{...p,players:E};const X=y();if(X>=0&&!x(X)){const U=(Math.ceil(te.hp/ns)-1)*ns;E[M.held]={...te,by:0,cage:X,x:t.cages[X].x,z:t.cages[X].z,d:qt,burnTo:U,nextBurn:p.tick,act:-1}}else E[M.held]={...te,by:0};return{...p,players:E}}if(S(t.bell.x,t.bell.z,ta)&&p.tick>=M.bellReady){const te=p.doors.map((X,U)=>X&&!i(p,t.doors[U].tx,t.doors[U].tz)?0:X);return E[w]={...M,bellReady:p.tick+(Vt(M,"bell_ringer")?uh/2:uh)},{...p,players:E,doors:te,bellUntil:p.tick+HM}}let z="",Y=ea*ea+1,B=-1;for(const te in p.players){const X=p.players[te];if(X.role!==Lt||X.by||X.cage>=0||X.hp<=0)continue;const U=zr(M.x,M.z,X.x,X.z);U<Y&&(Y=U,z=te)}if(p.npcs.forEach((te,X)=>{const U=zr(M.x,M.z,te.x,te.z);U<Y&&(Y=U,B=X,z="")}),B>=0){E[w]={...M,stunUntil:p.tick+zM,d:qt};const te=p.npcs.map((X,U)=>U===B?{...X,say:p.tick,set:1,line:Xn(p.tick,U)%15}:X);return{...p,players:E,npcs:te}}if(!z)return p;const he=p.players[z];return Vt(he,"cheeky")&&!(he.used&1)?(E[z]={...he,used:he.used|1},E[w]={...M,stunUntil:p.tick+yt(1)},{...p,players:E}):(E[w]={...M,held:Number(z),act:-1},E[z]={...he,by:w,act:-1,x:M.x,z:M.z},{...p,players:E})}const v=y();if(v>=0&&x(v)&&x(v)!==String(w))return E[w]={...M,d:qt,act:el+v,actStart:p.tick,actEnd:p.tick+DM},{...p,players:E};if(S(t.throne.x,t.throne.z,ta)){let z=p.delivered,Y=M.bag;if(La.forEach((B,he)=>{Y.includes(B)&&(z|=1<<he,Y=il(Y,B))}),z===7&&M.mask&&M.form===ci)return E[w]={...M,bag:Y,x:t.throne.x,z:t.throne.z,d:qt},{...p,players:E,delivered:z,phase:pa,winner:yM,ended:p.tick};if(z!==p.delivered)return E[w]={...M,bag:Y},{...p,players:E,delivered:z}}const A=t.racks.find(z=>S(z.x,z.z,ta));if(A&&M.form===An)return E[w]={...M,outfit:M.outfit===A.kind?0:A.kind},{...p,players:E};const D=M.form===An?Vt(M,"deep_pocket")?2:1:Jf,k=qM(M)<D;if(S(t.well.x,t.well.z,ta)&&k&&M.form===ci)return E[w]={...M,bag:ia(M.bag,ch)},{...p,players:E};let L=-1,N=-1,re=ea*ea+1;for(let z=0;z<p.items.length;z+=3){const Y=zr(M.x,M.z,p.items[z+1],p.items[z+2]);Y<re&&(re=Y,L=z)}for(let z=0;z<t.spots.length;z+=3){if(p.spots[z/3])continue;const Y=zr(M.x,M.z,t.spots[z+1],t.spots[z+2]);Y<re&&(re=Y,N=z,L=-1)}if(L>=0){const z=p.items[L],Y=p.items.filter((B,he)=>he<L||he>=L+3);return(z===fn||z===ts)&&!M.mask&&M.form===ci?(E[w]={...M,mask:z},{...p,players:E,items:Y}):k?(E[w]={...M,bag:ia(M.bag,z)},{...p,players:E,items:Y}):p}if(N>=0&&k){E[w]={...M,bag:ia(M.bag,t.spots[N])};const z=p.spots.map((Y,B)=>B===N/3?p.tick+VM:Y);return{...p,players:E,spots:z}}return p}return{on_tick:l,on_post:_,blocked:n}}function hh(t,e){if(!t.players[e])return t;const n={};for(const i in t.players){if(Number(i)===e)continue;const r=t.players[i];n[i]=r.held===e?{...r,held:0}:r.by===e?{...r,by:0}:r}return{...t,players:n,order:t.order.filter(i=>i!==e)}}const Xr=["T#######################T#######################T","#,,,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#,,z,,|,,,k,|,,,,,,,,,,,K,,,,,,,,,,,|,,,,,|,,,k,#","#,,,n,|,,p,,|,,,,,,,,,,,,,,,,,,,,,,,|,,p,,|,,,,,#","#,p,,,|,,,,,|,,,,,,,,,,,,,,,,,p,,,,,|,,,,,|,,p,,#","#,,,,,|,,,,,|,,,,,,,k,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#,k,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,k,,,|,,,,,#","#,,,,,|,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,|,,,,,#","#||D|||||2||||||||||||||3||||||||||||||1|||||2||#","#....m........................m...............k.#","#.k...............m.........................m...#","#|||||D|||||||||||||||||D|||||||||||||||||1|||||#","#,,,,,,,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#,y,c,,,,p,,|,k,,,,,,,,,,,,,,,,,,,k,|,,,,,,,,,x,#","#,,,,,,,,c,,|,,,n,,,,,,,,,,,n,,,,,,,|,,,p,,,,,k,#","T,,,,,,,,,,,|,,,,,p,,,,,,,,,,,,,,,,,|,,,,,,,,,,,T","#|||||D||||||,,,,,,,,,,,,,k,,,,,,,,,||||||D|||||#","#,,,,,,,,,,,|,,,,,,,,,n,,,,,,,,,,,,,|,,,,,,,,,,,#","#,,,,,,,k,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#,,c,,,,,,,,D,,,,,,,,,,,,,,,,,p,,,,,|,,,,,,,p,,,#","#,,,,,,,c,k,|,,,,,,n,,,,,,,,,,,,n,,,|,,k,,,,,,,,#","#,,,,,,,,,,,|,,,,,,,,,,,,,,,,,,,,,,,|,,,,,,,,,,,#","#|||||D|||||||||||||||||D|||||||||||||||||1|||||#","#...............................................#","#.......w...................................w...#","#...........m...................k...............#","#...W...........k.......m...............A.......#","#...................................m...........#","#..k................w.......w................k..#","#...............................................#","T#######################D#######################T"],jM={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate",1:"fence_gate",2:"fence_gate",3:"fence_gate"},ph={D:0,1:1,2:2,3:3},KM=["","#e8453c","#3f7fe0","#f2c43a"],ZM=new Set(["K","p","x","y","z","n","c"]),mh=/[KWApkxyznmcw]/,JM=["servant","cook","noble","guard"],QM=[[0,"ncm"],[0,"ncm"],[0,"cm"],[0,"nm"],[1,"c"],[1,"c"],[2,"n"],[2,"n"],[2,"nm"],[3,"wm"],[3,"wm"],[3,"w"]];function eS(t,e,n){const i=Xr.length,r=Xr[0].length,s=t.size;for(const v of Xr)if(v.length!==r)throw new Error("castle rows differ in length");for(let v=-3;v<i+4;v++)for(let A=-3;A<r+3;A++){const D=e+A,k=n+v;if(!t.inBounds(D,k))continue;const L=k*s+D;t.objects[L]=null,(t.ground[L]===Nt.Water||t.ground[L]===Nt.Sand)&&(t.ground[L]=Nt.Grass)}for(let v=i+3;v<i+11;v++)for(let A=(r>>1)-6;A<=(r>>1)+6;A++)t.inBounds(e+A,n+v)&&(t.objects[(n+v)*s+e+A]=null);const o=[],a={},c=[],l=new Uint8Array(s*s);for(let v=0;v<i;v++)for(let A=0;A<r;A++){const D=Xr[v][A],k=e+A,L=n+v,N=L*s+k;D===","||ZM.has(D)?t.floor[N]=vn.Wood:(D==="."||mh.test(D))&&(t.floor[N]=vn.Cobble),mh.test(D)&&(a[D]??(a[D]=[])).push(k,L),"xyz".includes(D)&&c.push({x:k*1e3+500,z:L*1e3+500,kind:"xyz".indexOf(D)+1}),D==="W"&&t.place("well",k,L,()=>.5),"T#|".includes(D)&&(l[N]=1);const re=jM[D];re&&(t.place(re,k,L,()=>.5),D in ph&&o.push({tx:k,tz:L,lock:ph[D]}))}const f=(v,A)=>[v*1e3+500,A*1e3+500],u=v=>({x:f(a[v][0],a[v][1])[0],z:f(a[v][0],a[v][1])[1]}),m=new Uint8Array(s*s),_=new Uint16Array(s*s);o.forEach((v,A)=>_[v.tz*s+v.tx]=A+1);for(let v=0;v<s;v++)for(let A=0;A<s;A++){const D=v*s+A,k=t.objectAt(A,v);m[D]=!_[D]&&(!t.walkable(A,v)||k&&k.def.radius>=.2)?1:0}const g=m.slice();for(const v of o)v.lock&&(g[v.tz*s+v.tx]=1);const b=new Int8Array(s*s).fill(-1);for(let v=0;v<=3;v++){const A=[];if(v===0){const D=(n+i+2)*s+e+(r>>1);b[D]=0,A.push(D)}else for(let D=0;D<s*s;D++)b[D]>=0&&A.push(D);for(let D=0;D<A.length;D++){const k=A[D],L=k%s,N=k/s|0;for(const[re,z]of[[1,0],[-1,0],[0,1],[0,-1]]){const Y=(N+z)*s+L+re;if(L+re<0||N+z<0||L+re>=s||N+z>=s||b[Y]>=0||m[Y])continue;const B=_[Y]?o[_[Y]-1]:null;B&&B.lock>v||(b[Y]=v,A.push(Y))}}}const h=[],d=a.k??[];for(let v=0;v<d.length;v+=2)h.push(...f(d[v],d[v+1]),Math.max(0,b[d[v+1]*s+d[v]]));for(let v=0;v<10;v++){const A=v/10*Math.PI*2,D=Math.round(e+r/2+Math.cos(A)*(r/2+5)),k=Math.round(n+i/2+Math.sin(A)*(i/2+5));for(let L=0;L<4;L++){const N=(k+L)*s+D;if(t.inBounds(D,k+L)&&!m[N]&&b[N]===0){h.push(...f(D,k+L),0);break}}}const R={twig_bush:1,grass:2,berry_bush:3,stones:4},C=[],p=e+r/2,w=n+i/2;for(let v=0;v<s;v++)for(let A=0;A<s;A++){const D=t.objectAt(A,v),k=D&&R[D.def.id];!k||Math.hypot((A-p)/(r/2+14),(v-w)/(i/2+14))>1||k===2&&(A*7+v*13)%4||C.push(k,...f(A,v))}const M=v=>{const A=[];for(const D of v){const k=a[D]??[];for(let L=0;L<k.length;L+=2)b[k[L+1]*s+k[L]]===0&&A.push(k[L+1]*s+k[L])}return A},E=QM.map(([v,A])=>({kind:v,goals:M(A)})),S=M("n").filter(v=>{const A=v%s-e,D=Math.floor(v/s)-n;return A>12&&A<36&&D>11&&D<22}),y=a.p??[];return{map:{size:s,solid:m,npcSolid:g,opaque:l,doorAt:_,doors:o,spawnX:(e+(r>>1))*1e3,spawnZ:(n+i+6)*1e3,hunterX:u("A").x-3e3,hunterZ:u("A").z,cages:[[-2,5],[r+1,5],[-2,i-6],[r+1,i-6]].map(([v,A])=>({x:(e+v)*1e3+500,z:(n+A)*1e3+500})),spots:C,pieces:y.flatMap((v,A)=>A%2?[]:f(v,y[A+1])),keySpots:h,throne:u("K"),well:u("W"),bell:u("A"),racks:c,npcs:E,hall:S}}}const hf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",nu=5;function tS(){let t="";for(let e=0;e<nu;e++)t+=hf[Math.floor(Math.random()*hf.length)];return t}function Um(t){const e=t.toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===nu&&[...e].every(n=>hf.includes(n))?e:null}const nS=t=>`svh${t}#5648`,Nm="vs-name",_h=["Wobble","Jelly","Puddin","Gloop","Squish","Blub","Mochi","Drip","Goo","Bloop"];function pf(){return localStorage.getItem(Nm)||_h[Math.floor(Math.random()*_h.length)]}const gh=t=>pm(t).toDataURL();let Da="",iu="";function km(){Da||(Da=gh("player"),iu=gh("scarecrow"))}function lt(t,e="",n=""){const i=document.createElement(t);return e&&(i.className=e),n&&(i.textContent=n),i}function iS(t){km();const e=lt("div","vs-panel vs-start"),n=lt("div","vs-logo");n.innerHTML=`<img src="${Da}"><span>vs</span><img src="${iu}">`;const i=lt("input","vs-input");i.maxLength=lf,i.placeholder="Your name",i.value=pf();const r=lt("button","vs-btn big","Create room"),s=lt("div","vs-row"),o=lt("input","vs-input code");o.maxLength=nu+2,o.placeholder="Code";const a=lt("button","vs-btn","Join");s.append(o,a),e.append(n,i,r,s),document.body.append(e);const c=()=>{const f=i.value.trim().slice(0,lf)||pf();return localStorage.setItem(Nm,f),f};r.onclick=()=>t(c(),null);const l=()=>{const f=Um(o.value);if(!f){o.classList.remove("bad"),o.offsetWidth,o.classList.add("bad");return}t(c(),f)};a.onclick=l,o.onkeydown=f=>{f.key==="Enter"&&l()},i.onkeydown=f=>{f.key==="Enter"&&t(c(),null)},i.focus()}class rS{constructor(e,n,i,r){j(this,"panel",lt("div","vs-panel vs-lobby"));j(this,"menu",lt("div","vs-panel vs-menu"));j(this,"sig","");j(this,"menuOpen",!1);j(this,"mins",60);this.code=e,this.pid=n,this.act=i,this.dev=r,km(),document.body.append(this.panel,this.menu),this.menu.style.display="none"}link(){return`${location.origin}${location.pathname}?code=${this.code}`}toggleMenu(e){if(this.menuOpen=!this.menuOpen,this.menu.style.display=this.menuOpen?"flex":"none",!this.menuOpen)return;if(this.menu.replaceChildren(),hi(e)===this.pid&&e.phase!==Fn){const r=lt("button","vs-btn","Back to lobby");r.onclick=()=>{this.act.toLobby(),this.toggleMenu(e)},this.menu.append(r)}const n=lt("button","vs-btn","Leave room");n.onclick=()=>this.act.leave();const i=lt("button","vs-btn ghost","Back");i.onclick=()=>this.toggleMenu(e),this.menu.append(n,i)}update(e){if(e.phase!==Fn){this.panel.style.display="none",this.sig="";return}this.panel.style.display="flex";const n=JSON.stringify([e.order,e.order.map(C=>{var p,w;return[(p=e.players[C])==null?void 0:p.role,(w=e.players[C])==null?void 0:w.name]})]);if(n===this.sig)return;this.sig=n;const i=e.players[this.pid],r=hi(e)===this.pid,s=this.panel;s.replaceChildren();const o=lt("div","vs-code");o.append(lt("span","",this.code));const a=lt("button","vs-btn small","🔗");a.title="Copy link",a.onclick=()=>{var C;(C=navigator.clipboard)==null||C.writeText(this.link()),a.textContent="✓",setTimeout(()=>a.textContent="🔗",1200)},o.append(a),s.append(o);const c=(C,p,w)=>{const M=lt("div","vs-team"+((i==null?void 0:i.role)===C?" mine":"")),E=e.order.filter(x=>{var v;return((v=e.players[x])==null?void 0:v.role)===C}),S=lt("div","vs-team-head");S.innerHTML=`<img src="${p}"><b>${E.length}/${w}</b>`,M.append(S);for(let x=0;x<w;x++){const v=E[x],A=lt("div","vs-slot"+(v?"":" empty"));v&&(A.textContent=e.players[v].name,v===hi(e)&&A.prepend(lt("i","crown","👑")),v===this.pid&&A.classList.add("me")),M.append(A)}const y=E.length>=w;return i&&i.role!==C&&!y&&(M.classList.add("pick"),M.title=C===Et?"Be the hunter":"Be a slime",M.onclick=()=>this.act.team(C)),M},l=lt("div","vs-teams");l.append(c(Lt,Da,af),c(Et,iu,1)),s.append(l);const f=e.order.filter(C=>{var p;return((p=e.players[C])==null?void 0:p.role)===Ut}),u=lt("div","vs-watch"+((i==null?void 0:i.role)===Ut?" mine":""));u.append(lt("span","eye","👁"));for(const C of f){const p=lt("span","vs-chip"+(C===this.pid?" me":""),e.players[C].name);C===hi(e)&&p.prepend(lt("i","crown","👑")),u.append(p)}i&&i.role!==Ut&&(u.classList.add("pick"),u.title="Watch",u.onclick=()=>this.act.team(Ut)),s.append(u);const m=e.order.filter(C=>{var p;return((p=e.players[C])==null?void 0:p.role)===Lt}).length,_=e.order.filter(C=>{var p;return((p=e.players[C])==null?void 0:p.role)===Et}).length,g=this.dev||m>=1&&_===1,b=lt("div","vs-len");b.append(lt("span","clock","⏳"));for(const C of Cm){const p=lt("button","vs-btn small"+(C===this.mins?" on":""),String(C));p.title=`${C} min`,p.disabled=!r,p.onclick=()=>{this.mins=C,this.sig=""},b.append(p)}s.append(b);const h=lt("button","vs-btn big","Start");h.disabled=!r||!g,r||(h.title="The host starts"),h.onclick=()=>this.act.start(this.mins);const d=lt("button","vs-btn ghost","Leave");d.onclick=()=>this.act.leave();const R=lt("div","vs-row");R.append(d,h),s.append(R)}}const sS=["Did that man just... jiggle?","Sir, you're dripping on the carpet.","Strange. My pudding has legs.","Is it raining indoors again?","That guard is wobbling. Must be the wine.","Excuse me, your face is sliding.","Who let the jelly out of the kitchen?","I could swear that barrel blinked.","Hmm. Smells like wet bread.","Your shoes are... where are your shoes?","Mother always said never trust a shiny nobleman.","Did someone spill the soup? It's moving.","Odd fellow. Very... round.","He ate the doormat. The whole doormat.","Was that a squelch? I heard a squelch.","Sir, your mask is upside down.","I'm telling the cook her jelly escaped again.","Funny, I don't remember hiring anyone blue.","That's no way to walk up stairs. Or to walk at all.","Bless you. Wait, was that a sneeze or a bubble?","I've seen slimes before, you know. Not that you are one. Are you?","Lovely complexion. Very... translucent.","Hey! Stop melting on the tapestry!","Somebody fetch a bucket. And maybe a guard.","The floor is sticky. Why is the floor sticky?"],oS=["Sir, my face is my own, thank you.","Poke me again and I'm calling my mother.","Yes, I'm solid. Want to check my teeth too?","I am a cook. That's gravy, not slime.","Personal space, hunter. Personal space.","Twenty years in this castle and nobody ever poked me before.","If I were a slime, would I be this sweaty?","Careful, that nose is real and it bruises.","I'm ticklish! Stop it!","You missed a spot. The slime went that way. Probably.","Do I look wobbly to you? Don't answer that.","I'll have you know I'm mostly bones.","Another inspection? I'll start charging.","The only thing green here is your judgement.","Not a slime. Just had a long day."],aS=["Step back from the fire, friend, you're getting runny.","Is he sweating or is he... leaking?","Close the window, the duke is evaporating.","Too much soup, not enough man.","He's going all gooey by the hearth again."],cS=["Did he just eat the candle?","That was my hat!","Manners! We use plates here!","He swallowed the key. Whole. Without chewing.","Is that... chewing? With his whole body?"],$r={1:"item_twig",2:"item_cut_grass",3:"item_berries",4:"item_stone",5:"item_crude_mask",6:"item_painted_mask",7:"item_lockpick",8:"item_water_bucket",9:"item_bait",10:"item_key_red",11:"item_key_blue",12:"item_key_yellow",13:"item_crown",14:"item_sceptre",15:"item_seal"},Ds={1:"Twig",2:"Grass",3:"Berries",4:"Stone",5:"Crude mask",6:"Painted mask",7:"Lockpick",8:"Bucket of water",9:"Pudding bait",10:"Red key",11:"Blue key",12:"Yellow key",13:"Crown",14:"Sceptre",15:"Royal seal"},vh={slippery:["💧","Slippery: opens doors in 1 s"],deep_pocket:["👝","Deep pocket: a puddle keeps 2 things"],cool:["❄️","Cool: melts slower"],discreet:["🤫","Discreet: people notice from half as far"],quick:["💨","Quick: a bit faster"],cheeky:["😜","Cheeky: slips out of the hunter’s hand once"],dry_goo:["🏜️","Dry goo: the trail lasts 10 s"],locksmith:["🗝️","Locksmith: the first lockpick doesn’t break"],nose:["👃","Nose: the trail lasts twice as long"],torchbearer:["🔥","Torchbearer: one more torch"],strong_arm:["💪","Strong arm: runs while carrying"],lungs:["🫁","Lungs: runs longer"],bell_ringer:["🔔","Bell ringer: the bell comes back twice as fast"],watchman:["👁️","Watchman: people notice from farther"]},lS=["","vs_rack_guard","vs_rack_cook","vs_rack_noble"],fS=["","Guard’s clothes","Cook’s clothes","Noble’s clothes"],xh=new Map;function Us(t){let e=xh.get(t);return e||xh.set(t,e=pm(t).toDataURL()),e}function Pt(t,e="",n){const i=document.createElement(t);return e&&(i.className=e),n==null||n.append(i),i}const uS=t=>{const e=Math.ceil(t/vi);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};class dS{constructor(e){j(this,"top",Pt("div","vs-top",document.body));j(this,"clock",Pt("span","vs-clock",this.top));j(this,"pieces",La.map(e=>{const n=Pt("img","vs-piece",this.top);return n.src=Us($r[e]),n.title=Ds[e],n}));j(this,"feast",Pt("span","vs-flag",this.top));j(this,"bottom",Pt("div","vs-bottom",document.body));j(this,"end",Pt("div","vs-panel vs-end",document.body));j(this,"sig","");j(this,"endSig","");this.act=e,this.feast.textContent="🍰",this.feast.title="The banquet: everyone in the hall",this.end.style.display="none"}update(e,n,i){const r=e.players[n],s=e.phase!==0&&!!r;if(this.top.style.display=e.phase===0?"none":"flex",this.bottom.style.display=s&&r.role!==2?"flex":"none",e.phase===0){this.end.style.display="none",this.endSig="";return}if(this.clock.textContent=uS(e.phase===es?XM(e):0),this.pieces.forEach((c,l)=>c.classList.toggle("got",!!(e.delivered&1<<l))),this.feast.style.display=Dm(e)?"inline":"none",this.endBanner(e,n),!r||r.role===2)return;const o=JSON.stringify([r.role,r.bag,r.mask,r.outfit,r.perks,r.form,r.charges,r.role===Et?0:Js.map((c,l)=>this.can(r,l))]);o!==this.sig&&(this.sig=o,this.build(e,n));const a=(c,l)=>{const f=this.bottom.querySelector(c);f&&f.style.setProperty("--f",String(Math.max(0,Math.min(1,l))))};if(r.role===Lt)a(".melt",r.melt/Ws),a(".sus",r.sus/_a);else{a(".breath",r.stam/df(r));const c=Math.max(0,r.nextCharge-e.tick);a(".torch-next",r.charges>=Wr(r)?1:1-c/(20*vi)),a(".bell",r.bellReady<=e.tick?1:1-(r.bellReady-e.tick)/(60*vi))}}can(e,n){return Js[n].need.every(([i,r])=>e.bag.filter(s=>s===i).length+(i===fn&&e.mask===fn?1:0)>=r)}build(e,n){const i=e.players[n],r=this.bottom;r.replaceChildren();const s=(a,c,l="")=>{const f=Pt("div","vs-slot2 "+l,r);if(a){const u=Pt("img","",f);u.src=Us(a)}return f.title=c,f},o=(a,c,l)=>{const f=Pt("div","vs-meter "+a,r);return f.title=l,Pt("span","",f).textContent=c,Pt("i","",f),f};if(i.role===Lt){s(i.mask?$r[i.mask]:"",i.mask?Ds[i.mask]:"Mask","mask"+(i.mask?"":" empty-mask")),s(lS[i.outfit],i.outfit?fS[i.outfit]:"Clothes","outfit"),Pt("div","vs-gap",r);for(let a=0;a<Jf;a++){const c=i.bag[a],l=s(c?$r[c]:"",c?Ds[c]:"","bag");Pt("b","num",l).textContent=String(a+1),l.onclick=()=>this.act.use(a),l.oncontextmenu=f=>{f.preventDefault(),this.act.drop(a)}}Pt("div","vs-gap",r),Js.forEach((a,c)=>{const l=s($r[a.out],Ds[a.out]+" ← "+a.need.map(([f,u])=>(u>1?u+" ":"")+Ds[f]).join(" + "),"craft");this.can(i,c)?l.onclick=()=>this.act.craft(c):l.classList.add("off")}),Pt("div","vs-gap",r),o("melt","🫠","Melting"),o("sus","👀","Suspicion")}else{for(let a=0;a<Wr(i);a++)s("item_torch","Torch (R)","torch"+(a<i.charges?"":" off"));o("torch-next","🔥","Next torch"),o("breath","💨","Breath (Shift)"),o("bell","🔔","Alarm bell")}Pt("div","vs-gap",r);for(const a of i.perks){const c=(i.role===Et?eu:Qf)[a],l=Pt("div","vs-perk",r);l.textContent=vh[c][0],l.title=vh[c][1]}}endBanner(e,n){if(e.phase!==pa){this.end.style.display="none",this.endSig="";return}const i=`${e.winner}:${hi(e)===n}`;if(this.end.style.display="flex",i===this.endSig)return;this.endSig=i;const r=this.end;r.replaceChildren();const s=Pt("div","vs-logo",r);if(s.innerHTML=e.winner===cf?`<img src="${Us("vs_hunter")}">`:`<img src="${Us("vs_masked_painted")}"><img src="${Us("item_crown")}">`,Pt("div","vs-end-title",r).textContent=e.winner===cf?"The hunter wins":"A slime is king!",hi(e)===n){const o=Pt("button","vs-btn big",r);o.textContent="Back to lobby",o.onclick=()=>this.act.toLobby()}}}const tc=new URLSearchParams(location.search),Ua=tc.get("dev")==="1",Na=Um(tc.get("code")??""),ao=Na?nS(Na):tc.get("room");ao||iS((t,e)=>{const n=new URLSearchParams(location.search);n.delete("room"),n.set("code",e??tS()),localStorage.setItem("vs-name",t),location.search="?"+n.toString()});let co=0;for(const t of ao??"svhSTART#0000")co=Math.imul(co,31)+t.charCodeAt(0)|0;co=Math.abs(co)%1e5;const en=Oy(112,co);var Lh;for(let t=0;t<en.objects.length;t++)((Lh=en.objects[t])==null?void 0:Lh.def.id)==="mine_entrance"&&(en.objects[t]=null);const hS=Math.floor(en.size/2)-(Xr[0].length>>1),pS=Math.floor(en.size/2)-(Xr.length>>1)-6,mS=eS(en,hS,pS),St=mS.map,bh=YM(St);let ot=Number(sessionStorage.getItem("vs-pid"));ot||(ot=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(ot)));const _S="wss://d3vuwrhag9ia0q.cloudfront.net",gS=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),Xs=tc.get("server")??(gS?"local":"cloud"),vS=Xs==="official"?void 0:Xs==="local"?`ws://${location.hostname}:8080`:Xs==="cloud"?_S:Xs,Ht=ao?new Zl.game({server:vS,room:ao,initial:Lm(St),on_tick:bh.on_tick,on_post:bh.on_post,packer:WM,tick_rate:vi,tolerance:pM,on_desync:t=>console.error("desync",t),smooth:(t,e)=>{const n=e.players[ot];return n?{...t,players:{...t.players,[ot]:n}}:t}}):null;let lo=!1;Ht==null||Ht.on_sync(()=>{lo=!0,Ht.post({$:"join",pid:ot,name:pf()})});Ht&&setInterval(()=>lo&&Ht.post({$:"here",pid:ot}),5e3);const jt=t=>lo&&(Ht==null?void 0:Ht.post(t)),xS=()=>{jt({$:"leave",pid:ot}),setTimeout(()=>location.search="",150)},Ns=Na&&Ht?new rS(Na,ot,{team:t=>jt({$:"team",pid:ot,r:t}),start:t=>jt({$:"start",pid:ot,mins:t}),leave:xS,toLobby:()=>jt({$:"lobby",pid:ot})},Ua):null,bS=new dS({use:t=>jt({$:"item",pid:ot,slot:t}),drop:t=>jt({$:"drop",pid:ot,slot:t}),craft:t=>jt({$:"craft",pid:ot,r:t}),toLobby:()=>jt({$:"lobby",pid:ot})}),Fm=document.getElementById("game"),ka=new mx({canvas:Fm,antialias:!0});ka.setPixelRatio(Math.min(devicePixelRatio,1.5));const In=new _x;In.background=new st("#1a1410");In.add(Yy(en));const Om=new $y(en);In.add(Om.mesh);const yh=new Qy(In,en,Om),Bm=new dM(en),Fa=new lM(en);In.add(Bm.group,Fa.group);const Mh=St.doors.map(()=>0),Sh=St.doors.map(()=>-1);for(const t of St.doors)t.lock&&bm.set(`${t.tx},${t.tz}`,KM[t.lock]);function yS(t){t.locks.forEach((e,n)=>{if(e===Sh[n])return;Sh[n]=e;const i=`${St.doors[n].tx},${St.doors[n].tz}`;e?nf.add(i):nf.delete(i),Fa.dirty=!0}),t.doors.forEach((e,n)=>{if(e===Mh[n])return;Mh[n]=e;const i=St.doors[n],r=en.objectAt(i.tx,i.tz);r&&en.replace(r,e?"fence_gate_open":"fence_gate"),Fa.dirty=!0})}const zm={twig_bush:"twig_bush_empty",berry_bush:"berry_bush_empty",grass:"grass_cut",stones:"stones_bare"},MS=Object.fromEntries(Object.entries(zm).map(([t,e])=>[e,t])),wh=[];function SS(t){for(let e=0;e*3<St.spots.length;e++){const n=t.spots[e]?1:0;if((wh[e]??0)===n)continue;wh[e]=n;const i=en.objectAt(Math.floor(St.spots[e*3+1]/1e3),Math.floor(St.spots[e*3+2]/1e3)),r=i&&(n?zm[i.def.id]:MS[i.def.id]);if(!i||!r)continue;yh.remove(i);const s=en.replace(i,r);s&&yh.add(s)}}const Gt=new by(innerWidth/innerHeight);Gt.zoom(17/27);Gt.distance=17;Mt.uStretch.value=.55+.45/Math.cos(Gt.pitch);Gt.focus.set(St.spawnX/1e3,0,St.spawnZ/1e3);const zt=new Ry(Fm),wS=new My(document.getElementById("compass")),mf=document.getElementById("debug");Ua||(mf.style.display="none");const ES=new Ty(.3),ru=(t,e,n,i)=>new go(In,t,1).add(e,0,n,i);ru("vs_throne",St.throne.x/1e3,St.throne.z/1e3-.2,.95);ru("vs_bell",St.bell.x/1e3,St.bell.z/1e3,.85);for(const t of St.racks)ru(`vs_rack_${["","guard","cook","noble"][t.kind]}`,t.x/1e3,t.z/1e3,.8);const ga=1.7,TS=new go(In,"vs_cage",4),Hm=new go(In,"fire_flame",12);for(const t of St.cages)TS.add(t.x/1e3,0,t.z/1e3,ga),Hm.add(t.x/1e3,0,t.z/1e3,0);class AS{constructor(){j(this,"batches",new Map)}begin(){for(const e of this.batches.values())e.used=0}put(e,n,i,r,s,o=1){let a=this.batches.get(e);a||this.batches.set(e,a={b:new go(In,e,16),slots:[],used:0}),a.used>=a.slots.length&&a.slots.push(a.b.add(0,0,0,0));const c=a.slots[a.used++];a.b.set(c,n,i,r,s),a.b.setSquash(c,o)}end(){for(const e of this.batches.values())for(let n=e.used;n<e.slots.length;n++)e.b.set(e.slots[n],0,-50,0,0)}}const oi=new AS;function xo(t,e=""){const n=new Map;return i=>{let r=n.get(i);return r||(r=document.createElement("div"),r.className=t,r.innerHTML=e,document.body.append(r),n.set(i,r)),r}}const RS=xo("work-ring",`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`),CS=xo("life-pips","<i></i><i></i><i></i><i></i>"),PS=xo("name-tag"),IS=xo("vs-bubble"),LS=xo("vs-alert","!"),_f=new Set,ks=(t,e,n)=>{t.style.display="block",t.style.transform=`translate(${e}px, ${n}px)`,_f.add(t)},Fs=(t,e,n)=>{const i=new J(t,e,n).project(Gt.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},Jt=en.size,Os=11,Oa=new Uint8Array(Jt*Jt),Eh=new Float32Array(Jt*Jt),Vm=new Uint8Array(Jt*Jt*4),Ba=new Af(Vm,Jt,Jt);Ba.magFilter=Ba.minFilter=zn;Mt.uFog.value=Ba;Mt.uFogSize.value=Jt;function DS(t){const e=Math.min(1,t*8);for(let n=0;n<Jt*Jt;n++)Vm[n*4]=Math.round((Eh[n]+=(Oa[n]-Eh[n])*e)*255);Ba.needsUpdate=!0}function US(t,e,n){Oa.fill(0);const i=(o,a)=>{const c=a*Jt+o;if(St.opaque[c])return!0;const l=St.doorAt[c];return!!l&&!t.doors[l-1]},r=Math.floor(e),s=Math.floor(n);for(let o=s-Os;o<=s+Os;o++)for(let a=r-Os;a<=r+Os;a++){if(a<0||o<0||a>=Jt||o>=Jt)continue;const c=a+.5-e,l=o+.5-n,f=Math.hypot(c,l);if(f>Os)continue;const u=Math.ceil(f/.3);let m=!0;for(let _=1;_<u;_++){const g=Math.floor(e+c*_/u),b=Math.floor(n+l*_/u);if((g!==a||b!==o)&&(g!==r||b!==s)&&i(g,b)){m=!1;break}}m&&(Oa[o*Jt+a]=1)}}let Gm=!1;const Th=(t,e)=>!Gm||Oa[Math.floor(e)*Jt+Math.floor(t)]===1,Hr=new Zy(In,32),Qs=new Map;function Ah(t,e,n,i,r){let s=Qs.get(t);s||Qs.set(t,s={shadow:Hr.add(e,n,.36),x:e,z:n,y:0,facing:1,phase:0});const o=e-s.x,a=n-s.z;s.x+=o*i,s.z+=a*i;const c=o*r.rx+a*r.rz;return Math.abs(c)>.004&&(s.facing=c>0?1:-1),s}const NS=["","guard","cook","noble"],Rh=[sS,oS,aS,cS];function Wm(){ka.setSize(innerWidth,innerHeight,!1),Gt.camera.aspect=innerWidth/innerHeight,Gt.camera.updateProjectionMatrix()}addEventListener("resize",Wm);Wm();function kS(){const t=(zt.isDown("KeyW")?1:0)-(zt.isDown("KeyS")?1:0),e=(zt.isDown("KeyD")?1:0)-(zt.isDown("KeyA")?1:0);if(!t&&!e)return qt;const n=Gt.basis(),i=n.fx*t+n.rx*e,r=n.fz*t+n.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let Ch=qt,Ph=0,Ih=performance.now();function Xm(t){const e=Math.min(.05,(t-Ih)/1e3);Ih=t,zt.wasPressed("KeyQ")&&Gt.rotate(-1),zt.wasPressed("KeyE")&&Gt.rotate(1),zt.wheel&&Gt.zoom(zt.wheel>0?1.12:1/1.12);const n=document.activeElement instanceof HTMLInputElement;if(lo&&Ht&&!n){zt.wasPressed("Escape")&&Ns&&Ns.toggleMenu(Ht.compute_render_state()),zt.wasPressed("Space")&&jt({$:"door",pid:ot}),zt.wasPressed("KeyF")&&jt({$:"act",pid:ot}),zt.wasPressed("KeyC")&&jt({$:"melt",pid:ot}),zt.wasPressed("KeyR")&&jt({$:"torch",pid:ot});for(let h=0;h<Jf;h++)zt.wasPressed(`Digit${h+1}`)&&jt({$:"item",pid:ot,slot:h});const g=zt.isDown("ShiftLeft")||zt.isDown("ShiftRight")?1:0;if(g!==Ph&&(jt({$:"run",pid:ot,on:g}),Ph=g),Ua&&zt.wasPressed("KeyH")){const h=Ht.compute_render_state().players[ot];h&&jt({$:"role",pid:ot,r:h.role===Et?Lt:Et})}const b=kS();b!==Ch&&(jt({$:"dir",pid:ot,d:b}),Ch=b)}const i=lo&&Ht?Ht.compute_render_state():Lm(St);Ns==null||Ns.update(i),yS(i),SS(i),Bm.update(),Fa.update();const r=Gt.basis(),s=1-Math.exp(-e*18),o=i.players[ot],a=(o==null?void 0:o.role)??Ut,c=a===Et;for(const g of _f)g.style.display="none";_f.clear(),oi.begin();const l=new Set,f=Mt.uStretch.value,u=i.phase!==Fn&&!!o&&o.role!==Ut&&o.hp>0;if(Gm=u,u){const g=Qs.get(String(ot));US(i,g?g.x:o.x/1e3,g?g.z:o.z/1e3),DS(e)}Mt.uFogOn.value=u?1:0;for(const g in i.players){const b=Number(g),h=i.players[b];if(h.role===Ut)continue;l.add(g);const d=Ah(g,h.x/1e3,h.z/1e3,s,r);if(d.y+=((h.by?1.15:0)-d.y)*s,b!==ot&&!Th(d.x,d.z)){Hr.move(d.shadow,d.x,d.z,0);continue}const R=h.d!==qt&&!h.by&&h.cage<0&&h.hp>0,C=h.role===Et;let p,w,M=!1;C?(p="vs_hunter",w=.78,M=!0):h.hp<=0?(p="vs_ghost",w=.95):h.form===An?(p="vs_puddle",w=.95):h.outfit?(p=`vs_${NS[h.outfit]}_${h.mask===ts?"painted":h.mask===fn?"crude":"jelly"}`,w=.72,M=!0):h.mask?(p=h.mask===ts?"vs_masked_painted":"vs_masked",w=.82):(p="player",w=.82);const E=p==="vs_puddle"||p==="vs_ghost";let S=0,y=1+.035*Math.sin(t/420+b);if(R){d.phase=(d.phase+e/(E?.5:M?.3:.34))%1;const A=Math.sin(Math.PI*d.phase);E?y=1+.1*A:M?(S=A*.06,y=1):(S=A*.2,y=.84+.26*A)}i.tick<h.reformEnd&&(y*=.35+.65*(1-(h.reformEnd-i.tick)/vi)),h.by&&(y=1+.12*Math.sin(t/60)),h.act>=0&&(y=1+.08*Math.sin(t/70));const x=!E&&!M;oi.put(p,d.x,d.y+S,d.z,(x?w/Math.sqrt(y):w)*d.facing,x?y*Math.sqrt(y):y);const v=La.filter(A=>h.bag.includes(A));if(v.forEach((A,D)=>oi.put($r[A],d.x+(D-(v.length-1)/2)*.3,d.y+(M?1.25:.72)*f,d.z,.32)),Hr.move(d.shadow,d.x,d.z,E?0:.36-S*.4),h.act>=0){const A=Fs(d.x,(M?1.3:.9)*f,d.z),D=RS(b);D.querySelector(".arc").setAttribute("stroke-dashoffset",String(1-Math.min(1,(i.tick-h.actStart)/(h.actEnd-h.actStart)))),ks(D,A.x-26,A.y-52)}if(!C&&h.hp>0&&(h.hp<ff||h.cage>=0)){const A=Fs(d.x,d.y+(E?.45:.95)*f,d.z),D=CS(b);D.querySelectorAll("i").forEach((k,L)=>k.style.setProperty("--f",String(Math.max(0,Math.min(1,(h.hp-L*ns)/ns))))),ks(D,A.x-34,A.y-18),D.style.display="flex"}if(i.phase===Fn||a===h.role&&b!==ot||a===Ut){const A=Fs(d.x,d.y,d.z),D=PS(b);D.textContent=h.name,ks(D,A.x,A.y+4),D.style.transform+=" translateX(-50%)"}}i.npcs.forEach((g,b)=>{const h="n"+b;l.add(h);const d=Ah(h,g.x/1e3,g.z/1e3,s,r);if(!Th(d.x,d.z)){Hr.move(d.shadow,d.x,d.z,0);return}if(Math.abs(g.x/1e3-d.x)+Math.abs(g.z/1e3-d.z)>.01&&(d.phase=(d.phase+e/.36)%1),oi.put(`vs_${JM[g.kind]}`,d.x,Math.sin(Math.PI*d.phase)*.05,d.z,.72*d.facing),Hr.move(d.shadow,d.x,d.z,.36),i.tick-g.say<kM){const C=Fs(d.x,1.45*f,d.z),p=IS(b),w=Rh[g.set][g.line%Rh[g.set].length];p.textContent!==w&&(p.textContent=w),ks(p,C.x,C.y),p.style.transform+=" translate(-50%, -100%)"}});for(const[g,b]of Qs)l.has(g)||Hr.move(b.shadow,b.x,b.z,0);for(let g=0;g<i.items.length;g+=3){const b=i.items[g];oi.put($r[b],i.items[g+1]/1e3,.05,i.items[g+2]/1e3,b>=10?.5:.42)}for(let g=0;g<i.torches.length;g+=3){const b=i.torches[g]/1e3,h=i.torches[g+1]/1e3;oi.put("vs_torch",b,0,h,.32),oi.put("fire_flame",b,.66*f,h,.42+.04*Math.sin(t/80+g))}if(c||Ua){for(let g=0;g<i.trail.length;g+=3){const b=i.tick-i.trail[g+2],h=(o&&Vt(o,"nose")?60:30)*vi-b;h>0&&oi.put("vs_goo",i.trail[g]/1e3,.02,i.trail[g+1]/1e3,.45*Math.min(1,h/100))}for(let g=0;g<i.alerts.length;g+=3)if(i.tick-i.alerts[g+2]<Im){const b=Fs(i.alerts[g]/1e3,1.2*f,i.alerts[g+1]/1e3);ks(LS(g),b.x-14,b.y-40)}}oi.end(),St.cages.forEach((g,b)=>{const d=Object.values(i.players).some(R=>R.cage===b&&R.hp>R.burnTo)?.7+.06*Math.sin(t/90+b):.28;Hm.set(b,g.x/1e3+r.rx*Kc.x*ga,Kc.y*(ga/1.9)*f,g.z/1e3+r.rz*Kc.x*ga,d)}),bS.update(i,ot,t);const m=o&&o.role!==Ut?ot:[hi(i),...i.order].find(g=>i.players[g]&&i.players[g].role!==Ut),_=m?Qs.get(String(m)):void 0;Gt.update(e,_?new J(_.x,0,_.z):Gt.focus),ES.apply(Mt.uTint.value,Mt.uDesat,In.background,Mt.uVig),ka.getDrawingBufferSize(Mt.uRes.value),Mt.uYaw.value=Gt.yaw,wS.update(Gt.yaw),ka.render(In,Gt.camera),mf.style.display!=="none"&&(mf.textContent=`room ${ao} · ${Xs} · ${Object.keys(i.players).length} players · tick ${i.tick} · ping ${Math.round((Ht==null?void 0:Ht.ping())??0)} ms`),zt.endFrame(),requestAnimationFrame(Xm)}requestAnimationFrame(Xm);
