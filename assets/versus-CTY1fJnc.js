var Vp=Object.defineProperty;var Gp=(n,e,t)=>e in n?Vp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Z=(n,e,t)=>Gp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ll="170",Wp=0,Af=1,Xp=2,Cd=1,$p=2,jn=3,Ii=0,Kt=1,An=2,Ai=0,Ir=1,Rf=2,Cf=3,Pf=4,qp=5,Xi=100,Yp=101,jp=102,Zp=103,Kp=104,Jp=200,Qp=201,em=202,tm=203,wc=204,Tc=205,nm=206,im=207,rm=208,sm=209,om=210,am=211,cm=212,lm=213,fm=214,Ac=0,Rc=1,Cc=2,kr=3,Pc=4,Ic=5,Lc=6,Dc=7,Pd=0,um=1,dm=2,Ri=0,hm=1,pm=2,mm=3,_m=4,gm=5,vm=6,xm=7,Id=300,zr=301,Hr=302,Uc=303,Nc=304,aa=306,Ho=1e3,qi=1001,Fc=1002,cn=1003,bm=1004,Ys=1005,Fn=1006,Ta=1007,Yi=1008,ii=1009,Ld=1010,Dd=1011,Rs=1012,Dl=1013,er=1014,On=1015,Bs=1016,Ul=1017,Nl=1018,Vr=1020,Ud=35902,Nd=1021,Fd=1022,Pn=1023,Od=1024,Bd=1025,Lr=1026,Gr=1027,Fl=1028,Ol=1029,kd=1030,Bl=1031,kl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Oc=35840,Bc=35841,kc=35842,zc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,$c=37810,qc=37811,Yc=37812,jc=37813,Zc=37814,Kc=37815,Jc=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,Do=36492,rl=36494,sl=36495,zd=36283,ol=36284,al=36285,cl=36286,Mm=3200,Sm=3201,ym=0,Em=1,Si="",zt="srgb",Yr="srgb-linear",ca="linear",at="srgb",ar=7680,If=519,wm=512,Tm=513,Am=514,Hd=515,Rm=516,Cm=517,Pm=518,Im=519,Lf=35044,Df="300 es",ei=2e3,Vo=2001;class jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uf=1234567;const Ss=Math.PI/180,Cs=180/Math.PI;function Zr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function zl(n,e){return(n%e+e)%e}function Lm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dm(n,e,t){return n!==e?(t-n)/(e-n):0}function ys(n,e,t){return(1-t)*n+t*e}function Um(n,e,t,i){return ys(n,e,1-Math.exp(-t*i))}function Nm(n,e=1){return e-Math.abs(zl(n,e*2)-e)}function Fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function km(n,e){return n+Math.random()*(e-n)}function zm(n){return n*(.5-Math.random())}function Hm(n){n!==void 0&&(Uf=n);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(n){return n*Ss}function Gm(n){return n*Cs}function Wm(n){return(n&n-1)===0&&n!==0}function Xm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qm(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),u=a((e+i)/2),f=s((e-i)/2),p=a((e-i)/2),h=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*f,c*p,o*l);break;case"YZY":n.set(c*p,o*u,c*f,o*l);break;case"ZXZ":n.set(c*f,c*p,o*u,o*l);break;case"XZX":n.set(o*u,c*_,c*h,o*l);break;case"YXY":n.set(c*h,o*u,c*_,o*l);break;case"ZYZ":n.set(c*_,c*h,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Nf={DEG2RAD:Ss,RAD2DEG:Cs,generateUUID:Zr,clamp:qt,euclideanModulo:zl,mapLinear:Lm,inverseLerp:Dm,lerp:ys,damp:Um,pingpong:Nm,smoothstep:Fm,smootherstep:Om,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Hm,degToRad:Vm,radToDeg:Gm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:qm,normalize:Wt,denormalize:wr};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,r,s,a,o,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],p=i[2],h=i[5],_=i[8],g=r[0],m=r[3],d=r[6],x=r[1],E=r[4],M=r[7],P=r[2],C=r[5],A=r[8];return s[0]=a*g+o*x+c*P,s[3]=a*m+o*E+c*C,s[6]=a*d+o*M+c*A,s[1]=l*g+u*x+f*P,s[4]=l*m+u*E+f*C,s[7]=l*d+u*M+f*A,s[2]=p*g+h*x+_*P,s[5]=p*m+h*E+_*C,s[8]=p*d+h*M+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,p=o*c-u*s,h=l*s-a*c,_=t*f+i*p+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*l-u*i)*g,e[2]=(o*i-r*a)*g,e[3]=p*g,e[4]=(u*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=h*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new Ye;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ym(){const n=Go("canvas");return n.style.display="block",n}const Ff={};function ms(n){n in Ff||(Ff[n]=!0,console.warn(n))}function jm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Zm(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Km(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(n.r=ni(n.r),n.g=ni(n.g),n.b=ni(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Si?ca:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Of=[.64,.33,.3,.6,.15,.06],Bf=[.2126,.7152,.0722],kf=[.3127,.329],zf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Yr]:{primaries:Of,whitePoint:kf,transfer:ca,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:Bf,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:Of,whitePoint:kf,transfer:at,toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:Bf,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let cr;class Jm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=Go("canvas")),cr.width=e.width,cr.height=e.height;const i=cr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Go("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ni(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qm=0;class Gd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ra(r[a].image)):s.push(Ra(r[a]))}else s=Ra(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e0=0;class Gt extends jr{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=qi,r=qi,s=Fn,a=Yi,o=Pn,c=ii,l=Gt.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Zr(),this.name="",this.source=new Gd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ho:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ho:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Id;Gt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,i=0,r=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],p=c[1],h=c[5],_=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,M=(h+1)/2,P=(d+1)/2,C=(u+p)/4,A=(f+g)/4,w=(_+m)/4;return E>M&&E>P?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=C/i,s=A/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=w/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=A/s,r=w/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(f-g)/x,this.z=(p-u)/x,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t0 extends jr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Gt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends t0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Wd extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n0 extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ks{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3];const p=s[a+0],h=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(f!==g||c!==p||l!==h||u!==_){let m=1-o;const d=c*p+l*h+u*_+f*g,x=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){const P=Math.sqrt(E),C=Math.atan2(P,d*x);m=Math.sin(m*C)/P,o=Math.sin(o*C)/P}const M=o*x;if(c=c*m+p*M,l=l*m+h*M,u=u*m+_*M,f=f*m+g*M,m===1-o){const P=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=P,l*=P,u*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[a],p=s[a+1],h=s[a+2],_=s[a+3];return e[t]=o*_+u*f+c*h-l*p,e[t+1]=c*_+u*p+l*f-o*h,e[t+2]=l*_+u*h+o*p-c*f,e[t+3]=u*_-o*f-c*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),f=o(s/2),p=c(i/2),h=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=p*u*f+l*h*_,this._y=l*h*f-p*u*_,this._z=l*u*_+p*h*f,this._w=l*u*f-p*h*_;break;case"YXZ":this._x=p*u*f+l*h*_,this._y=l*h*f-p*u*_,this._z=l*u*_-p*h*f,this._w=l*u*f+p*h*_;break;case"ZXY":this._x=p*u*f-l*h*_,this._y=l*h*f+p*u*_,this._z=l*u*_+p*h*f,this._w=l*u*f-p*h*_;break;case"ZYX":this._x=p*u*f-l*h*_,this._y=l*h*f+p*u*_,this._z=l*u*_-p*h*f,this._w=l*u*f+p*h*_;break;case"YZX":this._x=p*u*f+l*h*_,this._y=l*h*f+p*u*_,this._z=l*u*_-p*h*f,this._w=l*u*f-p*h*_;break;case"XZY":this._x=p*u*f-l*h*_,this._y=l*h*f-p*u*_,this._z=l*u*_+p*h*f,this._w=l*u*f+p*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],p=i+o+f;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+c*l+a*f-o*u,this.y=i+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new X,Vf=new ks;class ir{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(s,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),Zs.subVectors(this.max,ns),lr.subVectors(e.a,ns),fr.subVectors(e.b,ns),ur.subVectors(e.c,ns),li.subVectors(fr,lr),fi.subVectors(ur,fr),Oi.subVectors(lr,ur);let t=[0,-li.z,li.y,0,-fi.z,fi.y,0,-Oi.z,Oi.y,li.z,0,-li.x,fi.z,0,-fi.x,Oi.z,0,-Oi.x,-li.y,li.x,0,-fi.y,fi.x,0,-Oi.y,Oi.x,0];return!Pa(t,lr,fr,ur,Zs)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,lr,fr,ur,Zs))?!1:(Ks.crossVectors(li,fi),t=[Ks.x,Ks.y,Ks.z],Pa(t,lr,fr,ur,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new X,new X,new X,new X,new X,new X,new X,new X],yn=new X,js=new ir,lr=new X,fr=new X,ur=new X,li=new X,fi=new X,Oi=new X,ns=new X,Zs=new X,Ks=new X,Bi=new X;function Pa(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Bi.fromArray(n,s);const o=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=e.dot(Bi),l=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const i0=new ir,is=new X,Ia=new X;class Kr{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):i0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);const t=is.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(is,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(Ia)),this.expandByPoint(is.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new X,La=new X,Js=new X,ui=new X,Da=new X,Qs=new X,Ua=new X;class r0{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){La.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(La);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Js),o=ui.dot(this.direction),c=-ui.dot(Js),l=ui.lengthSq(),u=Math.abs(1-a*a);let f,p,h,_;if(u>0)if(f=a*c-o,p=a*o-c,_=s*u,f>=0)if(p>=-_)if(p<=_){const g=1/u;f*=g,p*=g,h=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*c)+l;else p<=-_?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+p*(p+2*c)+l):p<=_?(f=0,p=Math.min(Math.max(-s,-c),s),h=p*(p+2*c)+l):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+p*(p+2*c)+l);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(La).addScaledVector(Js,p),h}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,r,s){Da.subVectors(t,e),Qs.subVectors(i,e),Ua.crossVectors(Da,Qs);let a=this.direction.dot(Ua),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);const c=o*this.direction.dot(Qs.crossVectors(ui,Qs));if(c<0)return null;const l=o*this.direction.dot(Da.cross(ui));if(l<0||c+l>a)return null;const u=-o*ui.dot(Ua);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,r,s,a,o,c,l,u,f,p,h,_,g,m){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,f,p,h,_,g,m)}set(e,t,i,r,s,a,o,c,l,u,f,p,h,_,g,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=_,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const p=a*u,h=a*f,_=o*u,g=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+_*l,t[5]=p-g*l,t[9]=-o*c,t[2]=g-p*l,t[6]=_+h*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*u,h=c*f,_=l*u,g=l*f;t[0]=p+g*o,t[4]=_*o-h,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-_,t[6]=g+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*u,h=c*f,_=l*u,g=l*f;t[0]=p-g*o,t[4]=-a*f,t[8]=_+h*o,t[1]=h+_*o,t[5]=a*u,t[9]=g-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*u,h=a*f,_=o*u,g=o*f;t[0]=c*u,t[4]=_*l-h,t[8]=p*l+g,t[1]=c*f,t[5]=g*l+p,t[9]=h*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,h=a*l,_=o*c,g=o*l;t[0]=c*u,t[4]=g-p*f,t[8]=_*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+_,t[10]=p-g*f}else if(e.order==="XZY"){const p=a*c,h=a*l,_=o*c,g=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=p*f+g,t[5]=a*u,t[9]=h*f-_,t[2]=_*f-h,t[6]=o*u,t[10]=g*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,o0)}lookAt(e,t,i){const r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),di.crossVectors(i,rn),di.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),di.crossVectors(i,rn)),di.normalize(),eo.crossVectors(rn,di),r[0]=di.x,r[4]=eo.x,r[8]=rn.x,r[1]=di.y,r[5]=eo.y,r[9]=rn.y,r[2]=di.z,r[6]=eo.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],p=i[9],h=i[13],_=i[2],g=i[6],m=i[10],d=i[14],x=i[3],E=i[7],M=i[11],P=i[15],C=r[0],A=r[4],w=r[8],b=r[12],v=r[1],y=r[5],L=r[9],z=r[13],V=r[2],D=r[6],I=r[10],Q=r[14],$=r[3],pe=r[7],xe=r[11],Re=r[15];return s[0]=a*C+o*v+c*V+l*$,s[4]=a*A+o*y+c*D+l*pe,s[8]=a*w+o*L+c*I+l*xe,s[12]=a*b+o*z+c*Q+l*Re,s[1]=u*C+f*v+p*V+h*$,s[5]=u*A+f*y+p*D+h*pe,s[9]=u*w+f*L+p*I+h*xe,s[13]=u*b+f*z+p*Q+h*Re,s[2]=_*C+g*v+m*V+d*$,s[6]=_*A+g*y+m*D+d*pe,s[10]=_*w+g*L+m*I+d*xe,s[14]=_*b+g*z+m*Q+d*Re,s[3]=x*C+E*v+M*V+P*$,s[7]=x*A+E*y+M*D+P*pe,s[11]=x*w+E*L+M*I+P*xe,s[15]=x*b+E*z+M*Q+P*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],p=e[10],h=e[14],_=e[3],g=e[7],m=e[11],d=e[15];return _*(+s*c*f-r*l*f-s*o*p+i*l*p+r*o*h-i*c*h)+g*(+t*c*h-t*l*p+s*a*p-r*a*h+r*l*u-s*c*u)+m*(+t*l*f-t*o*h-s*a*f+i*a*h+s*o*u-i*l*u)+d*(-r*o*u-t*c*f+t*o*p+r*a*f-i*a*p+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],p=e[10],h=e[11],_=e[12],g=e[13],m=e[14],d=e[15],x=f*m*l-g*p*l+g*c*h-o*m*h-f*c*d+o*p*d,E=_*p*l-u*m*l-_*c*h+a*m*h+u*c*d-a*p*d,M=u*g*l-_*f*l+_*o*h-a*g*h-u*o*d+a*f*d,P=_*f*c-u*g*c-_*o*p+a*g*p+u*o*m-a*f*m,C=t*x+i*E+r*M+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=x*A,e[1]=(g*p*s-f*m*s-g*r*h+i*m*h+f*r*d-i*p*d)*A,e[2]=(o*m*s-g*c*s+g*r*l-i*m*l-o*r*d+i*c*d)*A,e[3]=(f*c*s-o*p*s-f*r*l+i*p*l+o*r*h-i*c*h)*A,e[4]=E*A,e[5]=(u*m*s-_*p*s+_*r*h-t*m*h-u*r*d+t*p*d)*A,e[6]=(_*c*s-a*m*s-_*r*l+t*m*l+a*r*d-t*c*d)*A,e[7]=(a*p*s-u*c*s+u*r*l-t*p*l-a*r*h+t*c*h)*A,e[8]=M*A,e[9]=(_*f*s-u*g*s-_*i*h+t*g*h+u*i*d-t*f*d)*A,e[10]=(a*g*s-_*o*s+_*i*l-t*g*l-a*i*d+t*o*d)*A,e[11]=(u*o*s-a*f*s-u*i*l+t*f*l+a*i*h-t*o*h)*A,e[12]=P*A,e[13]=(u*g*r-_*f*r+_*i*p-t*g*p-u*i*m+t*f*m)*A,e[14]=(_*o*r-a*g*r-_*i*c+t*g*c+a*i*m-t*o*m)*A,e[15]=(a*f*r-u*o*r+u*i*c-t*f*c-a*i*p+t*o*p)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,f=o+o,p=s*l,h=s*u,_=s*f,g=a*u,m=a*f,d=o*f,x=c*l,E=c*u,M=c*f,P=i.x,C=i.y,A=i.z;return r[0]=(1-(g+d))*P,r[1]=(h+M)*P,r[2]=(_-E)*P,r[3]=0,r[4]=(h-M)*C,r[5]=(1-(p+d))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(_+E)*A,r[9]=(m-x)*A,r[10]=(1-(p+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=dr.set(r[0],r[1],r[2]).length();const a=dr.set(r[4],r[5],r[6]).length(),o=dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);const l=1/s,u=1/a,f=1/o;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ei){const c=this.elements,l=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let h,_;if(o===ei)h=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Vo)h=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ei){const c=this.elements,l=1/(t-e),u=1/(i-r),f=1/(a-s),p=(t+e)*l,h=(i+r)*u;let _,g;if(o===ei)_=(a+s)*f,g=-2*f;else if(o===Vo)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const dr=new X,En=new _t,s0=new X(0,0,0),o0=new X(1,1,1),di=new X,eo=new X,rn=new X,Gf=new _t,Wf=new ks;class ri{constructor(e=0,t=0,i=0,r=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Xd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const Xf=new X,hr=new ks,Xn=new _t,to=new X,rs=new X,c0=new X,l0=new ks,$f=new X(1,0,0),qf=new X(0,1,0),Yf=new X(0,0,1),jf={type:"added"},f0={type:"removed"},pr={type:"childadded",child:null},Na={type:"childremoved",child:null};class ln extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new X,t=new ri,i=new ks,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ye}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(rs,to,this.up):Xn.lookAt(to,rs,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(Xn),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),pr.child=e,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}ln.DEFAULT_UP=new X(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new X,$n=new X,Fa=new X,qn=new X,mr=new X,_r=new X,Zf=new X,Oa=new X,Ba=new X,ka=new X,za=new Mt,Ha=new Mt,Va=new Mt;class Rn{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wn.subVectors(r,t),$n.subVectors(i,t),Fa.subVectors(e,t);const a=wn.dot(wn),o=wn.dot($n),c=wn.dot(Fa),l=$n.dot($n),u=$n.dot(Fa),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const p=1/f,h=(l*c-o*u)*p,_=(a*u-o*c)*p;return s.set(1-h-_,_,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return za.setScalar(0),Ha.setScalar(0),Va.setScalar(0),za.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(za,s.x),a.addScaledVector(Ha,s.y),a.addScaledVector(Va,s.z),a}static isFrontFacing(e,t,i,r){return wn.subVectors(i,t),$n.subVectors(e,t),wn.cross($n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),wn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;mr.subVectors(r,i),_r.subVectors(s,i),Oa.subVectors(e,i);const c=mr.dot(Oa),l=_r.dot(Oa);if(c<=0&&l<=0)return t.copy(i);Ba.subVectors(e,r);const u=mr.dot(Ba),f=_r.dot(Ba);if(u>=0&&f<=u)return t.copy(r);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(mr,a);ka.subVectors(e,s);const h=mr.dot(ka),_=_r.dot(ka);if(_>=0&&h<=_)return t.copy(s);const g=h*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(_r,o);const m=u*_-h*f;if(m<=0&&f-u>=0&&h-_>=0)return Zf.subVectors(s,r),o=(f-u)/(f-u+(h-_)),t.copy(r).addScaledVector(Zf,o);const d=1/(m+g+p);return a=g*d,o=p*d,t.copy(i).addScaledVector(mr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=zl(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ga(a,s,e+1/3),this.g=Ga(a,s,e),this.b=Ga(a,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const i=$d[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return tt.fromWorkingColorSpace(Ot.copy(this),e),Math.round(qt(Ot.r*255,0,255))*65536+Math.round(qt(Ot.g*255,0,255))*256+Math.round(qt(Ot.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=zt){tt.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,r=Ot.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(no);const i=ys(hi.h,no.h,t),r=ys(hi.s,no.s,t),s=ys(hi.l,no.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new it;it.NAMES=$d;let u0=0;class la extends jr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Zr(),this.name="",this.blending=Ir,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jt extends la{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new X,io=new ft;class fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lf&&(e.usage=this.usage),e}}class qd extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yd extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kn extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let d0=0;const dn=new _t,Wa=new ln,gr=new X,sn=new ir,ss=new ir,Lt=new X;class oi extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Yd:qd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(sn.min,ss.min),sn.expandByPoint(Lt),Lt.addVectors(sn.max,ss.max),sn.expandByPoint(Lt)):(sn.expandByPoint(ss.min),sn.expandByPoint(ss.max))}sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Lt.fromBufferAttribute(o,l),c&&(gr.fromBufferAttribute(e,l),Lt.add(gr)),r=Math.max(r,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<i.count;w++)o[w]=new X,c[w]=new X;const l=new X,u=new X,f=new X,p=new ft,h=new ft,_=new ft,g=new X,m=new X;function d(w,b,v){l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,v),p.fromBufferAttribute(s,w),h.fromBufferAttribute(s,b),_.fromBufferAttribute(s,v),u.sub(l),f.sub(l),h.sub(p),_.sub(p);const y=1/(h.x*_.y-_.x*h.y);isFinite(y)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(y),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(y),o[w].add(g),o[b].add(g),o[v].add(g),c[w].add(m),c[b].add(m),c[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let w=0,b=x.length;w<b;++w){const v=x[w],y=v.start,L=v.count;for(let z=y,V=y+L;z<V;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new X,M=new X,P=new X,C=new X;function A(w){P.fromBufferAttribute(r,w),C.copy(P);const b=o[w];E.copy(b),E.sub(P.multiplyScalar(P.dot(b))).normalize(),M.crossVectors(C,b);const y=M.dot(c[w])<0?-1:1;a.setXYZW(w,E.x,E.y,E.z,y)}for(let w=0,b=x.length;w<b;++w){const v=x[w],y=v.start,L=v.count;for(let z=y,V=y+L;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);const r=new X,s=new X,a=new X,o=new X,c=new X,l=new X,u=new X,f=new X;if(e)for(let p=0,h=e.count;p<h;p+=3){const _=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,f=o.normalized,p=new l.constructor(c.length*u);let h=0,_=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?h=c[g]*o.data.stride+o.offset:h=c[g]*u;for(let d=0;d<u;d++)p[_++]=l[h++]}return new fn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new oi,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){const p=l[u],h=e(p,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kf=new _t,ki=new r0,ro=new Kr,Jf=new X,so=new X,oo=new X,ao=new X,Xa=new X,co=new X,Qf=new X,lo=new X;class Zt extends ln{constructor(e=new oi,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],f=s[c];u!==0&&(Xa.fromBufferAttribute(f,e),a?co.addScaledVector(Xa,u):co.addScaledVector(Xa.sub(t),u))}t.add(co)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(ro.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ro,Jf)===null||ki.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Kf.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Kf),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const m=p[_],d=a[m.materialIndex],x=Math.max(m.start,h.start),E=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,P=E;M<P;M+=3){const C=o.getX(M),A=o.getX(M+1),w=o.getX(M+2);r=fo(this,d,e,i,l,u,f,C,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let m=_,d=g;m<d;m+=3){const x=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);r=fo(this,a,e,i,l,u,f,x,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const m=p[_],d=a[m.materialIndex],x=Math.max(m.start,h.start),E=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,P=E;M<P;M+=3){const C=M,A=M+1,w=M+2;r=fo(this,d,e,i,l,u,f,C,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let m=_,d=g;m<d;m+=3){const x=m,E=m+1,M=m+2;r=fo(this,a,e,i,l,u,f,x,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function h0(n,e,t,i,r,s,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ii,o),c===null)return null;lo.copy(o),lo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:n}}function fo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,so),n.getVertexPosition(c,oo),n.getVertexPosition(l,ao);const u=h0(n,e,t,i,so,oo,ao,Qf);if(u){const f=new X;Rn.getBarycoord(Qf,so,oo,ao,f),r&&(u.uv=Rn.getInterpolatedAttribute(r,o,c,l,f,new ft)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,o,c,l,f,new ft)),a&&(u.normal=Rn.getInterpolatedAttribute(a,o,c,l,f,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new X,materialIndex:0};Rn.getNormal(so,oo,ao,p.normal),u.face=p,u.barycoord=f}return u}class zs extends oi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],f=[];let p=0,h=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new kn(l,3)),this.setAttribute("normal",new kn(u,3)),this.setAttribute("uv",new kn(f,2));function _(g,m,d,x,E,M,P,C,A,w,b){const v=M/A,y=P/w,L=M/2,z=P/2,V=C/2,D=A+1,I=w+1;let Q=0,$=0;const pe=new X;for(let xe=0;xe<I;xe++){const Re=xe*y-z;for(let oe=0;oe<D;oe++){const ee=oe*v-L;pe[g]=ee*x,pe[m]=Re*E,pe[d]=V,l.push(pe.x,pe.y,pe.z),pe[g]=0,pe[m]=0,pe[d]=C>0?1:-1,u.push(pe.x,pe.y,pe.z),f.push(oe/A),f.push(1-xe/w),Q+=1}}for(let xe=0;xe<w;xe++)for(let Re=0;Re<A;Re++){const oe=p+Re+D*xe,ee=p+Re+D*(xe+1),U=p+(Re+1)+D*(xe+1),O=p+(Re+1)+D*xe;c.push(oe,ee,O),c.push(ee,U,O),$+=6}o.addGroup(h,$,b),h+=$,p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=Wr(n[t]);for(const r in i)e[r]=i[r]}return e}function p0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const m0={clone:Wr,merge:Xt};var _0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends la{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zd extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new X,eu=new ft,tu=new ft;class gn extends Zd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vr=-90,xr=1;class v0 extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(vr,xr,e,t);r.layers=this.layers,this.add(r);const s=new gn(vr,xr,e,t);s.layers=this.layers,this.add(s);const a=new gn(vr,xr,e,t);a.layers=this.layers,this.add(a);const o=new gn(vr,xr,e,t);o.layers=this.layers,this.add(o);const c=new gn(vr,xr,e,t);c.layers=this.layers,this.add(c);const l=new gn(vr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,p,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Kd extends Gt{constructor(e,t,i,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class x0 extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Kd(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zs(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Ai});s.uniforms.tEquirect.value=t;const a=new Zt(r,s),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Fn),new v0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const $a=new X,b0=new X,M0=new Ye;class Gi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$a.subVectors(i,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($a),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||M0.getNormalMatrix(e),r=this.coplanarPoint($a).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Kr,uo=new X;class Jd{constructor(e=new Gi,t=new Gi,i=new Gi,r=new Gi,s=new Gi,a=new Gi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],f=r[6],p=r[7],h=r[8],_=r[9],g=r[10],m=r[11],d=r[12],x=r[13],E=r[14],M=r[15];if(i[0].setComponents(c-s,p-l,m-h,M-d).normalize(),i[1].setComponents(c+s,p+l,m+h,M+d).normalize(),i[2].setComponents(c+a,p+u,m+_,M+x).normalize(),i[3].setComponents(c-a,p-u,m-_,M-x).normalize(),i[4].setComponents(c-o,p-f,m-g,M-E).normalize(),t===ei)i[5].setComponents(c+o,p+f,m+g,M+E).normalize();else if(t===Vo)i[5].setComponents(o,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(uo.x=r.normal.x>0?e.max.x:e.min.x,uo.y=r.normal.y>0?e.max.y:e.min.y,uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function S0(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,_)=>h.start-_.start);let p=0;for(let h=1;h<f.length;h++){const _=f[p],g=f[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,f[p]=g)}f.length=p+1;for(let h=0,_=f.length;h<_;h++){const g=f[h];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class Ui extends oi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,f=e/o,p=t/c,h=[],_=[],g=[],m=[];for(let d=0;d<u;d++){const x=d*p-a;for(let E=0;E<l;E++){const M=E*f-s;_.push(M,-x,0),g.push(0,0,1),m.push(E/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){const E=x+l*d,M=x+l*(d+1),P=x+1+l*(d+1),C=x+1+l*d;h.push(E,M,C),h.push(M,P,C)}this.setIndex(h),this.setAttribute("position",new kn(_,3)),this.setAttribute("normal",new kn(g,3)),this.setAttribute("uv",new kn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,M_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:y0,alphahash_pars_fragment:E0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:$0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:j0,displacementmap_vertex:Z0,emissivemap_fragment:K0,emissivemap_pars_fragment:J0,colorspace_fragment:Q0,colorspace_pars_fragment:e_,envmap_fragment:t_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:m_,envmap_vertex:s_,fog_vertex:o_,fog_pars_vertex:a_,fog_fragment:c_,fog_pars_fragment:l_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:u_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:h_,lights_pars_begin:p_,lights_toon_fragment:__,lights_toon_pars_fragment:g_,lights_phong_fragment:v_,lights_phong_pars_fragment:x_,lights_physical_fragment:b_,lights_physical_pars_fragment:M_,lights_fragment_begin:S_,lights_fragment_maps:y_,lights_fragment_end:E_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:I_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:U_,morphinstance_vertex:N_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:B_,morphtarget_vertex:k_,normal_fragment_begin:z_,normal_fragment_maps:H_,normal_pars_fragment:V_,normal_pars_vertex:G_,normal_vertex:W_,normalmap_pars_fragment:X_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:j_,opaque_fragment:Z_,packing:K_,premultiplied_alpha_fragment:J_,project_vertex:Q_,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:sg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:fg,skinnormal_vertex:ug,specularmap_fragment:dg,specularmap_pars_fragment:hg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:_g,transmission_pars_fragment:gg,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:bg,worldpos_vertex:Mg,background_vert:Sg,background_frag:yg,backgroundCube_vert:Eg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:kg,meshmatcap_vert:zg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:$g,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:jg,points_vert:Zg,points_frag:Kg,shadow_vert:Jg,shadow_frag:Qg,sprite_vert:e1,sprite_frag:t1},ge={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new it(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new it(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([ge.points,ge.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([ge.common,ge.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([ge.sprite,ge.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([ge.lights,ge.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Nn.physical={uniforms:Xt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ho={r:0,b:0,g:0},Hi=new ri,n1=new _t;function i1(n,e,t,i,r,s,a){const o=new it(0);let c=s===!0?0:1,l,u,f=null,p=0,h=null;function _(x){let E=x.isScene===!0?x.background:null;return E&&E.isTexture&&(E=(x.backgroundBlurriness>0?t:e).get(E)),E}function g(x){let E=!1;const M=_(x);M===null?d(o,c):M&&M.isColor&&(d(M,1),E=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,E){const M=_(E);M&&(M.isCubeTexture||M.mapping===aa)?(u===void 0&&(u=new Zt(new zs(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Wr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Hi.copy(E.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Hi)),u.material.toneMapped=tt.getTransfer(M.colorSpace)!==at,(f!==M||p!==M.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Zt(new Ui(2,2),new Li({name:"BackgroundMaterial",uniforms:Wr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==at,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,E){x.getRGB(ho,jd(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(x,E=1){o.set(x),c=E,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:g,addToRenderList:m}}function r1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(v,y,L,z,V){let D=!1;const I=f(z,L,y);s!==I&&(s=I,l(s.object)),D=h(v,z,L,V),D&&_(v,z,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,M(v,y,L,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,y,L){const z=L.wireframe===!0;let V=i[v.id];V===void 0&&(V={},i[v.id]=V);let D=V[y.id];D===void 0&&(D={},V[y.id]=D);let I=D[z];return I===void 0&&(I=p(c()),D[z]=I),I}function p(v){const y=[],L=[],z=[];for(let V=0;V<t;V++)y[V]=0,L[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:L,attributeDivisors:z,object:v,attributes:{},index:null}}function h(v,y,L,z){const V=s.attributes,D=y.attributes;let I=0;const Q=L.getAttributes();for(const $ in Q)if(Q[$].location>=0){const xe=V[$];let Re=D[$];if(Re===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(Re=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(Re=v.instanceColor)),xe===void 0||xe.attribute!==Re||Re&&xe.data!==Re.data)return!0;I++}return s.attributesNum!==I||s.index!==z}function _(v,y,L,z){const V={},D=y.attributes;let I=0;const Q=L.getAttributes();for(const $ in Q)if(Q[$].location>=0){let xe=D[$];xe===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor));const Re={};Re.attribute=xe,xe&&xe.data&&(Re.data=xe.data),V[$]=Re,I++}s.attributes=V,s.attributesNum=I,s.index=z}function g(){const v=s.newAttributes;for(let y=0,L=v.length;y<L;y++)v[y]=0}function m(v){d(v,0)}function d(v,y){const L=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;L[v]=1,z[v]===0&&(n.enableVertexAttribArray(v),z[v]=1),V[v]!==y&&(n.vertexAttribDivisor(v,y),V[v]=y)}function x(){const v=s.newAttributes,y=s.enabledAttributes;for(let L=0,z=y.length;L<z;L++)y[L]!==v[L]&&(n.disableVertexAttribArray(L),y[L]=0)}function E(v,y,L,z,V,D,I){I===!0?n.vertexAttribIPointer(v,y,L,V,D):n.vertexAttribPointer(v,y,L,z,V,D)}function M(v,y,L,z){g();const V=z.attributes,D=L.getAttributes(),I=y.defaultAttributeValues;for(const Q in D){const $=D[Q];if($.location>=0){let pe=V[Q];if(pe===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),pe!==void 0){const xe=pe.normalized,Re=pe.itemSize,oe=e.get(pe);if(oe===void 0)continue;const ee=oe.buffer,U=oe.type,O=oe.bytesPerElement,Y=U===n.INT||U===n.UNSIGNED_INT||pe.gpuType===Dl;if(pe.isInterleavedBufferAttribute){const j=pe.data,ae=j.stride,le=pe.offset;if(j.isInstancedInterleavedBuffer){for(let ue=0;ue<$.locationSize;ue++)d($.location+ue,j.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ue=0;ue<$.locationSize;ue++)m($.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ue=0;ue<$.locationSize;ue++)E($.location+ue,Re/$.locationSize,U,xe,ae*O,(le+Re/$.locationSize*ue)*O,Y)}else{if(pe.isInstancedBufferAttribute){for(let j=0;j<$.locationSize;j++)d($.location+j,pe.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let j=0;j<$.locationSize;j++)m($.location+j);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let j=0;j<$.locationSize;j++)E($.location+j,Re/$.locationSize,U,xe,Re*O,Re/$.locationSize*j*O,Y)}}else if(I!==void 0){const xe=I[Q];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv($.location,xe);break;case 3:n.vertexAttrib3fv($.location,xe);break;case 4:n.vertexAttrib4fv($.location,xe);break;default:n.vertexAttrib1fv($.location,xe)}}}}x()}function P(){w();for(const v in i){const y=i[v];for(const L in y){const z=y[L];for(const V in z)u(z[V].object),delete z[V];delete y[L]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const y=i[v.id];for(const L in y){const z=y[L];for(const V in z)u(z[V].object),delete z[V];delete y[L]}delete i[v.id]}function A(v){for(const y in i){const L=i[y];if(L[v.id]===void 0)continue;const z=L[v.id];for(const V in z)u(z[V].object),delete z[V];delete L[v.id]}}function w(){b(),a=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function s1(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];t.update(h,i,1)}function c(l,u,f,p){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<l.length;_++)a(l[_],u[_],p[_]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*p[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function o1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const w=A===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ii&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!w)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:P,maxSamples:C}}function a1(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Gi,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const h=f.length!==0||p||i!==0||r;return r=p,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,h){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||_===null||_.length===0||s&&!m)s?u(null):l();else{const x=s?0:i,E=x*4;let M=d.clippingState||null;c.value=M,M=u(_,p,E,h);for(let P=0;P!==E;++P)M[P]=t[P];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,h,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const d=h+g*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,M=h;E!==g;++E,M+=4)a.copy(f[E]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function c1(n){let e=new WeakMap;function t(a,o){return o===Uc?a.mapping=zr:o===Nc&&(a.mapping=Hr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Uc||o===Nc)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new x0(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class l1 extends Zd{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Cr=4,nu=[.125,.215,.35,.446,.526,.582],$i=20,qa=new l1,iu=new it;let Ya=null,ja=0,Za=0,Ka=!1;const Wi=(1+Math.sqrt(5))/2,br=1/Wi,ru=[new X(-Wi,br,0),new X(Wi,br,0),new X(-br,0,Wi),new X(br,0,Wi),new X(0,Wi,-br),new X(0,Wi,br),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class su{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,ja,Za),this._renderer.xr.enabled=Ka,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Bs,format:Pn,colorSpace:Yr,depthBuffer:!1},r=ou(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f1(s)),this._blurMaterial=u1(s,e,t)}return r}_compileMaterial(e){const t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,i,r){const o=new gn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(iu),u.toneMapping=Ri,u.autoClear=!1;const h=new jt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),_=new Zt(new zs,h);let g=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,g=!0):(h.color.copy(iu),g=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):x===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const E=this._cubeSize;po(r,x*E,d>2?E:0,E,E),u.setRenderTarget(r),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===zr||e.mapping===Hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;po(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,qa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ru[(r-s-1)%ru.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Zt(this._lodPlanes[r],l),p=l.uniforms,h=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*$i-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):$i;m>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const d=[];let x=0;for(let A=0;A<$i;++A){const w=A/g,b=Math.exp(-w*w/2);d.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/x;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:E}=this;p.dTheta.value=_,p.mipInt.value=E-i;const M=this._sizeLods[r],P=3*M*(r>E-Cr?r-E+Cr:0),C=4*(this._cubeSize-M);po(t,P,C,3*M,2*M),c.setRenderTarget(t),c.render(f,qa)}}function f1(n){const e=[],t=[],i=[];let r=n;const s=n-Cr+1+nu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Cr?c=nu[a-n+Cr-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,g=3,m=2,d=1,x=new Float32Array(g*_*h),E=new Float32Array(m*_*h),M=new Float32Array(d*_*h);for(let C=0;C<h;C++){const A=C%3*2/3-1,w=C>2?0:-1,b=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];x.set(b,g*_*C),E.set(p,m*_*C);const v=[C,C,C,C,C,C];M.set(v,d*_*C)}const P=new oi;P.setAttribute("position",new fn(x,g)),P.setAttribute("uv",new fn(E,m)),P.setAttribute("faceIndex",new fn(M,d)),e.push(P),r>Cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ou(n,e,t){const i=new tr(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function u1(n,e,t){const i=new Float32Array($i),r=new X(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function au(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function cu(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function d1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Uc||c===Nc,u=c===zr||c===Hr;if(l||u){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new su(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const h=o.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new su(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function h1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ms("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function p1(n,e,t,i){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const g=p.morphAttributes[_];for(let m=0,d=g.length;m<d;m++)e.remove(g[m])}p.removeEventListener("dispose",a),delete r[p.id];const h=s.get(p);h&&(e.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(f){const p=f.attributes;for(const _ in p)e.update(p[_],n.ARRAY_BUFFER);const h=f.morphAttributes;for(const _ in h){const g=h[_];for(let m=0,d=g.length;m<d;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(f){const p=[],h=f.index,_=f.attributes.position;let g=0;if(h!==null){const x=h.array;g=h.version;for(let E=0,M=x.length;E<M;E+=3){const P=x[E+0],C=x[E+1],A=x[E+2];p.push(P,C,C,A,A,P)}}else if(_!==void 0){const x=_.array;g=_.version;for(let E=0,M=x.length/3-1;E<M;E+=3){const P=E+0,C=E+1,A=E+2;p.push(P,C,C,A,A,P)}}else return;const m=new(Vd(p)?Yd:qd)(p,1);m.version=g;const d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){const p=s.get(f);if(p){const h=f.index;h!==null&&p.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function m1(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*a),t.update(h,i,1)}function l(p,h,_){_!==0&&(n.drawElementsInstanced(i,h,s,p*a,_),t.update(h,i,_))}function u(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,_);let m=0;for(let d=0;d<_;d++)m+=h[d];t.update(m,i,1)}function f(p,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/a,h[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,g,0,_);let d=0;for(let x=0;x<_;x++)d+=h[x]*g[x];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function _1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function g1(n,e,t){const i=new WeakMap,r=new Mt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let v=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var h=v;p!==void 0&&p.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let P=o.attributes.position.count*M,C=1;P>e.maxTextureSize&&(C=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*C*4*f),w=new Wd(A,P,C,f);w.type=On,w.needsUpdate=!0;const b=M*4;for(let y=0;y<f;y++){const L=d[y],z=x[y],V=E[y],D=P*C*4*y;for(let I=0;I<L.count;I++){const Q=I*b;_===!0&&(r.fromBufferAttribute(L,I),A[D+Q+0]=r.x,A[D+Q+1]=r.y,A[D+Q+2]=r.z,A[D+Q+3]=0),g===!0&&(r.fromBufferAttribute(z,I),A[D+Q+4]=r.x,A[D+Q+5]=r.y,A[D+Q+6]=r.z,A[D+Q+7]=0),m===!0&&(r.fromBufferAttribute(V,I),A[D+Q+8]=r.x,A[D+Q+9]=r.y,A[D+Q+10]=r.z,A[D+Q+11]=V.itemSize===4?r.w:1)}}p={count:f,texture:w,size:new ft(P,C)},i.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function v1(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}class eh extends Gt{constructor(e,t,i,r,s,a,o,c,l,u=Lr){if(u!==Lr&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Lr&&(i=er),i===void 0&&u===Gr&&(i=Vr),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const th=new Gt,lu=new eh(1,1),nh=new Wd,ih=new n0,rh=new Kd,fu=[],uu=[],du=new Float32Array(16),hu=new Float32Array(9),pu=new Float32Array(4);function Jr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=fu[r];if(s===void 0&&(s=new Float32Array(r),fu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fa(n,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function M1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function S1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function y1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;pu.set(i),n.uniformMatrix2fv(this.addr,!1,pu),It(t,i)}}function E1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;hu.set(i),n.uniformMatrix3fv(this.addr,!1,hu),It(t,i)}}function w1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;du.set(i),n.uniformMatrix4fv(this.addr,!1,du),It(t,i)}}function T1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function A1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function R1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function P1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function I1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function L1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function D1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function U1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(lu.compareFunction=Hd,s=lu):s=th,t.setTexture2D(e||s,r)}function N1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ih,r)}function F1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||rh,r)}function O1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nh,r)}function B1(n){switch(n){case 5126:return x1;case 35664:return b1;case 35665:return M1;case 35666:return S1;case 35674:return y1;case 35675:return E1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function k1(n,e){n.uniform1fv(this.addr,e)}function z1(n,e){const t=Jr(e,this.size,2);n.uniform2fv(this.addr,t)}function H1(n,e){const t=Jr(e,this.size,3);n.uniform3fv(this.addr,t)}function V1(n,e){const t=Jr(e,this.size,4);n.uniform4fv(this.addr,t)}function G1(n,e){const t=Jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function W1(n,e){const t=Jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function X1(n,e){const t=Jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $1(n,e){n.uniform1iv(this.addr,e)}function q1(n,e){n.uniform2iv(this.addr,e)}function Y1(n,e){n.uniform3iv(this.addr,e)}function j1(n,e){n.uniform4iv(this.addr,e)}function Z1(n,e){n.uniform1uiv(this.addr,e)}function K1(n,e){n.uniform2uiv(this.addr,e)}function J1(n,e){n.uniform3uiv(this.addr,e)}function Q1(n,e){n.uniform4uiv(this.addr,e)}function e2(n,e,t){const i=this.cache,r=e.length,s=fa(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||th,s[a])}function t2(n,e,t){const i=this.cache,r=e.length,s=fa(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ih,s[a])}function n2(n,e,t){const i=this.cache,r=e.length,s=fa(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||rh,s[a])}function i2(n,e,t){const i=this.cache,r=e.length,s=fa(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||nh,s[a])}function r2(n){switch(n){case 5126:return k1;case 35664:return z1;case 35665:return H1;case 35666:return V1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return $1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return j1;case 5125:return Z1;case 36294:return K1;case 36295:return J1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}class s2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=B1(t.type)}}class o2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r2(t.type)}}class a2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function mu(n,e){n.seq.push(e),n.map[e.id]=e}function c2(n,e,t){const i=n.name,r=i.length;for(Ja.lastIndex=0;;){const s=Ja.exec(i),a=Ja.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){mu(t,l===void 0?new s2(o,n,e):new o2(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new a2(o),mu(t,f)),t=f}}}class Uo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);c2(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function _u(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const l2=37297;let f2=0;function u2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const gu=new Ye;function d2(n){tt._getMatrix(gu,tt.workingColorSpace,n);const e=`mat3( ${gu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case ca:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+u2(n.getShaderSource(e),a)}else return r}function h2(n,e){const t=d2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p2(n,e){let t;switch(e){case hm:t="Linear";break;case pm:t="Reinhard";break;case mm:t="Cineon";break;case _m:t="ACESFilmic";break;case vm:t="AgX";break;case xm:t="Neutral";break;case gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mo=new X;function m2(){tt.getLuminanceCoefficients(mo);const n=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function g2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function v2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _s(n){return n!==""}function xu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(n){return n.replace(x2,M2)}const b2=new Map;function M2(n,e){let t=Ze[e];if(t===void 0){const i=b2.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ll(t)}const S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(S2,y2)}function y2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Su(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$p?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function w2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Hr:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hr:e="ENVMAP_MODE_REFRACTION";break}return e}function A2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pd:e="ENVMAP_BLENDING_MULTIPLY";break;case um:e="ENVMAP_BLENDING_MIX";break;case dm:e="ENVMAP_BLENDING_ADD";break}return e}function R2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function C2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=E2(t),l=w2(t),u=T2(t),f=A2(t),p=R2(t),h=_2(t),_=g2(s),g=r.createProgram();let m,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_s).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_s).join(`
`),d.length>0&&(d+=`
`)):(m=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),d=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ri?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,h2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),a=ll(a),a=xu(a,t),a=bu(a,t),o=ll(o),o=xu(o,t),o=bu(o,t),a=Mu(a),o=Mu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=x+m+a,M=x+d+o,P=_u(r,r.VERTEX_SHADER,E),C=_u(r,r.FRAGMENT_SHADER,M);r.attachShader(g,P),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(y){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g).trim(),z=r.getShaderInfoLog(P).trim(),V=r.getShaderInfoLog(C).trim();let D=!0,I=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,P,C);else{const Q=vu(r,P,"vertex"),$=vu(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+Q+`
`+$)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(z===""||V==="")&&(I=!1);I&&(y.diagnostics={runnable:D,programLog:L,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:d}})}r.deleteShader(P),r.deleteShader(C),w=new Uo(r,g),b=v2(r,g)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,l2)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=C,this}let P2=0;class I2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new L2(e),t.set(e,i)),i}}class L2{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}}function D2(n,e,t,i,r,s,a){const o=new Xd,c=new I2,l=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let h=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,y,L,z){const V=L.fog,D=z.geometry,I=b.isMeshStandardMaterial?L.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||I),$=Q&&Q.mapping===aa?Q.image.height:null,pe=_[b.type];b.precision!==null&&(h=r.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const xe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Re=xe!==void 0?xe.length:0;let oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let ee,U,O,Y;if(pe){const ot=Nn[pe];ee=ot.vertexShader,U=ot.fragmentShader}else ee=b.vertexShader,U=b.fragmentShader,c.update(b),O=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);const j=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),le=z.isInstancedMesh===!0,ue=z.isBatchedMesh===!0,ye=!!b.map,Te=!!b.matcap,Oe=!!Q,N=!!b.aoMap,Ke=!!b.lightMap,Le=!!b.bumpMap,De=!!b.normalMap,ce=!!b.displacementMap,Ie=!!b.emissiveMap,_e=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,te=b.dispersion>0,J=b.iridescence>0,q=b.sheen>0,we=b.transmission>0,be=S&&!!b.anisotropyMap,Ae=H&&!!b.clearcoatMap,Qe=H&&!!b.clearcoatNormalMap,de=H&&!!b.clearcoatRoughnessMap,Ce=J&&!!b.iridescenceMap,Ve=J&&!!b.iridescenceThicknessMap,We=q&&!!b.sheenColorMap,Pe=q&&!!b.sheenRoughnessMap,Je=!!b.specularMap,je=!!b.specularColorMap,pt=!!b.specularIntensityMap,F=we&&!!b.transmissionMap,ve=we&&!!b.thicknessMap,K=!!b.gradientMap,re=!!b.alphaMap,Ee=b.alphaTest>0,Me=!!b.alphaHash,$e=!!b.extensions;let bt=Ri;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Nt={shaderID:pe,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:U,defines:b.defines,customVertexShaderID:O,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ue,batchingColor:ue&&z._colorsTexture!==null,instancing:le,instancingColor:le&&z.instanceColor!==null,instancingMorph:le&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yr,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:Te,envMap:Oe,envMapMode:Oe&&Q.mapping,envMapCubeUVHeight:$,aoMap:N,lightMap:Ke,bumpMap:Le,normalMap:De,displacementMap:p&&ce,emissiveMap:Ie,normalMapObjectSpace:De&&b.normalMapType===Em,normalMapTangentSpace:De&&b.normalMapType===ym,metalnessMap:_e,roughnessMap:R,anisotropy:S,anisotropyMap:be,clearcoat:H,clearcoatMap:Ae,clearcoatNormalMap:Qe,clearcoatRoughnessMap:de,dispersion:te,iridescence:J,iridescenceMap:Ce,iridescenceThicknessMap:Ve,sheen:q,sheenColorMap:We,sheenRoughnessMap:Pe,specularMap:Je,specularColorMap:je,specularIntensityMap:pt,transmission:we,transmissionMap:F,thicknessMap:ve,gradientMap:K,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:Ee,alphaHash:Me,combine:b.combine,mapUv:ye&&g(b.map.channel),aoMapUv:N&&g(b.aoMap.channel),lightMapUv:Ke&&g(b.lightMap.channel),bumpMapUv:Le&&g(b.bumpMap.channel),normalMapUv:De&&g(b.normalMap.channel),displacementMapUv:ce&&g(b.displacementMap.channel),emissiveMapUv:Ie&&g(b.emissiveMap.channel),metalnessMapUv:_e&&g(b.metalnessMap.channel),roughnessMapUv:R&&g(b.roughnessMap.channel),anisotropyMapUv:be&&g(b.anisotropyMap.channel),clearcoatMapUv:Ae&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&g(b.sheenRoughnessMap.channel),specularMapUv:Je&&g(b.specularMap.channel),specularColorMapUv:je&&g(b.specularColorMap.channel),specularIntensityMapUv:pt&&g(b.specularIntensityMap.channel),transmissionMapUv:F&&g(b.transmissionMap.channel),thicknessMapUv:ve&&g(b.thicknessMap.channel),alphaMapUv:re&&g(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(De||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!D.attributes.uv&&(ye||re),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ae,skinning:z.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function d(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const y in b.defines)v.push(y),v.push(b.defines[y]);return b.isRawShaderMaterial===!1&&(x(v,b),E(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function x(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function E(b,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){const v=_[b.type];let y;if(v){const L=Nn[v];y=m0.clone(L.uniforms)}else y=b.uniforms;return y}function P(b,v){let y;for(let L=0,z=u.length;L<z;L++){const V=u[L];if(V.cacheKey===v){y=V,++y.usedTimes;break}}return y===void 0&&(y=new C2(n,v,b,s),u.push(y)),y}function C(b){if(--b.usedTimes===0){const v=u.indexOf(b);u[v]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:w}}function U2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function N2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,p,h,_,g,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=g,d.group=m),e++,d}function o(f,p,h,_,g,m){const d=a(f,p,h,_,g,m);h.transmission>0?i.push(d):h.transparent===!0?r.push(d):t.push(d)}function c(f,p,h,_,g,m){const d=a(f,p,h,_,g,m);h.transmission>0?i.unshift(d):h.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,p){t.length>1&&t.sort(f||N2),i.length>1&&i.sort(p||yu),r.length>1&&r.sort(p||yu)}function u(){for(let f=e,p=n.length;f<p;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function F2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Eu,n.set(i,[a])):r>=s.length?(a=new Eu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function O2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new it};break;case"SpotLight":t={position:new X,direction:new X,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function B2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k2=0;function z2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function H2(n){const e=new O2,t=B2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const r=new X,s=new _t,a=new _t;function o(l){let u=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,_=0,g=0,m=0,d=0,x=0,E=0,M=0,P=0,C=0,A=0;l.sort(z2);for(let b=0,v=l.length;b<v;b++){const y=l[b],L=y.color,z=y.intensity,V=y.distance,D=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=L.r*z,f+=L.g*z,p+=L.b*z;else if(y.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(y.sh.coefficients[I],z);A++}else if(y.isDirectionalLight){const I=e.get(y);if(I.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const Q=y.shadow,$=t.get(y);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,i.directionalShadow[h]=$,i.directionalShadowMap[h]=D,i.directionalShadowMatrix[h]=y.shadow.matrix,x++}i.directional[h]=I,h++}else if(y.isSpotLight){const I=e.get(y);I.position.setFromMatrixPosition(y.matrixWorld),I.color.copy(L).multiplyScalar(z),I.distance=V,I.coneCos=Math.cos(y.angle),I.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),I.decay=y.decay,i.spot[g]=I;const Q=y.shadow;if(y.map&&(i.spotLightMap[P]=y.map,P++,Q.updateMatrices(y),y.castShadow&&C++),i.spotLightMatrix[g]=Q.matrix,y.castShadow){const $=t.get(y);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=D,M++}g++}else if(y.isRectAreaLight){const I=e.get(y);I.color.copy(L).multiplyScalar(z),I.halfWidth.set(y.width*.5,0,0),I.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=I,m++}else if(y.isPointLight){const I=e.get(y);if(I.color.copy(y.color).multiplyScalar(y.intensity),I.distance=y.distance,I.decay=y.decay,y.castShadow){const Q=y.shadow,$=t.get(y);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,i.pointShadow[_]=$,i.pointShadowMap[_]=D,i.pointShadowMatrix[_]=y.shadow.matrix,E++}i.point[_]=I,_++}else if(y.isHemisphereLight){const I=e.get(y);I.skyColor.copy(y.color).multiplyScalar(z),I.groundColor.copy(y.groundColor).multiplyScalar(z),i.hemi[d]=I,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==h||w.pointLength!==_||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==x||w.numPointShadows!==E||w.numSpotShadows!==M||w.numSpotMaps!==P||w.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,w.directionalLength=h,w.pointLength=_,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=x,w.numPointShadows=E,w.numSpotShadows=M,w.numSpotMaps=P,w.numLightProbes=A,i.version=k2++)}function c(l,u){let f=0,p=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const E=l[d];if(E.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(E.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(E.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function wu(n){const e=new H2(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function V2(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new wu(n),e.set(r,[o])):s>=a.length?(o=new wu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class G2 extends la{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W2 extends la{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const X2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$2=`uniform sampler2D shadow_pass;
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
}`;function q2(n,e,t){let i=new Jd;const r=new ft,s=new ft,a=new Mt,o=new G2({depthPacking:Sm}),c=new W2,l={},u=t.maxTextureSize,f={[Ii]:Kt,[Kt]:Ii,[An]:An},p=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:X2,fragmentShader:$2}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const _=new oi;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Zt(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let d=this.type;this.render=function(C,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),v=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ai),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=d!==jn&&this.type===jn,V=d===jn&&this.type!==jn;for(let D=0,I=C.length;D<I;D++){const Q=C[D],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const pe=$.getFrameExtents();if(r.multiply(pe),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,$.mapSize.y=s.y)),$.map===null||z===!0||V===!0){const Re=this.type!==jn?{minFilter:cn,magFilter:cn}:{};$.map!==null&&$.map.dispose(),$.map=new tr(r.x,r.y,Re),$.map.texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const xe=$.getViewportCount();for(let Re=0;Re<xe;Re++){const oe=$.getViewport(Re);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),L.viewport(a),$.updateMatrices(Q,Re),i=$.getFrustum(),M(A,w,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===jn&&x($,w),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,v,y)};function x(C,A){const w=e.update(g);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new tr(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,w,p,g,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,w,h,g,null)}function E(C,A,w,b){let v=null;const y=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(y!==void 0)v=y;else if(v=w.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=v.uuid,z=A.uuid;let V=l[L];V===void 0&&(V={},l[L]=V);let D=V[z];D===void 0&&(D=v.clone(),V[z]=D,A.addEventListener("dispose",P)),v=D}if(v.visible=A.visible,v.wireframe=A.wireframe,b===jn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=n.properties.get(v);L.light=w}return v}function M(C,A,w,b,v){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===jn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const z=e.update(C),V=C.material;if(Array.isArray(V)){const D=z.groups;for(let I=0,Q=D.length;I<Q;I++){const $=D[I],pe=V[$.materialIndex];if(pe&&pe.visible){const xe=E(C,pe,b,v);C.onBeforeShadow(n,C,A,w,z,xe,$),n.renderBufferDirect(w,null,z,xe,C,$),C.onAfterShadow(n,C,A,w,z,xe,$)}}}else if(V.visible){const D=E(C,V,b,v);C.onBeforeShadow(n,C,A,w,z,D,null),n.renderBufferDirect(w,null,z,D,C,null),C.onAfterShadow(n,C,A,w,z,D,null)}}const L=C.children;for(let z=0,V=L.length;z<V;z++)M(L[z],A,w,b,v)}function P(C){C.target.removeEventListener("dispose",P);for(const w in l){const b=l[w],v=C.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}const Y2={[Ac]:Rc,[Cc]:Lc,[Pc]:Dc,[kr]:Ic,[Rc]:Ac,[Lc]:Cc,[Dc]:Pc,[Ic]:kr};function j2(n,e){function t(){let F=!1;const ve=new Mt;let K=null;const re=new Mt(0,0,0,0);return{setMask:function(Ee){K!==Ee&&!F&&(n.colorMask(Ee,Ee,Ee,Ee),K=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Me,$e,bt,Nt){Nt===!0&&(Ee*=bt,Me*=bt,$e*=bt),ve.set(Ee,Me,$e,bt),re.equals(ve)===!1&&(n.clearColor(Ee,Me,$e,bt),re.copy(ve))},reset:function(){F=!1,K=null,re.set(-1,0,0,0)}}}function i(){let F=!1,ve=!1,K=null,re=null,Ee=null;return{setReversed:function(Me){if(ve!==Me){const $e=e.get("EXT_clip_control");ve?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const bt=Ee;Ee=null,this.setClear(bt)}ve=Me},getReversed:function(){return ve},setTest:function(Me){Me?j(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(Me){K!==Me&&!F&&(n.depthMask(Me),K=Me)},setFunc:function(Me){if(ve&&(Me=Y2[Me]),re!==Me){switch(Me){case Ac:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Ic:n.depthFunc(n.GEQUAL);break;case Lc:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=Me}},setLocked:function(Me){F=Me},setClear:function(Me){Ee!==Me&&(ve&&(Me=1-Me),n.clearDepth(Me),Ee=Me)},reset:function(){F=!1,K=null,re=null,Ee=null,ve=!1}}}function r(){let F=!1,ve=null,K=null,re=null,Ee=null,Me=null,$e=null,bt=null,Nt=null;return{setTest:function(ot){F||(ot?j(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(ot){ve!==ot&&!F&&(n.stencilMask(ot),ve=ot)},setFunc:function(ot,Mn,Hn){(K!==ot||re!==Mn||Ee!==Hn)&&(n.stencilFunc(ot,Mn,Hn),K=ot,re=Mn,Ee=Hn)},setOp:function(ot,Mn,Hn){(Me!==ot||$e!==Mn||bt!==Hn)&&(n.stencilOp(ot,Mn,Hn),Me=ot,$e=Mn,bt=Hn)},setLocked:function(ot){F=ot},setClear:function(ot){Nt!==ot&&(n.clearStencil(ot),Nt=ot)},reset:function(){F=!1,ve=null,K=null,re=null,Ee=null,Me=null,$e=null,bt=null,Nt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},f={},p=new WeakMap,h=[],_=null,g=!1,m=null,d=null,x=null,E=null,M=null,P=null,C=null,A=new it(0,0,0),w=0,b=!1,v=null,y=null,L=null,z=null,V=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Q=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),I=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=Q>=2);let pe=null,xe={};const Re=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),ee=new Mt().fromArray(Re),U=new Mt().fromArray(oe);function O(F,ve,K,re){const Ee=new Uint8Array(4),Me=n.createTexture();n.bindTexture(F,Me),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<K;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ve+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Me}const Y={};Y[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(kr),Le(!1),De(Af),j(n.CULL_FACE),N(Ai);function j(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function ae(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function le(F,ve){return f[F]!==ve?(n.bindFramebuffer(F,ve),f[F]=ve,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function ue(F,ve){let K=h,re=!1;if(F){K=p.get(ve),K===void 0&&(K=[],p.set(ve,K));const Ee=F.textures;if(K.length!==Ee.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,$e=Ee.length;Me<$e;Me++)K[Me]=n.COLOR_ATTACHMENT0+Me;K.length=Ee.length,re=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,re=!0);re&&n.drawBuffers(K)}function ye(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const Te={[Xi]:n.FUNC_ADD,[Yp]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};Te[Zp]=n.MIN,Te[Kp]=n.MAX;const Oe={[Jp]:n.ZERO,[Qp]:n.ONE,[em]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[nm]:n.DST_ALPHA,[tm]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[sm]:n.ONE_MINUS_DST_COLOR,[im]:n.ONE_MINUS_DST_ALPHA,[am]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[lm]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function N(F,ve,K,re,Ee,Me,$e,bt,Nt,ot){if(F===Ai){g===!0&&(ae(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),F!==qp){if(F!==m||ot!==b){if((d!==Xi||M!==Xi)&&(n.blendEquation(n.FUNC_ADD),d=Xi,M=Xi),ot)switch(F){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rf:n.blendFunc(n.ONE,n.ONE);break;case Cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,E=null,P=null,C=null,A.set(0,0,0),w=0,m=F,b=ot}return}Ee=Ee||ve,Me=Me||K,$e=$e||re,(ve!==d||Ee!==M)&&(n.blendEquationSeparate(Te[ve],Te[Ee]),d=ve,M=Ee),(K!==x||re!==E||Me!==P||$e!==C)&&(n.blendFuncSeparate(Oe[K],Oe[re],Oe[Me],Oe[$e]),x=K,E=re,P=Me,C=$e),(bt.equals(A)===!1||Nt!==w)&&(n.blendColor(bt.r,bt.g,bt.b,Nt),A.copy(bt),w=Nt),m=F,b=!1}function Ke(F,ve){F.side===An?ae(n.CULL_FACE):j(n.CULL_FACE);let K=F.side===Kt;ve&&(K=!K),Le(K),F.blending===Ir&&F.transparent===!1?N(Ai):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const re=F.stencilWrite;o.setTest(re),re&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function De(F){F!==Wp?(j(n.CULL_FACE),F!==y&&(F===Af?n.cullFace(n.BACK):F===Xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),y=F}function ce(F){F!==L&&(I&&n.lineWidth(F),L=F)}function Ie(F,ve,K){F?(j(n.POLYGON_OFFSET_FILL),(z!==ve||V!==K)&&(n.polygonOffset(ve,K),z=ve,V=K)):ae(n.POLYGON_OFFSET_FILL)}function _e(F){F?j(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+D-1),pe!==F&&(n.activeTexture(F),pe=F)}function S(F,ve,K){K===void 0&&(pe===null?K=n.TEXTURE0+D-1:K=pe);let re=xe[K];re===void 0&&(re={type:void 0,texture:void 0},xe[K]=re),(re.type!==F||re.texture!==ve)&&(pe!==K&&(n.activeTexture(K),pe=K),n.bindTexture(F,ve||Y[F]),re.type=F,re.texture=ve)}function H(){const F=xe[pe];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(F){ee.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function Pe(F){U.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),U.copy(F))}function Je(F,ve){let K=l.get(ve);K===void 0&&(K=new WeakMap,l.set(ve,K));let re=K.get(F);re===void 0&&(re=n.getUniformBlockIndex(ve,F.name),K.set(F,re))}function je(F,ve){const re=l.get(ve).get(F);c.get(ve)!==re&&(n.uniformBlockBinding(ve,re,F.__bindingPointIndex),c.set(ve,re))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pe=null,xe={},f={},p=new WeakMap,h=[],_=null,g=!1,m=null,d=null,x=null,E=null,M=null,P=null,C=null,A=new it(0,0,0),w=0,b=!1,v=null,y=null,L=null,z=null,V=null,ee.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:ae,bindFramebuffer:le,drawBuffers:ue,useProgram:ye,setBlending:N,setMaterial:Ke,setFlipSided:Le,setCullFace:De,setLineWidth:ce,setPolygonOffset:Ie,setScissorTest:_e,activeTexture:R,bindTexture:S,unbindTexture:H,compressedTexImage2D:te,compressedTexImage3D:J,texImage2D:Ce,texImage3D:Ve,updateUBOMapping:Je,uniformBlockBinding:je,texStorage2D:Qe,texStorage3D:de,texSubImage2D:q,texSubImage3D:we,compressedTexSubImage2D:be,compressedTexSubImage3D:Ae,scissor:We,viewport:Pe,reset:pt}}function Tu(n,e,t,i){const r=Z2(i);switch(t){case Nd:return n*e;case Od:return n*e;case Bd:return n*e*2;case Fl:return n*e/r.components*r.byteLength;case Ol:return n*e/r.components*r.byteLength;case kd:return n*e*2/r.components*r.byteLength;case Bl:return n*e*2/r.components*r.byteLength;case Fd:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case kl:return n*e*4/r.components*r.byteLength;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:case zc:return Math.max(n,16)*Math.max(e,8)/4;case Oc:case kc:return Math.max(n,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case rl:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zd:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case al:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z2(n){switch(n){case ii:case Ld:return{byteLength:1,components:1};case Rs:case Dd:case Bs:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case er:case Dl:case On:return{byteLength:4,components:1};case Ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function K2(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,u=new WeakMap;let f;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return h?new OffscreenCanvas(R,S):Go("canvas")}function g(R,S,H){let te=1;const J=_e(R);if((J.width>H||J.height>H)&&(te=H/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(te*J.width),we=Math.floor(te*J.height);f===void 0&&(f=_(q,we));const be=S?_(q,we):f;return be.width=q,be.height=we,be.getContext("2d").drawImage(R,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+we+")."),be}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,H,te,J=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=S;if(S===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),S===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),S===n.RGBA){const we=J?ca:tt.getTransfer(te);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=we===at?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(R,S){let H;return R?S===null||S===er||S===Vr?H=n.DEPTH24_STENCIL8:S===On?H=n.DEPTH32F_STENCIL8:S===Rs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===er||S===Vr?H=n.DEPTH_COMPONENT24:S===On?H=n.DEPTH_COMPONENT32F:S===Rs&&(H=n.DEPTH_COMPONENT16),H}function P(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){const S=R.target;S.removeEventListener("dispose",C),w(S),S.isVideoTexture&&u.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),v(S)}function w(R){const S=i.get(R);if(S.__webglInit===void 0)return;const H=R.source,te=p.get(H);if(te){const J=te[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(R),Object.keys(te).length===0&&p.delete(H)}i.remove(R)}function b(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const H=R.source,te=p.get(H);delete te[S.__cacheKey],a.memory.textures--}function v(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let J=0;J<S.__webglFramebuffer[te].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[te][J]);else n.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)n.deleteFramebuffer(S.__webglFramebuffer[te]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=R.textures;for(let te=0,J=H.length;te<J;te++){const q=i.get(H[te]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(H[te])}i.remove(R)}let y=0;function L(){y=0}function z(){const R=y;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),y+=1,R}function V(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function D(R,S){const H=i.get(R);if(R.isVideoTexture&&ce(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(H,R,S);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function I(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){U(H,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Q(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){U(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function $(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){O(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const pe={[Ho]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},xe={[cn]:n.NEAREST,[bm]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Re={[wm]:n.NEVER,[Im]:n.ALWAYS,[Tm]:n.LESS,[Hd]:n.LEQUAL,[Am]:n.EQUAL,[Pm]:n.GEQUAL,[Rm]:n.GREATER,[Cm]:n.NOTEQUAL};function oe(R,S){if(S.type===On&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===Ta||S.magFilter===Ys||S.magFilter===Yi||S.minFilter===Fn||S.minFilter===Ta||S.minFilter===Ys||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,pe[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,pe[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,pe[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,xe[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,xe[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==Ys&&S.minFilter!==Yi||S.type===On&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ee(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));const te=S.source;let J=p.get(te);J===void 0&&(J={},p.set(te,J));const q=V(S);if(q!==R.__cacheKey){J[q]===void 0&&(J[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[q].usedTimes++;const we=J[R.__cacheKey];we!==void 0&&(J[R.__cacheKey].usedTimes--,we.usedTimes===0&&b(S)),R.__cacheKey=q,R.__webglTexture=J[q].texture}return H}function U(R,S,H){let te=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=n.TEXTURE_3D);const J=ee(R,S),q=S.source;t.bindTexture(te,R.__webglTexture,n.TEXTURE0+H);const we=i.get(q);if(q.version!==we.__version||J===!0){t.activeTexture(n.TEXTURE0+H);const be=tt.getPrimaries(tt.workingColorSpace),Ae=S.colorSpace===Si?null:tt.getPrimaries(S.colorSpace),Qe=S.colorSpace===Si||be===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=g(S.image,!1,r.maxTextureSize);de=Ie(S,de);const Ce=s.convert(S.format,S.colorSpace),Ve=s.convert(S.type);let We=E(S.internalFormat,Ce,Ve,S.colorSpace,S.isVideoTexture);oe(te,S);let Pe;const Je=S.mipmaps,je=S.isVideoTexture!==!0,pt=we.__version===void 0||J===!0,F=q.dataReady,ve=P(S,de);if(S.isDepthTexture)We=M(S.format===Gr,S.type),pt&&(je?t.texStorage2D(n.TEXTURE_2D,1,We,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,We,de.width,de.height,0,Ce,Ve,null));else if(S.isDataTexture)if(Je.length>0){je&&pt&&t.texStorage2D(n.TEXTURE_2D,ve,We,Je[0].width,Je[0].height);for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Ce,Ve,Pe.data);S.generateMipmaps=!1}else je?(pt&&t.texStorage2D(n.TEXTURE_2D,ve,We,de.width,de.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Ce,Ve,de.data)):t.texImage2D(n.TEXTURE_2D,0,We,de.width,de.height,0,Ce,Ve,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,We,Je[0].width,Je[0].height,de.depth);for(let K=0,re=Je.length;K<re;K++)if(Pe=Je[K],S.format!==Pn)if(Ce!==null)if(je){if(F)if(S.layerUpdates.size>0){const Ee=Tu(Pe.width,Pe.height,S.format,S.type);for(const Me of S.layerUpdates){const $e=Pe.data.subarray(Me*Ee/Pe.data.BYTES_PER_ELEMENT,(Me+1)*Ee/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Me,Pe.width,Pe.height,1,Ce,$e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Pe.width,Pe.height,de.depth,Ce,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,We,Pe.width,Pe.height,de.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Pe.width,Pe.height,de.depth,Ce,Ve,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,We,Pe.width,Pe.height,de.depth,0,Ce,Ve,Pe.data)}else{je&&pt&&t.texStorage2D(n.TEXTURE_2D,ve,We,Je[0].width,Je[0].height);for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],S.format!==Pn?Ce!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Pe.width,Pe.height,Ce,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,K,We,Pe.width,Pe.height,0,Ce,Ve,Pe.data)}else if(S.isDataArrayTexture)if(je){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,We,de.width,de.height,de.depth),F)if(S.layerUpdates.size>0){const K=Tu(de.width,de.height,S.format,S.type);for(const re of S.layerUpdates){const Ee=de.data.subarray(re*K/de.data.BYTES_PER_ELEMENT,(re+1)*K/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Ce,Ve,Ee)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,Ve,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,de.width,de.height,de.depth,0,Ce,Ve,de.data);else if(S.isData3DTexture)je?(pt&&t.texStorage3D(n.TEXTURE_3D,ve,We,de.width,de.height,de.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,Ve,de.data)):t.texImage3D(n.TEXTURE_3D,0,We,de.width,de.height,de.depth,0,Ce,Ve,de.data);else if(S.isFramebufferTexture){if(pt)if(je)t.texStorage2D(n.TEXTURE_2D,ve,We,de.width,de.height);else{let K=de.width,re=de.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,We,K,re,0,Ce,Ve,null),K>>=1,re>>=1}}else if(Je.length>0){if(je&&pt){const K=_e(Je[0]);t.texStorage2D(n.TEXTURE_2D,ve,We,K.width,K.height)}for(let K=0,re=Je.length;K<re;K++)Pe=Je[K],je?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ce,Ve,Pe):t.texImage2D(n.TEXTURE_2D,K,We,Ce,Ve,Pe);S.generateMipmaps=!1}else if(je){if(pt){const K=_e(de);t.texStorage2D(n.TEXTURE_2D,ve,We,K.width,K.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ve,de)}else t.texImage2D(n.TEXTURE_2D,0,We,Ce,Ve,de);m(S)&&d(te),we.__version=q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function O(R,S,H){if(S.image.length!==6)return;const te=ee(R,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const q=i.get(J);if(J.version!==q.__version||te===!0){t.activeTexture(n.TEXTURE0+H);const we=tt.getPrimaries(tt.workingColorSpace),be=S.colorSpace===Si?null:tt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Si||we===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,de=S.image[0]&&S.image[0].isDataTexture,Ce=[];for(let re=0;re<6;re++)!Qe&&!de?Ce[re]=g(S.image[re],!0,r.maxCubemapSize):Ce[re]=de?S.image[re].image:S.image[re],Ce[re]=Ie(S,Ce[re]);const Ve=Ce[0],We=s.convert(S.format,S.colorSpace),Pe=s.convert(S.type),Je=E(S.internalFormat,We,Pe,S.colorSpace),je=S.isVideoTexture!==!0,pt=q.__version===void 0||te===!0,F=J.dataReady;let ve=P(S,Ve);oe(n.TEXTURE_CUBE_MAP,S);let K;if(Qe){je&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Je,Ve.width,Ve.height);for(let re=0;re<6;re++){K=Ce[re].mipmaps;for(let Ee=0;Ee<K.length;Ee++){const Me=K[Ee];S.format!==Pn?We!==null?je?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,Me.width,Me.height,We,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Je,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,Me.width,Me.height,We,Pe,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,Je,Me.width,Me.height,0,We,Pe,Me.data)}}}else{if(K=S.mipmaps,je&&pt){K.length>0&&ve++;const re=_e(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Je,re.width,re.height)}for(let re=0;re<6;re++)if(de){je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce[re].width,Ce[re].height,We,Pe,Ce[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ce[re].width,Ce[re].height,0,We,Pe,Ce[re].data);for(let Ee=0;Ee<K.length;Ee++){const $e=K[Ee].image[re].image;je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,$e.width,$e.height,We,Pe,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Je,$e.width,$e.height,0,We,Pe,$e.data)}}else{je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,We,Pe,Ce[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,We,Pe,Ce[re]);for(let Ee=0;Ee<K.length;Ee++){const Me=K[Ee];je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,We,Pe,Me.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,Je,We,Pe,Me.image[re])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),q.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Y(R,S,H,te,J,q){const we=s.convert(H.format,H.colorSpace),be=s.convert(H.type),Ae=E(H.internalFormat,we,be,H.colorSpace),Qe=i.get(S),de=i.get(H);if(de.__renderTarget=S,!Qe.__hasExternalTextures){const Ce=Math.max(1,S.width>>q),Ve=Math.max(1,S.height>>q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,q,Ae,Ce,Ve,S.depth,0,we,be,null):t.texImage2D(J,q,Ae,Ce,Ve,0,we,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,de.__webglTexture,0,Le(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,J,de.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const te=S.depthTexture,J=te&&te.isDepthTexture?te.type:null,q=M(S.stencilBuffer,J),we=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=Le(S);De(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,q,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,R)}else{const te=S.textures;for(let J=0;J<te.length;J++){const q=te[J],we=s.convert(q.format,q.colorSpace),be=s.convert(q.type),Ae=E(q.internalFormat,we,be,q.colorSpace),Qe=Le(S);H&&De(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ae,S.width,S.height):De(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(S.depthTexture);te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);const J=te.__webglTexture,q=Le(S);if(S.depthTexture.format===Lr)De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(S.depthTexture.format===Gr)De(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function le(R){const S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const te=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=te}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ae(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=n.createRenderbuffer(),j(S.__webglDepthbuffer[te],R,!1);else{const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),j(S.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,S,H){const te=i.get(R);S!==void 0&&Y(te.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&le(R)}function ye(R){const S=R.texture,H=i.get(R),te=i.get(S);R.addEventListener("dispose",A);const J=R.textures,q=R.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=S.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[be]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)H.__webglFramebuffer[be][Ae]=n.createFramebuffer()}else H.__webglFramebuffer[be]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let be=0;be<S.mipmaps.length;be++)H.__webglFramebuffer[be]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(we)for(let be=0,Ae=J.length;be<Ae;be++){const Qe=i.get(J[be]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&De(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let be=0;be<J.length;be++){const Ae=J[be];H.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[be]);const Qe=s.convert(Ae.format,Ae.colorSpace),de=s.convert(Ae.type),Ce=E(Ae.internalFormat,Qe,de,Ae.colorSpace,R.isXRRenderTarget===!0),Ve=Le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,H.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),j(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),oe(n.TEXTURE_CUBE_MAP,S);for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Y(H.__webglFramebuffer[be][Ae],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else Y(H.__webglFramebuffer[be],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let be=0,Ae=J.length;be<Ae;be++){const Qe=J[be],de=i.get(Qe);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),oe(n.TEXTURE_2D,Qe),Y(H.__webglFramebuffer,R,Qe,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),m(Qe)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,te.__webglTexture),oe(be,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)Y(H.__webglFramebuffer[Ae],R,S,n.COLOR_ATTACHMENT0,be,Ae);else Y(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,be,0);m(S)&&d(be),t.unbindTexture()}R.depthBuffer&&le(R)}function Te(R){const S=R.textures;for(let H=0,te=S.length;H<te;H++){const J=S[H];if(m(J)){const q=x(R),we=i.get(J).__webglTexture;t.bindTexture(q,we),d(q),t.unbindTexture()}}}const Oe=[],N=[];function Ke(R){if(R.samples>0){if(De(R)===!1){const S=R.textures,H=R.width,te=R.height;let J=n.COLOR_BUFFER_BIT;const q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(R),be=S.length>1;if(be)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);const Qe=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,H,te,0,0,H,te,J,n.NEAREST),c===!0&&(Oe.length=0,N.length=0,Oe.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(q),N.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);const Qe=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Le(R){return Math.min(r.maxSamples,R.samples)}function De(R){const S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(R){const S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ie(R,S){const H=R.colorSpace,te=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Yr&&H!==Si&&(tt.getTransfer(H)===at?(te!==Pn||J!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=I,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=De}function J2(n,e){function t(i,r=Si){let s;const a=tt.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.BYTE;if(i===Dd)return n.SHORT;if(i===Rs)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Bs)return n.HALF_FLOAT;if(i===Nd)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Pn)return n.RGBA;if(i===Od)return n.LUMINANCE;if(i===Bd)return n.LUMINANCE_ALPHA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===kd)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Lo)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===Bc||i===kc||i===zc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Vc||i===Gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hc||i===Vc)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wc||i===Xc||i===$c||i===qc||i===Yc||i===jc||i===Zc||i===Kc||i===Jc||i===Qc||i===el||i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===rl||i===sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Do)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===ol||i===al||i===cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Do)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Q2 extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Pr extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ev={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,_=.005;l.inputState.pinching&&p>h+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=h-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`;class iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Gt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Li({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends jr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,p=null,h=null,_=null;const g=new iv,m=t.getContextAttributes();let d=null,x=null;const E=[],M=[],P=new ft;let C=null;const A=new gn;A.viewport=new Mt;const w=new gn;w.viewport=new Mt;const b=[A,w],v=new Q2;let y=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let O=E[U];return O===void 0&&(O=new Qa,E[U]=O),O.getTargetRaySpace()},this.getControllerGrip=function(U){let O=E[U];return O===void 0&&(O=new Qa,E[U]=O),O.getGripSpace()},this.getHand=function(U){let O=E[U];return O===void 0&&(O=new Qa,E[U]=O),O.getHandSpace()};function z(U){const O=M.indexOf(U.inputSource);if(O===-1)return;const Y=E[O];Y!==void 0&&(Y.update(U.inputSource,U.frame,l||a),Y.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",D);for(let U=0;U<E.length;U++){const O=M[U];O!==null&&(M[U]=null,E[U].disconnect(O))}y=null,L=null,g.reset(),e.setRenderTarget(d),h=null,p=null,f=null,r=null,x=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",V),r.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,O),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new tr(h.framebufferWidth,h.framebufferHeight,{format:Pn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let O=null,Y=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=m.stencil?Gr:Lr,Y=m.stencil?Vr:er);const ae={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};f=new XRWebGLBinding(r,t),p=f.createProjectionLayer(ae),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new tr(p.textureWidth,p.textureHeight,{format:Pn,type:ii,depthTexture:new eh(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(U){for(let O=0;O<U.removed.length;O++){const Y=U.removed[O],j=M.indexOf(Y);j>=0&&(M[j]=null,E[j].disconnect(Y))}for(let O=0;O<U.added.length;O++){const Y=U.added[O];let j=M.indexOf(Y);if(j===-1){for(let le=0;le<E.length;le++)if(le>=M.length){M.push(Y),j=le;break}else if(M[le]===null){M[le]=Y,j=le;break}if(j===-1)break}const ae=E[j];ae&&ae.connect(Y)}}const I=new X,Q=new X;function $(U,O,Y){I.setFromMatrixPosition(O.matrixWorld),Q.setFromMatrixPosition(Y.matrixWorld);const j=I.distanceTo(Q),ae=O.projectionMatrix.elements,le=Y.projectionMatrix.elements,ue=ae[14]/(ae[10]-1),ye=ae[14]/(ae[10]+1),Te=(ae[9]+1)/ae[5],Oe=(ae[9]-1)/ae[5],N=(ae[8]-1)/ae[0],Ke=(le[8]+1)/le[0],Le=ue*N,De=ue*Ke,ce=j/(-N+Ke),Ie=ce*-N;if(O.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ie),U.translateZ(ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ae[10]===-1)U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const _e=ue+ce,R=ye+ce,S=Le-Ie,H=De+(j-Ie),te=Te*ye/R*_e,J=Oe*ye/R*_e;U.projectionMatrix.makePerspective(S,H,te,J,_e,R),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function pe(U,O){O===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(O.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let O=U.near,Y=U.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),v.near=w.near=A.near=O,v.far=w.far=A.far=Y,(y!==v.near||L!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,L=v.far),A.layers.mask=U.layers.mask|2,w.layers.mask=U.layers.mask|4,v.layers.mask=A.layers.mask|w.layers.mask;const j=U.parent,ae=v.cameras;pe(v,j);for(let le=0;le<ae.length;le++)pe(ae[le],j);ae.length===2?$(v,A,w):v.projectionMatrix.copy(A.projectionMatrix),xe(U,v,j)};function xe(U,O,Y){Y===null?U.matrix.copy(O.matrixWorld):(U.matrix.copy(Y.matrixWorld),U.matrix.invert(),U.matrix.multiply(O.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Cs*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(U){c=U,p!==null&&(p.fixedFoveation=U),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let Re=null;function oe(U,O){if(u=O.getViewerPose(l||a),_=O,u!==null){const Y=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let j=!1;Y.length!==v.cameras.length&&(v.cameras.length=0,j=!0);for(let le=0;le<Y.length;le++){const ue=Y[le];let ye=null;if(h!==null)ye=h.getViewport(ue);else{const Oe=f.getViewSubImage(p,ue);ye=Oe.viewport,le===0&&(e.setRenderTargetTextures(x,Oe.colorTexture,p.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(x))}let Te=b[le];Te===void 0&&(Te=new gn,Te.layers.enable(le),Te.viewport=new Mt,b[le]=Te),Te.matrix.fromArray(ue.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ue.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ye.x,ye.y,ye.width,ye.height),le===0&&(v.matrix.copy(Te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),j===!0&&v.cameras.push(Te)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")){const le=f.getDepthInformation(Y[0]);le&&le.isValid&&le.texture&&g.init(e,le,r.renderState)}}for(let Y=0;Y<E.length;Y++){const j=M[Y],ae=E[Y];j!==null&&ae!==void 0&&ae.update(j,O,l||a)}Re&&Re(U,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),_=null}const ee=new Qd;ee.setAnimationLoop(oe),this.setAnimationLoop=function(U){Re=U},this.dispose=function(){}}}const Vi=new ri,sv=new _t;function ov(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,jd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,x,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),_(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,x,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Kt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Kt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=e.get(d),E=x.envMap,M=x.envMapRotation;E&&(m.envMap.value=E,Vi.copy(M),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Vi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function av(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){const M=E.program;i.uniformBlockBinding(x,M)}function l(x,E){let M=r[x.id];M===void 0&&(_(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",m));const P=E.program;i.updateUBOMapping(x,P);const C=e.render.frame;s[x.id]!==C&&(p(x),s[x.id]=C)}function u(x){const E=f();x.__bindingPointIndex=E;const M=n.createBuffer(),P=x.__size,C=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const E=r[x.id],M=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,A=M.length;C<A;C++){const w=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,v=w.length;b<v;b++){const y=w[b];if(h(y,C,b,P)===!0){const L=y.__offset,z=Array.isArray(y.value)?y.value:[y.value];let V=0;for(let D=0;D<z.length;D++){const I=z[D],Q=g(I);typeof I=="number"||typeof I=="boolean"?(y.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,L+V,y.__data)):I.isMatrix3?(y.__data[0]=I.elements[0],y.__data[1]=I.elements[1],y.__data[2]=I.elements[2],y.__data[3]=0,y.__data[4]=I.elements[3],y.__data[5]=I.elements[4],y.__data[6]=I.elements[5],y.__data[7]=0,y.__data[8]=I.elements[6],y.__data[9]=I.elements[7],y.__data[10]=I.elements[8],y.__data[11]=0):(I.toArray(y.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,E,M,P){const C=x.value,A=E+"_"+M;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{const w=P[A];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return P[A]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function _(x){const E=x.uniforms;let M=0;const P=16;for(let A=0,w=E.length;A<w;A++){const b=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,y=b.length;v<y;v++){const L=b[v],z=Array.isArray(L.value)?L.value:[L.value];for(let V=0,D=z.length;V<D;V++){const I=z[V],Q=g(I),$=M%P,pe=$%Q.boundary,xe=$+pe;M+=pe,xe!==0&&P-xe<Q.storage&&(M+=P-xe),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=Q.storage}}}const C=M%P;return C>0&&(M+=P-C),x.__size=M,x.__cache={},this}function g(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function m(x){const E=x.target;E.removeEventListener("dispose",m);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class cv{constructor(e={}){const{canvas:t=Ym(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,d=null;const x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Ri,this.toneMappingExposure=1;const M=this;let P=!1,C=0,A=0,w=null,b=-1,v=null;const y=new Mt,L=new Mt;let z=null;const V=new it(0);let D=0,I=t.width,Q=t.height,$=1,pe=null,xe=null;const Re=new Mt(0,0,I,Q),oe=new Mt(0,0,I,Q);let ee=!1;const U=new Jd;let O=!1,Y=!1;const j=new _t,ae=new _t,le=new X,ue=new Mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Oe(){return w===null?$:1}let N=i;function Ke(T,B){return t.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ll}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){const B="webgl2";if(N=Ke(B,T),N===null)throw Ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Le,De,ce,Ie,_e,R,S,H,te,J,q,we,be,Ae,Qe,de,Ce,Ve,We,Pe,Je,je,pt,F;function ve(){Le=new h1(N),Le.init(),je=new J2(N,Le),De=new o1(N,Le,e,je),ce=new j2(N,Le),De.reverseDepthBuffer&&p&&ce.buffers.depth.setReversed(!0),Ie=new _1(N),_e=new U2,R=new K2(N,Le,ce,_e,De,je,Ie),S=new c1(M),H=new d1(M),te=new S0(N),pt=new r1(N,te),J=new p1(N,te,Ie,pt),q=new v1(N,J,te,Ie),We=new g1(N,De,R),de=new a1(_e),we=new D2(M,S,H,Le,De,pt,de),be=new ov(M,_e),Ae=new F2,Qe=new V2(Le),Ve=new i1(M,S,H,ce,q,h,c),Ce=new q2(M,q,De),F=new av(N,Ie,De,ce),Pe=new s1(N,Le,Ie),Je=new m1(N,Le,Ie),Ie.programs=we.programs,M.capabilities=De,M.extensions=Le,M.properties=_e,M.renderLists=Ae,M.shadowMap=Ce,M.state=ce,M.info=Ie}ve();const K=new rv(M,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=Le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(I,Q,!1))},this.getSize=function(T){return T.set(I,Q)},this.setSize=function(T,B,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,Q=B,t.width=Math.floor(T*$),t.height=Math.floor(B*$),G===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(I*$,Q*$).floor()},this.setDrawingBufferSize=function(T,B,G){I=T,Q=B,$=G,t.width=Math.floor(T*G),t.height=Math.floor(B*G),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(y)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,B,G,W){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,B,G,W),ce.viewport(y.copy(Re).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,B,G,W){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,B,G,W),ce.scissor(L.copy(oe).multiplyScalar($).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){ce.setScissorTest(ee=T)},this.setOpaqueSort=function(T){pe=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(T=!0,B=!0,G=!0){let W=0;if(T){let k=!1;if(w!==null){const he=w.texture.format;k=he===kl||he===Bl||he===Ol}if(k){const he=w.texture.type,Se=he===ii||he===er||he===Rs||he===Vr||he===Ul||he===Nl,Ue=Ve.getClearColor(),Ne=Ve.getClearAlpha(),Xe=Ue.r,qe=Ue.g,Fe=Ue.b;Se?(_[0]=Xe,_[1]=qe,_[2]=Fe,_[3]=Ne,N.clearBufferuiv(N.COLOR,0,_)):(g[0]=Xe,g[1]=qe,g[2]=Fe,g[3]=Ne,N.clearBufferiv(N.COLOR,0,g))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT),G&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ae.dispose(),Qe.dispose(),_e.dispose(),S.dispose(),H.dispose(),q.dispose(),pt.dispose(),F.dispose(),we.dispose(),K.dispose(),K.removeEventListener("sessionstart",xf),K.removeEventListener("sessionend",bf),Fi.stop()};function re(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Ie.autoReset,B=Ce.enabled,G=Ce.autoUpdate,W=Ce.needsUpdate,k=Ce.type;ve(),Ie.autoReset=T,Ce.enabled=B,Ce.autoUpdate=G,Ce.needsUpdate=W,Ce.type=k}function Me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $e(T){const B=T.target;B.removeEventListener("dispose",$e),bt(B)}function bt(T){Nt(T),_e.remove(T)}function Nt(T){const B=_e.get(T).programs;B!==void 0&&(B.forEach(function(G){we.releaseProgram(G)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,G,W,k,he){B===null&&(B=ye);const Se=k.isMesh&&k.matrixWorld.determinant()<0,Ue=kp(T,B,G,W,k);ce.setMaterial(W,Se);let Ne=G.index,Xe=1;if(W.wireframe===!0){if(Ne=J.getWireframeAttribute(G),Ne===void 0)return;Xe=2}const qe=G.drawRange,Fe=G.attributes.position;let nt=qe.start*Xe,mt=(qe.start+qe.count)*Xe;he!==null&&(nt=Math.max(nt,he.start*Xe),mt=Math.min(mt,(he.start+he.count)*Xe)),Ne!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Ne.count)):Fe!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,Fe.count));const gt=mt-nt;if(gt<0||gt===1/0)return;pt.setup(k,W,Ue,G,Ne);let Jt,rt=Pe;if(Ne!==null&&(Jt=te.get(Ne),rt=Je,rt.setIndex(Jt)),k.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*Oe()),rt.setMode(N.LINES)):rt.setMode(N.TRIANGLES);else if(k.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),ce.setLineWidth(Be*Oe()),k.isLineSegments?rt.setMode(N.LINES):k.isLineLoop?rt.setMode(N.LINE_LOOP):rt.setMode(N.LINE_STRIP)}else k.isPoints?rt.setMode(N.POINTS):k.isSprite&&rt.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Be=k._multiDrawStarts,Vn=k._multiDrawCounts,st=k._multiDrawCount,Sn=Ne?te.get(Ne).bytesPerElement:1,or=_e.get(W).currentProgram.getUniforms();for(let nn=0;nn<st;nn++)or.setValue(N,"_gl_DrawID",nn),rt.render(Be[nn]/Sn,Vn[nn])}else if(k.isInstancedMesh)rt.renderInstances(nt,gt,k.count);else if(G.isInstancedBufferGeometry){const Be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Vn=Math.min(G.instanceCount,Be);rt.renderInstances(nt,gt,Vn)}else rt.render(nt,gt)};function ot(T,B,G){T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,qs(T,B,G),T.side=Ii,T.needsUpdate=!0,qs(T,B,G),T.side=An):qs(T,B,G)}this.compile=function(T,B,G=null){G===null&&(G=T),d=Qe.get(G),d.init(B),E.push(d),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();const W=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const he=k.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const Ue=he[Se];ot(Ue,G,k),W.add(Ue)}else ot(he,G,k),W.add(he)}),E.pop(),d=null,W},this.compileAsync=function(T,B,G=null){const W=this.compile(T,B,G);return new Promise(k=>{function he(){if(W.forEach(function(Se){_e.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){k(T);return}setTimeout(he,10)}Le.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Mn=null;function Hn(T){Mn&&Mn(T)}function xf(){Fi.stop()}function bf(){Fi.start()}const Fi=new Qd;Fi.setAnimationLoop(Hn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){Mn=T,K.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},K.addEventListener("sessionstart",xf),K.addEventListener("sessionend",bf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,B,w),d=Qe.get(T,E.length),d.init(B),E.push(d),ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),U.setFromProjectionMatrix(ae),Y=this.localClippingEnabled,O=de.init(this.clippingPlanes,Y),m=Ae.get(T,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){const he=M.xr.getDepthSensingMesh();he!==null&&wa(he,B,-1/0,M.sortObjects)}wa(T,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(pe,xe),Te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Te&&Ve.addToRenderList(m,T),this.info.render.frame++,O===!0&&de.beginShadows();const G=d.state.shadowsArray;Ce.render(G,T,B),O===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(d.setupLights(),B.isArrayCamera){const he=B.cameras;if(k.length>0)for(let Se=0,Ue=he.length;Se<Ue;Se++){const Ne=he[Se];Sf(W,k,T,Ne)}Te&&Ve.render(T);for(let Se=0,Ue=he.length;Se<Ue;Se++){const Ne=he[Se];Mf(m,T,Ne,Ne.viewport)}}else k.length>0&&Sf(W,k,T,B),Te&&Ve.render(T),Mf(m,T,B);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(M,T,B),pt.resetDefaultState(),b=-1,v=null,E.pop(),E.length>0?(d=E[E.length-1],O===!0&&de.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function wa(T,B,G,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||U.intersectsSprite(T)){W&&ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ae);const Se=q.update(T),Ue=T.material;Ue.visible&&m.push(T,Se,Ue,G,ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||U.intersectsObject(T))){const Se=q.update(T),Ue=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ue.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ue.copy(Se.boundingSphere.center)),ue.applyMatrix4(T.matrixWorld).applyMatrix4(ae)),Array.isArray(Ue)){const Ne=Se.groups;for(let Xe=0,qe=Ne.length;Xe<qe;Xe++){const Fe=Ne[Xe],nt=Ue[Fe.materialIndex];nt&&nt.visible&&m.push(T,Se,nt,G,ue.z,Fe)}}else Ue.visible&&m.push(T,Se,Ue,G,ue.z,null)}}const he=T.children;for(let Se=0,Ue=he.length;Se<Ue;Se++)wa(he[Se],B,G,W)}function Mf(T,B,G,W){const k=T.opaque,he=T.transmissive,Se=T.transparent;d.setupLightsView(G),O===!0&&de.setGlobalState(M.clippingPlanes,G),W&&ce.viewport(y.copy(W)),k.length>0&&$s(k,B,G),he.length>0&&$s(he,B,G),Se.length>0&&$s(Se,B,G),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Sf(T,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new tr(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Bs:ii,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const he=d.state.transmissionRenderTarget[W.id],Se=W.viewport||y;he.setSize(Se.z,Se.w);const Ue=M.getRenderTarget();M.setRenderTarget(he),M.getClearColor(V),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),Te&&Ve.render(G);const Ne=M.toneMapping;M.toneMapping=Ri;const Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),O===!0&&de.setGlobalState(M.clippingPlanes,W),$s(T,G,W),R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he),Le.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Fe=0,nt=B.length;Fe<nt;Fe++){const mt=B[Fe],gt=mt.object,Jt=mt.geometry,rt=mt.material,Be=mt.group;if(rt.side===An&&gt.layers.test(W.layers)){const Vn=rt.side;rt.side=Kt,rt.needsUpdate=!0,yf(gt,G,W,Jt,rt,Be),rt.side=Vn,rt.needsUpdate=!0,qe=!0}}qe===!0&&(R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he))}M.setRenderTarget(Ue),M.setClearColor(V,D),Xe!==void 0&&(W.viewport=Xe),M.toneMapping=Ne}function $s(T,B,G){const W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,he=T.length;k<he;k++){const Se=T[k],Ue=Se.object,Ne=Se.geometry,Xe=W===null?Se.material:W,qe=Se.group;Ue.layers.test(G.layers)&&yf(Ue,B,G,Ne,Xe,qe)}}function yf(T,B,G,W,k,he){T.onBeforeRender(M,B,G,W,k,he),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(M,B,G,W,T,he),k.transparent===!0&&k.side===An&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,M.renderBufferDirect(G,B,W,k,T,he),k.side=Ii,k.needsUpdate=!0,M.renderBufferDirect(G,B,W,k,T,he),k.side=An):M.renderBufferDirect(G,B,W,k,T,he),T.onAfterRender(M,B,G,W,k,he)}function qs(T,B,G){B.isScene!==!0&&(B=ye);const W=_e.get(T),k=d.state.lights,he=d.state.shadowsArray,Se=k.state.version,Ue=we.getParameters(T,k.state,he,B,G),Ne=we.getProgramCacheKey(Ue);let Xe=W.programs;W.environment=T.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(T.isMeshStandardMaterial?H:S).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",$e),Xe=new Map,W.programs=Xe);let qe=Xe.get(Ne);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Se)return wf(T,Ue),qe}else Ue.uniforms=we.getUniforms(T),T.onBeforeCompile(Ue,M),qe=we.acquireProgram(Ue,Ne),Xe.set(Ne,qe),W.uniforms=Ue.uniforms;const Fe=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=de.uniform),wf(T,Ue),W.needsLights=Hp(T),W.lightsStateVersion=Se,W.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function Ef(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Uo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function wf(T,B){const G=_e.get(T);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function kp(T,B,G,W,k){B.isScene!==!0&&(B=ye),R.resetTextureUnits();const he=B.fog,Se=W.isMeshStandardMaterial?B.environment:null,Ue=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Yr,Ne=(W.isMeshStandardMaterial?H:S).get(W.envMap||Se),Xe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color;let gt=Ri;W.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(gt=M.toneMapping);const Jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=Jt!==void 0?Jt.length:0,Be=_e.get(W),Vn=d.state.lights;if(O===!0&&(Y===!0||T!==v)){const un=T===v&&W.id===b;de.setState(W,T,un)}let st=!1;W.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Vn.state.version||Be.outputColorSpace!==Ue||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Ne||W.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==qe||Be.morphTargets!==Fe||Be.morphNormals!==nt||Be.morphColors!==mt||Be.toneMapping!==gt||Be.morphTargetsCount!==rt)&&(st=!0):(st=!0,Be.__version=W.version);let Sn=Be.currentProgram;st===!0&&(Sn=qs(W,B,k));let or=!1,nn=!1,es=!1;const vt=Sn.getUniforms(),Dn=Be.uniforms;if(ce.useProgram(Sn.program)&&(or=!0,nn=!0,es=!0),W.id!==b&&(b=W.id,nn=!0),or||v!==T){ce.buffers.depth.getReversed()?(j.copy(T.projectionMatrix),Zm(j),Km(j),vt.setValue(N,"projectionMatrix",j)):vt.setValue(N,"projectionMatrix",T.projectionMatrix),vt.setValue(N,"viewMatrix",T.matrixWorldInverse);const ai=vt.map.cameraPosition;ai!==void 0&&ai.setValue(N,le.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,nn=!0,es=!0)}if(k.isSkinnedMesh){vt.setOptional(N,k,"bindMatrix"),vt.setOptional(N,k,"bindMatrixInverse");const un=k.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),vt.setValue(N,"boneTexture",un.boneTexture,R))}k.isBatchedMesh&&(vt.setOptional(N,k,"batchingTexture"),vt.setValue(N,"batchingTexture",k._matricesTexture,R),vt.setOptional(N,k,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",k._indirectTexture,R),vt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",k._colorsTexture,R));const ts=G.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&We.update(k,G,Sn),(nn||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,vt.setValue(N,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Dn.envMap.value=Ne,Dn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),nn&&(vt.setValue(N,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&zp(Dn,es),he&&W.fog===!0&&be.refreshFogUniforms(Dn,he),be.refreshMaterialUniforms(Dn,W,$,Q,d.state.transmissionRenderTarget[T.id]),Uo.upload(N,Ef(Be),Dn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Uo.upload(N,Ef(Be),Dn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(N,"center",k.center),vt.setValue(N,"modelViewMatrix",k.modelViewMatrix),vt.setValue(N,"normalMatrix",k.normalMatrix),vt.setValue(N,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const un=W.uniformsGroups;for(let ai=0,ci=un.length;ai<ci;ai++){const Tf=un[ai];F.update(Tf,Sn),F.bind(Tf,Sn)}}return Sn}function zp(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Hp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,B,G){_e.get(T.texture).__webglTexture=B,_e.get(T.depthTexture).__webglTexture=G;const W=_e.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const G=_e.get(T);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,G=0){w=T,C=B,A=G;let W=!0,k=null,he=!1,Se=!1;if(T){const Ne=_e.get(T);if(Ne.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(Ne.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ne.__hasExternalTextures)R.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Fe=T.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&_e.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Se=!0);const qe=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?k=qe[B][G]:k=qe[B],he=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?k=qe[G]:k=qe,y.copy(T.viewport),L.copy(T.scissor),z=T.scissorTest}else y.copy(Re).multiplyScalar($).floor(),L.copy(oe).multiplyScalar($).floor(),z=ee;if(ce.bindFramebuffer(N.FRAMEBUFFER,k)&&W&&ce.drawBuffers(T,k),ce.viewport(y),ce.scissor(L),ce.setScissorTest(z),he){const Ne=_e.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,G)}else if(Se){const Ne=_e.get(T.texture),Xe=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.__webglTexture,G||0,Xe)}b=-1},this.readRenderTargetPixels=function(T,B,G,W,k,he,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){ce.bindFramebuffer(N.FRAMEBUFFER,Ue);try{const Ne=T.texture,Xe=Ne.format,qe=Ne.type;if(!De.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&G>=0&&G<=T.height-k&&N.readPixels(B,G,W,k,je.convert(Xe),je.convert(qe),he)}finally{const Ne=w!==null?_e.get(w).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,B,G,W,k,he,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){const Ne=T.texture,Xe=Ne.format,qe=Ne.type;if(!De.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-W&&G>=0&&G<=T.height-k){ce.bindFramebuffer(N.FRAMEBUFFER,Ue);const Fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.bufferData(N.PIXEL_PACK_BUFFER,he.byteLength,N.STREAM_READ),N.readPixels(B,G,W,k,je.convert(Xe),je.convert(qe),0);const nt=w!==null?_e.get(w).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,nt);const mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jm(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,he),N.deleteBuffer(Fe),N.deleteSync(mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,G=0){T.isTexture!==!0&&(ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(T.image.width*W),he=Math.floor(T.image.height*W),Se=B!==null?B.x:0,Ue=B!==null?B.y:0;R.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Se,Ue,k,he),ce.unbindTexture()},this.copyTextureToTexture=function(T,B,G=null,W=null,k=0){T.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],B=arguments[2],k=arguments[3]||0,G=null);let he,Se,Ue,Ne,Xe,qe,Fe,nt,mt;const gt=T.isCompressedTexture?T.mipmaps[k]:T.image;G!==null?(he=G.max.x-G.min.x,Se=G.max.y-G.min.y,Ue=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,Xe=G.min.y,qe=G.isBox3?G.min.z:0):(he=gt.width,Se=gt.height,Ue=gt.depth||1,Ne=0,Xe=0,qe=0),W!==null?(Fe=W.x,nt=W.y,mt=W.z):(Fe=0,nt=0,mt=0);const Jt=je.convert(B.format),rt=je.convert(B.type);let Be;B.isData3DTexture?(R.setTexture3D(B,0),Be=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Be=N.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const Vn=N.getParameter(N.UNPACK_ROW_LENGTH),st=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Sn=N.getParameter(N.UNPACK_SKIP_PIXELS),or=N.getParameter(N.UNPACK_SKIP_ROWS),nn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,gt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const es=T.isDataArrayTexture||T.isData3DTexture,vt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Dn=_e.get(T),ts=_e.get(B),un=_e.get(Dn.__renderTarget),ai=_e.get(ts.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let ci=0;ci<Ue;ci++)es&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,k,qe+ci),T.isDepthTexture?(vt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,k,mt+ci),N.blitFramebuffer(Ne,Xe,he,Se,Fe,nt,he,Se,N.DEPTH_BUFFER_BIT,N.NEAREST)):vt?N.copyTexSubImage3D(Be,k,Fe,nt,mt+ci,Ne,Xe,he,Se):N.copyTexSubImage2D(Be,k,Fe,nt,mt+ci,Ne,Xe,he,Se);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vt?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Be,k,Fe,nt,mt,he,Se,Ue,Jt,rt,gt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,k,Fe,nt,mt,he,Se,Ue,Jt,gt.data):N.texSubImage3D(Be,k,Fe,nt,mt,he,Se,Ue,Jt,rt,gt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,Fe,nt,he,Se,Jt,rt,gt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,Fe,nt,gt.width,gt.height,Jt,gt.data):N.texSubImage2D(N.TEXTURE_2D,k,Fe,nt,he,Se,Jt,rt,gt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Sn),N.pixelStorei(N.UNPACK_SKIP_ROWS,or),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nn),k===0&&B.generateMipmaps&&N.generateMipmap(Be),ce.unbindTexture()},this.copyTextureToTexture3D=function(T,B,G=null,W=null,k=0){return T.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],B=arguments[3],k=arguments[4]||0),ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,G,W,k)},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){C=0,A=0,w=null,ce.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class lv extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fv extends Gt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=cn,u=cn,f,p){super(null,a,o,c,l,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo extends fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mr=new _t,Au=new _t,_o=[],Ru=new ir,uv=new _t,os=new Zt,as=new Kr;class sh extends Zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,uv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),Ru.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Ru)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),as.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(as)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(i),e.ray.intersectsSphere(as)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),Au.multiplyMatrices(i,Mr),os.matrixWorld=Au,os.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){const c=_o[a];c.instanceId=s,c.object=this,t.push(c)}_o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fv(new Float32Array(r*this.count),r,this.count,Fl,On));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Hs extends Gt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);const dv=n=>n/2**32|0,hv=n=>n>>>0;function pv(n,e,t,i){const r=dv(t),s=hv(t);n.setUint32(e,i?s:r,i),n.setUint32(e+4,i?r:s,i)}function fl(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}const Ps=n=>n?`"${n}" `:"";function xn(n,e=""){if(typeof n!="number")throw new TypeError(Ps(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(Ps(e)+"expected integer >= 0, got "+n);return n}function Vl(n,e="outputLen"){if(xn(n,e),n>=2**29)throw new RangeError(Ps(e)+"expected fewer than 2^29 bytes");return n}function mv(n,e=""){if(typeof n!="boolean")throw new TypeError(Ps(e)+"expected boolean, got type="+typeof n);return n}function Ni(n,e,t=""){if(fl(n)&&(e===void 0||n.length===e))return n;e!==void 0&&xn(e,"length");const i=fl(n),r=e!==void 0?` of length ${e}`:"",s=i?`length=${n.length}`:`type=${typeof n}`,a=Ps(t)+"expected Uint8Array"+r+", got "+s;throw i?new RangeError(a):new TypeError(a)}function oh(n){if(typeof n!="function"||typeof n.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(n,"tupleMode")&&n.tupleMode)throw new TypeError("expected a byte-stream hash");if(xn(n.outputLen),xn(n.blockLen),n.outputLen<1||n.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Ci(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function Gl(n,e){Ni(n,void 0,"output");const t=e.outputLen;if(!(n.length>=t))throw new RangeError('"output" expected length >= '+t)}function _v(n){return new Int32Array(n.buffer,n.byteOffset,Math.floor(n.byteLength/4))}function ul(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function Cu(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}const ah=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function gv(n){return n<<24&4278190080|n<<8&16711680|n>>>8&65280|n>>>24&255}function vv(n){for(let e=0;e<n.length;e++)n[e]=gv(n[e]);return n}const Xo=ah?n=>n:vv,ch=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",xv=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function Di(n){if(Ni(n),ch)return n.toHex();const e=[];let t="";for(const i of n)e.push(xv[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function Pu(n){return n>=48&&n<=57?n-48:n>=65&&n<=70?n-55:n>=97&&n<=102?n-87:void 0}function Qr(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);if(ch)try{return Uint8Array.fromHex(n)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}const e=n.length,t=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const i=new Uint8Array(t);for(let r=0,s=0;r<t;r++,s+=2){const a=Pu(n.charCodeAt(s)),o=Pu(n.charCodeAt(s+1));if(a===void 0||o===void 0){const c=n[s]+n[s+1];throw new RangeError('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=a*16+o}return i}function bv(...n){let e=0;for(let i=0;i<n.length;i++){const r=n[i];Ni(r),e+=r.length}const t=new Uint8Array(e);for(let i=0,r=0;i<n.length;i++){const s=n[i];t.set(s,r),r+=s.length}return t}function Mv(n,e){try{return Vl(n.outputLen),n.update(e).digest()}catch(t){throw n.destroy(),t}}function Sv(n){let e;try{return e=new Uint8Array(Vl(n.outputLen)),n.digestInto(e),e}catch(t){throw e&&ul(e),n.destroy(),t}}function lh(n,e,t,i=!1){const r=Uint8Array.prototype,s=Object.getPrototypeOf,a=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,f)=>i&&f!==void 0||!a(u)||s(u)!==r||c.call(u)!=="Uint8Array"||o.call(u,"length")||o.call(u,"buffer")||o.call(u,"byteOffset")||o.call(u,"byteLength")||u.length>e?n(u,f):t(u,u.length),n))}function yv(n,e,t){const i=e(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.canXOF=i.canXOF,n.create=r=>e(r),t&&Object.assign(n,t),Object.freeze(n)}function fh(n,e){return yv((i,r)=>{const s=n(r);try{return s.update(i).digest()}catch(a){throw s.destroy(),a}},n,e)}function Ev(n=32){xn(n,"bytesLength");const e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(e==null?void 0:e.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}const wv=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});class Tv{constructor(e,t,i,r){Z(this,"blockLen");Z(this,"outputLen");Z(this,"canXOF",!1);Z(this,"padOffset");Z(this,"isLE");Z(this,"buffer");Z(this,"view");Z(this,"finished",!1);Z(this,"length",0);Z(this,"pos",0);Z(this,"destroyed",!1);xn(e,"blockLen"),xn(t,"outputLen"),xn(i,"padOffset"),mv(r,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Cu(this.buffer)}update(e){Ci(this),Ni(e);const{view:t,buffer:i,blockLen:r}=this,s=e.length;let a=!1;for(let o=0;o<s;){const c=Math.min(r-this.pos,s-o);if(c===r){if(s-o<2*r&&e.byteLength-o>=r){i.set(s===r?e:e.subarray(o,o+r)),this.process(t,0),i.fill(0),o+=r,a=!0;continue}const l=Cu(e);for(;r<=s-o;o+=r)this.process(l,o);a=!0;continue}i.set(o===0&&c===s?e:e.subarray(o,o+c),this.pos),this.pos+=c,o+=c,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){Ci(this),Gl(e,this),this.finished=!0;const{buffer:t,view:i,blockLen:r,isLE:s}=this;let{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(i,0),t.fill(0)),pv(i,r-8,this.length*8,s),this.process(i,0),this.roundClean();const o=this.outputLen,c=o/4,l=this.get();if(o%4||c>l.length)throw new Error("invalid outputLen");for(let u=0,f=0;u<c;u++,f+=4){const p=l[u];s?(e[f]=p,e[f+1]=p>>>8,e[f+2]=p>>>16,e[f+3]=p>>>24):(e[f]=p>>>24,e[f+1]=p>>>16,e[f+2]=p>>>8,e[f+3]=p)}}digest(){const{buffer:e,outputLen:t}=this;this.digestInto(e);const i=e.slice(0,t);return this.destroy(),i}_cloneIntoMeta(e){const{buffer:t,length:i,finished:r,destroyed:s,pos:a}=this;return e.destroyed=s,e.finished=r,e.length=i,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}}function uh(n,e,t){let i=0;for(let r=2,s=0;s<n.length;r++){let a=2;for(;r%a;)a++;if(a===r){const o=e(r)%1*4294967296|0;n[s++]=o,i=(i<<5)-i+o|0}}if(i!==t)throw new Error("invalid SHA2 constants");return n}const dh=uh(new Uint32Array(8),Math.sqrt,-1516613119),Iu=uh(new Int32Array(64),Math.cbrt,-366505483),No=new Int32Array(new ArrayBuffer(64));let ec=!1;function Av(n,e,t){n[e]=t>>>24,n[e+1]=t>>>16,n[e+2]=t>>>8,n[e+3]=t}const Rv=new Int32Array(8);function hh(n,e){let t=n[0],i=n[1],r=n[2],s=n[3],a=n[4],o=n[5],c=n[6],l=n[7],u=0,f=0;for(let p=0;p<64;p+=2){const h=p&15;let _=e[h];if(p>=16){const d=e[h+1&15],x=e[h+14&15];_=(_+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[h+9&15]+((x>>>17|x<<15)^(x>>>19|x<<13)^x>>>10)|0)|0,e[h]=_}u=((l+Iu[p]|0)+_|0)+(c^a&(o^c))|0,u=u+((a>>>6|a<<26)^(a>>>11|a<<21)^(a>>>25|a<<7))|0,f=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=a,a=s+u|0,s=r,r=i,i=t,t=u+f|0;const g=p+1&15;let m=e[g];if(p>=16){const d=e[g+1&15],x=e[g+14&15];m=(m+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)|0)+(e[g+9&15]+((x>>>17|x<<15)^(x>>>19|x<<13)^x>>>10)|0)|0,e[g]=m}u=((l+Iu[p+1]|0)+m|0)+(c^a&(o^c))|0,u=u+((a>>>6|a<<26)^(a>>>11|a<<21)^(a>>>25|a<<7))|0,f=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=a,a=s+u|0,s=r,r=i,i=t,t=u+f|0}n[0]=t+n[0]|0,n[1]=i+n[1]|0,n[2]=r+n[2]|0,n[3]=s+n[3]|0,n[4]=a+n[4]|0,n[5]=o+n[5]|0,n[6]=c+n[6]|0,n[7]=l+n[7]|0}function Cv(n,e,t,i,r,s){s.set(t);for(let o=0;;o+=64){const c=Math.min(64,Math.max(0,e-o));let l=0;for(;l+4<=c;l+=4){const h=o+l;r[l>>>2]=n[h]<<24|n[h+1]<<16|n[h+2]<<8|n[h+3]}for(let h=l>>>2;h<16;h++)r[h]=0;let u=0,f=24;for(;l<c;l++,f-=8)u|=n[o+l]<<f;e>=o&&c<64&&(r[l>>>2]=u|128<<f);const p=e-o<56;if(p&&(r[15]=e*8),hh(s,r),p)break}const a=new Uint8Array(i);for(let o=0;o<i;o+=4)Av(a,o,s[o>>>2]);return a}function Pv(n,e,t,i){const r=!ec,s=r?No:new Int32Array(16),a=r?Rv:new Int32Array(8);r&&(ec=!0);try{return Cv(n,e,t,i,s,a)}finally{for(let o=0;o<16;o++)s[o]=0;for(let o=0;o<8;o++)a[o]=0;r&&(ec=!1)}}function Iv(n,e){const t=n.outputLen;return lh(n,119,(i,r)=>Pv(i,r,e,t))}class Lv extends Tv{constructor(t,i){super(64,t,8,!1);Z(this,"S");const r=new Int32Array(8);r.set(i),this.S=r}get(){return this.S}_cloneInto(t){return(t||(t=new this.constructor)).S.set(this.S),this._cloneIntoMeta(t)}process(t,i){for(let r=0;r<16;r++,i+=4)No[r]=t.getInt32(i,!1);hh(this.S,No)}roundClean(){for(let t=0;t<16;t++)No[t]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let t=0;t<8;t++)this.S[t]=0}}class Dv extends Lv{constructor(){super(32,dh)}}const ph=Iv(fh(()=>new Dv,wv(1)),dh);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function mh(n,e,t=()=>{}){if(!Array.isArray(n))throw new TypeError(`"${e}" expected array, got type=${typeof n}`);for(let i=0;i<n.length;i++)t(n[i],`${e}[${i}]`);return n}const Ht=(n,e,t)=>Ni(n,e,t),Vs=xn;function Uv(n,e=""){if(typeof n!="string"){const t=e&&`"${e}" `;throw new TypeError(t+"expected string, got type="+typeof n)}return n}function Ur(n,e="object"){if(n===null||typeof n!="object"||Array.isArray(n)||ArrayBuffer.isView(n)||Object.prototype.toString.call(n)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof n}`);return n}const Lu=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function yt(n,e){const t=n;if(Lu(t,e))return n[e];if(e in t){for(let i=Object.getPrototypeOf(t);i!==null;i=Object.getPrototypeOf(i))if(Lu(i,e)){if(i===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Es(n,e){if(typeof n!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof n}`);return n}const _h=Di,Ei=(...n)=>bv(...n),dl=n=>Qr(n),ua=fl,Wl=n=>Ev(n),$o=BigInt(0),Du=BigInt(1),Nv=n=>n?`"${n}" `:"";function In(n,e=""){if(typeof n!="boolean")throw new TypeError(Nv(e)+"expected boolean, got type="+typeof n);return n}function Xl(n){if(typeof n=="bigint"){if(!Ki(n))throw new RangeError("positive bigint expected, got "+n)}else Vs(n);return n}function hl(n,e=""){if(typeof n!="number"){const t=e&&`"${e}" `;throw new TypeError(t+"expected number, got type="+typeof n)}if(!Number.isSafeInteger(n)){const t=e&&`"${e}" `;throw new RangeError(t+"expected safe integer, got "+n)}}function go(n){const e=Xl(n).toString(16);return e.length&1?"0"+e:e}function gh(n){if(typeof n!="string")throw new TypeError("hex string expected, got "+typeof n);return n===""?$o:BigInt("0x"+n)}function Xr(n){return gh(Di(n))}function vh(n){return gh(Di(Fv(Ni(n)).reverse()))}function $l(n,e){if(xn(e),e===0)throw new Error("zero output length is invalid");n=Xl(n);const t=e*2,i=n.toString(16);if(i.length>t)throw new RangeError("number is too large");return Qr(i.padStart(t,"0"))}function xh(n,e){return $l(n,e).reverse()}function Fv(n){return Uint8Array.from(Ht(n))}function Ki(n){return typeof n=="bigint"&&$o<=n}function bh(n,e,t){return Ki(n)&&Ki(e)&&Ki(t)&&e<=n&&n<t}function Mh(n,e,t,i){if(!bh(e,t,i))throw new RangeError("expected valid "+n+": "+t+" <= n < "+i+", got "+e)}function ql(n){if(n<$o)throw new Error("expected non-negative bigint, got "+n);return n===$o?0:n.toString(2).length}const Yl=n=>(Vs(n,"n"),(Du<<BigInt(n))-Du);function Ov(n,e,t){if(xn(n,"hashLen"),xn(e,"qByteLen"),typeof t!="function")throw new TypeError("hmacFn must be a function");const i=m=>new Uint8Array(m),r=Uint8Array.of(),s=Uint8Array.of(0),a=Uint8Array.of(1),o=1e3;let c=i(n),l=i(n),u=0;const f=()=>{c.fill(1),l.fill(0),u=0},p=(...m)=>t(l,Ei(c,...m)),h=(m=r)=>{l=p(s,m),c=p(),m.length!==0&&(l=p(a,m),c=p())},_=()=>{if(u++>=o)throw new Error("drbg: tried max amount of iterations");let m=0;const d=[];for(;m<e;){c=p();const x=c.slice();d.push(x),m+=c.length}return Ei(...d)};return(m,d)=>{f(),h(m);let x;for(;(x=d(_()))===void 0;)h();return f(),x}}function rr(n,e={},t={},i="object"){Ur(n,i),Ur(e,"fields"),Ur(t,"optFields");function r(a,o,c){const l=i==="object"?`param "${String(a)}"`:`"${i}.${String(a)}"`;let u;if(!c&&o==="function")u=n[a];else try{u=yt(n,a)}catch{throw new TypeError(`${l} is invalid: expected own property`)}if(c&&u===void 0)return;const f=typeof u;if(f!==o||u===null)throw new TypeError(`${l} is invalid: expected ${o}, got ${f}`)}const s=(a,o)=>Object.entries(a).forEach(([c,l])=>r(c,l,o));s(e,!1),s(t,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Ct=BigInt(0),lt=BigInt(1),wi=BigInt(2),Sh=BigInt(3),jl=BigInt(4),yh=BigInt(5),Bv=BigInt(7),Eh=BigInt(8),kv=BigInt(9),zv=BigInt(15),wh=BigInt(16),Hv=BigInt("0x10000000000000000");function on(n,e){if(e<=Ct)throw new Error("mod: expected positive modulus, got "+e);const t=n%e;return t>=Ct?t:e+t}function Th(n,e,t){if(t<=lt)throw new Error("pow: expected modulus > 1, got "+t);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<Ct)throw new Error("invalid exponent, negatives unsupported");if(e===Ct)return lt;if(e===lt)return n;let i=n%t;if(i<Ct&&(i+=t),e<Hv){let o=lt;for(;e>Ct;)e&lt&&(o=o*i%t),i=i*i%t,e>>=lt;return o}const r=[];for(;e>Ct;)r.push(Number(e&zv)),e>>=jl;const s=new Array(16);s[0]=lt,s[1]=i;for(let o=2;o<16;o++)s[o]=s[o-1]*i%t;let a=s[r[r.length-1]];for(let o=r.length-2;o>=0;o--){a=a*a%t,a=a*a%t,a=a*a%t,a=a*a%t;const c=r[o];c!==0&&(a=a*s[c]%t)}return a}function hn(n,e,t){if(t<=lt)throw new Error("pow2: expected modulus > 1, got "+t);if(e<Ct)throw new Error("pow2: expected non-negative exponent, got "+e);let i=n;for(;e-- >Ct;)i*=i,i%=t;return i}function Uu(n,e){if(n===Ct)throw new Error("invert: expected non-zero number");if(e<=lt)throw new Error("invert: expected modulus > 1, got "+e);let t=on(n,e),i=e,r=Ct,s=lt;for(;t!==Ct;){const o=i/t,c=i-t*o,l=r-s*o;i=t,t=c,r=s,s=l}if(i!==lt)throw new Error("invert: does not exist");return on(r,e)}function Vv(n,e){if(e<=lt)throw new Error("invertCt: expected prime modulus > 1, got "+e);const t=on(n,e);if(t===Ct)throw new Error("invertCt: expected non-zero number");const i=Th(t,e-wi,e);if(on(t*i,e)!==lt)throw new Error("invertCt: does not exist");return i}function Zl(n,e,t){const i=n;if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function Kl(n,e){if((n&lt)===Ct)throw new Error(e+": expected odd modulus, got "+n)}function Ah(n,e){const t=n,i=(t.ORDER+lt)/jl,r=t.pow(e,i);return Zl(t,r,e),r}function Gv(n,e){const t=n,i=(t.ORDER-yh)/Eh,r=t.mul(e,wi),s=t.pow(r,i),a=t.mul(e,s),o=t.mul(t.mul(a,wi),s),c=t.mul(a,t.sub(o,t.ONE));return Zl(t,c,e),c}function Wv(n){const e=da(n),t=Rh(n),i=t(e,e.neg(e.ONE)),r=t(e,i),s=t(e,e.neg(i)),a=(n+Bv)/wh;return(o,c)=>{const l=o;let u=l.pow(c,a),f=l.mul(u,i);const p=l.mul(u,r),h=l.mul(u,s),_=l.eql(l.sqr(f),c),g=l.eql(l.sqr(p),c);u=l.cmov(u,f,_),f=l.cmov(h,p,g);const m=l.eql(l.sqr(f),c),d=l.cmov(u,f,m);return Zl(l,d,c),d}}function Rh(n){if(n<Sh)throw new Error("sqrt is not defined for small field");Kl(n,"tonelliShanks");let e=n-lt,t=0;for(;e%wi===Ct;)e/=wi,t++;let i=wi;const r=da(n);for(;Nu(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return Ah;let s=r.pow(i,e);const a=(e+lt)/wi;return function(c,l){const u=c;if(u.is0(l))return l;if(Nu(u,l)!==1)throw new Error("Cannot find square root");let f=t,p=u.mul(u.ONE,s),h=u.pow(l,e),_=u.pow(l,a);for(;!u.eql(h,u.ONE);){if(u.is0(h))throw new Error("Cannot find square root: probably non-prime P");let g=1,m=u.sqr(h);for(;!u.eql(m,u.ONE);)if(g++,m=u.sqr(m),g===f)throw new Error("Cannot find square root");const d=lt<<BigInt(f-g-1),x=u.pow(p,d);f=g,p=u.sqr(x),h=u.mul(h,p),_=u.mul(_,x)}return _}}function Xv(n){return Kl(n,"Fp.sqrt"),n%jl===Sh?Ah:n%Eh===yh?Gv:n%wh===kv?Wv(n):Rh(n)}const $v=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Is(n){if(Ur(n,"field"),typeof n.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof n.ORDER);hl(n.BYTES,"BYTES"),hl(n.BITS,"BITS");for(const e of $v)Es(n[e],"field."+e);if(n.BYTES<1||n.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(n.ORDER<=lt)throw new Error("invalid field: expected ORDER > 1, got "+n.ORDER);return n}function Ch(n,e,t=!1){Is(n),mh(e,"nums"),In(t,"passZero");const i=n,r=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,c,l)=>i.is0(c)?o:(r[l]=o,i.mul(o,c)),i.ONE),a=i.inv(s);return e.reduceRight((o,c,l)=>i.is0(c)?o:(r[l]=i.mul(o,r[l]),i.mul(o,c)),a),r}function Nu(n,e){Is(n);const t=n;Kl(t.ORDER,"FpLegendre");const i=(t.ORDER-lt)/wi,r=t.pow(e,i),s=t.eql(r,t.ONE),a=t.eql(r,t.ZERO),o=t.eql(r,t.neg(t.ONE));if(!s&&!a&&!o)throw new Error("invalid Legendre symbol result");return s?1:a?0:-1}function qv(n,e){if(e!==void 0&&Vs(e),n<=Ct)throw new Error("invalid n length: expected positive n, got "+n);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);const t=ql(n);if(e!==void 0&&e<t)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${t})`);const i=e!==void 0?e:t,r=Math.ceil(i/8);return{nBitLength:i,nByteLength:r}}const Fu=new WeakMap;class Ou{constructor(e,t={}){Z(this,"ORDER");Z(this,"BITS");Z(this,"BYTES");Z(this,"isLE");Z(this,"ZERO",Ct);Z(this,"ONE",lt);Z(this,"_lengths");Z(this,"_mod");if(e<=lt)throw new Error("invalid field: expected ORDER > 1, got "+e);let i;this.isLE=!1,rr(t,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});const r=yt(t,"BITS"),s=yt(t,"sqrt"),a=yt(t,"isLE"),o=yt(t,"allowedLengths"),c=yt(t,"modFromBytes");typeof r=="number"&&(i=r),typeof s=="function"&&Object.defineProperty(this,"sqrt",{value:s,enumerable:!0}),typeof a=="boolean"&&(this.isLE=a),o&&(this._lengths=Object.freeze(o.slice())),typeof c=="boolean"&&(this._mod=c);const{nBitLength:l,nByteLength:u}=qv(e,i);if(u>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=l,this.BYTES=u,Object.freeze(this)}create(e){return on(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return Ct<=e&&e<this.ORDER}is0(e){return e===Ct}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&lt)===lt}neg(e){return on(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return on(e*e,this.ORDER)}add(e,t){return on(e+t,this.ORDER)}sub(e,t){return on(e-t,this.ORDER)}mul(e,t){return on(e*t,this.ORDER)}pow(e,t){return Th(e,t,this.ORDER)}div(e,t){return on(e*Uu(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return Uu(e,this.ORDER)}sqrt(e){let t=Fu.get(this);return t||Fu.set(this,t=Xv(this.ORDER)),t(this,e)}toBytes(e){return this.isLE?xh(e,this.BYTES):$l(e,this.BYTES)}fromBytes(e,t=!1){Ht(e),In(t,"skipValidation");const{_lengths:i,BYTES:r,isLE:s,ORDER:a,_mod:o}=this;if(i){if(e.length<1||!i.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+i+" bytes, got "+e.length);const l=new Uint8Array(r);l.set(e,s?0:l.length-e.length),e=l}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let c=s?vh(e):Xr(e);if(o&&(c=on(c,a)),!t&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return Ch(this,e,!0)}cmov(e,t,i){return In(i,"condition"),i?t:e}}function da(n,e={}){return Object.freeze(Ou.prototype),new Ou(n,e)}function Ph(n){if(typeof n!="bigint")throw new Error("field order must be bigint");if(n<=lt)throw new Error("field order must be greater than 1");const e=ql(n-lt);return Math.ceil(e/8)}function Jl(n){const e=Ph(n);return e+Math.ceil(e/2)}function Ih(n,e,t=!1){Ht(n),In(t,"isLE");const i=n.length,r=Ph(e),s=Math.max(Jl(e),16);if(i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);const a=t?vh(n):Xr(n),o=on(a,e-lt)+lt;return t?xh(o,r):$l(o,r)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Ql=BigInt(0),Ls=BigInt(1),Yv=BigInt(4),tc=16,Bu=128,jv=5,ku=2**31;function Gs(n){const e=n;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof n);Es(e.fromAffine,"Point.fromAffine"),Es(e.fromBytes,"Point.fromBytes"),Es(e.fromHex,"Point.fromHex"),Ur(e.BASE,"Point.BASE"),Ur(e.ZERO,"Point.ZERO"),Is(e.Fp),Is(e.Fn)}function Zv(n,e){Gs(n),Dh(e,n);const t=Ch(n.Fp,e.map(i=>i.Z));return e.map((i,r)=>n.fromAffine(i.toAffine(t[r])))}function Kv(n,e,t=1){if(Vs(n,"windowSize"),n<t||n>e)throw new RangeError("invalid window size, expected ["+t+".."+e+"], got W="+n)}function Jv(n,e){const t=n*(4*e+128);if(t>ku)throw new RangeError("invalid window size: table would need ~"+Math.ceil(t/2**20)+" MiB, max "+ku/2**20+" MiB")}function Lh(n,e){if(n!==void 0){Es(n,"randomBytes");try{const t=n(e);if(!ua(t)||t.length!==e)return}catch{return}return n}}function Dh(n,e){mh(n,"points"),n.forEach((t,i)=>{if(!(t instanceof e))throw new Error("invalid point at index "+i)})}function Qv(n,e,t){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((i,r)=>{if(!(t===void 0?e.isValid(i):Ki(i)&&i<t))throw new Error("invalid scalar at index "+r)})}const Uh=new WeakMap;function nc(n){return Uh.get(n)||1}function ex(n,e){const t=n.double(),i=[n];for(let r=1;r<e;r++)i.push(i[r-1].add(t));return i}function tx(n,e){const t=2**e,i=t/2,r=BigInt(t-1),s=[];for(;n>Ql;){let a=0;n&Ls&&(a=Number(n&r),a>=i&&(a-=t),n-=BigInt(a)),s.push(a),n>>=Ls}return s}function nx(n,e,t){const i=2**e,r=i/2,s=BigInt(i-1),a=BigInt(e),o=[];for(let c=0;c<t;c++){let l=Number(n&s);n>>=a,l>r&&(l-=i,n+=Ls),o.push(l)}if(n!==Ql)throw new Error("invalid wnaf");return o}function ix(n,e,t){let i=0;for(const s of t)i=Math.max(i,s.length);let r=n;for(let s=i-1;s>=0;s--){s!==i-1&&(r=r.double());for(let a=0;a<t.length;a++){const o=t[a][s];if(o){const c=e[a][Math.abs(o)-1>>1];r=r.add(o<0?c.negate():c)}}}return r}class rx{constructor(e,t){Z(this,"Point");Z(this,"BASE");Z(this,"ZERO");Z(this,"randomBytes");Z(this,"wnafPrecomputes",new WeakMap);Z(this,"baseCanBeBlinded");Z(this,"bits");Gs(e),this.randomBytes=Lh(t,tc),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,t,i){const r=Math.ceil(i/t)+1,s=2**(t-1),a=[];let o=e;for(let c=0;c<r;c++){let l=o;for(let u=0;u<s;u++)a.push(l),l=l.add(o);o=a[a.length-1].double()}return{W:t,bits:i,windows:r,comp:a}}wnafCachedCT(e,t){const{W:i,windows:r,comp:s}=e,a=2**(i-1),o=nx(t,i,r);let c=this.ZERO,l=this.BASE;for(let u=0;u<r;u++){const f=o[u],p=u*a,h=Math.abs(f)-1;let _=s[p];for(let m=1;m<a;m++)_=m===h?s[p+m]:_;const g=_.negate();f===0?l=l.add(s[p]):c=c.add(f<0?g:_)}return{p:c,f:l}}getWnafPrecomputes(e,t,i,r){let s=this.wnafPrecomputes.get(t),a=s==null?void 0:s.find(o=>o.W===e&&o.bits===i);return a||(a=this.buildWnafTable(t,e,i),typeof r=="function"&&(a={...a,comp:r(a.comp)}),s||(s=[],this.wnafPrecomputes.set(t,s)),s.push(a)),a}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,t){if(this.assertPoint(e),!bh(t,Ls,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,t,i,r){const s=nc(e);return s===1?this.fixedWindowCT(e,t,i):this.wnafCachedCT(this.getWnafPrecomputes(s,e,i,r),t)}mulCT(e,t,i){return this.validateMulInput(e,t),this.runCT(e,t,this.bits,i)}mulCTBlinded(e,t,i){if(this.validateMulInput(e,t),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");const r=this.Point.Fn.BITS+Bu,s=this.randomBytes(tc);if(!ua(s)||s.length!==tc)throw new Error("randomBytes returned invalid byte array");s[0]=s[0]&63|128;const a=t+Xr(s)*this.Point.Fn.ORDER;return this.runCT(e,a,r,i)}fixedWindowCT(e,t,i){const r=jv,s=1<<r,a=Yl(r),o=new Array(s);o[0]=this.ZERO;for(let u=1;u<s;u++)o[u]=o[u-1].add(e);const c=Math.ceil(i/r);let l=this.ZERO;for(let u=c-1;u>=0;u--){if(u!==c-1)for(let h=0;h<r;h++)l=l.double();const f=Number(t>>BigInt(u*r)&a);let p=o[0];for(let h=1;h<s;h++)p=h===f?o[h]:p;l=l.add(p)}return{p:l,f:l}}shouldBlind(e,t){return this.randomBytes===void 0?!1:t===Ls?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,t,i,r){return this.shouldBlind(e,i)?this.mulCTBlinded(e,t,r):this.mulCT(e,t,r)}mulUnsafe(e,t,i){if(this.assertPoint(e),!Ki(t))throw new Error("invalid scalar");const r=nc(e);if(r===1||t>=this.Point.Fn.ORDER)return pl(this.Point,[e],[t],!0);const s=this.getWnafPrecomputes(r,e,this.bits,i);return this.wnafCachedCT(s,t).p}setWindowSize(e,t){this.assertPoint(e),Kv(t,this.bits);const i=Math.ceil((this.bits+Bu)/t)+1;Jv(i*2**(t-1),this.Point.Fp.BYTES),Uh.set(e,t),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return nc(e)!==1}}function pl(n,e,t,i=!1){if(Gs(n),Dh(e,n),In(i,"allowOversized"),Qv(t,n.Fn,i?n.Fn.ORDER**Yv:void 0),e.length!==t.length)throw new Error("arrays of points and scalars must have equal length");const r=e.map(a=>ex(a,4)),s=t.map(a=>tx(a,4));return ix(n.ZERO,r,s)}function zu(n,e,t){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Is(e),e}else return da(n,{isLE:t})}function sx(n,e,t={},i){if(i===void 0&&(i=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);rr(t);const r="b",s={};for(const c of["p","n","h","Gx","Gy","a",r]){const l=yt(e,c);l!==void 0&&(s[c]=l)}for(const c of["p","n","h"]){const l=s[c];if(!(Ki(l)&&l!==Ql))throw new Error(`CURVE.${c} must be positive bigint`)}const a=zu(s.p,yt(t,"Fp"),i),o=zu(s.n,yt(t,"Fn"),i);for(const c of["Gx","Gy","a",r])if(!a.isValid(s[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...s}),{CURVE:e,Fp:a,Fn:o}}function ox(n,e){return function(i){const r=n(i);return{secretKey:r,publicKey:e(r)}}}class Hu{constructor(e,t){Z(this,"oHash");Z(this,"iHash");Z(this,"blockLen");Z(this,"outputLen");Z(this,"canXOF",!1);Z(this,"finished",!1);Z(this,"destroyed",!1);if(oh(e),Ni(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,r=new Uint8Array(i);let s,a;try{if(t.length>i){const o=e.create();try{s=new Uint8Array(Vl(o.outputLen)),o.update(t).digestInto(s)}finally{o.destroy()}}r.set(s??t);for(let o=0;o<r.length;o++)r[o]^=54;this.iHash.update(r),this.oHash=a=e.create();for(let o=0;o<r.length;o++)r[o]^=106;a.update(r)}catch(o){throw this.iHash.destroy(),a==null||a.destroy(),o}finally{ul(r),s&&ul(s)}}update(e){return Ci(this),this.iHash.update(e),this}digestInto(e){Ci(this),Gl(e,this),this.finished=!0;const t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return Ci(this),Sv(this)}_cloneInto(e){const t=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:i,iHash:r,finished:s,destroyed:a,blockLen:o,outputLen:c,canXOF:l}=this;return e=e,e.finished=s,e.destroyed=a,e.blockLen=o,e.outputLen=c,e.canXOF=l,e.oHash=i._cloneInto(t==null?void 0:t.oHash),e.iHash=r._cloneInto(t==null?void 0:t.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const ax=(()=>{const n=(e,t,i)=>Mv(new Hu(e,t),i);return n.create=(e,t)=>new Hu(e,t),n})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const cx=BigInt(0);class lx extends Error{constructor(e=""){super(e)}}const Zn={Err:lx,_tlv:{encode:(n,e)=>{const{Err:t}=Zn;if(hl(n,"tag"),n<0||n>255)throw new t("tlv.encode: wrong tag");if(Uv(e,"data"),e.length&1)throw new t("tlv.encode: unpadded data");const i=e.length/2,r=go(i);if(r.length/2&128)throw new t("tlv.encode: long form length too big");const s=i>127?go(r.length/2|128):"";return go(n)+s+r+e},decode(n,e){const{Err:t}=Zn;e=Ht(e,void 0,"DER data");let i=0;if(n<0||n>255)throw new t("tlv.decode: wrong tag");if(e.length<2||e[i++]!==n)throw new t("tlv.decode: wrong tlv");const r=e[i++],s=!!(r&128);let a=0;if(!s)a=r;else{const c=r&127;if(!c)throw new t("tlv.decode(long): indefinite length not supported");if(c>4)throw new t("tlv.decode(long): byte length is too big");const l=e.subarray(i,i+c);if(l.length!==c)throw new t("tlv.decode: length bytes not complete");if(l[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(const u of l)a=a<<8|u;if(i+=c,a<128)throw new t("tlv.decode(long): not minimal encoding")}const o=e.subarray(i,i+a);if(o.length!==a)throw new t("tlv.decode: wrong value length");return{v:o,l:e.subarray(i+a)}}},_int:{encode(n){const{Err:e}=Zn;if(Xl(n),n<cx)throw new e("integer: negative integers are not allowed");let t=go(n);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(n){const{Err:e}=Zn;if(n.length<1)throw new e("invalid signature integer: empty");if(n[0]&128)throw new e("invalid signature integer: negative");if(n.length>1&&n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return Xr(n)}},toSig(n,e){const{Err:t,_int:i,_tlv:r}=Zn;if(e!==void 0&&(Vs(e,"maxScalarBytes"),e<1))throw new t("invalid signature: maxScalarBytes must be positive");const s=Ht(n,void 0,"signature"),{v:a,l:o}=r.decode(48,s);if(o.length)throw new t("invalid signature: left bytes after parsing");const{v:c,l}=r.decode(2,a),{v:u,l:f}=r.decode(2,l);if(f.length)throw new t("invalid signature: left bytes after parsing");if(e!==void 0&&(c.length>e||u.length>e))throw new t("invalid signature: integer too large");return{r:i.decode(c),s:i.decode(u)}},hexFromSig(n){const{_tlv:e,_int:t}=Zn;rr(n,{r:"bigint",s:"bigint"},{},"sig");const i=e.encode(2,t.encode(n.r)),r=e.encode(2,t.encode(n.s)),s=i+r;return e.encode(48,s)}},ic=(Object.freeze(Zn._tlv),Object.freeze(Zn._int),Object.freeze(Zn));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Vu=(n,e)=>(n+(n>=0?e:-e)/Nh)/e;function fx(n,e,t){Mh("scalar",n,Jn,t);const[[i,r],[s,a]]=e,o=Vu(a*n,t),c=Vu(-r*n,t);let l=n-o*i-c*s,u=-o*r-c*a;const f=l<Jn,p=u<Jn;f&&(l=-l),p&&(u=-u);const h=Yl(Math.ceil(ql(t)/2))+ji;if(l<Jn||l>=h||u<Jn||u>=h)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:f,k1:l,k2neg:p,k2:u}}function ml(n){if(typeof n!="string")throw new TypeError("Signature format must be a string, got type="+typeof n);if(!["compact","recovered","der"].includes(n))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return n}function rc(n,e){rr(n);const t={};for(let i of Object.keys(e)){const r=yt(n,i);t[i]=r===void 0?e[i]:r}return In(t.lowS,"lowS"),In(t.prehash,"prehash"),t.format!==void 0&&ml(t.format),t}const Jn=BigInt(0),ji=BigInt(1),Nh=BigInt(2),vo=BigInt(3),ux=BigInt(4);function dx(n,e={}){const t=sx("weierstrass",n,e),i=t.Fp,r=t.Fn;let s=t.CURVE;const{h:a,n:o}=s;rr(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});const c=yt(e,"endo"),l=yt(e,"allowInfinityPoint"),u=yt(e,"clearCofactor"),f=yt(e,"isTorsionFree"),p=yt(e,"fromBytes"),h=yt(e,"toBytes"),_=yt(e,"randomBytes")??Wl;let g;if(c){const ee=yt(c,"beta"),U=yt(c,"basises");if(!i.is0(s.a)||typeof ee!="bigint"||!Array.isArray(U))throw new Error('invalid endo: expected "beta": bigint and "basises": array');g={beta:ee,basises:U.map(O=>[...O])}}const m=Oh(i,r);function d(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function x(ee,U,O){if(U.is0()){if(!l)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}const{x:Y,y:j}=U.toAffine(),ae=i.toBytes(Y);if(In(O,"isCompressed"),O){d();const le=!i.isOdd(j);return Ei(Fh(le),ae)}else return Ei(Uint8Array.of(4),ae,i.toBytes(j))}function E(ee){Ht(ee,void 0,"Point");const{publicKey:U,publicKeyUncompressed:O}=m,Y=ee.length,j=ee[0],ae=ee.subarray(1);if(l&&Y===1&&j===0)return{x:i.ZERO,y:i.ZERO};if(Y===U&&(j===2||j===3)){const le=i.fromBytes(ae);if(!i.isValid(le))throw new RangeError("bad point: is not on curve, wrong x");const ue=v(le);let ye;try{ye=i.sqrt(ue)}catch(N){const Ke=N instanceof Error?": "+N.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+Ke)}if(i.is0(ye))throw new RangeError("bad point: y=0");d();const Te=i.isOdd(ye);return(j&1)===1!==Te&&(ye=i.neg(ye)),{x:le,y:ye}}else if(Y===O&&j===4){const le=i.BYTES,ue=i.fromBytes(ae.subarray(0,le)),ye=i.fromBytes(ae.subarray(le,le*2));if(!y(ue,ye))throw new RangeError("bad point: is not on curve");if(i.is0(ye))throw new RangeError("bad point: y=0");return{x:ue,y:ye}}else throw new RangeError(`bad point: got length ${Y}, expected compressed=${U} or uncompressed=${O}`)}const M=h===void 0?x:h,P=p===void 0?E:p,C=i.mul(s.b,vo),A=i.is0(s.a)?ee=>i.ZERO:ee=>i.mul(s.a,ee),w=i.eql(s.a,i.neg(i.mul(i.ONE,vo))),b=s.b;function v(ee){const U=i.sqr(ee),O=i.mul(U,ee);return i.add(i.add(O,i.mul(ee,s.a)),s.b)}function y(ee,U){const O=i.sqr(U),Y=v(ee);return i.eql(O,Y)}if(!y(s.Gx,s.Gy))throw new Error("bad curve params: generator point");const L=i.mul(i.pow(s.a,vo),ux),z=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(L,z)))throw new Error("bad curve params: a or b");function V(ee,U,O=!1){if(!i.isValid(U)||O&&i.is0(U))throw new RangeError(`bad point coordinate ${ee}`);return typeof U=="object"&&U!==null?i.create(U):U}function D(ee){if(!(ee instanceof pe))throw new Error("Weierstrass Point expected")}function I(ee){if(!g||!g.basises)throw new Error("no endo");return fx(ee,g.basises,r.ORDER)}function Q(ee,U,O,Y){if(!r.isValid(Y))throw new RangeError("invalid scalar: out of range");if(g){const{k1neg:j,k1:ae,k2neg:le,k2:ue}=I(Y),ye=new pe(i.mul(O.X,g.beta),O.Y,O.Z);ee.push(j?O.negate():O,le?ye.negate():ye),U.push(ae,ue)}else ee.push(O),U.push(Y)}const $=new WeakSet,oe=class oe{constructor(U,O,Y){Z(this,"X");Z(this,"Y");Z(this,"Z");this.X=V("x",U),this.Y=V("y",O,!0),this.Z=V("z",Y),Object.freeze(this)}static CURVE(){return s}static fromAffine(U){const{x:O,y:Y}=U||{};if(!U||!i.isValid(O)||!i.isValid(Y))throw new Error("invalid affine point");if(U instanceof oe)throw new Error("projective point not allowed");return i.is0(O)&&i.is0(Y)?oe.ZERO:new oe(O,Y,i.ONE)}static fromBytes(U){const O=oe.fromAffine(P(Ht(U,void 0,"point")));return O.assertValidity(),O}static fromHex(U){return oe.fromBytes(dl(U))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(U=6,O=!0){return In(O,"isLazy"),Re.setWindowSize(this,U),O||this.multiply(vo),this}assertValidity(){const U=this;if(U.is0()){if(l&&i.is0(U.X)&&i.is0(U.Z))return;throw new RangeError("bad point: ZERO")}if($.has(U))return;const{X:O,Y,Z:j}=U,ae=i.sqr(j),le=i.mul(i.sqr(Y),j),ue=i.mul(i.sqr(O),O),ye=i.add(i.add(ue,A(i.mul(O,ae))),i.mul(s.b,i.mul(ae,j)));if(!i.eql(le,ye))throw new RangeError("bad point: equation left != right");if(!U.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");$.add(U)}hasEvenY(){const{y:U}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(U)}equals(U){D(U);const{X:O,Y,Z:j}=this,{X:ae,Y:le,Z:ue}=U,ye=i.eql(i.mul(O,ue),i.mul(ae,j)),Te=i.eql(i.mul(Y,ue),i.mul(le,j));return ye&&Te}negate(){return new oe(this.X,i.neg(this.Y),this.Z)}double(){const{X:U,Y:O,Z:Y}=this;if(w){let N=i.sqr(U),Ke=i.sqr(O),Le=i.sqr(Y),De=i.mul(U,O);De=i.addN(De,De);let ce=i.mul(U,Y);ce=i.addN(ce,ce);let Ie=i.mul(b,Le);Ie=i.subN(Ie,ce);let _e=i.addN(Ie,Ie);return Ie=i.addN(_e,Ie),_e=i.subN(Ke,Ie),Ie=i.addN(Ke,Ie),Ie=i.mul(_e,Ie),_e=i.mul(_e,De),De=i.addN(Le,Le),Le=i.addN(Le,De),ce=i.mul(b,ce),ce=i.subN(ce,Le),ce=i.subN(ce,N),De=i.addN(ce,ce),ce=i.addN(ce,De),De=i.addN(N,N),N=i.addN(De,N),N=i.subN(N,Le),N=i.mul(N,ce),Ie=i.add(Ie,N),N=i.mul(O,Y),N=i.addN(N,N),ce=i.mul(N,ce),_e=i.sub(_e,ce),ce=i.mul(N,Ke),ce=i.add(ce,ce),ce=i.add(ce,ce),new oe(_e,Ie,ce)}let j=i.ZERO,ae=i.ZERO,le=i.ZERO,ue=i.mul(U,U),ye=i.mul(O,O),Te=i.mul(Y,Y),Oe=i.mul(U,O);return Oe=i.add(Oe,Oe),le=i.mul(U,Y),le=i.add(le,le),j=A(le),ae=i.mul(C,Te),ae=i.add(j,ae),j=i.sub(ye,ae),ae=i.add(ye,ae),ae=i.mul(j,ae),j=i.mul(Oe,j),le=i.mul(C,le),Te=A(Te),Oe=i.sub(ue,Te),Oe=A(Oe),Oe=i.add(Oe,le),le=i.add(ue,ue),ue=i.add(le,ue),ue=i.add(ue,Te),ue=i.mul(ue,Oe),ae=i.add(ae,ue),Te=i.mul(O,Y),Te=i.add(Te,Te),ue=i.mul(Te,Oe),j=i.sub(j,ue),le=i.mul(Te,ye),le=i.add(le,le),le=i.add(le,le),new oe(j,ae,le)}add(U){D(U);const{X:O,Y,Z:j}=this,{X:ae,Y:le,Z:ue}=U;if(w){let _e=i.mul(O,ae),R=i.mul(Y,le),S=i.mul(j,ue),H=i.addN(O,Y),te=i.addN(ae,le);H=i.mul(H,te),te=i.addN(_e,R),H=i.subN(H,te),te=i.addN(Y,j);let J=i.addN(le,ue);te=i.mul(te,J),J=i.addN(R,S),te=i.subN(te,J),J=i.addN(O,j);let q=i.addN(ae,ue);J=i.mul(J,q),q=i.addN(_e,S),q=i.subN(J,q);let we=i.mul(b,S);return J=i.subN(q,we),we=i.addN(J,J),J=i.addN(J,we),we=i.subN(R,J),J=i.addN(R,J),q=i.mul(b,q),R=i.addN(S,S),S=i.addN(R,S),q=i.subN(q,S),q=i.subN(q,_e),R=i.addN(q,q),q=i.addN(R,q),R=i.addN(_e,_e),_e=i.addN(R,_e),_e=i.subN(_e,S),R=i.mul(te,q),S=i.mul(_e,q),q=i.mul(J,we),q=i.add(q,S),J=i.mul(H,J),J=i.sub(J,R),we=i.mul(te,we),R=i.mul(H,_e),we=i.add(we,R),new oe(J,q,we)}let ye=i.ZERO,Te=i.ZERO,Oe=i.ZERO,N=i.mul(O,ae),Ke=i.mul(Y,le),Le=i.mul(j,ue),De=i.add(O,Y),ce=i.add(ae,le);De=i.mul(De,ce),ce=i.add(N,Ke),De=i.sub(De,ce),ce=i.add(O,j);let Ie=i.add(ae,ue);return ce=i.mul(ce,Ie),Ie=i.add(N,Le),ce=i.sub(ce,Ie),Ie=i.add(Y,j),ye=i.add(le,ue),Ie=i.mul(Ie,ye),ye=i.add(Ke,Le),Ie=i.sub(Ie,ye),Oe=A(ce),ye=i.mul(C,Le),Oe=i.add(ye,Oe),ye=i.sub(Ke,Oe),Oe=i.add(Ke,Oe),Te=i.mul(ye,Oe),Ke=i.add(N,N),Ke=i.add(Ke,N),Le=A(Le),ce=i.mul(C,ce),Ke=i.add(Ke,Le),Le=i.sub(N,Le),Le=A(Le),ce=i.add(ce,Le),N=i.mul(Ke,ce),Te=i.add(Te,N),N=i.mul(Ie,ce),ye=i.mul(De,ye),ye=i.sub(ye,N),N=i.mul(De,Ke),Oe=i.mul(Ie,Oe),Oe=i.add(Oe,N),new oe(ye,Te,Oe)}subtract(U){return D(U),this.add(U.negate())}is0(){return this.equals(oe.ZERO)}multiply(U){if(!r.isValidNot0(U))throw new RangeError("invalid scalar: out of range");const{p:O,f:Y}=Re.mulSecret(this,U,a,xe);return xe([O,Y])[0]}multiplyUnsafe(U){const O=this,Y=U;if(!r.isValid(Y))throw new RangeError("invalid scalar: out of range");if(Y===Jn||O.is0())return oe.ZERO;if(Y===ji)return O;if(Re.hasWindowSize(this))return Re.mulUnsafe(O,Y,xe);const j=[],ae=[];return Q(j,ae,O,Y),pl(oe,j,ae)}mulAddUnsafe(U,O,Y){D(O);const j=[],ae=[];return Q(j,ae,this,U),Q(j,ae,O,Y),pl(oe,j,ae)}toAffine(U){const O=this;let Y=U;if(Y!=null&&!i.isValid(Y))throw new RangeError('"invertedZ" expected valid field element');const{X:j,Y:ae,Z:le}=O;if(i.eql(le,i.ONE))return{x:j,y:ae};const ue=O.is0();Y==null&&(Y=ue?i.ONE:i.inv(le));const ye=i.mul(j,Y),Te=i.mul(ae,Y),Oe=i.mul(le,Y);if(ue)return{x:i.ZERO,y:i.ZERO};if(!i.eql(Oe,i.ONE))throw new Error("invZ was invalid");return{x:ye,y:Te}}isTorsionFree(){return a===ji?!0:f?f(oe,this):Re.mulUnsafe(this,o).is0()}clearCofactor(){return a===ji?this:u?u(oe,this):a<r.ORDER?this.multiplyUnsafe(a):Re.mulUnsafe(this,a,xe)}isSmallOrder(){return a===ji?this.is0():this.clearCofactor().is0()}toBytes(U=!0){return In(U,"isCompressed"),this.assertValidity(),M(oe,this,U)}toHex(U=!0){return _h(this.toBytes(U))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};Z(oe,"BASE",new oe(s.Gx,s.Gy,i.ONE)),Z(oe,"ZERO",new oe(i.ZERO,i.ONE,i.ZERO)),Z(oe,"Fp",i),Z(oe,"Fn",r);let pe=oe;const xe=ee=>Zv(pe,ee),Re=new rx(pe,_);return Re.bits>=6&&pe.BASE.precompute(6),Object.freeze(pe.prototype),Object.freeze(pe),pe}function Fh(n){return Uint8Array.of(n?2:3)}function Oh(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function hx(n,e={}){Gs(n),rr(e,{},{randomBytes:"function"});const{Fn:t}=n,i=yt(e,"randomBytes")??Wl,r=Object.assign(Oh(n.Fp,t),{seed:Math.max(Jl(t.ORDER),16)});function s(h){try{const _=t.fromBytes(h);return t.isValidNot0(_)}catch{return!1}}function a(h,_){const{publicKey:g,publicKeyUncompressed:m}=r;_!==void 0&&In(_,"isCompressed");try{const d=h.length;return _===!0&&d!==g||_===!1&&d!==m?!1:!n.fromBytes(h).is0()}catch{return!1}}function o(h){return h=h===void 0?i(r.seed):h,Ih(Ht(h,r.seed,"seed"),t.ORDER)}function c(h,_=!0){return n.BASE.multiply(t.fromBytes(h)).toBytes(_)}function l(h){const{secretKey:_,publicKey:g,publicKeyUncompressed:m}=r,d=t._lengths;if(!ua(h))return;const x=Ht(h,void 0,"key").length,E=x===g||x===m,M=x===_||!!(d!=null&&d.includes(x));if(!(E&&M))return E}function u(h,_,g=!0){if(l(h)===!0)throw new Error("first arg must be private key");if(l(_)===!1)throw new Error("second arg must be public key");const m=t.fromBytes(h),d=n.fromBytes(_);if(d.is0())throw new Error("invalid public key: point at infinity");return d.multiply(m).toBytes(g)}const f={isValidSecretKey:s,isValidPublicKey:a,randomSecretKey:o},p=ox(o,c);return Object.freeze(f),Object.freeze(r),Object.freeze({getPublicKey:c,getSharedSecret:u,keygen:p,Point:n,utils:f,lengths:r})}function px(n,e,t={}){Gs(n);const i=e;oh(i),rr(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});const r=Object.create(null);for(const oe of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){const ee=yt(t,oe);ee!==void 0&&(r[oe]=ee)}const s=r.randomBytes===void 0?Wl:r.randomBytes,a=r.hmac===void 0?(oe,ee)=>ax(i,oe,ee):r.hmac,{Fp:o,Fn:c}=n,{ORDER:l,BITS:u}=c,f=Jl(l),p=Lh(s,f),{keygen:h,getPublicKey:_,getSharedSecret:g,utils:m,lengths:d}=hx(n,r),x={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},E=l*Nh+ji<o.ORDER;function M(oe){const ee=l>>ji;return oe>ee}function P(oe,ee){if(!c.isValidNot0(ee))throw new Error(`invalid signature ${oe}: out of range 1..Point.Fn.ORDER`);return ee}function C(){if(!o.isOdd)throw new Error("Field doesn't support isOdd")}function A(oe,ee,U){return C(),(oe===U?0:2)|Number(o.isOdd(ee))}function w(){if(E)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function b(oe,ee){ml(ee);const U=d.signature,O=ee==="compact"?U:ee==="recovered"?U+1:void 0;return Ht(oe,O)}class v{constructor(ee,U,O){Z(this,"r");Z(this,"s");Z(this,"recovery");if(this.r=P("r",ee),this.s=P("s",U),O!=null){if(w(),![0,1,2,3].includes(O))throw new Error("invalid recovery id");this.recovery=O}Object.freeze(this)}static fromBytes(ee,U=x.format){b(ee,U);let O;if(U==="der"){if(ee.length>2*c.BYTES+16)throw new ic.Err("invalid signature: DER signature too long");const{r:le,s:ue}=ic.toSig(Ht(ee),c.BYTES+1);return new v(le,ue)}U==="recovered"&&(O=ee[0],U="compact",ee=ee.subarray(1));const Y=d.signature/2,j=ee.subarray(0,Y),ae=ee.subarray(Y,Y*2);return new v(c.fromBytes(j),c.fromBytes(ae),O)}static fromHex(ee,U){return this.fromBytes(dl(ee),U)}assertRecovery(){const{recovery:ee}=this;if(ee==null)throw new Error("invalid recovery id: must be present");return ee}addRecoveryBit(ee){return new v(this.r,this.s,ee)}recoverPublicKey(ee){const{r:U,s:O}=this,Y=this.assertRecovery(),j=Y===2||Y===3?U+l:U;if(!o.isValid(j))throw new Error("invalid recovery id: sig.r+curve.n != R.x");const ae=o.toBytes(j),le=n.fromBytes(Ei(Fh((Y&1)===0),ae)),ue=c.inv(j),ye=L(Ht(ee,void 0,"msgHash")),Te=c.create(-ye*ue),Oe=c.create(O*ue),N=n.BASE.mulAddUnsafe(Te,le,Oe);if(N.is0())throw new Error("invalid recovery: point at infinify");return N.assertValidity(),N}hasHighS(){return M(this.s)}toBytes(ee=x.format){if(ml(ee),ee==="der")return dl(ic.hexFromSig(this));const{r:U,s:O}=this,Y=c.toBytes(U),j=c.toBytes(O);return ee==="recovered"?(w(),Ei(Uint8Array.of(this.assertRecovery()),Y,j)):Ei(Y,j)}toHex(ee){return _h(this.toBytes(ee))}}Object.freeze(v.prototype),Object.freeze(v);const y=r.bits2int===void 0?function(ee){if(ee.length>8192)throw new Error("input is too large");const U=Xr(ee),O=ee.length*8-u;return O>0?U>>BigInt(O):U}:r.bits2int,L=r.bits2int_modN===void 0?function(ee){return c.create(y(ee))}:r.bits2int_modN,z=Yl(u);function V(oe){return Mh("num < 2^"+u,oe,Jn,z),c.toBytes(oe)}function D(oe,ee){return Ht(oe,void 0,"message"),ee?Ht(i(oe),void 0,"prehashed message"):oe}function I(oe,ee,U){const{lowS:O,prehash:Y,extraEntropy:j,format:ae}=rc(U,x);oe=D(oe,Y);const le=L(oe),ue=c.fromBytes(ee);if(!c.isValidNot0(ue))throw new Error("invalid private key");const ye=[V(ue),V(le)];if(j!==!1){const Ke=j===!0?s(d.secretKey):j;ye.push(Ht(Ke,void 0,"extraEntropy"))}const Te=Ei(...ye),Oe=le;function N(Ke){const Le=y(Ke);if(!c.isValidNot0(Le))return;const De=n.BASE.multiply(Le).toAffine(),ce=c.create(De.x);if(ce===Jn)return;let Ie;if(p!==void 0){const S=Xr(Ih(p(f),l)),H=c.inv(c.mul(S,Le)),te=c.mul(S,Oe),J=c.mul(S,ue);Ie=c.create(H*c.create(te+J*ce))}else{const S=Vv(Le,l);Ie=c.create(S*c.create(Oe+ce*ue))}if(Ie===Jn)return;let _e=A(De.x,De.y,ce),R=Ie;return O&&M(Ie)&&(R=c.neg(Ie),_e^=1),new v(ce,R,E?void 0:_e)}return{seed:Te,k2sig:N,format:ae}}function Q(oe,ee,U={}){const{seed:O,k2sig:Y,format:j}=I(oe,ee,U);return Ov(i.outputLen,c.BYTES,a)(O,Y).toBytes(j)}let $;function pe(){if($!==void 0)return $;const oe=[],ee=[[n.BASE,!0],[n.BASE,!1],[n.ZERO,!0]];for(const[U,O]of ee)try{const Y=U.toBytes(O).length;oe.includes(Y)||oe.push(Y)}catch{}return $=oe}function xe(oe,ee,U,O={}){const{lowS:Y,prehash:j,format:ae}=rc(O,x);U=Ht(U,void 0,"publicKey");const le=pe();if(!le.includes(U.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${le.join(" or ")}, got length=${U.length}`);if(ee=D(ee,j),!ua(oe)){const ue=oe instanceof v?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+ue)}b(oe,ae);try{const ue=v.fromBytes(oe,ae),ye=n.fromBytes(U);if(ye.is0()||Y&&ue.hasHighS())return!1;const{r:Te,s:Oe}=ue,N=L(ee),Ke=c.inv(Oe),Le=c.create(N*Ke),De=c.create(Te*Ke),ce=n.BASE.mulAddUnsafe(Le,ye,De);if(ce.is0())return!1;const Ie=ce.toAffine();return!(c.create(Ie.x)!==Te||ae==="recovered"&&ue.recovery!==A(Ie.x,Ie.y,Te))}catch{return!1}}function Re(oe,ee,U={}){const{prehash:O}=rc(U,x);return ee=D(ee,O),v.fromBytes(oe,"recovered").recoverPublicKey(ee).toBytes()}return Object.freeze({keygen:h,getPublicKey:_,getSharedSecret:g,utils:m,lengths:d,Point:n,sign:Q,verify:xe,recoverPublicKey:Re,Signature:v,hash:i})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const ef={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},mx={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Gu=BigInt(2);function _x(n){const e=ef.p,t=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),a=BigInt(23),o=BigInt(44),c=BigInt(88),l=n*n*n%e,u=l*l*n%e,f=hn(u,t,e)*u%e,p=hn(f,t,e)*u%e,h=hn(p,Gu,e)*l%e,_=hn(h,r,e)*h%e,g=hn(_,s,e)*_%e,m=hn(g,o,e)*g%e,d=hn(m,c,e)*m%e,x=hn(d,o,e)*g%e,E=hn(x,t,e)*u%e,M=hn(E,a,e)*_%e,P=hn(M,i,e)*l%e,C=hn(P,Gu,e);if(!_l.eql(_l.sqr(C),n))throw new Error("Cannot find square root");return C}const _l=da(ef.p,{sqrt:_x}),gx=dx(ef,{Fp:_l,endo:mx}),tf=px(gx,ph),xo=(()=>{const n=new Int32Array(48);for(let e=0,t=1;e<24;e++)for(let i=0;i<7;i++)t=(t<<1^(t>>7)*113)&255,t&2&&(i===0?n[e]^=1:n[e+24]^=1<<(1<<i-1)-1);return n})(),se=(n,e)=>n<<e|n>>>32-e;function nf(n,e,t=24){let i,r,s,a,o,c,l,u,f,p,h,_,g,m,d,x,E,M,P,C,A,w,b,v,y,L;r=n[0]^n[10]^n[20]^n[30]^n[40],s=n[1]^n[11]^n[21]^n[31]^n[41],a=n[2]^n[12]^n[22]^n[32]^n[42],o=n[3]^n[13]^n[23]^n[33]^n[43],c=n[4]^n[14]^n[24]^n[34]^n[44],l=n[5]^n[15]^n[25]^n[35]^n[45],u=n[6]^n[16]^n[26]^n[36]^n[46],f=n[7]^n[17]^n[27]^n[37]^n[47],p=n[8]^n[18]^n[28]^n[38]^n[48],h=n[9]^n[19]^n[29]^n[39]^n[49];const z=24-t;for(let V=z&-2;V<24;V++){if(V<z)e.set(n);else{const D=n,I=e;_=se(o,1)^p,g=a^h,m=se(l,1)^r,d=c^s,x=se(f,1)^a,E=u^o,M=se(h,1)^c,P=p^l,C=se(s,1)^u,A=r^f,w=D[0]^_,b=se(D[12]^m,22),v=se(D[25]^E,22),y=se(D[37]^P,11),L=se(D[48]^C,7),i=w^b&v^xo[V],I[0]=i,r=i,i=b^~v&y,I[2]=i,a=i,i=~v^(y|L),I[4]=i,c=i,i=y^L&w,I[6]=i,u=i,i=L^(w|b),I[8]=i,p=i,w=se(D[6]^M,14),b=se(D[18]^C,10),v=se(D[21]^g,2),y=se(D[33]^d,23),L=se(D[45]^E,31),i=w^b&v,I[10]=i,r^=i,i=b^(v|y),I[12]=i,a^=i,i=v^(~y|L),I[14]=i,c^=i,i=y^L&w,I[16]=i,u^=i,i=L^(w|b),I[18]=i,p^=i,w=se(D[3]^d,1),b=se(D[14]^x,3),v=se(D[27]^P,13),y=se(D[38]^C,4),L=se(D[40]^_,9),i=w^b&v,I[20]=i,r^=i,i=b^(v|y),I[22]=i,a^=i,i=v^y&L,I[24]=i,c^=i,i=y^(L|~w),I[26]=i,u^=i,i=L^(w|b),I[28]=i,p^=i,w=se(D[9]^A,14),b=se(D[10]^_,18),v=se(D[22]^m,5),y=se(D[35]^E,8),L=se(D[46]^M,28),i=w^(b|v),I[30]=i,r^=i,i=b^v&~y,I[32]=i,a^=i,i=v^y&L,I[34]=i,c^=i,i=y^(L|w),I[36]=i,u^=i,i=L^w&b,I[38]=i,p^=i,w=se(D[4]^x,31),b=se(D[17]^P,28),v=se(D[29]^A,20),y=se(D[31]^g,21),L=se(D[42]^m,1),i=w^b&v,I[40]=i,r^=i,i=b^(v|~y),I[42]=i,a^=i,i=v^(y|L),I[44]=i,c^=i,i=y^L&w,I[46]=i,u^=i,i=L^(w|b),I[48]=i,p^=i,w=D[1]^g,b=se(D[13]^d,22),v=se(D[24]^x,21),y=se(D[36]^M,10),L=se(D[49]^A,7),i=w^b&v^xo[V+24],I[1]=i,s=i,i=b^~v&y,I[3]=i,o=i,i=~v^(y|L),I[5]=i,l=i,i=y^L&w,I[7]=i,f=i,i=L^(w|b),I[9]=i,h=i,w=se(D[7]^P,14),b=se(D[19]^A,10),v=se(D[20]^_,1),y=se(D[32]^m,22),L=se(D[44]^x,30),i=w^b&v,I[11]=i,s^=i,i=b^(v|y),I[13]=i,o^=i,i=v^(~y|L),I[15]=i,l^=i,i=y^L&w,I[17]=i,f^=i,i=L^(w|b),I[19]=i,h^=i,w=D[2]^m,b=se(D[15]^E,3),v=se(D[26]^M,12),y=se(D[39]^A,4),L=se(D[41]^g,9),i=w^b&v,I[21]=i,s^=i,i=b^(v|y),I[23]=i,o^=i,i=v^y&L,I[25]=i,l^=i,i=y^(L|~w),I[27]=i,f^=i,i=L^(w|b),I[29]=i,h^=i,w=se(D[8]^C,13),b=se(D[11]^g,18),v=se(D[23]^d,5),y=se(D[34]^x,7),L=se(D[47]^P,28),i=w^(b|v),I[31]=i,s^=i,i=b^v&~y,I[33]=i,o^=i,i=v^y&L,I[35]=i,l^=i,i=y^(L|w),I[37]=i,f^=i,i=L^w&b,I[39]=i,h^=i,w=se(D[5]^E,31),b=se(D[16]^M,27),v=se(D[28]^C,19),y=se(D[30]^_,20),L=se(D[43]^d,1),i=w^b&v,I[41]=i,s^=i,i=b^(v|~y),I[43]=i,o^=i,i=v^(y|L),I[45]=i,l^=i,i=y^L&w,I[47]=i,f^=i,i=L^(w|b),I[49]=i,h^=i}V++;{const D=e,I=n;_=se(o,1)^p,g=a^h,m=se(l,1)^r,d=c^s,x=se(f,1)^a,E=u^o,M=se(h,1)^c,P=p^l,C=se(s,1)^u,A=r^f,w=D[0]^_,b=se(D[12]^m,22),v=se(D[25]^E,22),y=se(D[37]^P,11),L=se(D[48]^C,7),i=w^b&v^xo[V],I[0]=i,r=i,i=b^~v&y,I[2]=i,a=i,i=~v^(y|L),I[4]=i,c=i,i=y^L&w,I[6]=i,u=i,i=L^(w|b),I[8]=i,p=i,w=se(D[6]^M,14),b=se(D[18]^C,10),v=se(D[21]^g,2),y=se(D[33]^d,23),L=se(D[45]^E,31),i=w^b&v,I[10]=i,r^=i,i=b^(v|y),I[12]=i,a^=i,i=v^(~y|L),I[14]=i,c^=i,i=y^L&w,I[16]=i,u^=i,i=L^(w|b),I[18]=i,p^=i,w=se(D[3]^d,1),b=se(D[14]^x,3),v=se(D[27]^P,13),y=se(D[38]^C,4),L=se(D[40]^_,9),i=w^b&v,I[20]=i,r^=i,i=b^(v|y),I[22]=i,a^=i,i=v^y&L,I[24]=i,c^=i,i=y^(L|~w),I[26]=i,u^=i,i=L^(w|b),I[28]=i,p^=i,w=se(D[9]^A,14),b=se(D[10]^_,18),v=se(D[22]^m,5),y=se(D[35]^E,8),L=se(D[46]^M,28),i=w^(b|v),I[30]=i,r^=i,i=b^v&~y,I[32]=i,a^=i,i=v^y&L,I[34]=i,c^=i,i=y^(L|w),I[36]=i,u^=i,i=L^w&b,I[38]=i,p^=i,w=se(D[4]^x,31),b=se(D[17]^P,28),v=se(D[29]^A,20),y=se(D[31]^g,21),L=se(D[42]^m,1),i=w^b&v,I[40]=i,r^=i,i=b^(v|~y),I[42]=i,a^=i,i=v^(y|L),I[44]=i,c^=i,i=y^L&w,I[46]=i,u^=i,i=L^(w|b),I[48]=i,p^=i,w=D[1]^g,b=se(D[13]^d,22),v=se(D[24]^x,21),y=se(D[36]^M,10),L=se(D[49]^A,7),i=w^b&v^xo[V+24],I[1]=i,s=i,i=b^~v&y,I[3]=i,o=i,i=~v^(y|L),I[5]=i,l=i,i=y^L&w,I[7]=i,f=i,i=L^(w|b),I[9]=i,h=i,w=se(D[7]^P,14),b=se(D[19]^A,10),v=se(D[20]^_,1),y=se(D[32]^m,22),L=se(D[44]^x,30),i=w^b&v,I[11]=i,s^=i,i=b^(v|y),I[13]=i,o^=i,i=v^(~y|L),I[15]=i,l^=i,i=y^L&w,I[17]=i,f^=i,i=L^(w|b),I[19]=i,h^=i,w=D[2]^m,b=se(D[15]^E,3),v=se(D[26]^M,12),y=se(D[39]^A,4),L=se(D[41]^g,9),i=w^b&v,I[21]=i,s^=i,i=b^(v|y),I[23]=i,o^=i,i=v^y&L,I[25]=i,l^=i,i=y^(L|~w),I[27]=i,f^=i,i=L^(w|b),I[29]=i,h^=i,w=se(D[8]^C,13),b=se(D[11]^g,18),v=se(D[23]^d,5),y=se(D[34]^x,7),L=se(D[47]^P,28),i=w^(b|v),I[31]=i,s^=i,i=b^v&~y,I[33]=i,o^=i,i=v^y&L,I[35]=i,l^=i,i=y^(L|w),I[37]=i,f^=i,i=L^w&b,I[39]=i,h^=i,w=se(D[5]^E,31),b=se(D[16]^M,27),v=se(D[28]^C,19),y=se(D[30]^_,20),L=se(D[43]^d,1),i=w^b&v,I[41]=i,s^=i,i=b^(v|~y),I[43]=i,o^=i,i=v^(y|L),I[45]=i,l^=i,i=y^L&w,I[47]=i,f^=i,i=L^(w|b),I[49]=i,h^=i}}}function qo(n){let e=(n^n>>>1)&572662306;return n^=e^e<<1,e=(n^n>>>2)&202116108,n^=e^e<<2,e=(n^n>>>4)&15728880,n^=e^e<<4,e=(n^n>>>8)&65280,n^e^e<<8}function Wu(n){let e=(n^n>>>8)&65280;return n^=e^e<<8,e=(n^n>>>4)&15728880,n^=e^e<<4,e=(n^n>>>2)&202116108,n^=e^e<<2,e=(n^n>>>1)&572662306,n^e^e<<1}function rf(n,e){for(let t=0;t<e;t+=2){const i=qo(n[t]),r=qo(n[t+1]);n[t]=i&65535|r<<16,n[t+1]=i>>>16|r&4294901760}}function sf(n,e){for(let t=0;t<e;t+=2){const i=n[t],r=n[t+1];n[t]=Wu(i&65535|r<<16),n[t+1]=Wu(i>>>16|r&4294901760)}}function $r(n){n[2]=~n[2],n[3]=~n[3],n[14]=~n[14],n[15]=~n[15],n[16]=~n[16],n[17]=~n[17],n[28]=~n[28],n[29]=~n[29],n[34]=~n[34],n[35]=~n[35],n[44]=~n[44],n[45]=~n[45]}const ha=new Int32Array(50);function of(){for(let n=0;n<50;n++)ha[n]=0}function vx(n,e){rf(n,50),$r(n),nf(n,ha,e),$r(n),sf(n,50),of()}function xx(n,e,t,i,r,s){rf(n,50),$r(n);for(let a=0;a<i;a++,t+=r){for(let o=0;o<r;o+=2){const c=qo(e[t+o]),l=qo(e[t+o+1]);n[o]^=c&65535|l<<16,n[o+1]^=c>>>16|l&4294901760}nf(n,ha,s)}$r(n),sf(n,50),of()}function bx(n,e,t,i,r,s,a,o){for(let f=0;f<e;f++)s[f]=n[f];s[e]^=t;const c=(e>>>3)+1<<1,l=e>=i-8;l&&(s[i-1]^=128),Xo(a),rf(o,c),l||(o[(i>>>2)-1]=-2147483648),$r(o),nf(o,ha,24),$r(o),sf(o,r+7>>>3<<1),Xo(a),of();const u=new Uint8Array(r);for(let f=0;f<r;f++)u[f]=s[f];return u}class af{constructor(e,t,i){Z(this,"state");Z(this,"pos",0);Z(this,"posOut",0);Z(this,"finished",!1);Z(this,"state32");Z(this,"stateI32");Z(this,"destroyed",!1);Z(this,"blockLen");Z(this,"suffix");Z(this,"outputLen");Z(this,"canXOF",!1);this.blockLen=e,this.suffix=t,this.outputLen=i;const r=new ArrayBuffer(200);this.state=new Uint8Array(r),this.state32=new Uint32Array(r),this.stateI32=new Int32Array(r)}clone(){return this._cloneInto()}keccak(){const{state32:e}=this;Xo(e),vx(this.stateI32,24),Xo(e),this.posOut=0,this.pos=0}update(e){Ci(this),Ni(e);const{blockLen:t,state:i,stateI32:r}=this,s=e.length,a=t>>>2,o=e.byteOffset%4===0&&s>=t?_v(e):void 0;for(let c=0;c<s;){if(o!==void 0&&this.pos===0&&c%4===0&&s-c>=t){const u=Math.floor((s-c)/t);if(ah&&u>=2){xx(r,o,c/4,u,a,24),c+=u*t,this.posOut=0;continue}for(let f=0,p=c/4;f<a;f++)r[f]^=o[p+f];c+=t,this.keccak();continue}const l=Math.min(t-this.pos,s-c);for(let u=0;u<l;u++)i[this.pos++]^=e[c++];this.pos===t&&this.keccak()}return this}digestInto(e){Ci(this),Gl(e,this),this.finished=!0;const{state:t,suffix:i,pos:r,blockLen:s,outputLen:a}=this;t[r]^=i,t[s-1]^=128,this.keccak();for(let o=0;o<a;o++)e[o]=t[o];this.destroy()}digest(){Ci(this);const e=new Uint8Array(this.outputLen);return this.digestInto(e),e}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:t,suffix:i,outputLen:r}=this;return e||(e=new af(t,i,r)),e.blockLen=t,e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.suffix=i,e.outputLen=r,e.destroyed=this.destroyed,e}}const Mx=(n,e,t,i)=>{const r=fh(()=>new af(e,n,t),i),s=new ArrayBuffer(200),a=new Uint8Array(s),o=new Uint32Array(s),c=new Int32Array(s);let l=!1;const u=(f,p)=>{const h=!l,_=h?s:new ArrayBuffer(200),g=h?a:new Uint8Array(_),m=h?o:new Uint32Array(_),d=h?c:new Int32Array(_);h&&(l=!0);try{return bx(f,p,n,e,t,g,m,d)}finally{for(let x=0;x<50;x++)d[x]=0;h&&(l=!1)}};return lh(r,e-1,u)},Bh=Mx(1,136,32),gl=53;function Sx(n){return{buf:new Uint8Array(n+7>>>3),pos:0}}function St(n,e){e&&(n.buf[n.pos>>>3]|=1<<(n.pos&7)),n.pos++}function kt(n,e,t){if(t!==0){if(typeof e=="number"){if(t<=32){if((n.pos&7)===0&&(t&7)===0){let s=e>>>0,a=n.pos>>>3;for(let o=0;o<t;o+=8)n.buf[a++]=s&255,s>>>=8;n.pos+=t;return}let r=e>>>0;for(let s=0;s<t;s++)St(n,r&1),r>>>=1;return}Xu(n,BigInt(e),t);return}Xu(n,e,t)}}function Xu(n,e,t){if(t===0)return;if((n.pos&7)===0&&(t&7)===0){let s=e,a=n.pos>>>3;for(let o=0;o<t;o+=8)n.buf[a++]=Number(s&0xffn),s>>=8n;n.pos+=t;return}let r=e;for(let s=0;s<t;s++)St(n,(r&1n)===0n?0:1),r>>=1n}function yx(n,e){if(typeof e!="string")throw new TypeError("String value must be a string");for(let t=0;t<e.length;t++){let i=e.charCodeAt(t);if(i<128){St(n,1),kt(n,i,8);continue}if(i<2048){St(n,1),kt(n,192|i>>>6,8),St(n,1),kt(n,128|i&63,8);continue}if(i>=55296&&i<=56319){const r=t+1<e.length?e.charCodeAt(t+1):0;if(r>=56320&&r<=57343){t++;const s=(i-55296<<10)+(r-56320)+65536;St(n,1),kt(n,240|s>>>18,8),St(n,1),kt(n,128|s>>>12&63,8),St(n,1),kt(n,128|s>>>6&63,8),St(n,1),kt(n,128|s&63,8);continue}i=65533}else i>=56320&&i<=57343&&(i=65533);St(n,1),kt(n,224|i>>>12,8),St(n,1),kt(n,128|i>>>6&63,8),St(n,1),kt(n,128|i&63,8)}St(n,0)}const Ex=new TextDecoder;function wx(n){return{buf:n,pos:0,len:n.length*8}}function kh(n,e){if(n.pos+e>n.len)throw new RangeError("decode read past end of buffer")}function Ji(n){kh(n,1);const e=n.buf[n.pos>>>3]>>>(n.pos&7)&1;return n.pos++,e}function gs(n,e){if(e===0)return 0;if(kh(n,e),e<=32){if((n.pos&7)===0&&(e&7)===0){let r=0,s=0,a=n.pos>>>3;for(let o=0;o<e;o+=8)r|=n.buf[a++]<<s,s+=8;return n.pos+=e,r>>>0}let i=0;for(let r=0;r<e;r++)Ji(n)&&(i|=1<<r);return i>>>0}if(e<=gl){let t=0,i=1;for(let r=0;r<e;r++)Ji(n)&&(t+=i),i*=2;return t}return Tx(n,e)}function Tx(n,e){if(e===0)return 0n;if((n.pos&7)===0&&(e&7)===0){let s=0n,a=0n,o=n.pos>>>3;for(let c=0;c<e;c+=8)s|=BigInt(n.buf[o++])<<a,a+=8n;return n.pos+=e,s}let i=0n,r=1n;for(let s=0;s<e;s++)Ji(n)&&(i+=r),r<<=1n;return i}function Ax(n){let e=new Uint8Array(16),t=0;for(;Ji(n);){const i=gs(n,8);if(t===e.length){const r=new Uint8Array(e.length*2);r.set(e),e=r}e[t++]=i}return Ex.decode(e.subarray(0,t))}function Rx(n){if(typeof n!="string")throw new TypeError("String value must be a string");let e=0;for(let t=0;t<n.length;t++){const i=n.charCodeAt(t);if(i<128)e+=1;else if(i<2048)e+=2;else if(i>=55296&&i<=56319){const r=t+1<n.length?n.charCodeAt(t+1):0;r>=56320&&r<=57343?(t++,e+=4):e+=3}else i>=56320&&i<=57343,e+=3}return e}function ws(n,e){if(!Number.isInteger(n))throw new TypeError(`${e} must be an integer`)}function Yo(n,e){if(!Array.isArray(n))throw new TypeError(`${e} value must be an Array`);return n}function zh(n,e){if(n&&typeof n=="object")return n[e];throw new TypeError("Struct value must be an object")}function Hh(n,e){if(!Array.isArray(n))throw new TypeError("List value must be an Array");for(let t=0;t<n.length;t++)e(n[t])}function Vh(n,e){if(n!=null){if(n instanceof Map){for(const[t,i]of n)e(t,i);return}if(typeof n=="object"){for(const t of Object.keys(n))e(t,n[t]);return}throw new TypeError("Map value must be a Map or object")}}const $u=new WeakMap,qu=new WeakMap;function cf(n){const e=$u.get(n);if(e)return e;const t=Object.keys(n.variants).sort();if(t.length===0)throw new RangeError("Union must have at least one variant");const i=new Map;for(let a=0;a<t.length;a++)i.set(t[a],a);const r=t.length<=1?0:Math.ceil(Math.log2(t.length)),s={keys:t,index_by_tag:i,tag_bits:r};return $u.set(n,s),s}function Gh(n){if(!n||typeof n!="object")throw new TypeError("Union value must be an object with a $ tag");const e=n.$;if(typeof e!="string")throw new TypeError("Union value must have a string $ tag");return e}function Wh(n,e){return e.$!=="Struct"&&n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"value")?n.value:n}function lf(n){const e=qu.get(n);if(e)return e;const t=Object.keys(n);return qu.set(n,t),t}function Bn(n){if(ws(n,"size"),n<0)throw new RangeError("size must be >= 0")}function vi(n,e){switch(n.$){case"UInt":case"Int":return Bn(n.size),n.size;case"Nat":{if(typeof e=="bigint"){if(e<0n)throw new RangeError("Nat must be >= 0");if(e>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("Nat too large to size");return Number(e)+1}if(ws(e,"Nat"),e<0)throw new RangeError("Nat must be >= 0");return e+1}case"Tuple":{const t=n.fields,i=Yo(e,"Tuple");let r=0;for(let s=0;s<t.length;s++)r+=vi(t[s],i[s]);return r}case"Vector":{Bn(n.size);const t=Yo(e,"Vector");if(t.length!==n.size)throw new RangeError(`vector size mismatch: expected ${n.size}, got ${t.length}`);let i=0;for(let r=0;r<n.size;r++)i+=vi(n.type,t[r]);return i}case"Struct":{let t=0;const i=lf(n.fields);for(let r=0;r<i.length;r++){const s=i[r];t+=vi(n.fields[s],zh(e,s))}return t}case"List":{let t=1;return Hh(e,i=>{t+=1,t+=vi(n.type,i)}),t}case"Map":{let t=1;return Vh(e,(i,r)=>{t+=1,t+=vi(n.key,i),t+=vi(n.value,r)}),t}case"Union":{const t=cf(n),i=Gh(e),r=n.variants[i];if(!r)throw new RangeError(`Unknown union variant: ${i}`);const s=Wh(e,r);return t.tag_bits+vi(r,s)}case"String":return 1+Rx(e)*9;case"Hex":return Bn(n.size),n.size*8}}function xi(n,e,t){switch(e.$){case"UInt":{if(Bn(e.size),e.size===0){if(t===0||t===0n)return;throw new RangeError("UInt out of range")}if(typeof t=="bigint"){if(t<0n)throw new RangeError("UInt must be >= 0");const i=1n<<BigInt(e.size);if(t>=i)throw new RangeError("UInt out of range");kt(n,t,e.size);return}if(ws(t,"UInt"),t<0)throw new RangeError("UInt must be >= 0");if(e.size>gl)throw new RangeError("UInt too large for number; use bigint");if(t>=2**e.size)throw new RangeError("UInt out of range");kt(n,t,e.size);return}case"Int":{if(Bn(e.size),e.size===0){if(t===0||t===0n)return;throw new RangeError("Int out of range")}if(typeof t=="bigint"){const a=BigInt(e.size),o=-(1n<<a-1n),c=(1n<<a-1n)-1n;if(t<o||t>c)throw new RangeError("Int out of range");let l=t;t<0n&&(l=(1n<<a)+t),kt(n,l,e.size);return}if(ws(t,"Int"),e.size>gl)throw new RangeError("Int too large for number; use bigint");const i=-(2**(e.size-1)),r=2**(e.size-1)-1;if(t<i||t>r)throw new RangeError("Int out of range");let s=t;t<0&&(s=2**e.size+t),kt(n,s,e.size);return}case"Nat":{if(typeof t=="bigint"){if(t<0n)throw new RangeError("Nat must be >= 0");let i=t;for(;i>0n;)St(n,1),i-=1n;St(n,0);return}if(ws(t,"Nat"),t<0)throw new RangeError("Nat must be >= 0");for(let i=0;i<t;i++)St(n,1);St(n,0);return}case"Tuple":{const i=e.fields,r=Yo(t,"Tuple");for(let s=0;s<i.length;s++)xi(n,i[s],r[s]);return}case"Vector":{Bn(e.size);const i=Yo(t,"Vector");if(i.length!==e.size)throw new RangeError(`vector size mismatch: expected ${e.size}, got ${i.length}`);for(let r=0;r<e.size;r++)xi(n,e.type,i[r]);return}case"Struct":{const i=lf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];xi(n,e.fields[s],zh(t,s))}return}case"List":{Hh(t,i=>{St(n,1),xi(n,e.type,i)}),St(n,0);return}case"Map":{Vh(t,(i,r)=>{St(n,1),xi(n,e.key,i),xi(n,e.value,r)}),St(n,0);return}case"Union":{const i=cf(e),r=Gh(t),s=i.index_by_tag.get(r);if(s===void 0)throw new RangeError(`Unknown union variant: ${r}`);i.tag_bits>0&&kt(n,s,i.tag_bits);const a=e.variants[r];xi(n,a,Wh(t,a));return}case"String":{yx(n,t);return}case"Hex":{if(Bn(e.size),typeof t!="string"||t.length!==e.size*2||!Px.test(t))throw new TypeError(`Hex value must be ${e.size*2} hex chars`);for(let i=0;i<e.size;i++)kt(n,parseInt(t.slice(i*2,i*2+2),16),8);return}}}function bi(n,e){switch(e.$){case"UInt":return Bn(e.size),gs(n,e.size);case"Int":{if(Bn(e.size),e.size===0)return 0;const t=gs(n,e.size);if(typeof t=="bigint"){const r=1n<<BigInt(e.size-1);return t&r?t-(1n<<BigInt(e.size)):t}const i=2**(e.size-1);return t>=i?t-2**e.size:t}case"Nat":{let t=0,i=null;for(;Ji(n);)i!==null?i+=1n:t===Number.MAX_SAFE_INTEGER?i=BigInt(t)+1n:t++;return i??t}case"Tuple":{const t=new Array(e.fields.length);for(let i=0;i<e.fields.length;i++)t[i]=bi(n,e.fields[i]);return t}case"Vector":{const t=new Array(e.size);for(let i=0;i<e.size;i++)t[i]=bi(n,e.type);return t}case"Struct":{const t={},i=lf(e.fields);for(let r=0;r<i.length;r++){const s=i[r];t[s]=bi(n,e.fields[s])}return t}case"List":{const t=[];for(;Ji(n);)t.push(bi(n,e.type));return t}case"Map":{const t=new Map;for(;Ji(n);){const i=bi(n,e.key),r=bi(n,e.value);t.set(i,r)}return t}case"Union":{const t=cf(e);let i=0;t.tag_bits>0&&(i=gs(n,t.tag_bits));const r=typeof i=="bigint"?Number(i):i;if(r<0||r>=t.keys.length)throw new RangeError("Union tag index out of range");const s=t.keys[r],a=e.variants[s],o=bi(n,a);return a.$==="Struct"&&o&&typeof o=="object"?(o.$=s,o):{$:s,value:o}}case"String":return Ax(n);case"Hex":{Bn(e.size);let t="";for(let i=0;i<e.size;i++)t+=gs(n,8).toString(16).padStart(2,"0");return t}}}function Xh(n,e){const t=Sx(vi(n,e));return xi(t,n,e),t.buf}function $h(n,e){return bi(wx(e),n)}const qh="_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$",Cx=/^([_a-zA-Z0-9$]{0,8})[#.]([0-9a-fA-F]{4})$/,Px=/^[0-9a-fA-F]*$/;function Yh(n){const e=Cx.exec(n);if(!e)return null;const t=e[1].padStart(8,"_");let i=0n;for(let r=0;r<8;r++)i=i<<6n|BigInt(qh.indexOf(t[r]));return i<<16n|BigInt(parseInt(e[2],16))}function Ds(n){if(n<0n||n>0xffffffffffffffffn)throw new RangeError("nick code out of u64 range");let e="",t=n>>16n;for(let r=0;r<8;r++)e=qh[Number(t&63n)]+e,t>>=6n;const i=(n&0xffffn).toString(16).toUpperCase().padStart(4,"0");return e.replace(/^_+/,"")+"#"+i}function Ix(n){const e=Yh(n);return e===null?null:Ds(e)}function Lx(n){return n===null?{$:"none"}:{$:"some",tick:n.tick,hash:n.hash}}function Dx(n){return n.$==="none"?null:{tick:n.tick,hash:n.hash}}const cs=53,ls=64,Yu={$:"List",type:{$:"UInt",size:8}},ju={$:"Union",variants:{none:{$:"Struct",fields:{}},some:{$:"Struct",fields:{tick:{$:"UInt",size:48},hash:{$:"UInt",size:32}}}}},jh={$:"Union",variants:{get_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32}}},info_time:{$:"Struct",fields:{nonce:{$:"UInt",size:32},time:{$:"UInt",size:cs}}},post:{$:"Struct",fields:{room:{$:"UInt",size:ls},time:{$:"UInt",size:cs},name:{$:"String"},check:ju,payload:Yu}},info_post:{$:"Struct",fields:{room:{$:"UInt",size:ls},index:{$:"UInt",size:32},server_time:{$:"UInt",size:cs},client_time:{$:"UInt",size:cs},name:{$:"String"},check:ju,payload:Yu}},watch:{$:"Struct",fields:{room:{$:"UInt",size:ls},from:{$:"UInt",size:32}}},unwatch:{$:"Struct",fields:{room:{$:"UInt",size:ls}}},checkpoint:{$:"Struct",fields:{room:{$:"UInt",size:ls},latest_index:{$:"Int",size:32},server_time:{$:"UInt",size:cs}}}}};function Ux(n){const e=new Array(n.length);for(let t=0;t<n.length;t++)e[t]=n[t];return e}function Nx(n){const e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n[t]&255;return e}function Zu(n){const e=Yh(n);if(e===null)throw new RangeError(`Invalid room nick: ${JSON.stringify(n)}`);return e}function Fx(n){switch(n.$){case"get_time":case"info_time":return n;case"post":case"info_post":return{...n,room:Zu(n.room),payload:Ux(n.payload)};default:return{...n,room:Zu(n.room)}}}function Ox(n){switch(n.$){case"get_time":case"info_time":return n;case"post":case"info_post":return{...n,room:Ds(n.room),payload:Nx(n.payload)};default:return{...n,room:Ds(n.room)}}}function bo(n){return Xh(jh,Fx(n))}function Bx(n){return Ox($h(jh,n))}function pa(n,e){return Math.floor(n*e/1e3)}function kx(n,e){const t=n.server_time-e.tolerance;return n.client_time<=t?t:n.client_time}function ma(n,e){return pa(kx(n,e),e.tick_rate)}function zx(n){const e=JSON.stringify(n);let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function Zh(n,e,t){let i=t.on_tick(n);if(e){for(const r of e.remote)r.data!==void 0&&(i=t.on_post(r.data,i));for(const r of e.local)i=t.on_post(r.data,i)}return i}const Hx=64,sc=4,Vx=5e3;function Gx(n){return{base_state:n.initial,base_tick:null,initial_tick:null,frontier_ms:0,next_index:0,max_index:-1,posts:new Map,locals:new Map,checks:[],desync:null}}function oc(n,e,t){switch(e.$){case"post":return $x(n,e.post,t);case"local_post":return qx(n,e.post);case"checkpoint":return Yx(n,e,t)}}function Wx(n,e,t,i){if(n.base_tick===null||n.initial_tick===null||e<n.initial_tick)return t.initial;let r=n.base_tick,s=n.base_state;if(i&&i.tick>r&&i.tick<=e&&(r=i.tick,s=i.state),e<=r)return s;const a=Jh(n,r+1,e,!0,t);for(let o=r+1;o<=e;o++)s=Zh(s,a.get(o),t);return s}function Xx(n){return n.checks.length===0?null:n.checks[n.checks.length-1]}function $x(n,e,t){if(e.index<n.next_index||n.posts.has(e.index))return n;const i=new Map(n.posts);i.set(e.index,e);let r=n.locals;e.name!==void 0&&r.has(e.name)&&(r=new Map(r),r.delete(e.name));let s=n.next_index,a=n.frontier_ms;for(;i.has(s);){const u=i.get(s);a=Math.max(a,u.server_time-t.tolerance),s+=1}let o=n.desync;if(o===null&&e.check!==null){const u=n.checks.find(f=>f.tick===e.check.tick);u&&u.hash!==e.check.hash&&(o={tick:u.tick,ours:u.hash,theirs:e.check.hash})}let c=n.initial_tick,l=n.base_tick;return e.index===0&&c===null&&(c=ma(e,t),l=c-1),Kh({...n,posts:i,locals:r,next_index:s,max_index:Math.max(n.max_index,e.index),frontier_ms:a,initial_tick:c,base_tick:l,desync:o},t)}function qx(n,e){const t=new Map(n.locals);return t.set(e.name,e),{...n,locals:t}}function Yx(n,e,t){if(e.latest_index>=n.next_index)return n;const i=Math.max(n.frontier_ms,e.server_time-t.tolerance);return i===n.frontier_ms?n:Kh({...n,frontier_ms:i},t)}function Kh(n,e){if(n.base_tick===null||n.initial_tick===null)return ac(n);const t=pa(n.frontier_ms,e.tick_rate)-1;if(t<=n.base_tick)return ac(n);const i=Jh(n,n.base_tick+1,t,!1,e),r=e.check_stride??Hx,s=t-r*sc;let a=n.base_state,o=n.checks;for(let l=n.base_tick+1;l<=t;l++)a=Zh(a,i.get(l),e),l%r===0&&l>s&&(o=[...o,{tick:l,hash:zx(a)}],o.length>sc&&(o=o.slice(o.length-sc)));const c=new Map;for(const[l,u]of n.posts)Math.max(ma(u,e),n.initial_tick)>t&&c.set(l,u);return ac({...n,base_state:a,base_tick:t,posts:c,checks:o})}function ac(n){let e=null;for(const[i,r]of n.locals)r.client_time<n.frontier_ms-Vx&&(e??(e=[])).push(i);if(e===null)return n;const t=new Map(n.locals);for(const i of e)t.delete(i);return{...n,locals:t}}function Jh(n,e,t,i,r){const s=n.initial_tick,a=new Map,o=c=>{let l=a.get(c);return l||(l={remote:[],local:[]},a.set(c,l)),l};for(const c of n.posts.values()){const l=Math.max(ma(c,r),s);l>=e&&l<=t&&o(l).remote.push(c)}for(const c of a.values())c.remote.sort((l,u)=>l.index-u.index);if(i){const c=(n.base_tick??s-1)+1;for(const l of n.locals.values()){const u=Math.max(pa(l.client_time,r.tick_rate),c);u>=e&&u<=t&&o(u).local.push(l)}}return a}function jo(n){const e=new Uint8Array(n);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(e);else for(let i=0;i<n;i++)e[i]=Math.floor(Math.random()*256);return e}function Qh(){const n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",e=jo(8);let t="";for(let i=0;i<8;i++)t+=n[e[i]%64];return t}function jx(){const n=jo(8);let e=0n;for(let t=0;t<8;t++)e=e<<8n|BigInt(n[t]);return Ds(e)}function Zx(n){return ep(tf.getPublicKey(Qr(n.key),!1))}function ep(n){return"0x"+Di(Bh(n.subarray(1)).subarray(12))}function Kx(n){return Ds(BigInt("0x"+n.slice(-16)))}function tp(n){const e=new TextEncoder().encode(n),t=new TextEncoder().encode(`Ethereum Signed Message:
${e.length}`),i=new Uint8Array(t.length+e.length);return i.set(t,0),i.set(e,t.length),Bh(i)}function Jx(n,e){const t=Qr(n.key),i=tf.sign(tp(e),t,{format:"recovered",prehash:!1}),r=new Uint8Array(65);return r.set(i.subarray(1),0),r[64]=27+i[0],Di(r)}function Qx(n,e){try{const t=Qr(n);if(t.length!==65)return null;const i=t[64]>=27?t[64]-27:t[64];if(i!==0&&i!==1)return null;const r=new Uint8Array(65);r[0]=i,r.set(t.subarray(0,64),1);const s=tf.Signature.fromBytes(r,"recovered");return ep(s.recoverPublicKey(tp(e)).toBytes(!1))}catch{return null}}const Ku=16384;function np(n){return Di(ph(Qr(n)).subarray(0,16))}function Ju(n,e){const t=new Array(e+1);t[0]=n.toLowerCase();for(let i=1;i<=e;i++)t[i]=np(t[i-1]);return{list:t,next:e-1}}function eb(n){return n.list[n.list.length-1]}function tb(n){return n.next<0?null:[n.list[n.next],{list:n.list,next:n.next-1}]}function nb(n,e){return np(e)===n}const ib={$:"Union",variants:{Anon:{$:"Struct",fields:{}},Join:{$:"Struct",fields:{sign:{$:"Hex",size:65},head:{$:"Hex",size:16},time:{$:"UInt",size:53}}},Pass:{$:"Struct",fields:{link:{$:"Hex",size:16}}}}};function rb(n){return{$:"Struct",fields:{auth:ib,body:n}}}function ip(n,e,t){return`vibinet/join v1
room: ${n}
head: ${e}
time: ${t}`}function sb(){return{users:{}}}function ob(n,e,t){switch(t.$){case"Anon":return[e,null];case"Join":{const i=Qx(t.sign,ip(n,t.head,t.time));if(i===null)return[e,null];const r=e.users[i];return r!==void 0&&t.time<=r.time?[e,null]:[{users:{...e.users,[i]:{head:t.head,time:t.time}}},i]}case"Pass":{for(const i of Object.keys(e.users))if(nb(e.users[i].head,t.link)){const r={head:t.link,time:e.users[i].time};return[{users:{...e.users,[i]:r}},i]}return[e,null]}}}function ab(n,e){return{initial:{auth:sb(),game:e.initial},on_tick:t=>({auth:t.auth,game:e.on_tick(t.game)}),on_post:(t,i)=>{const[r,s]=ob(n,i.auth,t.auth),a={$user:s,$nick:s===null?null:Kx(s)},o={...t.body,...a};return{auth:r,game:e.on_post(o,i.game)}},tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride}}const cb="wss://net.studiovibi.com";function lb(n){let e=n;try{const i=new URL(n);i.protocol==="http:"?i.protocol="ws:":i.protocol==="https:"&&(i.protocol="wss:"),e=i.toString()}catch{e=n}if(typeof window<"u"&&window.location.protocol==="https:"&&e.startsWith("ws://")){const i=`wss://${e.slice(5)}`;return console.warn(`[VibiNet] Upgrading insecure WebSocket URL "${e}" to "${i}" because the page is HTTPS.`),i}return e}function cc(){return Math.floor(performance.now())}function fb(n){const e={clock_offset:1/0,lowest_ping:1/0,request_sent_at:0,request_nonce:0,last_ping:1/0,avg_ping:1/0},t=new Map,i=new Set,r=new Map;let s=!1;const a=[];let o=null,c=null,l=0,u=!1,f=null;const p=[],h=lb(n??cb);function _(){if(!isFinite(e.clock_offset))throw new Error("server_time() called before initial sync");return Math.floor(cc()+e.clock_offset)}function g(){o!==null&&(clearInterval(o),o=null)}function m(){c!==null&&(clearTimeout(c),c=null)}function d(){const z=Math.min(8e3,500*Math.pow(2,l)),V=Math.floor(Math.random()*250);return z+V}function x(){if(!(!f||f.readyState!==WebSocket.OPEN))for(;p.length>0;){if(!f||f.readyState!==WebSocket.OPEN)return;const y=p[0];try{f.send(y),p.shift()}catch{v();return}}}function E(){!f||f.readyState!==WebSocket.OPEN||(e.request_nonce=e.request_nonce+1>>>0,e.request_sent_at=cc(),f.send(bo({$:"get_time",nonce:e.request_nonce})))}function M(y){return bo({$:"watch",room:y,from:r.get(y)??0})}function P(y){if(!f||f.readyState!==WebSocket.OPEN)return!1;try{return f.send(y),!0}catch{return!1}}function C(y){P(y)||v()}function A(y){p.push(y),v()}function w(y,L,z){const V=t.get(y);if(V){if(V.packer!==L)throw new Error(`Packed schema already registered for room: ${y}`);z&&(V.handler=z);return}t.set(y,{handler:z,packer:L})}function b(){if(u||c!==null)return;const y=d();c=setTimeout(()=>{c=null,l+=1,v()},y)}function v(){if(u||f&&(f.readyState===WebSocket.OPEN||f.readyState===WebSocket.CONNECTING))return;m();const y=new WebSocket(h);f=y,y.binaryType="arraybuffer",y.addEventListener("open",()=>{if(f===y){l=0,console.log("[WS] Connected"),e.lowest_ping=1/0,E(),g();for(const L of i.values())y.send(M(L));x(),o=setInterval(E,2e3)}}),y.addEventListener("message",L=>{const z=L.data instanceof ArrayBuffer?new Uint8Array(L.data):new Uint8Array(L.data),V=Bx(z);switch(V.$){case"info_time":{if(V.nonce!==e.request_nonce)break;const D=cc(),I=D-e.request_sent_at;if(e.last_ping=I,e.avg_ping=isFinite(e.avg_ping)?.8*e.avg_ping+.2*I:I,I<e.lowest_ping){const Q=Math.floor((e.request_sent_at+D)/2);e.clock_offset=V.time-Q,e.lowest_ping=I}if(!s){s=!0;for(const Q of a)Q();a.length=0}break}case"info_post":{const D=r.get(V.room)??0;V.index>=D&&r.set(V.room,V.index+1);const I=t.get(V.room);if(I&&I.handler){let Q;try{Q=$h(I.packer,V.payload)}catch{console.warn(`[VIBI] Undecodable payload in ${V.room} at index ${V.index}; skipped.`)}I.handler({$:"post",post:{index:V.index,server_time:V.server_time,client_time:V.client_time,name:V.name,check:Dx(V.check),data:Q}})}break}case"checkpoint":{const D=t.get(V.room);D&&D.handler&&D.handler({$:"checkpoint",latest_index:V.latest_index,server_time:V.server_time});break}}}),y.addEventListener("close",L=>{f===y&&(g(),f=null,!u&&(console.warn(`[WS] Disconnected (code=${L.code}); reconnecting...`),b()))}),y.addEventListener("error",()=>{})}return v(),{on_sync:y=>{if(s){y();return}a.push(y)},watch:(y,L,z)=>{w(y,L,z),i.add(y),C(M(y))},post:(y,L,z,V)=>{const D=Qh(),I=bo({$:"post",room:y,time:_(),name:D,check:Lx(V??null),payload:Xh(z,L)});return p.length>0&&x(),P(I)||A(I),D},server_time:_,ping:()=>e.avg_ping,close:()=>{if(u=!0,m(),g(),f&&f.readyState===WebSocket.OPEN)for(const y of i.values())try{f.send(bo({$:"unwatch",room:y}))}catch{break}f&&f.close(),f=null},debug_dump:()=>({ws_url:h,ws_ready_state:f?f.readyState:WebSocket.CLOSED,is_synced:s,reconnect_attempt:l,reconnect_scheduled:c!==null,pending_post_count:p.length,watched_rooms:Array.from(i.values()),room_cursors:Object.fromEntries(r.entries()),room_watchers:Array.from(t.keys()),sync_listener_count:a.length,time_sync:{...e}})}}const ub=4,oa=class oa{constructor(e){Z(this,"room");Z(this,"packer");Z(this,"tick_rate");Z(this,"tolerance");Z(this,"smooth");Z(this,"cfg");Z(this,"engine");Z(this,"client_api");Z(this,"user");Z(this,"memos");Z(this,"unwrap");Z(this,"auth_on");Z(this,"chain");Z(this,"join_ms");Z(this,"on_desync_cb");Z(this,"desync_fired");const t=Ix(e.room);if(t===null)throw new Error(`Invalid room nick: ${JSON.stringify(e.room)}`);this.room=t,this.tick_rate=e.tick_rate,this.tolerance=e.tolerance,this.smooth=e.smooth??((r,s)=>r);const i={initial:e.initial,on_tick:e.on_tick,on_post:e.on_post,tick_rate:e.tick_rate,tolerance:e.tolerance,check_stride:e.check_stride};if(this.auth_on=e.auth??!1,this.user=e.user??null,this.chain=null,this.join_ms=0,this.user!==null&&!this.auth_on)throw new Error("`user` requires `auth: true`");this.auth_on?(this.cfg=ab(t,i),this.packer=rb(e.packer),this.unwrap=r=>r.game,this.user!==null&&(this.chain=Ju(Di(jo(16)),Ku))):(this.cfg=i,this.packer=e.packer,this.unwrap=r=>r),this.engine=Gx(this.cfg),this.client_api=e.client??fb(e.server),this.memos=[],this.on_desync_cb=e.on_desync??null,this.desync_fired=!1,this.client_api.on_sync(()=>{this.client_api.watch(this.room,this.packer,r=>{this.on_event(r)})})}post(e){const t=this.auth_on?{auth:this.auth_next(),body:e}:e,i=Xx(this.engine),r=this.client_api.post(this.room,t,this.packer,i),s=this.server_time();this.engine=oc(this.engine,{$:"local_post",post:{name:r,client_time:s,data:t}},this.cfg),this.invalidate(this.time_to_tick(s))}compute_render_state(){const e=this.server_tick(),t=1e3/this.tick_rate,i=Math.ceil(this.tolerance/t),r=this.client_api.ping(),s=isFinite(r)?Math.ceil(r/2/t):0,a=Math.max(i,s+1),o=this.finalized_tick()??0,c=Math.max(o,e-a,0),l=this.compute_state_at(c),u=this.compute_state_at(e);return this.smooth(l,u)}compute_current_state(){return this.compute_state_at(this.server_tick())}compute_state_at(e){let t;for(const r of this.memos)r.tick<=e&&(!t||r.tick>t.tick)&&(t=r);const i=Wx(this.engine,e,this.cfg,t);return this.remember(e,i),this.unwrap(i)}time_to_tick(e){return pa(e,this.tick_rate)}server_time(){return this.client_api.server_time()}server_tick(){return this.time_to_tick(this.server_time())}finalized_tick(){return this.engine.base_tick}initial_tick(){return this.engine.initial_tick}post_count(){return this.engine.max_index+1}ping(){return this.client_api.ping()}desync(){return this.engine.desync}on_sync(e){this.client_api.on_sync(e)}close(){this.client_api.close()}debug_dump(){var t,i;let e=null;try{e=this.server_time()}catch{e=null}return{room:this.room,tick_rate:this.tick_rate,tolerance:this.tolerance,auth:this.auth_on?{user:this.user===null?null:Zx(this.user),joined:this.join_ms>0,links_left:this.chain===null?0:this.chain.next+1}:null,server_time:e,server_tick:e===null?null:this.time_to_tick(e),ping:this.ping(),engine:{base_tick:this.engine.base_tick,initial_tick:this.engine.initial_tick,frontier_ms:this.engine.frontier_ms,next_index:this.engine.next_index,max_index:this.engine.max_index,pending_posts:this.engine.posts.size,pending_locals:this.engine.locals.size,checks:this.engine.checks,desync:this.engine.desync},memo_ticks:this.memos.map(r=>r.tick),client_debug:((i=(t=this.client_api).debug_dump)==null?void 0:i.call(t))??null}}static name_gen(){return Qh()}static nick_gen(){return jx()}on_event(e){if(e.$==="post"){let t=ma(e.post,this.cfg);const i=e.post.name;if(i!==void 0){const r=this.engine.locals.get(i);r&&(t=Math.min(t,this.time_to_tick(r.client_time)))}this.engine=oc(this.engine,e,this.cfg),this.invalidate(t),this.report_desync()}else this.engine=oc(this.engine,e,this.cfg)}invalidate(e){this.memos=this.memos.filter(t=>t.tick<e)}auth_next(){if(this.user===null)return{$:"Anon"};if(this.chain!==null&&this.join_ms>0){const i=tb(this.chain);if(i!==null)return this.chain=i[1],{$:"Pass",link:i[0]};this.chain=null}this.chain===null&&(this.chain=Ju(Di(jo(16)),Ku));const e=Math.max(this.server_time(),this.join_ms+1);this.join_ms=e;const t=eb(this.chain);return{$:"Join",sign:Jx(this.user,ip(this.room,t,e)),head:t,time:e}}remember(e,t){this.memos=this.memos.filter(i=>i.tick!==e),this.memos.push({tick:e,state:t}),this.memos.length>ub&&this.memos.shift()}report_desync(){if(this.desync_fired||this.engine.desync===null)return;this.desync_fired=!0;const e=this.engine.desync;console.error(`[VIBI] DESYNC at tick ${e.tick}: local hash ${e.ours} != remote hash ${e.theirs}`),this.on_desync_cb&&this.on_desync_cb(e)}};Z(oa,"game",oa);let vl=oa;const Fo=8,db=Math.PI*2/Fo,hb=["N","NW","W","SW","S","SE","E","NE"];class pb{constructor(e){Z(this,"camera");Z(this,"step",0);Z(this,"yaw",0);Z(this,"distance",27);Z(this,"targetDistance",27);Z(this,"pitch",Nf.degToRad(48));Z(this,"focus",new X);this.camera=new gn(26,e,.5,500)}rotate(e){this.step+=e}zoom(e){this.targetDistance=Nf.clamp(this.targetDistance*e,12,60)}get facingName(){return hb[(this.step%Fo+Fo)%Fo]}basis(){const e=Math.sin(this.yaw),t=Math.cos(this.yaw);return{fx:-e,fz:-t,rx:t,rz:-e}}update(e,t){const i=1-Math.exp(-e*10);this.yaw+=(this.step*db-this.yaw)*i,this.distance+=(this.targetDistance-this.distance)*i,this.focus.lerp(t,1-Math.exp(-e*8));const r=this.distance*Math.cos(this.pitch);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*r,this.focus.y+this.distance*Math.sin(this.pitch),this.focus.z+Math.cos(this.yaw)*r),this.camera.lookAt(this.focus.x,this.focus.y+.8,this.focus.z)}}const At={ink:"#1e150e",woodDark:"#3a271a",wood:"#6b4a2e",woodLight:"#8a6340",parchment:"#b89a68",parchmentDark:"#9c7f52",red:"#a3283b",bone:"#d9c39a"};let Qu=!1;function mb(){if(Qu)return;Qu=!0;const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("width","0"),n.setAttribute("height","0"),n.style.position="absolute",n.innerHTML=`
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
    <stop offset="0" stop-color="${At.woodLight}"/>
    <stop offset=".6" stop-color="${At.wood}"/>
    <stop offset="1" stop-color="${At.woodDark}"/>
  </radialGradient>
  <radialGradient id="ui-parchment" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="${At.parchment}"/>
    <stop offset="1" stop-color="${At.parchmentDark}"/>
  </radialGradient>
</defs>`,document.body.prepend(n)}const ed=[["N",0],["E",90],["S",180],["W",270]],td=42;class _b{constructor(e){Z(this,"rose");Z(this,"letters",[]);Z(this,"lastDeg",NaN);mb();const t=[45,135,225,315].map(i=>`<polygon transform="rotate(${i})" points="0,-24 4,0 0,3 -4,0" fill="${At.parchmentDark}" stroke="${At.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");e.classList.add("ui-dial"),e.setAttribute("role","img"),e.setAttribute("aria-label","Compass"),e.innerHTML=`
<svg class="layer base" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="47" fill="url(#ui-wood)" stroke="${At.ink}" stroke-width="3.5"/>
  <circle r="37" fill="url(#ui-parchment)" stroke="${At.ink}" stroke-width="2.5"/>
  <circle r="31" fill="none" stroke="${At.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
</g></svg>
<div class="layer rot rose"><svg viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  ${t}
  <polygon points="0,-33 7,0 0,5 -7,0" fill="${At.red}" stroke="${At.ink}" stroke-width="2" stroke-linejoin="round"/>
  <polygon points="0,33 7,0 0,-5 -7,0" fill="${At.bone}" stroke="${At.ink}" stroke-width="2" stroke-linejoin="round"/>
</g></svg></div>
<svg class="layer" viewBox="-50 -50 100 100"><g filter="url(#ui-paint)">
  <circle r="4" fill="${At.woodLight}" stroke="${At.ink}" stroke-width="2"/>
</g></svg>
${ed.map(([i])=>`<span class="compass-letter${i==="N"?" north":""}">${i}</span>`).join("")}`,this.rose=e.querySelector(".rose"),this.letters=[...e.querySelectorAll(".compass-letter")]}update(e){const t=e*180/Math.PI;Math.abs(t-this.lastDeg)<.05||(this.lastDeg=t,this.rose.style.transform=`rotate(${t.toFixed(2)}deg)`,ed.forEach(([,i],r)=>{const s=(i+t)*Math.PI/180,a=Math.sin(s)*td,o=-Math.cos(s)*td;this.letters[r].style.transform=`translate(-50%, -50%) translate(${a.toFixed(2)}cqw, ${o.toFixed(2)}cqw)`}))}}const Mo=480,nd=[{name:"Day",from:0,to:.5,color:"#d9a940"},{name:"Dusk",from:.5,to:.7,color:"#b0532f"},{name:"Night",from:.7,to:1,color:"#33456b"}],vs=8,xl=[.28,.37,.76],gb=[.07,.085,.16],lc=[[0,[.86,.74,.78]],[.06,[1,1,1]],[.46,[1,1,1]],[.53,[1,.8,.6]],[.64,[.86,.6,.55]],[.72,xl],[.94,xl],[1,[.86,.74,.78]]],vb=[[0,.25],[.06,0],[.6,0],[.72,.6],[.94,.6],[1,.25]],xb=[[0,.2],[.06,0],[.48,0],[.62,.25],[.72,.6],[.94,.6],[1,.2]];function fc(n,e){for(let t=1;t<n.length;t++){const[i,r]=n[t];if(e<=i){const[s,a]=n[t-1],o=(e-s)/(i-s||1),c=o*o*(3-2*o);return typeof a=="number"?a+(r-a)*c:a.map((l,u)=>l+(r[u]-l)*c)}}return n[n.length-1][1]}class bb{constructor(e=.08){Z(this,"time");Z(this,"moonOverride",null);this.time=e*Mo}get moon(){return this.moonOverride!==null?this.moonOverride:(Math.floor(this.time/Mo-(this.fraction<.1?1:0))%vs+vs)%vs}get moonLight(){return(1+Math.cos(this.moon/vs*Math.PI*2))/2}get day(){return Math.floor(this.time/Mo)+1}get fraction(){return this.time/Mo%1}get phase(){const e=this.fraction;return nd.find(t=>e>=t.from&&e<t.to)??nd[0]}update(e){this.time+=e}apply(e,t,i,r){const s=this.fraction,a=this.moonLight,o=gb.map((h,_)=>h+(xl[_]-h)*a);lc[5][1]=lc[6][1]=o;const[c,l,u]=fc(lc,s);e.setRGB(c,l,u),t.value=fc(vb,s),i.setRGB(.1*c,.08*l,.06*u+.02);const f=fc(xb,s),p=Math.min(1,Math.max(0,(f-.25)/.35));r.value=Math.min(1,f+.3*(1-a)*p)}}`${Array.from({length:8},(n,e)=>`<path transform="rotate(${e*45})" d="M-3 -10 L0 -16 L3 -10 Z" fill="#e8b23a" stroke="${At.ink}" stroke-width="1.5" stroke-linejoin="round"/>`).join("")}${At.ink}`;function Mb(n,e){const t=(n/vs+.5)%1,i=Math.cos(t*Math.PI*2),r=-1,s=[];for(let a=0;a<=24;a++){const o=-Math.PI/2+a/24*Math.PI;s.push(`${(r*e*Math.cos(o)).toFixed(2)} ${(e*Math.sin(o)).toFixed(2)}`)}for(let a=24;a>=0;a--){const o=-Math.PI/2+a/24*Math.PI;s.push(`${(r*i*e*Math.cos(o)).toFixed(2)} ${(e*Math.sin(o)).toFixed(2)}`)}return`M${s.join(" L")} Z`}`${Mb(0,11)}${At.ink}`;class Sb{constructor(e){Z(this,"down",new Set);Z(this,"pressed",new Set);Z(this,"wheel",0);Z(this,"mouseX",-1);Z(this,"mouseY",-1);Z(this,"pageX",-1);Z(this,"pageY",-1);Z(this,"clicked",!1);Z(this,"rightClicked",!1);addEventListener("keydown",t=>{this.down.has(t.code)||this.pressed.add(t.code),this.down.add(t.code)}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>this.down.clear()),e.addEventListener("wheel",t=>{this.wheel+=Math.sign(t.deltaY),t.preventDefault()},{passive:!1}),addEventListener("mousemove",t=>{this.pageX=t.clientX,this.pageY=t.clientY}),e.addEventListener("mousemove",t=>{this.mouseX=t.clientX,this.mouseY=t.clientY}),e.addEventListener("mouseleave",()=>this.mouseX=this.mouseY=-1),e.addEventListener("mousedown",t=>{t.button===0&&(this.clicked=!0),t.button===2&&(this.rightClicked=!0)}),e.addEventListener("contextmenu",t=>t.preventDefault())}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.wheel=0,this.clicked=!1,this.rightClicked=!1}}function ff(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ti(n,e,t){let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const id=n=>n*n*(3-2*n);function yb(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=id(n-i),a=id(e-r),o=ti(i,r,t),c=ti(i+1,r,t),l=ti(i,r+1,t),u=ti(i+1,r+1,t);return o+(c-o)*s+(l-o)*a+(o-c-l+u)*s*a}function uc(n,e,t,i=4){let r=0,s=1,a=0,o=1;for(let c=0;c<i;c++)r+=yb(n*o,e*o,t+c*101)*s,a+=s,s*=.5,o*=2;return r/a}function Sr(n,e,t,i,r,s,a=0){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,a,0,Math.PI*2),n.fill()}function Nr(n,e,t,i,r,s,a,o){n.save(),n.translate(e,t),n.rotate(s),n.fillStyle=a,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(r,-i*.5,0,-i),n.quadraticCurveTo(-r,-i*.5,0,0),n.fill(),o&&(n.strokeStyle=o,n.lineWidth=1,n.beginPath(),n.moveTo(0,-i*.1),n.lineTo(0,-i*.8),n.stroke()),n.restore()}function dc(n,e,t,i,r,s,a,o){const c=(e+i)/2+s,l=(t+r)/2;n.strokeStyle=o,n.lineWidth=a,n.lineCap="round",n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(c,l,i,r),n.stroke()}function rd(n,e,t,i,r,s){const a=(n+t)/2+r,o=(e+i)/2,c=1-s;return[c*c*n+2*c*s*a+s*s*t,c*c*e+2*c*s*o+s*s*i]}function sd(n,e,t,i=!1){const r=ff(11),s=e/2,a=t-4;for(let c=0;c<14;c++){const l=-1.2+c/13*2.4;Nr(n,s+l*12,a,28+r()*12,6,l*.6,c%2?"#7a7a3a":"#8c8a45")}const o=7;for(let c=0;c<2;c++)for(let l=0;l<o;l++){if(l%2!==c)continue;const u=l/(o-1),f=-.75+u*1.5+(r()-.5)*.15,p=(82+r()*22-Math.abs(f)*12)*(i?.32:1),h=s+(u-.5)*14,_=a-6,g=s+Math.sin(f)*p,m=a-Math.cos(f)*p,d=(r()-.5)*18,x=c===0?"#6b4a2e":"#8a6238";if(dc(n,h,_,g,m,d,c===0?7:6.5,x),i){n.fillStyle="#c9a26a",n.beginPath(),n.ellipse(g,m,3.2,2.2,f,0,Math.PI*2),n.fill(),r(),r(),r(),r();continue}const[E,M]=rd(h,_,g,m,d,.55+r()*.15),P=f+(r()<.5?-.6:.6),C=16+r()*12;dc(n,E,M,E+Math.sin(P)*C,M-Math.cos(P)*C,0,4.5,x),dc(n,...rd(h,_,g,m,d,.82),g,m,0,4,"#b48a58"),r()<.6&&Nr(n,g,m+5,15,6,f+.6,"#7d8a3e","#5d6a2c")}for(let c=0;c<9;c++){const l=-1+c/8*2;Nr(n,s+l*10,a+2,20+r()*8,5.5,l*.7,c%2?"#9a9850":"#86843f")}}function od(n,e,t,i=!1){const r=ff(5),s=e/2,a=t-4,o=t*.95,c=e*.4,l=[["#284a22","#1f3b1b",1],["#3a6a2c","#2e5824",.82],["#4f8a38","#40762f",.6]];for(const[f,p,h]of l)for(let _=0;_<16;_++){const g=r()*Math.PI,m=.55+r()*.45,d=s-Math.cos(g)*c*m*h-(h<.7?8:0),x=a-16-Math.sin(g)*o*.6*m*h-(h<.7?14:0);Sr(n,d,x,20*h+7,17*h+6,f);for(let E=0;E<3;E++)Nr(n,d+(r()-.5)*18,x+(r()-.5)*10,14,6,(r()-.5)*2.4,f,p)}for(let f=0;f<13;f++){const p=.15+f/12*(Math.PI-.3),h=s-Math.cos(p)*c*.95,_=a-16-Math.sin(p)*o*.58;Nr(n,h,_,20,8,-Math.cos(p)*1.2+(r()-.5)*.5,f%3?"#3a6a2c":"#4f8a38","#24461f")}for(let f=0;f<7;f++)Nr(n,s-26+r()*30,a-o*.42-r()*22,15,6,(r()-.5)*1.5,"#7fb056");if(i){for(const[f,p]of[[-30,-40],[18,-66],[4,-30]])Sr(n,s+f,a+p,3.6,3.6,"#6d8a3a"),Sr(n,s+f-.8,a+p-.8,2.4,2.4,"#94b052");return}const u=[[-34,-36],[-10,-58],[22,-40],[34,-70],[-28,-82],[2,-26],[8,-92]];for(const[f,p]of u)for(const[h,_]of[[0,0],[7,3],[2,8]]){const g=s+f+h,m=a+p+_;Sr(n,g,m,5.5,5.5,"#8e1f35"),Sr(n,g-.8,m-.8,4.2,4.2,"#c23552"),Sr(n,g-2,m-2.2,1.5,1.3,"#f3a0ae")}}const _a=[{item:"garland",name:"Garland",verb:"Hang"},{item:"ornament",name:"Ornaments",verb:"Hang"},{item:"string_lights",name:"String lights",verb:"Hang"},{item:"star",name:"Star",verb:"Top with"}],ad="christmas_tree",hc=n=>n?`${ad}_${n}`:ad,pc=n=>n?`pine_xmas_${n}`:"pine",rp=Array.from({length:1<<_a.length},(n,e)=>e),Zo=4,Ko=8,Eb=["plain","dots","stripes"],sp={red:["#c3333b","#f2d04a"],green:["#2e8a46","#e8433d"],blue:["#2f6fd0","#f4f0e6"],gold:["#e0b020","#c3333b"],purple:["#8a3ad0","#f2d04a"],pink:["#e86fa8","#f4f0e6"],white:["#f2efe6","#c3333b"],black:["#2e2c34","#e0b020"]},ga=Object.keys(sp),cd=(n,e)=>`wrap_${n}_${e}`,ld=(n,e)=>`gift_${n}_${e}`,uf=["plain","cross","slime","star"],wb=ga,Tb=n=>sp[n],Fr=(n,e)=>`banner_${n}_${e}`,et=40,en=[{id:"twig",name:"Twig",icon:"item_twig",stack:et},{id:"berries",name:"Berries",icon:"item_berries",stack:et},{id:"stone",name:"Stone",icon:"item_stone",stack:et},{id:"cut_grass",name:"Cut grass",icon:"item_cut_grass",stack:et},{id:"reed",name:"Reed",icon:"item_reed",stack:et},{id:"sharp_stone",name:"Knapped stone",icon:"item_sharp_stone",stack:et},{id:"hammer",name:"Hammer",icon:"item_hammer",stack:1},{id:"stone_axe",name:"Stone axe",icon:"item_stone_axe",stack:1,tier:1},{id:"log",name:"Log",icon:"item_log",stack:et},{id:"sapling",name:"Sapling",icon:"item_sapling",stack:et},{id:"shovel",name:"Shovel",icon:"item_shovel",stack:1},{id:"hoe",name:"Hoe",icon:"item_hoe",stack:1},{id:"wheat_seeds",name:"Wheat seeds",icon:"item_wheat_seeds",stack:et},{id:"wheat",name:"Wheat",icon:"item_wheat",stack:et},{id:"bucket",name:"Bucket",icon:"item_bucket",stack:1},{id:"water_bucket",name:"Bucket of water",icon:"item_water_bucket",stack:1},{id:"grass_tuft",name:"Grass tuft",icon:"item_grass_tuft",stack:et},{id:"flower_tuft",name:"Flower tuft",icon:"item_flower_tuft",stack:et},{id:"pinecone",name:"Pinecone",icon:"item_pinecone",stack:et},{id:"stone_pickaxe",name:"Stone pickaxe",icon:"item_stone_pickaxe",stack:1,tier:1},{id:"torch",name:"Torch",icon:"item_torch",stack:1,light:4.5},{id:"sturdy_axe",name:"Sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.8},{id:"sturdy_axe_1",name:"Keen sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.75},{id:"sturdy_axe_2",name:"Superb sturdy axe",icon:"item_sturdy_axe",stack:1,acts:"stone_axe",speed:.7},{id:"sturdy_axe_m",name:"Masterwork axe",icon:"item_sturdy_axe_m",stack:1,acts:"stone_axe",speed:.65,master:!0},{id:"sturdy_pickaxe",name:"Sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.8},{id:"sturdy_pickaxe_1",name:"Keen sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.75},{id:"sturdy_pickaxe_2",name:"Superb sturdy pickaxe",icon:"item_sturdy_pickaxe",stack:1,acts:"stone_pickaxe",speed:.7},{id:"sturdy_pickaxe_m",name:"Masterwork pickaxe",icon:"item_sturdy_pickaxe_m",stack:1,acts:"stone_pickaxe",speed:.65,master:!0},{id:"rope",name:"Rope",icon:"item_rope",stack:et},{id:"plank",name:"Plank",icon:"item_plank",stack:et},{id:"copper_ore",name:"Copper ore",icon:"item_copper_ore",stack:et},{id:"copper_bar",name:"Copper bar",icon:"item_copper_bar",stack:et},{id:"iron_ore",name:"Iron ore",icon:"item_iron_ore",stack:et},{id:"iron_bar",name:"Iron bar",icon:"item_iron_bar",stack:et},{id:"cloth",name:"Cloth",icon:"item_cloth",stack:et},{id:"leather",name:"Leather",icon:"item_leather",stack:et},{id:"stone_brick",name:"Stone brick",icon:"item_stone_brick",stack:et},{id:"gold_ore",name:"Gold ore",icon:"item_gold_ore",stack:et},{id:"leather_bag",name:"Leather bag",icon:"item_leather_bag",iconFull:"item_leather_bag_full",stack:1,bag:8},{id:"fiber_bag",name:"Fiber bag",icon:"item_fiber_bag",iconFull:"item_fiber_bag_full",stack:1,bag:2}];for(const[n,e,t,i]of[["copper","copper",2,.6],["iron","iron",3,.45]])for(const[r,s,a]of[["axe","axe","stone_axe"],["pickaxe","pickaxe","stone_pickaxe"]]){const c=[`${e[0].toUpperCase()+e.slice(1)} ${s}`,`Keen ${e} ${s}`,`Superb ${e} ${s}`,`Masterwork ${e} ${s}`];["","_1","_2","_m"].forEach((l,u)=>en.push({id:`${n}_${r}${l}`,name:c[u],icon:u===3?`item_${n}_${r}_m`:`item_${n}_${r}`,stack:1,acts:a,tier:t,speed:i-.05*u,master:u===3||void 0}))}for(const[n,e]of[["workbench","Workbench"],["workbench_2","Workbench II"],["tool_maker","Tool maker"],["furnace","Furnace"],["chest","Chest"],["campfire","Campfire"],["fence","Wooden fence"],["fence_gate","Gate"],["stone_wall","Stone wall"],["lantern","Lantern"],["flower_bed","Flower bed"],["bench","Bench"],["pressure_plate","Pressure plate"],["palisade","Palisade"],["battlement_wall","Battlement wall"],["timber_wall","Timber wall"],["window","Window"],["tower","Tower"],["table","Table"],["stool","Stool"],["bookshelf","Bookshelf"],["crate","Crate"],["barrel","Barrel"],["straw_bed","Straw bed"],["canopy_bed","Canopy bed"],["fireplace","Fireplace"],["candelabra","Candelabra"],["wall_torch","Wall torch"],["anvil","Anvil"],["loom","Loom"],["tannery","Tannery"],["mason_table","Mason's table"],["armor_stand","Slime armour"],["well","Well"],["scarecrow","Scarecrow"],["market_stall","Market stall"],["statue","Statue"],["fountain","Fountain"]])en.push({id:n,name:e,icon:n,stack:et,places:n});en.push({id:"wheelbarrow",name:"Wheelbarrow",icon:"wheelbarrow",stack:1,places:"wheelbarrow"});for(const n of uf)for(const e of ga)en.push({id:Fr(n,e),name:"Banner",icon:Fr(n,e),stack:et,places:Fr(n,e)});en.push({id:"wood_floor",name:"Wooden floor",icon:"item_wood_floor",stack:et,floor:1});en.push({id:"cobble_path",name:"Cobblestone path",icon:"item_cobble_path",stack:et,floor:2});en.push({id:"thatch_roof",name:"Thatch roof",icon:"item_thatch_roof",stack:et,roof:1});en.push({id:"tile_roof",name:"Tiled roof",icon:"item_tile_roof",stack:et,roof:2});for(const[n,e]of[["festive_table","Festive table"],["christmas_tree","Christmas tree"],["present","Present"],["candy_cane","Candy cane"]])en.push({id:n,name:e,icon:n==="christmas_tree"?"christmas_tree":n,stack:et,places:n});for(const n of _a)en.push({id:n.item,name:n.name,icon:"item_"+n.item,stack:et});en.push({id:"gift_box",name:"Gift box",icon:"gift_box",stack:et,places:"gift_box"});for(const n of Eb)for(const e of ga)en.push({id:cd(n,e),name:"Wrapping paper",icon:"item_"+cd(n,e),stack:et}),en.push({id:ld(n,e),name:"Present",icon:ld(n,e),stack:1});const op=Object.fromEntries(en.map(n=>[n.id,n])),Ln=[{id:"campfire_big",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,lightCore:3.5,flame:1.45,burns:!0,fire:"campfire"},{id:"campfire",name:"Campfire",sprite:"campfire",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:8,flame:1,burns:!0,fire:"campfire"},{id:"campfire_low",name:"Campfire",sprite:"campfire_low",width:2.1,radius:.55,shadow:.7,spacing:1.6,light:5,flame:.55,burns:!0,fire:"campfire"},{id:"campfire_out",name:"Burnt-out campfire",sprite:"campfire_out",width:2.1,radius:.55,shadow:.7,spacing:1.6,fire:"campfire"},{id:"tree",name:"Tree",sprite:"tree",width:2.6,radius:.35,shadow:1,spacing:1.8},{id:"pine",name:"Pine",sprite:"pine",width:2.2,radius:.3,shadow:.9,spacing:1.7},{id:"boulder",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"stones",name:"Stones",sprite:"stones",width:.8,radius:0,shadow:.35},{id:"twig_bush",name:"Twig bush",sprite:"twig_bush",width:1.5,radius:.25,shadow:.5,spacing:1.3},{id:"berry_bush",name:"Berry bush",sprite:"berry_bush",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"twig_bush_empty",name:"Picked twig bush",sprite:"twig_bush_empty",width:1.5,radius:.25,shadow:.45,spacing:1.3},{id:"berry_bush_empty",name:"Picked berry bush",sprite:"berry_bush_empty",width:1.5,radius:.3,shadow:.55,spacing:1.3},{id:"stones_bare",name:"Pebbles",sprite:"stones_bare",width:.6,radius:0,shadow:.15},{id:"grass",name:"Grass",sprite:"grass",width:.9,radius:0,shadow:.3,cover:!0},{id:"grass_cut",name:"Cut grass",sprite:"grass_cut",width:.9,radius:0,shadow:.15,cover:!0},{id:"flowers",name:"Flowers",sprite:"flowers",width:.7,radius:0,shadow:0,cover:!0},{id:"reeds",name:"Reeds",sprite:"reeds",width:.9,radius:0,shadow:.25},{id:"reeds_cut",name:"Cut reeds",sprite:"reeds_cut",width:.9,radius:0,shadow:.15},{id:"tree_young",name:"Young tree",sprite:"tree",width:1.5,radius:.2,shadow:.55,spacing:1.8},{id:"pine_young",name:"Young pine",sprite:"pine",width:1.3,radius:.18,shadow:.5,spacing:1.7},{id:"sapling_planted",name:"Sapling",sprite:"sapling_planted",width:.7,radius:0,shadow:.2,spacing:1.8},{id:"pinecone_planted",name:"Pine sprout",sprite:"pinecone_planted",width:.6,radius:0,shadow:.2,spacing:1.7},{id:"log_fallen",name:"Fallen tree",sprite:"log_fallen",width:2.4,radius:.4,shadow:.9,spacing:1.8},{id:"stump",name:"Stump",sprite:"stump",width:.9,radius:.3,shadow:.45,spacing:1.3},{id:"workbench",name:"Workbench",sprite:"workbench",width:1.7,radius:.5,shadow:.8,spacing:1.5,station:!0},{id:"workbench_2",name:"Workbench II",sprite:"workbench_2",width:1.9,radius:.55,shadow:.9,spacing:1.6,station:!0},{id:"tool_maker",name:"Tool maker",sprite:"tool_maker",width:1.8,radius:.55,shadow:.85,spacing:1.6,station:!0},{id:"chest",name:"Chest",sprite:"chest",width:1.3,radius:.45,shadow:.6,spacing:1.2,chest:15},{id:"crag",name:"Crag",sprite:"crag",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_empty",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"crag_falling",name:"Crag",sprite:"crag_empty",width:2.6,radius:.85,shadow:1.2,spacing:2.6},{id:"boulder_chipped",name:"Chipped boulder",sprite:"boulder",width:1.05,radius:.4,shadow:.55,spacing:1.8},{id:"vein_copper_mined",name:"Mined copper vein",sprite:"vein_copper_mined",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron_mined",name:"Mined iron vein",sprite:"vein_iron_mined",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"furnace",name:"Furnace",sprite:"furnace",width:1.7,radius:.55,shadow:.8,spacing:1.6,station:!0,light:4},{id:"vein_copper",name:"Copper vein",sprite:"vein_copper",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"vein_iron",name:"Iron vein",sprite:"vein_iron",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"mine_entrance",name:"Cave",sprite:"mine_entrance",width:3.8,radius:1.25,shadow:1.6,spacing:3.2,portal:"enter"},{id:"mine_exit",name:"Way out",sprite:"mine_exit",width:1.1,radius:.3,shadow:.3,portal:"out"},{id:"mine_up",name:"Ladder",sprite:"mine_up",width:.8,radius:.25,shadow:.3,portal:"up"},{id:"mine_hole",name:"Hole",sprite:"mine_hole",width:1.5,radius:.35,shadow:0,portal:"down"},{id:"boulder_hole",name:"Boulder",sprite:"boulder",width:1.6,radius:.6,shadow:.8,spacing:1.8},{id:"mine_wall",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_mined",name:"Rock wall",sprite:"mine_wall",width:1.45,radius:.5,shadow:0,inert:!0},{id:"wall_copper",name:"Copper vein",sprite:"wall_copper",width:1.45,radius:.5,shadow:0},{id:"wall_iron",name:"Iron vein",sprite:"wall_iron",width:1.45,radius:.5,shadow:0},{id:"wall_gold",name:"Gold vein",sprite:"wall_gold",width:1.45,radius:.5,shadow:0},{id:"fence",name:"Wooden fence",sprite:"fence",width:1.15,radius:.35,shadow:.2,structure:"fence"},{id:"fence_gate",name:"Gate",sprite:"fence_gate",width:1.2,radius:.4,shadow:.2,structure:"gate"},{id:"fence_gate_open",name:"Gate",sprite:"fence_gate_open",width:1.2,radius:0,shadow:.2,structure:"gate"},{id:"stone_wall",name:"Stone wall",sprite:"stone_wall",width:1.25,radius:.48,shadow:.45,structure:"wall"},{id:"lantern",name:"Lantern",sprite:"lantern",width:.75,radius:.2,shadow:.25,light:5},{id:"flower_bed",name:"Flower bed",sprite:"flower_bed",width:1.3,radius:.4,shadow:.3,structure:"planter"},{id:"pressure_plate",name:"Pressure plate",sprite:"pressure_plate",width:.8,radius:0,shadow:.1,structure:"plate"},{id:"bench",name:"Bench",sprite:"bench",width:1.4,radius:.4,shadow:.3,structure:"bench"},{id:"palisade",name:"Palisade",sprite:"palisade",width:1.2,radius:.42,shadow:.4,structure:"palisade"},{id:"battlement_wall",name:"Battlement wall",sprite:"battlement_wall",width:1.25,radius:.48,shadow:.5,structure:"battlement"},{id:"timber_wall",name:"Timber wall",sprite:"timber_wall",width:1.25,radius:.48,shadow:.5,structure:"timber"},{id:"tower",name:"Tower",sprite:"tower",width:1.3,radius:.55,shadow:.7,structure:"tower"},{id:"window",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"anvil",name:"Anvil",sprite:"anvil",width:1.3,radius:.45,shadow:.6,spacing:1.4,station:!0},{id:"loom",name:"Loom",sprite:"loom",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"tannery",name:"Tannery",sprite:"tannery",width:1.7,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"mason_table",name:"Mason's table",sprite:"mason_table",width:1.6,radius:.5,shadow:.7,spacing:1.4,station:!0},{id:"armor_stand",name:"Slime armour",sprite:"armor_stand",width:1.25,radius:.32,shadow:.4},{id:"farmland",name:"Tilled soil",sprite:"farmland",width:1.05,radius:0,shadow:0},{id:"farmland_wet",name:"Watered soil",sprite:"farmland_wet",width:1.05,radius:0,shadow:0},{id:"wheat_1",name:"Wheat sprouts",sprite:"wheat_1",width:1.05,radius:0,shadow:.05},{id:"wheat_1_wet",name:"Wheat sprouts",sprite:"wheat_1_wet",width:1.05,radius:0,shadow:.05},{id:"wheat_2",name:"Young wheat",sprite:"wheat_2",width:1.05,radius:0,shadow:.1},{id:"wheat_2_wet",name:"Young wheat",sprite:"wheat_2_wet",width:1.05,radius:0,shadow:.1},{id:"wheat_ripe",name:"Ripe wheat",sprite:"wheat_ripe",width:1.1,radius:0,shadow:.15},{id:"wheat_stubble",name:"Stubble",sprite:"wheat_stubble",width:1.05,radius:0,shadow:0},{id:"well",name:"Well",sprite:"well",width:1.7,radius:.55,shadow:.7,spacing:1.4},{id:"scarecrow",name:"Scarecrow",sprite:"scarecrow",width:1.2,radius:.2,shadow:.3},{id:"wheelbarrow",name:"Wheelbarrow",sprite:"wheelbarrow",width:1.2,radius:.35,shadow:.3,chest:8},{id:"market_stall",name:"Market stall",sprite:"market_stall",width:1.6,radius:.45,shadow:.5,structure:"stall",chest:8},{id:"statue",name:"Statue",sprite:"statue",width:1.3,radius:.45,shadow:.6},{id:"fountain",name:"Fountain",sprite:"fountain",width:2,radius:.7,shadow:.6,spacing:1.4},{id:"table",name:"Table",sprite:"table",width:1.2,radius:.42,shadow:.3,structure:"table"},{id:"stool",name:"Stool",sprite:"stool",width:.6,radius:.2,shadow:.2,structure:"stool"},{id:"bookshelf",name:"Bookshelf",sprite:"bookshelf",width:1.1,radius:.4,shadow:.4,structure:"bookshelf"},{id:"crate",name:"Crate",sprite:"crate",width:.9,radius:.36,shadow:.3,structure:"crate",chest:8},{id:"straw_bed",name:"Straw bed",sprite:"straw_bed",width:1.1,radius:.36,shadow:.2,structure:"bed",bed:!0},{id:"canopy_bed",name:"Canopy bed",sprite:"canopy_bed",width:1.3,radius:.42,shadow:.4,structure:"canopy_bed",bed:!0},{id:"barrel",name:"Barrel",sprite:"barrel",width:.8,radius:.32,shadow:.35,chest:8},{id:"candelabra",name:"Candelabra",sprite:"candelabra",width:.6,radius:.18,shadow:.15,light:4.5,glow:"candelabra_glow"},{id:"wall_torch",name:"Wall torch",sprite:"wall_torch",width:.5,radius:0,shadow:0,light:5.5,wallMount:!0,glow:"wall_torch_glow"},{id:"fireplace_big",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:8,lightCore:3,flame:.75,burns:!0,fire:"fireplace"},{id:"fireplace",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:7,flame:.6,burns:!0,fire:"fireplace"},{id:"fireplace_low",name:"Fireplace",sprite:"fireplace",width:1.7,radius:.5,shadow:.6,light:4.5,flame:.35,burns:!0,fire:"fireplace"},{id:"fireplace_out",name:"Cold fireplace",sprite:"fireplace_out",width:1.7,radius:.5,shadow:.6,fire:"fireplace"},{id:"window_open",name:"Window",sprite:"window",width:1.25,radius:.48,shadow:.5,structure:"window"},{id:"vein_gold",name:"Gold vein",sprite:"vein_gold",width:1.7,radius:.6,shadow:.85,spacing:1.8},{id:"vein_crystal",name:"Crystal vein",sprite:"vein_crystal",width:1.6,radius:.6,shadow:.8,spacing:1.8}];for(const n of uf)for(const e of ga)Ln.push({id:Fr(n,e),name:"Banner",sprite:Fr(n,e),width:1.1,radius:.15,shadow:.2});Ln.push({id:"festive_table",name:"Festive table",sprite:"festive_table",width:2.1,radius:.55,shadow:.8,spacing:1.6,station:!0});for(const n of rp)Ln.push({id:hc(n),name:"Christmas tree",sprite:hc(n),width:1.9,radius:.4,shadow:.8,spacing:1.4,light:n&Ko?4.5:n&Zo?3.5:void 0,holds:_a.filter((e,t)=>n&1<<t).map(e=>e.item),glow:n&(Ko|Zo)?`${hc(n)}_glow`:void 0,decor:{kind:"tree",mask:n}});const Ab=Ln.find(n=>n.id==="pine");for(const n of rp.slice(1))Ln.push({...Ab,id:pc(n),sprite:pc(n),light:n&Ko?4.5:n&Zo?3.5:void 0,holds:_a.filter((e,t)=>n&1<<t).map(e=>e.item),glow:n&(Ko|Zo)?`${pc(n)}_glow`:void 0,decor:{kind:"pine",mask:n}});Ln.push({id:"gift_box",name:"Gift box",sprite:"gift_box",width:.85,radius:.28,shadow:.3,chest:5});Ln.push({id:"present",name:"Present",sprite:"present",width:.75,radius:.25,shadow:.3});Ln.push({id:"candy_cane",name:"Candy cane",sprite:"candy_cane",width:.5,radius:.12,shadow:.2});for(const n of Object.values(op))Ln.push({id:Cb(n.id),name:n.name,sprite:n.icon,width:.55,radius:0,shadow:.22,drop:n.id});for(const n of Object.values(op))n.bag&&n.iconFull&&Ln.push({id:Rb(n.id),name:n.name,sprite:n.iconFull,width:.75,radius:0,shadow:.3,bagFull:n.id});function Rb(n){return`full_${n}`}function Cb(n){return`drop_${n}`}const bl=Object.fromEntries(Ln.map(n=>[n.id,n]));var Rt=(n=>(n[n.Water=0]="Water",n[n.Sand=1]="Sand",n[n.Grass=2]="Grass",n[n.Forest=3]="Forest",n[n.Rocky=4]="Rocky",n[n.MineFloor=5]="MineFloor",n[n.MineRock=6]="MineRock",n))(Rt||{}),an=(n=>(n[n.None=0]="None",n[n.Wood=1]="Wood",n[n.Cobble=2]="Cobble",n))(an||{});function Pb(n,e,t,i){const r=t-(n+.5),s=i-(e+.5);return Math.abs(r)>Math.abs(s)?r>0?1:3:s>=0?0:2}class Ib{constructor(e,t){Z(this,"ground");Z(this,"objects");Z(this,"floor");Z(this,"roof");Z(this,"mineFloor");this.size=e,this.seed=t,this.ground=new Uint8Array(e*e),this.objects=new Array(e*e).fill(null),this.floor=new Uint8Array(e*e),this.roof=new Uint8Array(e*e)}inBounds(e,t){return e>=0&&t>=0&&e<this.size&&t<this.size}groundAt(e,t){return this.inBounds(e,t)?this.ground[t*this.size+e]:0}walkable(e,t){if(!this.inBounds(e,t))return!1;const i=this.ground[t*this.size+e];return i!==0&&i!==6}objectAt(e,t){return this.inBounds(e,t)?this.objects[t*this.size+e]:null}place(e,t,i,r=Math.random){const s=bl[e];if(!s)throw new Error(`unknown object: ${e}`);const a=s.radius>0?.2:.35,o={def:s,tx:t,tz:i,x:t+.5+(r()-.5)*a,z:i+.5+(r()-.5)*a,scale:.88+r()*.24,flip:r()<.5};return this.objects[i*this.size+t]=o,o}replace(e,t){const i=e.tz*this.size+e.tx;if(this.objects[i]!==e)return null;if(t===null)return this.objects[i]=null,null;const r=bl[t];if(!r)throw new Error(`unknown object: ${t}`);const s={...e,def:r};return this.objects[i]=s,s}crowded(e,t,i,r){if(i<=0)return null;const s=2,a=Math.floor(e),o=Math.floor(t);for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){const u=this.objectAt(a+l,o+c);if(!u||u===r||!u.def.spacing)continue;const f=Math.max(i,u.def.spacing);if((u.x-e)**2+(u.z-t)**2<f*f)return u}return null}nearestTile(e,t,i,r){const s=Math.floor(e),a=Math.floor(t);let o=null,c=1/0;for(let l=-i;l<=i;l++)for(let u=-i;u<=i;u++){const f=s+u,p=a+l,h=(f+.5-e)**2+(p+.5-t)**2;h<c&&r(f,p)&&(c=h,o=[f,p])}return o}get spawn(){return{x:this.size/2+.5,z:this.size/2+.5}}}function Lb(n,e){const t=new Ib(n,e),i=ff(e),r=n/2;for(let s=0;s<n;s++)for(let a=0;a<n;a++){const o=a-r,c=s-r,l=Math.hypot(o,c)/r,u=uc(a/28,s/28,e)-Math.max(0,l-.72)*2.2,f=uc(a/22,s/22,e+77),p=uc(a/18,s/18,e+155)+l*.35;let h;u<.3?h=0:u<.34?h=1:p>.78&&l>.18?h=4:f>.55&&l>.1?h=3:h=2,l<.05&&(h=2),t.ground[s*n+a]=h}for(let s=0;s<n;s++)for(let a=0;a<n;a++){const o=t.ground[s*n+a],c=Math.hypot(a-r,s-r)/r;if(c<.03)continue;const l=ti(a,s,e+999);let u=null;switch(o){case 2:l<.02?u="tree":l<.04?u="twig_bush":l<.05?u="berry_bush":l<.06?u="stones":l<.11?u="grass":l<.14&&(u="flowers");break;case 3:l<.16?u="tree":l<.26?u="pine":l<.3?u="twig_bush":l<.32?u="berry_bush":l<.36&&(u="grass");break;case 4:l<.008?u="crag":l<.07?u="boulder":l<.1?u="stones":l<.125&&(u=Db(c));break;case 1:l<.05?u="reeds":l<.07&&(u="stones");break}if(!u)continue;const f=bl[u].spacing??0;f>0&&t.crowded(a+.5,s+.5,f)||t.place(u,a,s,i)}return Ub(t),t}function Db(n){return n<.4?"vein_copper":n<.6?"vein_iron":n<.75?"vein_gold":"vein_crystal"}function Ub(n,e){const t=n.size/2;let i=null,r=1/0;for(let s=2;s<n.size-2;s++)for(let a=2;a<n.size-2;a++){let o;if(n.groundAt(a,s)!==4||(o=Math.hypot(a-t,s-t),o<18)||o>=r)continue;let c=!0;for(let l=-2;l<=3&&c;l++)for(let u=-2;u<=2;u++){const f=n.objectAt(a+u,s+l);(!n.walkable(a+u,s+l)||f&&(f.def.drop||f.def.station||f.def.chest||f.def.burns||f.kit||f.contents))&&(c=!1)}c&&([i,r]=[[a,s],o])}return i?Nb(n,"mine_entrance",i[0],i[1]):null}function Nb(n,e,t,i){for(let r=-2;r<=3;r++)for(let s=-2;s<=2;s++)n.inBounds(t+s,i+r)&&(n.objects[(i+r)*n.size+t+s]=null);return n.place(e,t,i,()=>.5)}const Un=128;function Ml(n,e,t=Un){const i=t/Un;if(n.save(),n.scale(i,i),n.beginPath(),n.rect(0,0,Un,Un),n.clip(),e===an.Wood){const r=["#a4784a","#9a6f43","#ab7f50"];for(let s=0;s<3;s++){const a=s*43;n.fillStyle=r[s],n.fillRect(0,a,Un,43),n.fillStyle="rgba(255,230,180,0.12)",n.fillRect(0,a+3,Un,6),n.strokeStyle="rgba(70,45,25,0.35)",n.lineWidth=1.5;for(const c of[14,26,34])n.beginPath(),n.moveTo(0,a+c),n.bezierCurveTo(40,a+c-3,80,a+c+3,Un,a+c),n.stroke();n.fillStyle="#4a3220",n.fillRect(0,a,Un,3);const o=[40,96,12][s];n.fillRect(o,a,3,43),n.fillStyle="#3a281a";for(const c of[o-7,o+9])n.beginPath(),n.arc(c,a+12,2.2,0,Math.PI*2),n.arc(c,a+32,2.2,0,Math.PI*2),n.fill()}}else{n.fillStyle="#6b6459",n.fillRect(0,0,Un,Un);const r=[[20,18,22,16,"#9a9385"],[62,16,20,15,"#a39c8e"],[104,20,22,17,"#938c7f"],[0,54,18,16,"#9d9688"],[41,52,21,16,"#958e81"],[84,56,20,15,"#a19a8c"],[128,54,18,16,"#9d9688"],[22,92,21,17,"#a09a8c"],[64,94,20,16,"#968f82"],[106,90,21,17,"#9c9587"],[20,128,22,16,"#9a9385"],[62,128,20,15,"#a39c8e"],[104,128,22,17,"#938c7f"],[20,0,22,16,"#9a9385"],[62,0,20,15,"#a39c8e"],[104,0,22,17,"#938c7f"]];for(const[s,a,o,c,l]of r)n.fillStyle="#4f4941",n.beginPath(),n.ellipse(s,a+2,o,c,0,0,Math.PI*2),n.fill(),n.fillStyle=l,n.beginPath(),n.ellipse(s,a,o-2,c-2,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,250,235,0.18)",n.beginPath(),n.ellipse(s-o*.25,a-c*.3,o*.45,c*.35,0,0,Math.PI*2),n.fill()}n.restore()}const Tr="#2b2118",Oo=5,xs={axe:"#c4473a",pickaxe:"#3f7fc4"};function me(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function ie(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function ne(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}function ct(n,e,t,i,r,s,a,o){const c=e-i/2,l=e+i/2,u=t-r;ie(n,[c,t,c+i*.06,t-r*.55,c+i*.3,u,l-i*.25,u+r*.05,l,t-r*.45,l-i*.04,t],s),ie(n,[c+i*.3,u,l-i*.25,u+r*.05,e+i*.05,t-r*.5,c+i*.18,t-r*.55],a),ie(n,[l-i*.25,u+r*.05,l,t-r*.45,l-i*.04,t,e+i*.1,t,e+i*.05,t-r*.5],o)}function Ts(n,e,t,i){for(const[r,s]of e)ie(n,[r,s-9,r+7,s,r,s+8,r-7,s],t),ie(n,[r,s-9,r+7,s,r,s-1],i)}const fs={peak:[92,52],foot:[112,228]};function fd(n,e,t,i){const r=e/2,s=t-2,a=[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s];ie(n,a,"#7d766b"),ie(n,[r-80,s,r-70,s-50,r-52,s-92,r-40,s-120,r-22,s-158,r-8,s-172,r-2,s-120,r-18,s-70,r-30,s],"#9b9488"),ie(n,[r+12,s-170,r+26,s-148,r+40,s-118,r+56,s-84,r+70,s-44,r+82,s,r+30,s,r+22,s-60,r+10,s-120],"#5f594f"),ne(n,[r-30,s-100,r-18,s-86,r-22,s-64],"#5b554d",3),ne(n,[r+18,s-140,r+30,s-112],"#4b463f",3),ne(n,[r-50,s-40,r-36,s-30],"#5b554d",3);for(const o of[-72,-58,64,76])ie(n,[r+o-5,s,r+o,s-14,r+o+5,s],"#7d8f3e");if(ct(n,fs.peak[0],fs.peak[1],54,36,"#9a9386","#b8b1a4","#787166"),i){const[o,c]=fs.foot,l=68,u=46;n.save(),n.translate(o,c),n.scale(1.1,1.12),n.translate(-o,-c),ct(n,o,c,l,u,"#2a2420","#2a2420","#2a2420"),n.restore(),ct(n,o,c,l,u,"#9a9386","#b8b1a4","#787166")}else ct(n,fs.foot[0]-14,s,14,9,"#857e72","#a19a8d","#68625a"),ct(n,fs.foot[0]+12,s,10,7,"#857e72","#a19a8d","#68625a")}function ud(n,e){n.save(),n.filter="sepia(1) saturate(1.6) hue-rotate(-12deg) brightness(0.72)",e(),n.restore()}function us(n,e,t,i,r){const s=(a,o)=>{n.fillStyle=o,n.beginPath(),n.moveTo(e-i*a,t),n.bezierCurveTo(e-i*a*1.1,t-r*a*.5,e-i*a*.2,t-r*a*.6,e,t-r*a),n.bezierCurveTo(e+i*a*.3,t-r*a*.55,e+i*a*1.1,t-r*a*.45,e+i*a,t),n.quadraticCurveTo(e,t+r*.12*a,e-i*a,t),n.fill()};s(1,"#e8662a"),s(.68,"#f6b73c"),s(.36,"#fff1b8")}function mc(n,e,t,i){const r=e/2,s=t-18;me(n,r,s,52,16,i?"#4a3a30":"#6b6560");for(const[l,u]of[[-40,-6],[-20,-13],[4,-15],[28,-12],[46,-4]])ct(n,r+l,s+u,24,16,"#8d867a","#aea79a","#6e685f");const a=i?"#7f5a38":"#3b302a",o=i?"#c79a62":"#5a4a40";ne(n,[r-34,s+2,r+22,s-18],a,12),ne(n,[r+34,s+2,r-22,s-18],a,12),me(n,r-34,s+2,6,6,o),me(n,r+34,s+2,6,6,o);const c=i?"#f08a2e":"#d9772f";for(const[l,u]of[[-10,-4],[6,-8],[14,0],[-2,2]])me(n,r+l,s+u,i?5:3.5,i?3.5:2.5,c);if(i)for(const[l,u]of[[-6,-2],[8,-4]])me(n,r+l,s+u,2.5,1.5,"#ffe08a");for(const[l,u]of[[-50,6],[-26,12],[0,14],[26,12],[50,6]])ct(n,r+l,s+u,26,17,"#8d867a","#aea79a","#6e685f")}function Fb(n,e,t){const i=e/2,r=t-2;ie(n,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-18,r-160,i+4,r-182,i+30,r-206,i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r],"#7a7368"),ie(n,[i-125,r,i-116,r-50,i-96,r-104,i-70,r-150,i-44,r-172,i-40,r-120,i-62,r-60,i-74,r],"#9b9488"),ie(n,[i+4,r-182,i+30,r-206,i+22,r-150,i+4,r-120],"#948d81"),ie(n,[i+58,r-196,i+84,r-150,i+104,r-100,i+120,r-46,i+128,r,i+70,r,i+64,r-80,i+50,r-150],"#5c564c"),ne(n,[i-84,r-120,i-66,r-96,i-72,r-70],"#5b554d",3),ne(n,[i+70,r-160,i+84,r-126],"#4b463f",3),ne(n,[i+12,r-160,i+26,r-140],"#5b554d",3),n.fillStyle="#16110e",n.beginPath(),n.moveTo(i-46,r),n.lineTo(i-46,r-58),n.quadraticCurveTo(i-44,r-104,i,r-106),n.quadraticCurveTo(i+44,r-104,i+46,r-58),n.lineTo(i+46,r),n.closePath(),n.fill(),me(n,i,r-4,34,8,"#2a211b");const s="#8a6440",a="#b48756";ie(n,[i-50,r,i-50,r-80,i-40,r-82,i-40,r],s),ie(n,[i+40,r,i+40,r-82,i+50,r-80,i+50,r],s),ne(n,[i-47,r-4,i-47,r-76],a,2),ne(n,[i+43,r-4,i+43,r-76],a,2),ie(n,[i-58,r-78,i+58,r-82,i+58,r-92,i-58,r-88],s),ne(n,[i-54,r-86,i+54,r-89],a,2),ct(n,i-70,r,30,18,"#8d867a","#a8a194","#6e685f"),ct(n,i+72,r,24,15,"#857e72","#a19a8d","#68625a");for(const o of[-112,-96,96,114])ie(n,[i+o-5,r,i+o,r-14,i+o+5,r],"#7d8f3e")}function ap(n,e,t){const i=t-2;ie(n,[4,i,8,i-t*.5,22,i-t*.82,46,t*.04,78,2,100,t*.14,114,i-t*.55,e-2,i],"#4b453e"),ie(n,[8,i-t*.5,22,i-t*.82,46,t*.04,54,i-t*.45,40,i-20,14,i-10],"#625b52"),ie(n,[78,2,100,t*.14,114,i-t*.55,e-2,i,86,i,80,i-t*.5],"#383430"),ne(n,[44,t*.3,54,t*.46,48,t*.6],"#3a352f",3),ne(n,[88,t*.22,96,t*.4],"#2e2a26",3),ct(n,e*.26,i,e*.44,t*.3,"#5a534a","#726a5f","#423d36"),ct(n,e*.74,i,e*.42,t*.26,"#544d45","#6c645a","#3e3933")}function _c(n,e){return(t,i,r)=>{ap(t,i,r),Ts(t,[[i*.36,r*.36],[i*.58,r*.22],[i*.64,r*.5],[i*.3,r*.6],[i*.5,r*.72]],n,e)}}const Pi="#9a6f43",Or="#c49562",Ti="#6e4b2c";function dd(n,e,t){const i=t-4;for(const r of[i-46,i-22])ie(n,[4,r,e-4,r-2,e-4,r+9,4,r+11],Pi),ne(n,[8,r+3,e-8,r+1],Or,2);for(const r of[14,e-14])ie(n,[r-7,i,r-7,18,r,8,r+7,18,r+7,i],Ti),ne(n,[r-3,i-2,r-3,18],Pi,3)}function hd(n,e,t,i){const r=t-4;for(const s of[8,e-8])ie(n,[s-7,r,s-7,10,s,2,s+7,10,s+7,r],Ti),ne(n,[s-3,r-2,s-3,12],Pi,3);if(i)ie(n,[16,r-6,30,r-2,30,24,16,20],Pi),ne(n,[20,r-8,20,24],Or,2);else{ie(n,[16,r-6,e-16,r-6,e-16,22,16,22],Pi);for(let s=30;s<e-18;s+=16)ne(n,[s,r-8,s,24],Ti,2);ne(n,[18,26,e-18,r-10],Ti,5),ne(n,[18,30,e-18,30],Or,2),me(n,e-24,t*.55,3,3,"#3a2a1c")}}function Ob(n,e,t){const i=t-2,r=[[i,[0,34,70,104]],[i-26,[-14,20,54,90]],[i-52,[0,34,70,104]]];for(const[s,a]of r)for(const o of a){const c=Math.max(2,o+2),l=Math.min(e-2,o+34);l-c<8||ct(n,(c+l)/2,s,l-c,28,"#8d867a","#a8a194","#6e685f")}ie(n,[0,i-78,e,i-80,e-2,i-68,2,i-66],"#9c9588"),ne(n,[4,i-76,e-4,i-78],"#bdb6a8",3)}function ze(n,e){qr[n]||(qr[n]=e)}const qr={tree:{w:160,h:220,draw(n,e,t){ie(n,[e/2-14,t,e/2-9,t-90,e/2+9,t-90,e/2+15,t],"#6b4a2e"),ne(n,[e/2+3,t-8,e/2+4,t-80],"#7f5a38",4),me(n,e/2,t-125,62,52,"#3f6b2f"),me(n,e/2-34,t-105,38,32,"#3a632b"),me(n,e/2+36,t-108,38,32,"#365c28"),me(n,e/2-8,t-158,44,38,"#4d7d36"),me(n,e/2-22,t-150,20,14,"#6a9a47"),me(n,e/2+18,t-128,14,10,"#5f8f40")}},pine:{w:130,h:230,draw(n,e,t){ie(n,[e/2-10,t,e/2-7,t-50,e/2+7,t-50,e/2+10,t],"#5e3f26");const i=[[t-40,58,60,"#2c5232"],[t-85,48,55,"#33603a"],[t-125,38,50,"#3a6c41"],[t-160,26,45,"#447a4a"]];for(const[r,s,a,o]of i)ie(n,[e/2-s,r,e/2,r-a,e/2+s,r],o)}},boulder:{w:150,h:110,draw(n,e,t){ct(n,e/2,t-2,e-14,t-14,"#8a8378","#a49d91","#6c665d"),ne(n,[e*.45,t*.35,e*.52,t*.55,e*.48,t*.7],"#5b554d",3)}},crag:{w:170,h:230,draw:(n,e,t)=>fd(n,e,t,!0)},crag_empty:{w:170,h:230,draw:(n,e,t)=>fd(n,e,t,!1)},crag_stone:{w:60,h:42,draw(n,e,t){ct(n,e/2,t-2,e-6,t-6,"#9a9386","#b8b1a4","#787166")}},stones:{w:80,h:44,draw(n,e,t){ct(n,e*.32,t-2,34,22,"#8d867a","#a8a194","#6e685f"),ct(n,e*.68,t-2,28,17,"#857e72","#a19a8d","#68625a"),ct(n,e*.52,t-10,18,12,"#958e82","#aea79a","#746e64")}},twig_bush:{w:160,h:125,draw:sd},twig_bush_empty:{w:160,h:125,draw:(n,e,t)=>sd(n,e,t,!0)},berry_bush:{w:150,h:140,draw:od},berry_bush_empty:{w:150,h:140,draw:(n,e,t)=>od(n,e,t,!0)},stones_bare:{w:60,h:24,draw(n,e,t){ct(n,e*.35,t-2,14,9,"#8d867a","#a8a194","#6e685f"),ct(n,e*.66,t-2,10,7,"#857e72","#a19a8d","#68625a")}},grass_cut:{w:90,h:70,draw(n,e,t){for(const[i,r]of[[-16,"#7f8f3c"],[-7,"#8c9c45"],[1,"#97a64c"],[9,"#8a9a43"],[16,"#7c8c3a"]])ie(n,[e/2+i-4,t-2,e/2+i*1.2,t-16,e/2+i+4,t-2],r)}},reeds_cut:{w:90,h:100,draw(n,e,t){for(const i of[-12,-4,4,12])ne(n,[e/2+i,t-2,e/2+i*1.15,t-20],"#8a8a4a",4)}},sapling_planted:{w:70,h:70,draw(n,e,t){me(n,e/2,t-4,16,5,"#6b4a2e"),ne(n,[e/2,t-4,e/2+2,t-44],"#7f5a38",4),me(n,e/2-12,t-34,11,7,"#4d7d36"),me(n,e/2+13,t-42,11,7,"#3f6b2f"),me(n,e/2+2,t-52,10,9,"#5f8f40")}},pinecone_planted:{w:60,h:60,draw(n,e,t){me(n,e/2,t-4,14,5,"#6b4a2e"),ne(n,[e/2,t-4,e/2,t-20],"#5e3f26",3),ie(n,[e/2-14,t-14,e/2,t-40,e/2+14,t-14],"#33603a"),ie(n,[e/2-10,t-26,e/2,t-50,e/2+10,t-26],"#447a4a")}},log_fallen:{w:220,h:80,draw(n,e,t){me(n,e-50,t-30,42,26,"#3a632b"),me(n,e-30,t-40,26,20,"#4d7d36"),me(n,e-64,t-44,22,16,"#365c28"),ie(n,[22,t-34,e-70,t-40,e-70,t-12,22,t-8],"#6b4a2e"),ne(n,[30,t-26,e-80,t-30],"#7f5a38",4),ne(n,[40,t-16,e-90,t-20],"#5a3d25",3),me(n,22,t-21,10,14,"#c9a26a"),me(n,22,t-21,5,7,"#a07a48")}},stump:{w:90,h:64,draw(n,e,t){ie(n,[e/2-28,t-2,e/2-22,t-38,e/2+22,t-38,e/2+28,t-2],"#6b4a2e"),ne(n,[e/2-34,t-2,e/2-24,t-10],"#5e3f26",6),ne(n,[e/2+34,t-2,e/2+24,t-10],"#5e3f26",6),me(n,e/2,t-38,22,8,"#c9a26a"),n.strokeStyle="#a07a48",n.lineWidth=2,n.beginPath(),n.ellipse(e/2,t-38,12,4,0,0,Math.PI*2),n.stroke()}},workbench:{w:170,h:120,draw(n,e,t){for(const i of[22,e-34])ie(n,[i,t-2,i+4,t-62,i+16,t-62,i+12,t-2],"#5e3f26");ne(n,[30,t-26,e-26,t-26],"#6b4a2e",6),ie(n,[8,t-60,e-8,t-60,e-12,t-78,12,t-78],"#8a6340"),ie(n,[8,t-60,e-8,t-60,e-8,t-52,8,t-52],"#6b4a2e"),ne(n,[20,t-70,e-60,t-70],"#a07a50",3),ct(n,e-46,t-78,40,26,"#8d867a","#a8a194","#6e685f"),ne(n,[36,t-82,70,t-96],"#6b4a2e",5),ie(n,[64,t-104,82,t-96,76,t-86,58,t-94],"#7f5a38"),ie(n,[88,t-80,122,t-84,120,t-90,92,t-88],"#b7b2a8"),ne(n,[92,t-80,120,t-83],"#7a756c",2)}},workbench_2:{w:190,h:140,draw(n,e,t){for(const i of[20,e-36])ie(n,[i,t-2,i+4,t-70,i+18,t-70,i+14,t-2],"#6b4a2e"),ne(n,[i+1,t-40,i+17,t-46],"#c9a865",4),ne(n,[i+1,t-34,i+17,t-40],"#c9a865",4);ie(n,[24,t-18,e-24,t-18,e-24,t-12,24,t-12],"#7f5a38"),ie(n,[6,t-68,e-6,t-68,e-10,t-88,10,t-88],"#b08455"),ie(n,[6,t-68,e-6,t-68,e-6,t-58,6,t-58],"#7f5a38");for(const i of[e/3,2*e/3])ne(n,[i,t-88,i-2,t-68],"#7f5a38",2);ie(n,[30,t-88,36,t-132,44,t-132,40,t-88],"#6b4a2e"),ie(n,[e-40,t-88,e-44,t-132,e-36,t-132,e-30,t-88],"#6b4a2e"),ne(n,[34,t-124,e-38,t-124],"#6b4a2e",6),ne(n,[70,t-124,66,t-98],"#8a6238",4),ie(n,[56,t-104,76,t-102,72,t-94,58,t-96],"#8d867a"),ne(n,[110,t-124,112,t-100],"#8a6238",4),ie(n,[100,t-100,112,t-108,124,t-100,112,t-104],"#8d867a"),ct(n,52,t-88,34,22,"#8d867a","#a8a194","#6e685f"),n.strokeStyle="#a9874c",n.lineWidth=6,n.beginPath(),n.ellipse(e-64,t-94,16,8,0,0,Math.PI*2),n.stroke()}},tool_maker:{w:180,h:140,draw(n,e,t){ie(n,[24,t-4,30,t-48,82,t-48,88,t-4],"#6b4a2e"),me(n,56,t-48,28,8,"#c9a26a"),ie(n,[28,t-54,86,t-54,92,t-72,74,t-80,34,t-78,22,t-68],"#8d867a"),ie(n,[74,t-80,92,t-72,86,t-66],"#aea79a"),ie(n,[40,t-82,52,t-92,66,t-92,74,t-86,60,t-88,48,t-86],"#6e685f"),ie(n,[112,t-4,118,t-60,124,t-60,120,t-4],"#6b4a2e"),ie(n,[e-18,t-4,e-24,t-60,e-30,t-60,e-26,t-4],"#6b4a2e"),me(n,(e+94)/2+2,t-70,26,26,"#a8a194"),me(n,(e+94)/2+2,t-70,9,9,"#6e685f"),ne(n,[(e+94)/2+2,t-70,(e+94)/2+30,t-92],"#6b4a2e",4),ie(n,[86,t-4,90,t-30,112,t-30,108,t-4],"#7f5a38"),me(n,101,t-30,11,4,"#5f9ad0")}},ui_science:{w:64,h:64,draw(n){n.fillStyle="#8a6340",n.beginPath();for(let e=0;e<16;e++){const t=e/16*Math.PI*2,i=e%2?15:20;n.lineTo(44+Math.cos(t)*i,22+Math.sin(t)*i)}n.closePath(),n.fill(),me(n,44,22,6,6,"#5e3f26"),ie(n,[22,8,32,8,32,26,46,54,8,54,22,26],"#d9e8ef"),ie(n,[16,40,38,40,46,54,8,54],"#5ec27a"),me(n,22,46,3,3,"#9be3ae"),me(n,30,34,2.5,2.5,"#9be3ae"),ne(n,[20,8,34,8],"#6b4a2e",4)}},item_sharp_stone:{w:64,h:64,draw(n){ie(n,[10,50,28,10,54,40,40,56],"#8d867a"),ie(n,[28,10,54,40,34,36],"#aea79a"),ie(n,[10,50,28,10,34,36,40,56],"#7a7368"),ne(n,[28,12,52,40],"#d8d2c4",2)}},item_stone_pickaxe:{w:64,h:64,draw(n){ne(n,[18,60,40,14],"#6b4a2e",7),ne(n,[20,56,38,18],"#8a6238",3),ie(n,[8,22,22,10,40,6,58,12,60,18,42,14,26,18,12,28],"#8d867a"),ie(n,[40,6,58,12,60,18,46,12],"#aea79a"),ne(n,[32,16,42,20],xs.pickaxe,5),ne(n,[30,22,40,26],xs.pickaxe,4)}},item_rope:{w:64,h:64,draw(n){for(const[e,t,i]of[[22,17,"#8a6a3a"],[15,11,"#a9874c"],[8,6,"#8a6a3a"]])n.strokeStyle=i,n.lineWidth=7,n.beginPath(),n.ellipse(32,34,e,t,0,0,Math.PI*2),n.stroke();for(let e=0;e<10;e++){const t=e/10*Math.PI*2;ne(n,[32+Math.cos(t)*19,34+Math.sin(t)*14,32+Math.cos(t+.25)*25,34+Math.sin(t+.25)*19],"#c9a865",2)}ne(n,[50,44,60,58],"#8a6a3a",6)}},item_plank:{w:64,h:64,draw(n){ie(n,[6,40,46,16,58,24,18,48],"#b08455"),ie(n,[6,40,18,48,18,54,6,46],"#7f5a38"),ie(n,[18,48,58,24,58,30,18,54],"#8f6740"),ne(n,[14,40,46,21],"#c99b66",2),ne(n,[20,42,50,25],"#9a7047",2)}},item_sturdy_axe:{w:64,h:64,draw:n=>pn(n,"axe",!1)},item_sturdy_axe_m:{w:64,h:64,draw:n=>pn(n,"axe",!0)},item_sturdy_pickaxe:{w:64,h:64,draw:n=>pn(n,"pickaxe",!1)},item_sturdy_pickaxe_m:{w:64,h:64,draw:n=>pn(n,"pickaxe",!0)},item_torch:{w:64,h:64,draw(n){ne(n,[18,60,38,22],"#6b4a2e",7),ne(n,[20,56,36,25],"#8a6238",3),ie(n,[32,30,44,22,42,14,30,20],"#b8a05a"),us(n,40,18,13,22)}},fire_flame:{w:120,h:78,draw(n,e,t){const i=t-6;us(n,e/2-28,i,18,36),us(n,e/2+28,i,18,40),us(n,e/2-10,i,22,52),us(n,e/2+12,i,22,60)}},ember:{w:14,h:14,draw(n,e,t){me(n,e/2,t/2,5,5,"#ffb347"),me(n,e/2,t/2,2.5,2.5,"#fff1b8")}},campfire:{w:150,h:80,draw:(n,e,t)=>mc(n,e,t,1)},campfire_low:{w:150,h:80,draw:(n,e,t)=>mc(n,e,t,.5)},campfire_out:{w:150,h:80,draw:(n,e,t)=>mc(n,e,t,0)},item_hammer:{w:64,h:64,draw(n){ne(n,[14,58,40,20],"#6b4a2e",7),ne(n,[16,54,38,22],"#8a6238",3),ie(n,[24,14,46,2,60,22,38,36],"#8d867a"),ie(n,[46,2,60,22,54,24,42,8],"#6e685f"),ie(n,[24,14,46,2,42,8,28,18],"#aea79a"),ne(n,[34,18,46,28],"#b48a58",5),ne(n,[30,24,42,33],"#b48a58",4)}},item_shovel:{w:64,h:64,draw(n){ne(n,[44,8,26,40],"#6b4a2e",7),ne(n,[42,11,28,36],"#8a6238",3),ne(n,[37,4,52,12],"#6b4a2e",6),ie(n,[20,34,34,42,26,60,8,54],"#8d867a"),ie(n,[20,34,34,42,30,46,18,39],"#aea79a"),ne(n,[22,36,32,42],"#b48a58",5)}},item_grass_tuft:{w:64,h:64,draw(n){ne(n,[24,52,20,60],"#8a6238",2),ne(n,[34,54,36,62],"#8a6238",2),ne(n,[42,52,48,59],"#8a6238",2),me(n,32,48,20,9,"#6b4a2e"),me(n,30,46,14,5,"#7f5a38");for(const[e,t,i,r]of[[-10,-20,12,"#7f8f3c"],[-4,-8,4,"#8c9c45"],[1,3,2,"#97a64c"],[5,13,8,"#8a9a43"],[10,22,16,"#7c8c3a"]])ie(n,[32+e-4,46,32+t,i,32+e+4,46],r)}},item_flower_tuft:{w:64,h:64,draw(n){ne(n,[24,52,20,60],"#8a6238",2),ne(n,[40,53,44,61],"#8a6238",2),me(n,32,48,20,9,"#6b4a2e"),me(n,30,46,14,5,"#7f5a38");for(const[e,t,i]of[[-12,22,"#e9d36b"],[2,12,"#d9735c"],[14,24,"#e8e3d6"]])ne(n,[32+e,46,32+e,t],"#5b7a33",3),me(n,32+e,t,7,7,i),me(n,32+e,t,2.5,2.5,"#6b4a2e")}},item_stone_axe:{w:64,h:64,draw(n){ne(n,[16,58,42,12],"#6b4a2e",7),ne(n,[18,54,40,16],"#8a6238",3),ie(n,[30,8,52,4,58,26,40,30],"#8d867a"),ie(n,[52,4,58,26,50,22],"#aea79a"),ne(n,[34,22,46,16],xs.axe,5),ne(n,[36,28,48,22],xs.axe,4)}},item_log:{w:64,h:64,draw(n){ie(n,[8,26,46,14,54,40,16,52],"#6b4a2e"),ne(n,[14,34,48,24],"#7f5a38",3),me(n,50,27,9,13,"#c9a26a"),me(n,50,27,4,6,"#a07a48")}},item_sapling:{w:64,h:64,draw(n){ne(n,[32,60,32,24],"#7f5a38",4),ne(n,[32,60,24,56],"#6b4a2e",3),ne(n,[32,60,40,57],"#6b4a2e",3),me(n,21,28,11,7,"#4d7d36"),me(n,43,22,11,7,"#3f6b2f"),me(n,32,13,10,9,"#5f8f40")}},item_twine:{w:64,h:64,draw(n){n.strokeStyle="#a99a4e",n.lineWidth=6,n.beginPath(),n.ellipse(32,34,20,16,0,0,Math.PI*2),n.stroke(),n.strokeStyle="#c4b366",n.lineWidth=3,n.beginPath(),n.ellipse(32,34,13,10,0,0,Math.PI*2),n.stroke(),ne(n,[44,46,56,58],"#a99a4e",5)}},item_leather_bag:{w:64,h:64,draw:(n,e,t)=>ud(n,()=>qr.item_fiber_bag.draw(n,e,t))},item_leather_bag_full:{w:64,h:64,draw:(n,e,t)=>ud(n,()=>qr.item_fiber_bag_full.draw(n,e,t))},chest:{w:130,h:110,draw(n,e,t){const r=e-10,s=t-4,a=44;ie(n,[10,a,r,a,r-2,s,12,s],"#9b6b3f");for(const o of[a+18,a+38])ne(n,[12,o,r-2,o],"#7f5532",3);n.fillStyle="#b07a48",n.beginPath(),n.moveTo(8,a+4),n.bezierCurveTo(10,6,r,6,r+2,a+4),n.closePath(),n.fill(),ne(n,[14,a-10,r-4,a-10],"#c9935e",3),ie(n,[8,a,r+2,a,r+2,a+7,8,a+7],"#7f5532");for(const o of[28,r-24])ie(n,[o,a-26,o+7,a-27,o+7,s,o,s],"#5d6878"),me(n,o+3.5,a+20,2,2,"#a9b6c6"),me(n,o+3.5,a+44,2,2,"#a9b6c6");ie(n,[e/2-9,a-4,e/2+9,a-4,e/2+9,a+16,e/2-9,a+16],"#d8b237"),me(n,e/2,a+6,3,3.5,"#3b302a")}},item_fiber_bag:{w:64,h:64,draw(n){n.strokeStyle="#7d7034",n.lineWidth=5,n.beginPath(),n.moveTo(14,40),n.bezierCurveTo(10,22,30,18,34,34),n.stroke(),ie(n,[8,40,56,38,58,54,50,58,14,58,6,52],"#a99a4e");for(let e=44;e<57;e+=6)ne(n,[10,e,54,e-1],"#8a7d3c",2);for(let e=16;e<52;e+=9)ne(n,[e,40,e-1,57],"#c4b366",2);ie(n,[8,40,56,38,50,46,14,47],"#8a7d3c")}},item_fiber_bag_full:{w:64,h:64,draw(n){n.strokeStyle="#7d7034",n.lineWidth=5,n.beginPath(),n.arc(32,22,15,Math.PI,Math.PI*2),n.stroke(),ne(n,[24,26,18,8],"#6b4a2e",5),me(n,40,20,7,7,"#c23552"),me(n,31,19,6,5,"#8a8f96"),me(n,32,44,25,18,"#a99a4e");for(const e of[38,45,52])ne(n,[10,e,54,e],"#8a7d3c",2);for(let e=16;e<50;e+=8)ne(n,[e,28,e+(e-32)*.15,60],"#c4b366",2);ie(n,[12,24,52,24,48,32,16,32],"#8a7d3c")}},item_pinecone:{w:64,h:64,draw(n){me(n,32,36,16,22,"#6b4a2e");for(const[e,t]of[[22,10],[30,14],[38,15],[46,12]])for(let i=-t;i<=t;i+=8)me(n,32+i,e,4.5,3.5,"#8a6238");ne(n,[32,14,32,6],"#5e3f26",3)}},item_twig:{w:64,h:64,draw(n){ne(n,[10,54,34,30,54,10],"#6b4a2e",7),ne(n,[30,34,22,14],"#6b4a2e",5),ne(n,[44,20,54,10],"#b48a58",5),ne(n,[12,52,32,32],"#8a6238",3)}},item_berries:{w:64,h:64,draw(n){ne(n,[32,8,30,20],"#5b7a33",3);for(const[e,t]of[[22,34],[40,32],[30,48],[44,48],[18,50]])me(n,e,t,10,10,"#8e1f35"),me(n,e-1.5,t-1.5,7.5,7.5,"#c23552"),me(n,e-4,t-4,2.6,2.2,"#f3a0ae")}},item_stone:{w:64,h:64,draw(n){ct(n,32,54,50,36,"#8d867a","#a8a194","#6e685f")}},item_cut_grass:{w:64,h:64,draw(n){for(const[e,t,i]of[[26,12,"#7f8f3c"],[30,26,"#97a64c"],[34,40,"#8c9c45"],[38,54,"#7c8c3a"]])ie(n,[e-4,58,t,6,e+4,58],i);ne(n,[22,40,42,40],"#b48a58",5)}},item_reed:{w:64,h:64,draw(n){for(const[e,t]of[[26,16],[32,32],[38,48]])ne(n,[e,60,t,14],"#8a8a4a",5),me(n,t,14,5,11,"#6b4a2e");ne(n,[22,44,42,44],"#b48a58",5)}},grass:{w:90,h:70,draw(n,e,t){for(const[i,r,s,a]of[[-14,-30,10,"#7f8f3c"],[-6,-12,2,"#8c9c45"],[0,4,0,"#97a64c"],[6,20,8,"#8a9a43"],[12,34,18,"#7c8c3a"]])ie(n,[e/2+i-5,t-2,e/2+r,s+6,e/2+i+5,t-2],a)}},flowers:{w:70,h:50,draw(n,e,t){for(const[i,r,s]of[[-18,26,"#e9d36b"],[2,16,"#d9735c"],[20,28,"#e8e3d6"]])ne(n,[e/2+i,t-2,e/2+i,r],"#5b7a33",3),me(n,e/2+i,r,7,7,s),me(n,e/2+i,r,2.5,2.5,"#6b4a2e")}},reeds:{w:90,h:100,draw(n,e,t){for(const[i,r,s]of[[-12,-22,14],[-4,-6,4],[4,10,10],[12,26,22]])ne(n,[e/2+i,t-2,e/2+r,s+10],"#8a8a4a",4),me(n,e/2+r,s+18,4,10,"#6b4a2e")}},vein_copper_mined:{w:150,h:110,draw:yr("#6e685f","#8d867a")},vein_iron_mined:{w:160,h:115,draw:yr("#6e685f","#8d867a")},item_copper_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),Ts(n,[[24,36],[38,30],[40,44]],"#c47a3f","#e7a066")}},item_iron_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),Ts(n,[[24,36],[38,30],[40,44]],"#8f5a4a","#c08a74")}},item_gold_ore:{w:64,h:64,draw(n){ct(n,32,54,46,34,"#7d776d","#968f84","#615c54"),Ts(n,[[24,36],[38,30],[40,44]],"#d8b237","#fbe27a")}},item_iron_bar:{w:64,h:64,draw(n){ie(n,[10,40,22,26,56,26,54,40],"#c3cad2"),ie(n,[10,40,54,40,52,52,12,52],"#8a929c"),ie(n,[54,40,56,26,58,38,52,52],"#5b626b"),ne(n,[24,31,46,31],"#e4e9ee",3)}},item_iron_axe:{w:64,h:64,draw:n=>pn(n,"axe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_axe_m:{w:64,h:64,draw:n=>pn(n,"axe",!0,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe:{w:64,h:64,draw:n=>pn(n,"pickaxe",!1,"#5d6672","#aab3bd","#d3dae2")},item_iron_pickaxe_m:{w:64,h:64,draw:n=>pn(n,"pickaxe",!0,"#5d6672","#aab3bd","#d3dae2")},item_copper_bar:{w:64,h:64,draw(n){ie(n,[10,40,22,26,56,26,54,40],"#e7a066"),ie(n,[10,40,54,40,52,52,12,52],"#c47a3f"),ie(n,[54,40,56,26,58,38,52,52],"#9b5a2c"),ne(n,[24,31,46,31],"#f6c896",3)}},item_copper_axe:{w:64,h:64,draw:n=>pn(n,"axe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_axe_m:{w:64,h:64,draw:n=>pn(n,"axe",!0,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe:{w:64,h:64,draw:n=>pn(n,"pickaxe",!1,"#c47a3f","#f0b47a","#f6c896")},item_copper_pickaxe_m:{w:64,h:64,draw:n=>pn(n,"pickaxe",!0,"#c47a3f","#f0b47a","#f6c896")},furnace:{w:150,h:150,draw(n,e,t){const i=e/2,r=t-4;for(const[s,a]of[[-46,0],[-16,2],[16,2],[46,0]])ct(n,i+s,r+a,34,22,"#8d867a","#aea79a","#6e685f");ie(n,[i+14,30,i+34,30,i+36,70,i+12,70],"#9e6a48"),ie(n,[i+10,24,i+38,24,i+38,32,i+10,32],"#7f5236"),n.fillStyle="#b97c55",n.beginPath(),n.moveTo(i-58,r-16),n.bezierCurveTo(i-60,r-90,i+60,r-90,i+58,r-16),n.closePath(),n.fill(),me(n,i-22,r-64,16,9,"#d39a70"),n.fillStyle="#3b241a",n.beginPath(),n.moveTo(i-22,r-18),n.quadraticCurveTo(i,r-62,i+22,r-18),n.closePath(),n.fill(),n.fillStyle="#f08a2e",n.beginPath(),n.moveTo(i-16,r-18),n.quadraticCurveTo(i,r-48,i+16,r-18),n.closePath(),n.fill(),me(n,i,r-22,9,5,"#ffe08a")}},mine_entrance:{w:270,h:215,draw:Fb},mine_wall:{w:120,h:170,draw:ap},wall_copper:{w:120,h:170,draw:_c("#c47a3f","#e7a066")},wall_iron:{w:120,h:170,draw:_c("#8f5a4a","#c08a74")},wall_gold:{w:120,h:170,draw:_c("#d8b237","#fbe27a")},mine_hole:{w:130,h:70,draw(n,e,t){me(n,e/2,t-22,58,20,"#5a534a"),me(n,e/2,t-22,46,14,"#0f0b09");for(const[i,r,s]of[[-52,-14,18],[-30,-2,16],[0,2,18],[32,-2,15],[54,-14,17]])ct(n,e/2+i,t-22+r+10,s*1.3,s*.8,"#6e675d","#8a8378","#514b43");ne(n,[e/2-12,t-26,e/2-8,6],"#8a6440",5),ne(n,[e/2+12,t-26,e/2+16,6],"#8a6440",5);for(const i of[12,24,36])ne(n,[e/2-10,i,e/2+14,i],"#b48756",4)}},mine_up:{w:70,h:170,draw(n,e,t){me(n,e/2,t-6,30,8,"#3a342e"),ne(n,[e/2-16,t-6,e/2-12,4],"#8a6440",6),ne(n,[e/2+16,t-6,e/2+20,4],"#8a6440",6);for(let i=t-22;i>10;i-=22)ne(n,[e/2-14,i,e/2+18,i],"#b48756",5)}},mine_exit:{w:110,h:180,draw(n,e,t){me(n,e/2,t-10,50,13,"#d9c98f"),me(n,e/2,t-10,34,8,"#efe3b0"),ne(n,[e/2-16,t-8,e/2-12,4],"#8a6440",6),ne(n,[e/2+16,t-8,e/2+20,4],"#8a6440",6);for(let i=t-24;i>10;i-=22)ne(n,[e/2-14,i,e/2+18,i],"#b48756",5)}},fence:{w:110,h:84,draw:dd},fence_gate:{w:116,h:96,draw:(n,e,t)=>hd(n,e,t,!1)},fence_gate_open:{w:116,h:96,draw:(n,e,t)=>hd(n,e,t,!0)},stone_wall:{w:120,h:112,draw:Ob},lantern:{w:60,h:160,draw(n,e,t){const i=e/2;ie(n,[i-5,t-4,i-5,50,i+5,50,i+5,t-4],Ti),me(n,i,t-6,14,5,"#6e685f"),ne(n,[i,50,i,40],"#3a3530",3),ie(n,[i-16,18,i+16,18,i+14,50,i-14,50],"#3a3530"),ie(n,[i-12,22,i+12,22,i+10,46,i-10,46],"#ffd77a"),me(n,i,38,5,8,"#fff2c0"),ie(n,[i-20,18,i,4,i+20,18],"#4a443d"),ne(n,[i,22,i,46],"#3a3530",2)}},flower_bed:{w:130,h:90,draw(n,e,t){const i=t-4,r=[[22,30,"#e05a6a"],[40,18,"#f2c14b"],[58,28,"#d07ad8"],[76,16,"#e05a6a"],[94,26,"#f2f2f2"],[110,22,"#f2c14b"],[32,40,"#f2f2f2"],[86,38,"#d07ad8"]];for(const[s,a]of r)ne(n,[s,i-24,s+2,a+6],"#5d8a3a",3);for(const[s,a]of[[30,44],[66,40],[100,46]])ie(n,[s-10,i-22,s,a,s+10,i-22],"#6f9a44");for(const[s,a,o]of r){for(let c=0;c<5;c++)me(n,s+Math.cos(c*1.26)*5,a+Math.sin(c*1.26)*5,4,4,o);me(n,s,a,3,3,"#f7e08a")}ie(n,[4,i-26,e-4,i-26,e-8,i,8,i],Pi),ie(n,[4,i-26,e-4,i-26,e-4,i-20,4,i-20],Or),ne(n,[10,i-10,e-10,i-10],Ti,2)}},pressure_plate:{w:80,h:40,draw(n,e,t){ie(n,[6,t-4,e-6,t-4,e-14,t-22,14,t-22],"#a39c8f"),ie(n,[6,t-4,e-6,t-4,e-6,t-1,6,t-1],"#6e685f"),ne(n,[22,t-13,e-22,t-13],"#8a8378",2)}},flower_bed_flowers:{w:130,h:90,draw(n,e,t){const i=t-4,r=[[22,34,"#e05a6a"],[40,22,"#f2c14b"],[58,32,"#d07ad8"],[76,20,"#e05a6a"],[94,30,"#f2f2f2"],[110,26,"#f2c14b"],[32,46,"#f2f2f2"],[86,44,"#d07ad8"]];for(const[s,a]of r)ne(n,[s,i-6,s+2,a+6],"#5d8a3a",3);for(const[s,a]of[[30,50],[66,46],[100,52]])ie(n,[s-10,i-6,s,a,s+10,i-6],"#6f9a44");for(const[s,a,o]of r){for(let c=0;c<5;c++)me(n,s+Math.cos(c*1.26)*5,a+Math.sin(c*1.26)*5,4,4,o);me(n,s,a,3,3,"#f7e08a")}}},bench:{w:140,h:80,draw(n,e,t){const i=t-4;for(const r of[22,e-22])ie(n,[r-6,i,r-6,i-34,r+6,i-34,r+6,i],Ti);for(const r of[16,e-16])ie(n,[r-4,i-34,r-4,6,r+4,6,r+4,i-34],Ti);ie(n,[6,10,e-6,10,e-6,26,6,26],Pi),ne(n,[10,14,e-10,14],Or,2),ie(n,[2,i-40,e-2,i-40,e-6,i-28,6,i-28],Pi),ne(n,[8,i-37,e-8,i-37],Or,3)}},item_wood_floor:{w:64,h:64,draw:n=>{n.translate(6,6),Ml(n,an.Wood,52)}},item_cobble_path:{w:64,h:64,draw:n=>{n.translate(6,6),Ml(n,an.Cobble,52)}},ui_build:{w:64,h:64,draw(n){dd(n,54,44),n.save(),n.translate(18,14),ne(n,[10,44,32,10],"#8a6340",6),ie(n,[22,2,42,12,38,20,18,10],"#7d776d"),n.restore()}},vein_copper:{w:150,h:110,draw:yr("#c47a3f","#e7a066")},vein_iron:{w:160,h:115,draw:yr("#8f5a4a","#c08a74")},vein_gold:{w:160,h:115,draw:yr("#d8b237","#fbe27a")},vein_crystal:{w:150,h:120,draw:yr("#4fb8c9","#b6f1f7")},player:{w:120,h:112,draw:(n,e,t)=>Bo(n,e,t,!1)},player_eat:{w:120,h:112,draw:(n,e,t)=>Bo(n,e,t,!0)},player_strain:{w:120,h:112,draw:(n,e,t)=>Bo(n,e,t,!1,!0)}};function pn(n,e,t,i="#9a948a",r="#b9b3a8",s="#c9c4ba"){ie(n,[14,58,19,61,45,14,40,11],"#c79a62"),ne(n,[18,57,42,14],"#e2bb83",2);const a=t?"#e8c44a":r;e==="axe"?(ie(n,[30,10,50,2,60,20,56,32,40,30],i),ie(n,[50,2,60,20,56,32,54,18],a),ne(n,[44,8,50,24],s,2)):(ie(n,[6,20,20,9,40,5,60,10,62,17,42,13,24,17,10,27],i),ne(n,[42,7,60,11],a,3),ne(n,[8,22,20,12],a,3));for(const o of[0,1,2])ne(n,[31+o*2,24-o*4,41+o*2,28-o*4],xs[e],4);if(t){const l=[];for(let u=0;u<10;u++){const f=u%2?4.5:10,p=-Math.PI/2+u*Math.PI/5;l.push(13+Math.cos(p)*f,12+Math.sin(p)*f)}ie(n,l,"#f2cf4a")}}function Bo(n,e,t,i,r=!1){const s=e/2,a=t-6,o=()=>{const l=f=>s+f,u=f=>a-f;n.beginPath(),n.moveTo(l(-34),u(0)),n.bezierCurveTo(l(-58),u(2),l(-60),u(40),l(-46),u(64)),n.bezierCurveTo(l(-34),u(88),l(-16),u(98),l(0),u(98)),n.bezierCurveTo(l(16),u(98),l(34),u(88),l(46),u(64)),n.bezierCurveTo(l(60),u(40),l(58),u(2),l(34),u(0)),n.bezierCurveTo(l(20),u(-6),l(-20),u(-6),l(-34),u(0)),n.closePath()};n.fillStyle="#4b95ec",o(),n.fill(),n.save(),o(),n.clip(),n.fillStyle="#2f6fcc",n.beginPath(),n.rect(0,0,e,t),n.ellipse(s-12,a-58,58,56,0,0,Math.PI*2,!0),n.fill("evenodd"),n.restore(),n.fillStyle="#bfe0ff",n.beginPath(),n.ellipse(s-26,a-72,12,7,-.7,0,Math.PI*2),n.fill(),me(n,s-10,a-86,4,4,"#bfe0ff");const c=l=>{me(n,s-33,l,8,4.5,"#f39ab8"),me(n,s+33,l,8,4.5,"#f39ab8")};if(r){n.strokeStyle=Tr,n.lineWidth=5,n.lineCap="round",n.lineJoin="round";for(const l of[-1,1]){const u=s+l*18;n.beginPath(),n.moveTo(u-l*9,a-56),n.lineTo(u+l*6,a-49),n.lineTo(u-l*9,a-42),n.stroke()}me(n,s-33,a-33,10,5.5,"#ee7f9f"),me(n,s+33,a-33,10,5.5,"#ee7f9f"),n.lineWidth=3.5,n.beginPath(),n.moveTo(s-10,a-27);for(let l=1;l<=4;l++)n.lineTo(s-10+l*5,a-27+(l%2?-3:0));n.stroke();return}if(i){n.strokeStyle=Tr,n.lineWidth=5,n.lineCap="round",n.lineJoin="round";for(const l of[-18,18])n.beginPath(),n.moveTo(s+l-9,a-46),n.lineTo(s+l,a-55),n.lineTo(s+l+9,a-46),n.stroke();c(a-36),me(n,s,a-24,15,13,Tr),me(n,s,a-17,9,5,"#ef6f8e");return}for(const l of[-18,18])me(n,s+l,a-48,11,15,Tr),me(n,s+l-4,a-54,4.6,5,"#ffffff"),me(n,s+l+4,a-42,2.2,2.2,"#ffffff");c(a-30),n.strokeStyle=Tr,n.lineWidth=3.5,n.lineCap="round",n.beginPath(),n.arc(s,a-32,6,.2*Math.PI,.8*Math.PI),n.stroke()}function yr(n,e){return(t,i,r)=>{ct(t,i/2,r-2,i-14,r-14,"#7d776d","#968f84","#615c54"),Ts(t,[[i*.33,r*.5],[i*.55,r*.35],[i*.62,r*.68],[i*.42,r*.78]],n,e)}}function cp(n){const e=Oo+2,t=document.createElement("canvas");t.width=n.w+e*2,t.height=n.h+e*2;const i=t.getContext("2d");i.translate(e,e),n.draw(i,n.w,n.h);const r=document.createElement("canvas");r.width=t.width,r.height=t.height;const s=r.getContext("2d");s.drawImage(t,0,0),s.globalCompositeOperation="source-in",s.fillStyle=Tr,s.fillRect(0,0,r.width,r.height);const a=document.createElement("canvas");a.width=t.width,a.height=t.height;const o=a.getContext("2d");for(let c=0;c<16;c++){const l=c/16*Math.PI*2;o.drawImage(r,Math.cos(l)*Oo,Math.sin(l)*Oo)}return o.drawImage(t,0,0),a}const pd=new Map;function lp(n){let e=pd.get(n);if(e)return e;const t=qr[n];if(!t)throw new Error(`unknown sprite: ${n}`);const i=cp(t),r=new Hs(i);return r.colorSpace=zt,r.anisotropy=4,e={texture:r,aspect:i.height/i.width,baseOffset:(Oo+2)/i.height},pd.set(n,e),e}function Bb(n){const e=qr[n];if(!e)throw new Error(`unknown sprite: ${n}`);return cp(e)}const As=12,Dt={uYaw:{value:0},uStretch:{value:1},uTint:{value:new it(1,1,1)},uDesat:{value:0},uLights:{value:Array.from({length:As},()=>new Mt)},uLightN:{value:0},uVig:{value:0},uRes:{value:new ft(1,1)},uLightCore:{value:new Array(As).fill(0)}};function vn(n,e){n.onBeforeCompile=t=>{t.uniforms.uTint=Dt.uTint,t.uniforms.uDesat=Dt.uDesat,t.uniforms.uLights=Dt.uLights,t.uniforms.uLightN=Dt.uLightN,t.uniforms.uLightCore=Dt.uLightCore,t.uniforms.uVig=Dt.uVig,t.uniforms.uRes=Dt.uRes,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLW;
varying float vLH;`).replace("#include <project_vertex>",`#include <project_vertex>
         vec4 lwp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           lwp = instanceMatrix * lwp;
         #endif
         vec4 lww = modelMatrix * lwp;
         vLW = lww.xz;
         vLH = lww.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uTint;
         uniform float uDesat;
         uniform vec4 uLights[${As}];
         uniform int uLightN;
         uniform float uLightCore[${As}];
         uniform float uVig;
         uniform vec2 uRes;
         varying vec2 vLW;
         varying float vLH;`).replace("#include <map_fragment>",`#include <map_fragment>
         #ifndef EMISSIVE
         // warm light pools: full near the source, soft edge; they only show as it gets dark
         float L = 0.0;
         for (int i = 0; i < ${As}; i++) {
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
         #endif`),e==null||e(t)}}const md=new Map,fp=new Set(["fire_flame","ember"]);function up(n){fp.add(n)}function kb(n,e=!1){const t=e?`${n}|ghost`:n,i=md.get(t);if(i)return i;const r=lp(n).texture,s=e?new jt({map:r,alphaTest:.1,transparent:!0,opacity:.6,depthWrite:!1,side:An}):new jt({map:r,alphaTest:.5,side:An});return fp.has(n)&&(s.defines={EMISSIVE:""}),vn(s,a=>{a.uniforms.uYaw=Dt.uYaw,a.uniforms.uStretch=Dt.uStretch,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aScale;
attribute float aSquash;
uniform float uYaw;
uniform float uStretch;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
         transformed.x *= aScale;
         transformed.y *= abs(aScale) * uStretch * aSquash;
         float cy = cos(uYaw), sy = sin(uYaw);
         transformed = vec3(transformed.x * cy, transformed.y, -transformed.x * sy);`)}),s.customProgramCacheKey=()=>"billboard",md.set(t,s),s}const So=new _t;class Ws{constructor(e,t,i=64,r,s=!1){Z(this,"mesh");Z(this,"scales");Z(this,"squashes");Z(this,"free",[]);Z(this,"used",0);this.scene=e,this.key=t,this.capacity=i,this.bounds=r,this.ghost=s,this.mesh=this.build(i),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")}build(e,t){const i=lp(this.key),r=new Ui(1,i.aspect);r.translate(0,i.aspect/2-i.aspect*i.baseOffset,0);const s=new Float32Array(e),a=new Float32Array(e).fill(1),o=new sh(r,kb(this.key,this.ghost),e);if(t){const c=t.geometry.getAttribute("aScale");s.set(c.array),a.set(t.geometry.getAttribute("aSquash").array);for(let l=0;l<t.count;l++)t.getMatrixAt(l,So),o.setMatrixAt(l,So);this.scene.remove(t),t.geometry.dispose()}return r.setAttribute("aScale",new Wo(s,1)),r.setAttribute("aSquash",new Wo(a,1)),o.count=t?t.count:0,o.frustumCulled=!!this.bounds,this.bounds&&(o.boundingSphere=this.bounds.clone()),this.scene.add(o),o}add(e,t,i,r){let s=this.free.pop();return s===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh),this.scales=this.mesh.geometry.getAttribute("aScale"),this.squashes=this.mesh.geometry.getAttribute("aSquash")),s=this.used++,this.mesh.count=this.used),this.set(s,e,t,i,r),s}set(e,t,i,r,s){So.makeTranslation(t,i,r),this.mesh.setMatrixAt(e,So),this.mesh.instanceMatrix.needsUpdate=!0,this.scales.setX(e,s),this.scales.needsUpdate=!0}get material(){return this.mesh.material}setSquash(e,t){this.squashes.setX(e,t),this.squashes.needsUpdate=!0}remove(e){this.scales.setX(e,0),this.scales.needsUpdate=!0,this.free.push(e)}}const Qt=8,dp={[Rt.Water]:[52,86,96],[Rt.Sand]:[196,172,122],[Rt.Grass]:[122,128,68],[Rt.Forest]:[78,92,52],[Rt.Rocky]:[128,116,98],[Rt.MineFloor]:[92,84,74],[Rt.MineRock]:[26,22,20]},zb={[Rt.Water]:["rgba(120,170,180,0.25)"],[Rt.Sand]:["rgba(150,125,85,0.5)","rgba(225,205,160,0.5)"],[Rt.Grass]:["rgba(90,100,45,0.6)","rgba(150,155,85,0.5)"],[Rt.Forest]:["rgba(55,66,36,0.7)","rgba(100,90,50,0.45)"],[Rt.Rocky]:["rgba(95,86,72,0.6)","rgba(160,150,130,0.5)"],[Rt.MineFloor]:["rgba(64,58,50,0.6)","rgba(125,115,100,0.45)"],[Rt.MineRock]:["rgba(10,8,8,0.5)"]};class Hb{constructor(e){Z(this,"mesh");Z(this,"base");Z(this,"canvas");Z(this,"g");Z(this,"texture");Z(this,"onChange");this.world=e;const t=e.size;this.base=Vb(e),this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=t*Qt,this.g=this.canvas.getContext("2d"),this.g.drawImage(this.base,0,0);for(const s of e.objects)s&&this.paintShadow(s);this.texture=new Hs(this.canvas),this.texture.colorSpace=zt,this.texture.anisotropy=8;const i=new Ui(t,t);i.rotateX(-Math.PI/2),i.translate(t/2,0,t/2);const r=new jt({map:this.texture});vn(r),this.mesh=new Zt(i,r)}paintShadow(e){if(e.def.shadow<=0)return;const t=e.def.shadow*e.scale*.85*Qt,i=e.x*Qt,r=e.z*Qt,s=this.g.createRadialGradient(i,r,t*.1,i,r,t);s.addColorStop(0,"rgba(20,14,8,0.5)"),s.addColorStop(.6,"rgba(20,14,8,0.32)"),s.addColorStop(1,"rgba(20,14,8,0)"),this.g.fillStyle=s,this.g.fillRect(i-t,r-t,t*2,t*2)}refreshAround(e,t){var c;(c=this.onChange)==null||c.call(this);const i=2,r=(e-i)*Qt,s=(t-i)*Qt,a=(i*2+1)*Qt,o=this.g;o.save(),o.beginPath(),o.rect(r,s,a,a),o.clip(),o.drawImage(this.base,r,s,a,a,r,s,a,a);for(let l=-i-2;l<=i+2;l++)for(let u=-i-2;u<=i+2;u++){const f=this.world.objectAt(e+u,t+l);f&&this.paintShadow(f)}o.restore(),this.texture.needsUpdate=!0}}function Vb(n){const e=n.size,t=document.createElement("canvas");t.width=t.height=e;const i=t.getContext("2d"),r=i.createImageData(e,e);for(let o=0;o<e;o++)for(let c=0;c<e;c++){const l=n.groundAt(c,o),[u,f,p]=dp[l],h=(ti(c,o,7)-.5)*14,_=(o*e+c)*4;r.data[_]=u+h,r.data[_+1]=f+h,r.data[_+2]=p+h,r.data[_+3]=255}i.putImageData(r,0,0);const s=document.createElement("canvas");s.width=s.height=e*Qt;const a=s.getContext("2d");a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(t,0,0,e*Qt,e*Qt);for(let o=0;o<e;o++)for(let c=0;c<e;c++){const l=zb[n.groundAt(c,o)];for(let u=0;u<3;u++){const f=ti(c*3+u,o,31);if(f>.55)continue;a.fillStyle=l[u%l.length];const p=c*Qt+ti(c,o*3+u,5)*Qt,h=o*Qt+ti(c+u,o,9)*Qt;a.fillRect(p,h,1+(f*4|0)%2,1)}}return s}function Gb(n){const e=new Ui(n.size*6,n.size*6);e.rotateX(-Math.PI/2),e.translate(n.size/2,-.02,n.size/2);const t=dp[Rt.Water],i=new jt({color:new it(`rgb(${t[0]},${t[1]},${t[2]})`)});return vn(i),new Zt(e,i)}function Wb(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(20,14,8,0.55)"),t.addColorStop(.6,"rgba(20,14,8,0.35)"),t.addColorStop(1,"rgba(20,14,8,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Hs(n)}const yo=new _t,Xb=new _t().makeScale(0,0,0);class $b{constructor(e,t){Z(this,"mesh");Z(this,"free",[]);Z(this,"used",0);Z(this,"material");Z(this,"geometry");this.scene=e,this.capacity=t,this.geometry=new Ui(1,1),this.geometry.rotateX(-Math.PI/2),this.material=new jt({map:Wb(),transparent:!0,depthWrite:!1}),vn(this.material),this.mesh=this.build(t)}build(e,t){const i=new sh(this.geometry,this.material,e);if(i.frustumCulled=!1,i.renderOrder=1,i.count=0,t){for(let r=0;r<t.count;r++)t.getMatrixAt(r,yo),i.setMatrixAt(r,yo);i.count=t.count,this.scene.remove(t)}return this.scene.add(i),i}add(e,t,i){let r=this.free.pop();return r===void 0&&(this.used>=this.capacity&&(this.capacity*=2,this.mesh=this.build(this.capacity,this.mesh)),r=this.used++,this.mesh.count=this.used),this.move(r,e,t,i),r}move(e,t,i,r){yo.makeScale(r*2,1,r*1.4).setPosition(t,.02,i),this.mesh.setMatrixAt(e,yo),this.mesh.instanceMatrix.needsUpdate=!0}remove(e){this.mesh.setMatrixAt(e,Xb),this.mesh.instanceMatrix.needsUpdate=!0,this.free.push(e)}}const Yn=16,_d=5,qb=1.6;class Yb{constructor(e,t,i){Z(this,"chunks",new Map);Z(this,"handles",new WeakMap);Z(this,"lights",new Set);this.scene=e,this.world=t,this.ground=i;const r=new Map;for(const s of t.objects){if(!s)continue;const a=`${this.chunkId(s.tx,s.tz)}|${s.sprite??s.def.sprite}`;r.set(a,(r.get(a)??0)+1)}for(const[s,a]of r){const[o,c]=s.split("|");this.batch(Number(o),c,a+8)}for(const s of t.objects)s&&this.addSprite(s)}chunkId(e,t){const i=Math.ceil(this.world.size/Yn);return Math.floor(t/Yn)*i+Math.floor(e/Yn)}batch(e,t,i=16){let r=this.chunks.get(e);r||this.chunks.set(e,r=new Map);let s=r.get(t);if(!s){const a=Math.ceil(this.world.size/Yn),o=e%a*Yn+Yn/2,c=Math.floor(e/a)*Yn+Yn/2,l=Yn/2+qb,u=new Kr(new X(o,_d/2,c),Math.hypot(l,l,_d/2));r.set(t,s=new Ws(this.scene,t,i,u))}return s}addSprite(e){if(e.def.structure&&!e.def.overlay)return;const t=this.batch(this.chunkId(e.tx,e.tz),e.def.overlay??e.sprite??e.def.sprite),i=e.def.width*e.scale,r=t.add(e.x,0,e.z,e.flip?-i:i);let s;if(e.def.glow){const a=this.batch(this.chunkId(e.tx,e.tz),e.def.glow);a.mesh.renderOrder=1,s={batch:a,slot:a.add(e.x,0,e.z,e.flip?-i:i)}}this.handles.set(e,{batch:t,slot:r,glow:s}),e.def.light&&this.lights.add(e)}setTransform(e,t,i,r,s){var c;const a=this.handles.get(e);if(!a)return;const o=e.def.width*e.scale*s;a.batch.set(a.slot,t,i,r,e.flip?-o:o),(c=a.glow)==null||c.batch.set(a.glow.slot,t,i,r,e.flip?-o:o)}resetTransform(e){this.setTransform(e,e.x,0,e.z,1)}add(e){this.addSprite(e),this.ground.refreshAround(e.tx,e.tz)}remove(e){var i;const t=this.handles.get(e);t&&(t.batch.remove(t.slot),(i=t.glow)==null||i.batch.remove(t.glow.slot),this.handles.delete(e),this.lights.delete(e),this.ground.refreshAround(e.tx,e.tz))}}const ke=128;function sr(n){const e=document.createElement("canvas");e.width=e.height=ke,n(e.getContext("2d"));const t=new Hs(e);return t.colorSpace=zt,t.wrapS=t.wrapT=Ho,t.anisotropy=8,t}function jb(){return sr(n=>{n.fillStyle="#5f594f",n.fillRect(0,0,ke,ke);const e=4,t=ke/e;for(let i=0;i<e;i++){const r=i%2?0:ke/4;for(let s=-ke/2+r;s<ke;s+=ke/2){const a=["#938c7f","#8a8376","#9b9487","#857e72"][i*3+Math.round(s)&3];n.fillStyle=a,n.beginPath(),n.roundRect(s+3,i*t+3,ke/2-6,t-6,7),n.fill(),n.fillStyle="rgba(255,250,235,0.16)",n.fillRect(s+7,i*t+5,ke/2-18,4)}}})}function Zb(){return sr(n=>{n.fillStyle="#9a6f43",n.fillRect(0,0,ke,ke),n.strokeStyle="rgba(70,45,25,0.4)",n.lineWidth=2;for(let e=10;e<ke;e+=18)n.beginPath(),n.moveTo(0,e),n.bezierCurveTo(ke/3,e-4,2*ke/3,e+4,ke,e),n.stroke();n.fillStyle="rgba(255,230,180,0.12)",n.fillRect(0,0,ke,10)})}function Kb(){return sr(n=>{n.fillStyle="#a4784a",n.fillRect(0,0,ke,ke),n.fillStyle="#5e4026";for(let e=0;e<ke;e+=ke/4)n.fillRect(e,0,4,ke);n.fillStyle="rgba(255,230,180,0.12)";for(let e=8;e<ke;e+=ke/4)n.fillRect(e,0,5,ke)})}function Jb(){return sr(n=>{n.fillStyle="#ebe1cb",n.fillRect(0,0,ke,ke),n.fillStyle="rgba(160,140,110,0.18)";for(let i=0;i<40;i++)n.fillRect(i*53%ke,i*31%ke,3,2);const e="#5b3b22",t=9;n.fillStyle=e,n.fillRect(0,0,ke,t),n.fillRect(0,ke-t,ke,t),n.fillRect(0,ke/2-t/2,ke,t),n.fillRect(0,0,t/2,ke),n.fillRect(ke-t/2,0,t/2,ke),n.strokeStyle=e,n.lineWidth=t,n.beginPath(),n.moveTo(t,t),n.lineTo(ke/2,ke/2),n.moveTo(ke-t,t),n.lineTo(ke/2,ke/2),n.stroke()})}function Qb(){return sr(n=>{n.fillStyle="#7a5434",n.fillRect(0,0,ke,ke),n.strokeStyle="rgba(50,30,15,0.45)",n.lineWidth=3;for(let e=6;e<ke;e+=14)n.beginPath(),n.moveTo(e,0),n.bezierCurveTo(e+4,ke/3,e-4,2*ke/3,e+2,ke),n.stroke();n.fillStyle="rgba(255,220,170,0.12)",n.fillRect(0,0,18,ke)})}function hp(n,e,t=ke){if(e===1){n.fillStyle="#c9a457",n.fillRect(0,0,t,t);for(let i=0;i<4;i++){const r=i*t/4;n.fillStyle=i%2?"#bf9a4d":"#d3ae60",n.fillRect(0,r,t,t/4-3),n.strokeStyle="rgba(120,85,35,0.5)",n.lineWidth=2;for(let s=2;s<t;s+=6)n.beginPath(),n.moveTo(s,r+2),n.lineTo(s+2,r+t/4-4),n.stroke();n.fillStyle="rgba(90,60,25,0.55)",n.fillRect(0,r+t/4-3,t,3)}}else{n.fillStyle="#7d3b26",n.fillRect(0,0,t,t);const i=5,r=t/i,s=6,a=t/s;for(let o=0;o<i;o++)for(let c=-1;c<s+1;c++){const l=c*a+(o%2?a/2:0),u=o*r;n.fillStyle=["#b65a3a","#a9512f","#bd6644"][(o+c+3)%3],n.beginPath(),n.moveTo(l+1,u),n.lineTo(l+a-1,u),n.lineTo(l+a-1,u+r*.6),n.quadraticCurveTo(l+a/2,u+r*1.05,l+1,u+r*.6),n.closePath(),n.fill(),n.fillStyle="rgba(255,220,190,0.18)",n.fillRect(l+3,u+2,a*.3,r*.35)}}}function eM(){return sr(n=>{n.fillStyle="#ffffff",n.fillRect(0,0,ke,ke),n.fillStyle="rgba(0,0,0,0.07)";for(let e=0;e<ke;e+=6)n.fillRect(e,0,2,ke),n.fillRect(0,e+3,ke,2)})}const Tn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255),ds={top:1,px:.78,nx:.9,pz:.86,nz:.7};function gd(n,e,t,i,r,s,a,o=1,c=1,l=[1,1,1]){const u=(f,p,h)=>{for(const _ of[0,1,2,0,2,3])n.pos.push(...f[_]),n.uv.push(p[_][0]/o,p[_][1]/c),n.col.push(h*l[0],h*l[1],h*l[2])};u([[e,r,s],[e,r,a],[t,r,a],[t,r,s]],[[e,s],[e,a],[t,a],[t,s]],ds.top),u([[e,i,a],[t,i,a],[t,r,a],[e,r,a]],[[e,i],[t,i],[t,r],[e,r]],ds.pz),u([[t,i,s],[e,i,s],[e,r,s],[t,r,s]],[[t,i],[e,i],[e,r],[t,r]],ds.nz),u([[t,i,a],[t,i,s],[t,r,s],[t,r,a]],[[a,i],[s,i],[s,r],[a,r]],ds.px),u([[e,i,s],[e,i,a],[e,r,a],[e,r,s]],[[s,i],[a,i],[a,r],[s,r]],ds.nx)}const vd=new Set(["wall","battlement","timber"]),pp={wall:1.35,battlement:1.55,timber:1.8,window:1.8},Sl=.32;function yi(n,e,t,i,r,s,a){const o=pp[e];if(e==="timber"){n("timber",t,i,0,o,r,s,1,o),n("wood",t-.04,i+.04,o,o+.09,r-.04,s+.04,1,.5);return}const c=.08;if(n("stone",t,i,0,o,r,s,1,1),n("cap",t-c,i+c,o,o+.12,r-c,s+c),e==="battlement"){const l=a?t:r,u=a?i:s,f=u-l,p=Math.max(1,Math.round(f/.5)),h=f/p,_=Math.min(h*.56,.36);for(let g=0;g<p;g++){const m=l+h*(g+.5);a?n("stone",m-_/2,m+_/2,o+.12,o+.46,r-.02,s+.02,1,1):n("stone",t-.02,i+.02,o+.12,o+.46,m-_/2,m+_/2,1,1)}}}function Ar(n,e,t,i,r){const s=Math.max(1,Math.round((t-e)/.2)+1),a=s>1?(t-e)/(s-1):0;for(let o=0;o<s;o++){const c=e+a*o,l=.095,u=1.42+Math.round(c*5)*37%11*.012,f=(p,h,_)=>r?n("bark",c-_,c+_,p,h,i-_,i+_,.3,1):n("bark",i-_,i+_,p,h,c-_,c+_,.3,1);f(0,u,l),f(u,u+.1,l*.62),f(u+.1,u+.18,l*.28)}}function gc(n,e,t,i,r,s,a=0){const o=t+.5,c=i+.5,[l,u,f,p]=r;if(n==="table"||n==="stool"||n==="bookshelf"||n==="crate"||n==="bed"||n==="canopy_bed"||n==="stall"){const h=[0,1,0,-1][a],_=[1,0,-1,0][a],g=h===0,m=(x,E,M,P,C,A,w,b=1,v=1,y)=>{const L=g?_:h,z=L*P,V=L*C,D=Math.min(z,V),I=Math.max(z,V);g?s(x,o+E,o+M,A,w,c+D,c+I,b,v,y):s(x,o+D,o+I,A,w,c+E,c+M,b,v,y)},d=(x,E,M,P=.035)=>{for(const C of[-x+P,x-P])for(const A of[-E+P,E-P])m("wood",C-P,C+P,A-P,A+P,0,M,.2,.5)};if(n==="stall"){m("door",-.56,.56,.02,.32,0,.82,1.1,.82),m("wood",-.56-.04,.56+.04,-.02,.38,.82,.88,1,.5);for(const w of[-.56,.56-.07])for(const b of[-.4,.3])m("wood",w,w+.07,b,b+.07,0,b<0?2.05:1.75,.2,1);const E=Tn("#b8343c"),M=Tn("#f1ead8"),P=7,C=(2*.56+.16)/P,A=[[-.48,-.16,2.02],[-.16,.14,1.9],[.14,.44,1.78]];for(const[w,b,v]of A)for(let y=0;y<P;y++)m("fabric",-.56-.08+y*C,-.56-.08+(y+1)*C,w,b,v,v+.07,1,1,y%2?M:E);for(let w=0;w<P;w++)m("fabric",-.56-.08+w*C,-.56-.08+(w+1)*C,.42,.45,1.66,1.78,1,1,w%2?M:E)}else if(n==="table")d(.46,.28,.7,.04),m("wood",-.5,.5,-.31,.31,.7,.78,1,.5);else if(n==="stool")d(.16,.16,.42,.03),m("wood",-.19,.19,-.19,.19,.42,.48,.5,.5);else if(n==="bookshelf"){m("wood",-.44,.44,-.18,-.18+.04,0,1.7,1,1),m("wood",-.44,-.44+.05,-.18,.16,0,1.7,.5,1),m("wood",.44-.05,.44,-.18,.16,0,1.7,.5,1);const C=[0,.42,.84,1.26,1.7-.05];for(const w of C)m("wood",-.44,.44,-.18,.16,w,w+.05,1,.5);const A=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let w=0;w<4;w++){let b=-.38,v=w*5;for(;b<.44-.1;){const y=.045+v*13%5*.008,L=.24+v*7%4*.035;v*11%9!==0&&m("paint",b,b+y,-.18+.06,.16-.02,C[w]+.05,C[w]+.05+L,1,1,Tn(A[v%A.length])),b+=y+.01,v++}}}else if(n==="crate"){m("door",-.34,.34,-.34,.34,0,.68,.7,.7);for(const M of[0,.68-.06])m("wood",-.34-.01,.34+.01,-.34-.01,.34+.01,M,M+.06,.7,.3);m("wood",-.34-.01,.34+.01,-.03,.03,.68-.001,.68+.02,.7,.3)}else{const P=Tn("#a8323a"),C=Tn("#efe8da");if(n==="bed")m("straw",-.32,.32,-.48,.46,0,.18,.8,.8),m("fabric",-.32+.02,.32-.02,-.48+.3,.46-.02,.18,.21,1,1,Tn("#6f8a5a")),m("fabric",-.32+.07,.32-.07,-.48+.04,-.48+.24,.18,.25,1,1,C);else{m("wood",-.32-.02,.32+.02,-.48,.46,.12,.3,1,.5),m("fabric",-.32+.02,.32-.02,-.48+.06,.46-.02,.3,.42,1,1,C),m("fabric",-.32,.32,-.48+.36,.46,.42,.46,1,1,P),m("fabric",-.32+.06,.32-.06,-.48+.08,-.48+.3,.42,.5,1,1,C),m("wood",-.32-.02,.32+.02,-.48-.04,-.48,.12,.8,1,.6);for(const A of[-.32-.02,.32-.04])for(const w of[-.48-.04,.46-.06])m("wood",A,A+.06,w,w+.06,0,1.95,.2,1);m("fabric",-.32-.06,.32+.06,-.48-.08,.46+.04,1.95,2.02,1,1,P);for(const A of[-.32-.06,.32+.02])m("fabric",A,A+.04,-.48-.08,-.48+.3,1.3,1.95,1,1,P)}}return}if(n==="bench"){const h=[0,1,0,-1][a],_=[1,0,-1,0][a],g=h===0,m=.55,d=.2,x=(P,C,A,w,b,v,y=1,L=.5)=>g?s("wood",o+P,o+C,b,v,c+A,c+w,y,L):s("wood",o+A,o+w,b,v,c+P,c+C,y,L),E=g?_:h;x(-m,m,-d,d,.36,.44);for(const P of[-m+.08,m-.14])for(const C of[-d+.04,d-.1])x(P,P+.06,C,C+.06,0,.36,.3,.4);const M=-E*(d-.03);for(const P of[-m+.06,m-.12])x(P,P+.06,Math.min(M,M-E*.06),Math.max(M,M-E*.06),.44,.86,.3,.4);x(-m,m,Math.min(M,M-E*.05),Math.max(M,M-E*.05),.64,.84);return}if(n==="planter"){const h=a%2===0,_=(A,w,b,v,y,L,z,V=1,D=1,I)=>h?s(A,o+w,o+b,L,z,c+v,c+y,V,D,I):s(A,o+v,o+y,L,z,c+w,c+b,V,D,I),g=.5,m=.32,d=.3,x=.06,E=d-.05;_("wood",-g,g,-m,-m+x,0,d,1,.5),_("wood",-g,g,m-x,m,0,d,1,.5),_("wood",-g,-g+x,-m+x,m-x,0,d,1,.5),_("wood",g-x,g,-m+x,m-x,0,d,1,.5),_("soil",-g+x,g-x,-m+x,m-x,0,E);const M=Tn("#4f7f32"),P=Tn("#6f9a44"),C=Tn("#f7e08a");for(const[A,w,b,v]of tM){const y=Tn(v),L=E+b;_("paint",A-.012,A+.012,w-.012,w+.012,E,L,1,1,M),_("paint",A-.07,A,w-.015,w+.015,E+b*.3,E+b*.3+.025,1,1,P),_("paint",A,A+.06,w-.015,w+.015,E+b*.5,E+b*.5+.025,1,1,P),_("paint",A-.055,A+.055,w-.055,w+.055,L,L+.035,1,1,y),_("paint",A-.02,A+.02,w-.02,w+.02,L+.035,L+.05,1,1,C)}return}if(n==="plate"){const _=e?.022:.07;s("cap",o-.36,o+.36,0,_,c-.36,c+.36);return}if(n==="battlement"||n==="timber"){const h=Sl;l&&yi(s,n,o,o+.5,c-h,c+h,!0),u&&yi(s,n,o-.5,o,c-h,c+h,!0),f&&yi(s,n,o-h,o+h,c,c+.5,!1),p&&yi(s,n,o-h,o+h,c-.5,c,!1),yi(s,n,o-h,o+h,c-h,c+h,!0);return}if(n==="tower"){s("stone",o-.6,o+.6,0,2.5,c-.6,c+.6,1,1),s("cap",o-.6-.08,o+.6+.08,2.5,2.5+.12,c-.6-.08,c+.6+.08);const g=.11,m=.09;for(const x of[-.6+.05+g,0,.6-.05-g])s("stone",o+x-g,o+x+g,2.5+.12,2.5+.5,c-.6-.06,c-.6-.06+2*m,1,1),s("stone",o+x-g,o+x+g,2.5+.12,2.5+.5,c+.6+.06-2*m,c+.6+.06,1,1),!(Math.abs(x)>.01)&&(s("stone",o-.6-.06,o-.6-.06+2*m,2.5+.12,2.5+.5,c+x-g,c+x+g,1,1),s("stone",o+.6+.06-2*m,o+.6+.06,2.5+.12,2.5+.5,c+x-g,c+x+g,1,1));const d=Tn("#2a2420");s("paint",o-.035,o+.035,1.4,1.85,c+.6,c+.6+.012,1,1,d),s("paint",o-.035,o+.035,1.4,1.85,c-.6-.012,c-.6,1,1,d),s("paint",o+.6,o+.6+.012,1.4,1.85,c-.035,c+.035,1,1,d),s("paint",o-.6-.012,o-.6,1.4,1.85,c-.035,c+.035,1,1,d);return}if(n==="palisade"){const h=l||u||f||p;l&&Ar(s,o,o+.5,c,!0),u&&Ar(s,o-.5,o,c,!0),f&&Ar(s,c,c+.5,o,!1),p&&Ar(s,c-.5,c,o,!1),h||Ar(s,o-.3,o+.3,c,!0);return}if(n==="window"){const h=!l&&!u&&(f||p),_=Sl,g=pp.window,m=.7,d=1.36,x=.3,E=(P,C,A,w)=>h?s("timber",o-_,o+_,A,w,c+P,c+C,1,g):s("timber",o+P,o+C,A,w,c-_,c+_,1,g);E(-.5,.5,0,m),E(-.5,.5,d,g),E(-.5,-x,m,d),E(x,.5,m,d);const M=(P,C,A,w,b,v,y="wood")=>h?s(y,o+b,o+v,A,w,c+P,c+C,.5,.5):s(y,o+P,o+C,A,w,c+b,c+v,.5,.5);if(M(-.54,.54,g,g+.09,-_-.04,_+.04),M(-x-.04,x+.04,m-.05,m,-_-.07,_+.07),!e)M(-x,0,m,d,-.03,.03,"door"),M(0,x,m,d,-.03,.03,"door");else for(const P of[-1,1])M(-x-.3,-x,m,d,P*(_+.01),P*(_+.05),"door"),M(x,x+.3,m,d,P*(_+.01),P*(_+.05),"door");return}if(n==="wall"){const m=[];l&&m.push([o,o+.5,c-.32,c+.32]),u&&m.push([o-.5,o,c-.32,c+.32]),f&&m.push([o-.32,o+.32,c,c+.5]),p&&m.push([o-.32,o+.32,c-.5,c]),m.push([o-.32,o+.32,c-.32,c+.32]);for(const[d,x,E,M]of m)s("stone",d,x,0,1.35,E,M,1,1),s("cap",d-(d===o-.32?.08:0),x+(x===o+.32?.08:0),1.35,1.35+.12,E-(E===c-.32?.08:0),M+(M===c+.32?.08:0))}else if(n==="fence"){s("wood",o-.07,o+.07,0,1.1,c-.07,c+.07,.3,1.1);const _=[];l&&_.push([1,0]),u&&_.push([-1,0]),f&&_.push([0,1]),p&&_.push([0,-1]),_.length||_.push([1,0],[-1,0]);for(const[g,m]of _)for(const d of[.42,.82]){const M=_.length===2&&!l&&!u&&!f&&!p?.45:.5,P=o+Math.min(0,g)*M,C=o+Math.max(0,g)*M,A=c+Math.min(0,m)*M,w=c+Math.max(0,m)*M;s("wood",g?P:o-.035,g?C:o+.035,d-.07,d+.07,m?A:c-.035,m?w:c+.035,1,.5)}}else{const h=!l&&!u&&(f||p),_=.08,g=.04;for(const m of[-.46,.46]){const d=h?o:o+m,x=h?c+m:c;s("wood",d-_,d+_,0,1.2,x-_,x+_,.3,1.2)}e?h?s("door",o,o+.76,.12,1,c-.38-g,c-.38+g,.76,.88):s("door",o-.38-g,o-.38+g,.12,1,c,c+.76,.76,.88):h?s("door",o-g,o+g,.12,1,c-.38,c+.38,.76,.88):s("door",o-.38,o+.38,.12,1,c-g,c+g,.76,.88)}}const tM=[[-.33,-.1,.2,"#e05a6a"],[-.18,.12,.26,"#f2c14b"],[-.04,-.08,.3,"#d07ad8"],[.1,.1,.22,"#f2f2f2"],[.24,-.12,.27,"#e05a6a"],[.36,.08,.2,"#f2c14b"],[-.3,.14,.16,"#f2f2f2"],[.2,.15,.17,"#d07ad8"]],nM=new Set,yl=new Set(["fence","gate","wall","palisade","battlement","timber","window","tower"]);function iM(n,e){let t=null,i=26;for(let r=-5;r<=5;r++)for(let s=-5;s<=5;s++){const a=n.objectAt(e.tx+s,e.tz+r);a!=null&&a.def.burns&&s*s+r*r<i&&(t=a,i=s*s+r*r)}return t?Pb(e.tx,e.tz,t.x,t.z):0}const Eo=.035;class rM{constructor(e){Z(this,"group",new Pr);Z(this,"dirty",!0);Z(this,"meshes",[]);Z(this,"mats");Z(this,"ink");this.world=e;const t=a=>{const o=new jt({map:a,vertexColors:!0});return vn(o),o},i=new jt({color:"#a39c8f",vertexColors:!0});vn(i);const r=new jt({color:"#5a3d26",vertexColors:!0});vn(r);const s=new jt({vertexColors:!0});vn(s),this.mats={stone:t(jb()),cap:i,wood:t(Zb()),door:t(Kb()),soil:r,paint:s,timber:t(Jb()),bark:t(Qb()),fabric:t(eM()),straw:t(sr(a=>hp(a,1)))},this.ink=new jt({color:"#2a2420",side:Kt}),vn(this.ink)}update(){if(!this.dirty)return;this.dirty=!1;for(const f of this.meshes)this.group.remove(f),f.geometry.dispose();this.meshes=[];const e={stone:{pos:[],uv:[],col:[]},cap:{pos:[],uv:[],col:[]},wood:{pos:[],uv:[],col:[]},door:{pos:[],uv:[],col:[]},soil:{pos:[],uv:[],col:[]},paint:{pos:[],uv:[],col:[]},timber:{pos:[],uv:[],col:[]},bark:{pos:[],uv:[],col:[]},fabric:{pos:[],uv:[],col:[]},straw:{pos:[],uv:[],col:[]}},t={pos:[],uv:[],col:[]},i=(f,p,h,_,g,m,d,x=1,E=1,M)=>{gd(e[f],p,h,_,g,m,d,x,E,M),f!=="paint"&&gd(t,p-Eo,h+Eo,_,g-.002,m-Eo,d+Eo)},r=this.world,s=f=>f&&yl.has(f.def.structure)?f.def.structure:void 0,a=(f,p)=>s(r.objectAt(f,p)),o=new Set,c=Sl,l=(f,p,h,_)=>{for(const g of[.42,.82])i("wood",f,p,g-.07,g+.07,h,_,1,.5)},u=r.objects.filter(f=>!!s(f));for(const f of[!0,!1]){const p=(h,_)=>f?[h.tx+_,h.tz]:[h.tx,h.tz+_];for(const h of u){const _=s(h);if(_==="gate"||_==="window"||_==="tower")continue;const g=(C,A)=>a(C,A)===_;if(g(...p(h,-1)))continue;let m=1;for(;g(...p(h,m));)m++;const d=!!a(...p(h,-1)),x=!!a(...p(h,m));if(m<2&&!d&&!x)continue;const E=(f?h.tx:h.tz)+.5,M=E+m-1,P=(f?h.tz:h.tx)+.5;if(vd.has(_)){const C=d?E-.5:E-c,A=x?M+.5:M+c;f?yi(i,_,C,A,P-c,P+c,!0):yi(i,_,P-c,P+c,C,A,!1)}else if(_==="palisade")Ar(i,d?E-.5+.1:E,x?M+.5-.1:M,P,f);else{const C=d?E-.5:E,A=x?M+.5:M,w=.035;f?l(C,A,P-w,P+w):l(P-w,P+w,C,A)}for(let C=0;C<m;C++)o.add(p(h,C).join())}}for(const f of u){const p=s(f),h=f.tx+.5,_=f.tz+.5;if(vd.has(p))o.has(`${f.tx},${f.tz}`)||yi(i,p,h-c,h+c,_-c,_+c,!0);else if(p==="palisade"){if(!o.has(`${f.tx},${f.tz}`)){const g=[[1,0],[-1,0],[0,1],[0,-1]].map(([m,d])=>!!a(f.tx+m,f.tz+d));gc(p,!1,f.tx,f.tz,g,i)}}else if(p==="fence")i("wood",h-.07,h+.07,0,1.1,_-.07,_+.07,.3,1.1),o.has(`${f.tx},${f.tz}`)||l(h-.45,h+.45,_-.035,_+.035);else{const g=[[1,0],[-1,0],[0,1],[0,-1]].map(([m,d])=>!!a(f.tx+m,f.tz+d));gc(p,f.def.id.endsWith("_open"),f.tx,f.tz,g,i)}}for(const f of r.objects){const p=f==null?void 0:f.def.structure;!f||!p||yl.has(p)||gc(p,nM.has(f),f.tx,f.tz,[!1,!1,!1,!1],i,f.rot??iM(r,f))}for(const f of Object.keys(e))e[f].pos.length&&this.mesh(e[f],this.mats[f]);t.pos.length&&this.mesh(t,this.ink)}mesh(e,t){const i=new oi;i.setAttribute("position",new kn(e.pos,3)),i.setAttribute("uv",new kn(e.uv,2)),i.setAttribute("color",new kn(e.col,3));const r=new Zt(i,t);r.frustumCulled=!1,this.group.add(r),this.meshes.push(r)}}const sM="#2a2420",Mi=128;function mp(n){const e=document.createElement("canvas");e.width=e.height=Mi,n(e.getContext("2d"));const t=new Hs(e);return t.colorSpace=zt,t.anisotropy=8,t}function oM(){return mp(n=>{const e=n.createRadialGradient(Mi/2,Mi/2,6,Mi/2,Mi/2,Mi/2);e.addColorStop(0,"rgba(20,14,8,0.5)"),e.addColorStop(.6,"rgba(20,14,8,0.3)"),e.addColorStop(1,"rgba(20,14,8,0)"),n.fillStyle=e,n.fillRect(0,0,Mi,Mi)})}const mi=.012,_i=.07;class aM{constructor(e){Z(this,"group",new Pr);Z(this,"meshes",[]);Z(this,"materials",{});Z(this,"edgeMat");Z(this,"shadowMat");Z(this,"dirty",!0);this.world=e;for(const t of[an.Wood,an.Cobble]){const i=new jt({map:mp(r=>Ml(r,t))});vn(i),this.materials[t]=i}this.edgeMat=new jt({color:new it(sM)}),vn(this.edgeMat),this.shadowMat=new jt({map:oM(),transparent:!0,depthWrite:!1}),vn(this.shadowMat)}update(){if(!this.dirty)return;this.dirty=!1;for(const c of this.meshes)this.group.remove(c),c.geometry.dispose();this.meshes=[];const e=this.world,t=e.size,i={[an.Wood]:[],[an.Cobble]:[]},r=[],s=[],a=(c,l)=>e.inBounds(c,l)?e.floor[l*t+c]:an.None,o=(c,l)=>{var f;if(!e.inBounds(c,l)||e.floor[l*t+c])return!1;const u=(f=e.objectAt(c,l))==null?void 0:f.def.structure;return!!u&&yl.has(u)};for(let c=0;c<t;c++)for(let l=0;l<t;l++){const u=e.floor[c*t+l];if(!u)continue;i[u].push(l,c,l+1,c+1,mi);const f=.5,p=mi+.002,h=o(l,c-1),_=o(l,c+1),g=o(l-1,c),m=o(l+1,c);h?(i[u].push(l,c-f,l+1,c,mi),r.push(l,c-f,l+1,c-f+_i,p)):a(l,c-1)!==u&&r.push(l,c,l+1,c+_i,p),_?(i[u].push(l,c+1,l+1,c+1+f,mi),r.push(l,c+1+f-_i,l+1,c+1+f,p)):a(l,c+1)!==u&&r.push(l,c+1-_i,l+1,c+1,p),g?(i[u].push(l-f,c,l,c+1,mi),r.push(l-f,c,l-f+_i,c+1,p)):a(l-1,c)!==u&&r.push(l,c,l+_i,c+1,p),m?(i[u].push(l+1,c,l+1+f,c+1,mi),r.push(l+1+f-_i,c,l+1+f,c+1,p)):a(l+1,c)!==u&&r.push(l+1-_i,c,l+1,c+1,p);for(const[x,E,M,P]of[[h,g,-1,-1],[h,m,1,-1],[_,g,-1,1],[_,m,1,1]])if(x&&E&&o(l+M,c+P)){const C=M<0?l-f:l+1,A=P<0?c-f:c+1;i[u].push(C,A,C+f,A+f,mi)}const d=e.objectAt(l,c);if(d&&d.def.shadow>0){const x=d.def.shadow*d.scale*.85;s.push(d.x-x,d.z-x,d.x+x,d.z+x,mi+.004)}}for(const c of[an.Wood,an.Cobble])i[c].length&&this.add(i[c],this.materials[c],0,!0);r.length&&this.add(r,this.edgeMat,1),s.length&&this.add(s,this.shadowMat,2)}add(e,t,i,r=!1){const s=e.length/5,a=new Float32Array(s*12),o=new Float32Array(s*8),c=[];for(let f=0;f<s;f++){const[p,h,_,g,m]=e.slice(f*5,f*5+5);if(a.set([p,m,h,_,m,h,_,m,g,p,m,g],f*12),r){const x=Math.floor(p+1e-6),E=Math.floor(h+1e-6),M=p-x,P=_-x,C=1-(h-E),A=1-(g-E);o.set([M,C,P,C,P,A,M,A],f*8)}else o.set([0,1,1,1,1,0,0,0],f*8);const d=f*4;c.push(d,d+2,d+1,d,d+3,d+2)}const l=new oi;l.setAttribute("position",new fn(a,3)),l.setAttribute("uv",new fn(o,2)),l.setIndex(c);const u=new Zt(l,t);u.renderOrder=i,u.frustumCulled=!1,this.group.add(u),this.meshes.push(u)}}function fe(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function Tt(n,e,t,i,r,s){n.fillStyle=s,n.fillRect(e,t,i,r)}ze("palisade",{w:120,h:130,draw(n,e,t){for(let i=0;i<5;i++){const r=8+i*21,s=18+i*7%3*6;fe(n,[r,t-2,r,s+14,r+9,s,r+18,s+14,r+18,t-2],i%2?"#7a5434":"#8a6040"),Tt(n,r+3,s+16,3,t-s-20,"rgba(255,220,170,0.18)")}Tt(n,4,t-52,e-8,9,"#5e4026")}});ze("battlement_wall",{w:120,h:124,draw(n,e,t){Tt(n,6,40,e-12,t-42,"#8d867a");for(let i=0;i<4;i++)for(let r=0;r<4;r++){const s=8+r*27+(i%2?13:0),a=44+i*20;s+24>e-6||Tt(n,s,a,24,17,["#a39c8f","#968f83","#aaa395"][(i+r)%3])}Tt(n,2,32,e-4,10,"#a39c8f");for(const i of[4,46,88])Tt(n,i,6,28,28,"#8d867a");for(const i of[8,50,92])Tt(n,i,10,20,6,"#b3ac9e")}});ze("timber_wall",{w:120,h:124,draw(n,e,t){Tt(n,6,12,e-12,t-14,"#ebe1cb");const i="#5b3b22";Tt(n,2,6,e-4,10,"#7a5232"),Tt(n,6,t-12,e-12,10,i),Tt(n,6,62,e-12,8,i);for(const r of[6,56,e-16])Tt(n,r,12,10,t-14,i);n.strokeStyle=i,n.lineWidth=8,n.beginPath(),n.moveTo(16,18),n.lineTo(56,62),n.moveTo(e-16,18),n.lineTo(66,62),n.stroke()}});ze("window",{w:120,h:124,draw(n,e,t){Tt(n,6,12,e-12,t-14,"#ebe1cb");const i="#5b3b22";Tt(n,2,6,e-4,10,"#7a5232"),Tt(n,6,t-12,e-12,10,i);for(const r of[6,e-16])Tt(n,r,12,10,t-14,i);Tt(n,38,34,44,46,"#3a3f4a"),Tt(n,58,34,4,46,i),Tt(n,38,55,44,4,i),Tt(n,34,80,52,7,"#8a6238"),fe(n,[18,32,36,34,36,80,18,84],"#a4784a"),fe(n,[102,32,84,34,84,80,102,84],"#a4784a")}});function _p(n){return e=>{const t=document.createElement("canvas");t.width=t.height=128,hp(t.getContext("2d"),n),e.save(),e.beginPath(),e.moveTo(4,50),e.lineTo(32,10),e.lineTo(60,50),e.lineTo(60,58),e.lineTo(4,58),e.closePath(),e.clip(),e.drawImage(t,0,0,64,64),e.restore(),fe(e,[10,50,54,50,54,60,10,60],n===1?"#ebe1cb":"#8d867a")}}ze("item_thatch_roof",{w:64,h:64,draw:_p(1)});ze("item_tile_roof",{w:64,h:64,draw:_p(2)});function Ge(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function He(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}const tn="#9a6f43",ht="#6b4a2e",df="#b8895a";function gp(n,e,t,i){Ge(n,e,t-i*.9,i*.7,i*1.2,"#ffb347"),Ge(n,e,t-i*.7,i*.38,i*.7,"#fff1b8")}ze("table",{w:110,h:90,draw(n,e,t){for(const i of[14,e-24])fe(n,[i,34,i+10,34,i+10,t-4,i,t-4],ht);fe(n,[6,22,e-6,22,e-2,38,2,38],tn),fe(n,[6,22,e-6,22,e-8,27,8,27],df)}});ze("stool",{w:64,h:64,draw(n,e,t){He(n,[18,30,12,t-4],ht,6),He(n,[46,30,52,t-4],ht,6),He(n,[32,30,32,t-6],ht,6),Ge(n,32,26,22,9,tn),Ge(n,32,24,17,5,df)}});ze("bookshelf",{w:96,h:140,draw(n,e,t){fe(n,[8,4,e-8,4,e-8,t-2,8,t-2],ht),fe(n,[14,10,e-14,10,e-14,t-8,14,t-8],"#4a3220");const i=["#8a2f2f","#2f4f8a","#2f7a46","#a8862f","#5c3d7a","#7a4a2a"];for(let r=0;r<4;r++){const s=12+r*32;fe(n,[10,s+28,e-10,s+28,e-10,s+33,10,s+33],tn);let a=16,o=r*3;for(;a<e-22;){const c=7+o*13%4*2,l=18+o*7%3*4;fe(n,[a,s+28,a+c,s+28,a+c,s+28-l,a,s+28-l],i[o%i.length]),a+=c+1,o++}}}});ze("crate",{w:80,h:80,draw(n,e,t){fe(n,[8,10,e-8,10,e-8,t-4,8,t-4],"#a4784a");for(const i of[26,44])fe(n,[i,10,i+3,10,i+3,t-4,i,t-4],"#7a5232");for(const[i,r]of[[8,10],[8,t-14]])fe(n,[i,r,e-8,r,e-8,r+10,i,r+10],ht);fe(n,[8,10,18,10,18,t-4,8,t-4],ht),fe(n,[e-18,10,e-8,10,e-8,t-4,e-18,t-4],ht),He(n,[18,t-14,e-18,20],ht,7)}});ze("barrel",{w:80,h:100,draw(n,e,t){fe(n,[14,12,e-14,12,e-6,t/2,e-14,t-6,14,t-6,6,t/2],"#9a6a3c");for(const i of[26,40,54])He(n,[i,14,i+(i-40)*.25,t/2,i,t-8],"#7a5232",2);for(const i of[24,t-20])He(n,[10,i,e-10,i],"#6e685f",6);Ge(n,e/2,12,e/2-14,6,"#b8895a")}});ze("straw_bed",{w:110,h:64,draw(n,e,t){fe(n,[4,30,e-4,30,e-6,t-4,6,t-4],"#c9a457");for(let i=10;i<e-8;i+=7)He(n,[i,32,i+3,t-8],"#a8843f",2);fe(n,[36,26,e-8,26,e-8,40,36,40],"#6f8a5a"),Ge(n,22,30,14,8,"#efe8da")}});ze("canopy_bed",{w:120,h:140,draw(n,e,t){for(const i of[8,e-16])fe(n,[i,14,i+8,14,i+8,t-4,i,t-4],ht);fe(n,[2,6,e-2,6,e-6,24,6,24],"#a8323a"),fe(n,[16,24,28,24,24,80,16,90],"#8e2a31"),fe(n,[e-28,24,e-16,24,e-16,90,e-24,80],"#8e2a31"),fe(n,[14,96,e-14,96,e-14,118,14,118],tn),fe(n,[16,86,e-16,86,e-16,100,16,100],"#efe8da"),fe(n,[44,84,e-16,84,e-16,102,44,102],"#a8323a"),Ge(n,30,88,12,7,"#ffffff")}});function vp(n){return(e,t,i)=>{fe(e,[t/2-22,4,t/2+22,4,t/2+26,60,t/2-26,60],"#8d867a"),fe(e,[6,60,t-6,60,t-6,i-2,6,i-2],"#8d867a");for(let r=0;r<5;r++)for(let s=0;s<5;s++){const a=10+s*24+(r%2?12:0),o=64+r*15;a+20>t-8||o+12>i-2||fe(e,[a,o,a+20,o,a+20,o+12,a,o+12],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}fe(e,[2,54,t-2,54,t-2,64,2,64],"#a39c8f"),fe(e,[t/2-30,i-2,t/2-30,i-46,t/2,i-58,t/2+30,i-46,t/2+30,i-2],"#2a2420"),Ge(e,t/2,i-8,24,6,n?"#ff9a3a":"#4a443d"),He(e,[t/2-16,i-10,t/2+14,i-14],"#6b4a2e",6),He(e,[t/2-12,i-15,t/2+16,i-8],"#5e3f26",6)}}ze("fireplace",{w:140,h:150,draw:vp(!0)});ze("fireplace_out",{w:140,h:150,draw:vp(!1)});function xp(n){return(e,t,i)=>{const r=t/2,s=[[r-20,34],[r,26],[r+20,34]];if(!n){Ge(e,r,i-6,16,5,"#b8733f"),He(e,[r,i-6,r,46],"#c47a3f",5),He(e,[r-20,46,r-20,50,r+20,50,r+20,46],"#c47a3f",4);for(const[a,o]of s)fe(e,[a-4,o,a+4,o,a+4,o+14,a-4,o+14],"#f2ead6")}for(const[a,o]of s)gp(e,a,o,5)}}ze("candelabra",{w:60,h:110,draw:xp(!1)});ze("candelabra_glow",{w:60,h:110,draw:xp(!0)});up("candelabra_glow");function bp(n){return(e,t)=>{const i=t/2;n||(He(e,[i-10,70,i,62,i+10,70],"#3a3530",4),He(e,[i,40,i,78],"#6b4a2e",7),Ge(e,i,40,7,6,"#4a3220")),gp(e,i,38,9)}}ze("wall_torch",{w:40,h:120,draw:bp(!1)});ze("wall_torch_glow",{w:40,h:120,draw:bp(!0)});up("wall_torch_glow");const si="#8d867a",nr="#a8a194",va="#6e685f",Jo="#4b5058",Qo="#7b828c",Us="#33373d";ze("anvil",{w:150,h:120,draw(n,e,t){fe(n,[44,t-2,48,66,102,66,106,t-2],ht),Ge(n,75,66,28,8,"#b48a58");for(const i of[56,74,92])He(n,[i,72,i+2,t-6],"#5e3f26",2);fe(n,[58,62,62,48,90,48,94,62],Us),fe(n,[20,30,116,30,112,50,50,50,32,42],Jo),fe(n,[116,30,132,32,128,44,112,50],Jo),fe(n,[20,30,116,30,114,35,26,35],Qo),He(n,[118,84,136,t-6],tn,6),fe(n,[108,74,128,72,130,84,110,86],Us)}});ze("loom",{w:160,h:150,draw(n,e,t){for(const i of[18,e-28])fe(n,[i,10,i+10,10,i+10,t-2,i,t-2],ht);fe(n,[10,10,e-10,10,e-10,22,10,22],tn),fe(n,[24,96,e-24,96,e-24,112,24,112],tn),fe(n,[30,70,e-30,70,e-30,96,30,96],"#d9c7a0");for(let i=74;i<96;i+=5)He(n,[30,i,e-30,i],"#c2ad84",1.5);for(let i=34;i<e-30;i+=6)He(n,[i,22,i,70],"#efe3c6",1.5);fe(n,[28,54,e-28,54,e-28,60,28,60],df),fe(n,[24,118,e-24,118,e-24,128,24,128],ht)}});ze("tannery",{w:170,h:140,draw(n,e,t){for(const i of[14,92])He(n,[i,t-2,i+6,16],ht,7);He(n,[10,22,100,22],tn,7),fe(n,[24,28,88,28,92,50,84,82,56,92,28,82,20,50],"#b07a4a"),fe(n,[34,36,78,36,80,50,74,74,54,80,36,74,30,50],"#c48c58");for(const[i,r]of[[24,28],[88,28],[20,50],[92,50]])He(n,[i,r,i+(i<50?-6:6),r-6],"#d9c7a0",2);fe(n,[104,84,164,84,158,t-4,110,t-4],"#8a6238");for(const i of[96,120])He(n,[106,i,162,i],Us,4);Ge(n,134,84,30,8,"#5e3f26"),Ge(n,134,84,24,5,"#7a5a34")}});ze("mason_table",{w:160,h:130,draw(n,e,t){for(const i of[18,e-30])fe(n,[i,70,i+12,70,i+12,t-2,i,t-2],ht);fe(n,[8,60,e-8,60,e-4,76,4,76],tn),fe(n,[24,30,78,26,82,60,22,60],si),fe(n,[24,30,78,26,76,34,26,36],nr),He(n,[54,30,50,58],va,2);for(let i=0;i<3;i++)for(let r=0;r<2-(i===2?1:0);r++){const s=96+r*26+(i%2?13:0),a=46-i*14;fe(n,[s,a,s+24,a,s+24,a+13,s,a+13],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}He(n,[36,18,50,2],Qo,4),He(n,[64,12,86,4],tn,5),fe(n,[56,4,66,2,70,18,60,20],ht)}});ze("armor_stand",{w:110,h:140,draw(n,e,t){const i=e/2;Ge(n,i,t-8,30,8,ht),He(n,[i,t-8,i,70],tn,8),Ge(n,i,92,42,30,Jo),Ge(n,i-10,84,22,14,Qo),fe(n,[i-42,96,i+42,96,i+40,104,i-40,104],"#7a5232");for(const r of[-28,0,28])Ge(n,i+r,100,3,3,"#d8b237");Ge(n,i,52,30,26,Jo),fe(n,[i-30,52,i+30,52,i+30,62,i-30,62],Us),Ge(n,i-10,42,12,8,Qo),fe(n,[i-3,52,i+3,52,i+2,70,i-2,70],Us),fe(n,[i-4,28,i+4,28,i+8,4,i-8,6],"#a8323a")}});ze("item_cloth",{w:64,h:64,draw(n){fe(n,[8,22,50,14,58,42,14,52],"#e2d2ab");for(let e=0;e<6;e++)He(n,[12+e*7,20-e*1.2,18+e*7,50-e*1.5],"#cbb88e",1.5);fe(n,[14,52,58,42,58,48,16,58],"#c9b58a")}});ze("item_leather",{w:64,h:64,draw(n){fe(n,[10,18,26,10,40,14,56,10,54,30,58,48,40,54,26,58,8,50,12,32],"#a86f3f"),fe(n,[18,22,30,16,42,20,48,30,46,44,30,48,18,42],"#bd8350")}});ze("item_stone_brick",{w:64,h:64,draw(n){fe(n,[6,30,40,24,58,32,24,40],nr),fe(n,[6,30,24,40,24,56,6,46],va),fe(n,[24,40,58,32,58,48,24,56],si),He(n,[30,46,52,41],"#7d776d",2)}});function xa(n,e,t,i){const r=i?"#4a3220":"#6b4a2e",s=i?"#5e4129":"#86603c";fe(n,[4,t-4,12,t-22,e-12,t-22,e-4,t-4],r);for(let a=0;a<4;a++){const o=t-20+a*4.5;He(n,[14+a*2,o,e-14-a*2,o],s,3)}if(i)for(const a of[24,52,80])Ge(n,a,t-12,5,2,"rgba(160,200,230,0.5)")}function Xs(n,e){return(t,i,r)=>{t.save(),t.translate(0,r-30),xa(t,i,30,e),t.restore();const s=r-14,a=n===3?["#d9b24a","#c9a03c","#e3c25e"]:["#6f9a44","#5f8a3a","#7fae4f"],o=n===1?14:n===2?40:58;for(let c=0;c<9;c++){const l=16+c*((i-32)/8),u=c*5%3-1,f=s-o+c*7%3*4;He(t,[l,s,l+u*4,f],a[c%3],n===1?3:2.5),n>=2&&He(t,[l,s-o*.4,l-6,s-o*.55],a[(c+1)%3],2),n===3&&Ge(t,l+u*4,f-6,3.5,9,"#e8c766")}}}ze("farmland",{w:110,h:30,draw:(n,e,t)=>xa(n,e,t,!1)});ze("farmland_wet",{w:110,h:30,draw:(n,e,t)=>xa(n,e,t,!0)});ze("wheat_1",{w:110,h:46,draw:Xs(1,!1)});ze("wheat_1_wet",{w:110,h:46,draw:Xs(1,!0)});ze("wheat_2",{w:110,h:70,draw:Xs(2,!1)});ze("wheat_2_wet",{w:110,h:70,draw:Xs(2,!0)});ze("wheat_ripe",{w:110,h:96,draw:Xs(3,!1)});ze("wheat_stubble",{w:110,h:34,draw(n,e,t){xa(n,e,t,!1);for(let i=0;i<9;i++)He(n,[16+i*((e-32)/8),t-12,16+i*((e-32)/8),t-22],"#c9a03c",2.5)}});ze("item_hoe",{w:64,h:64,draw(n){He(n,[16,58,44,10],ht,7),He(n,[18,54,42,14],"#8a6238",3),fe(n,[36,8,58,14,56,22,40,18],si),fe(n,[36,8,58,14,57,17,38,12],nr),He(n,[40,12,46,18],"#b48a58",4)}});ze("item_wheat_seeds",{w:64,h:64,draw(n){for(const[e,t]of[[22,30],[34,24],[44,34],[28,42],[40,46],[18,44],[50,24]])Ge(n,e,t,4.5,7,"#d9b24a")}});ze("item_wheat",{w:64,h:64,draw(n){for(const e of[14,32,50]){He(n,[32,60,e,16],"#c9a03c",3);for(let t=0;t<4;t++)Ge(n,e+(32-e)*.08*t,14+t*6,4,6,"#e3c25e")}He(n,[24,44,40,44],"#a8323a",4)}});function Mp(n){return e=>{e.strokeStyle="#3a3530",e.lineWidth=3,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.stroke(),fe(e,[12,24,52,24,46,58,18,58],"#9a6a3c");for(const t of[32,50])He(e,[13,t,51,t],"#6e685f",4);Ge(e,32,24,20,6,n?"#5b9bd5":"#5e3f26"),n&&Ge(e,26,23,7,2,"#a8d4f5")}}ze("item_bucket",{w:64,h:64,draw:Mp(!1)});ze("item_water_bucket",{w:64,h:64,draw:Mp(!0)});ze("well",{w:160,h:170,draw(n,e,t){const i=e/2;for(const r of[i-52,i+44])fe(n,[r,40,r+8,40,r+8,t-40,r,t-40],ht);fe(n,[i-66,44,i,6,i+66,44,i+58,50,i,18,i-58,50],"#a9512f"),He(n,[i-52,64,i+52,64],tn,6),He(n,[i,64,i,96],"#c9b58a",2),fe(n,[i-8,96,i+8,96,i+6,110,i-6,110],"#9a6a3c"),fe(n,[i-62,t-50,i+62,t-50,i+62,t-4,i-62,t-4],si);for(let r=0;r<3;r++)for(let s=0;s<5;s++){const a=i-60+s*25+(r%2?12:0),o=t-48+r*14;a+22>i+62||fe(n,[a,o,a+22,o,a+22,o+11,a,o+11],["#a39c8f","#968f83","#aaa395"][(r+s)%3])}Ge(n,i,t-50,62,10,nr),Ge(n,i,t-50,50,6,"#2b3a48")}});ze("scarecrow",{w:100,h:160,draw(n,e,t){const i=e/2;He(n,[i,t-2,i,30],ht,7),He(n,[8,62,e-8,62],ht,6),fe(n,[i-26,52,i+26,52,i+22,112,i-22,112],"#7a6aa0"),fe(n,[i+4,70,i+18,70,i+18,84,i+4,84],"#c98b4a");for(const r of[-1,1])He(n,[i+r*26,60,i+r*44,70],"#d9b24a",4);Ge(n,i,38,17,17,"#e2c98f"),Ge(n,i-6,36,2.5,2.5,"#2a2420"),Ge(n,i+6,36,2.5,2.5,"#2a2420"),He(n,[i-6,45,i+6,45],"#2a2420",2),fe(n,[i-30,26,i+30,26,i+14,20,i+8,4,i-8,4,i-14,20],"#a8843f")}});ze("wheelbarrow",{w:130,h:90,draw(n,e,t){He(n,[70,50,122,30],ht,5),He(n,[70,58,124,40],ht,5),fe(n,[14,30,92,30,84,60,26,60],"#a4784a"),fe(n,[14,30,92,30,90,36,16,36],"#c09060"),He(n,[86,60,92,t-4],ht,5),Ge(n,30,t-18,15,15,ht),Ge(n,30,t-18,6,6,"#6e685f")}});ze("market_stall",{w:150,h:160,draw(n,e,t){for(const i of[10,e-18])fe(n,[i,30,i+8,30,i+8,t-2,i,t-2],ht);for(let i=0;i<7;i++)fe(n,[4+i*20.3,18,24.3+i*20.3,18,24.3+i*20.3,46,4+i*20.3,46],i%2?"#f1ead8":"#b8343c");for(let i=0;i<7;i++)Ge(n,14+i*20.3,46,10,6,i%2?"#f1ead8":"#b8343c");fe(n,[12,96,e-12,96,e-12,t-4,12,t-4],"#a4784a"),fe(n,[6,90,e-6,90,e-6,100,6,100],tn);for(const[i,r]of[[40,"#c94a3a"],[60,"#e3c25e"],[86,"#6f9a44"],[108,"#c94a3a"]])Ge(n,i,84,9,8,r)}});ze("statue",{w:120,h:170,draw(n,e,t){const i=e/2;fe(n,[i-40,t-4,i-40,t-44,i+40,t-44,i+40,t-4],va),fe(n,[i-46,t-44,i+46,t-44,i+42,t-54,i-42,t-54],si),Ge(n,i,t-92,40,38,"#a8a194"),Ge(n,i-14,t-106,14,10,"#bdb6a8"),Ge(n,i-12,t-92,5,7,"#6e685f"),Ge(n,i+12,t-92,5,7,"#6e685f"),fe(n,[i-20,t-128,i-14,t-146,i-4,t-132,i+4,t-150,i+12,t-132,i+20,t-146,i+22,t-126],"#bdb6a8")}});ze("fountain",{w:200,h:150,draw(n,e,t){const i=e/2;Ge(n,i,t-26,92,24,va),fe(n,[i-92,t-26,i-88,t-48,i+88,t-48,i+92,t-26],si),Ge(n,i,t-48,88,20,nr),Ge(n,i,t-48,76,14,"#4f8fc0"),Ge(n,i-20,t-52,30,5,"#8cc4ea"),fe(n,[i-8,t-50,i+8,t-50,i+6,t-100,i-6,t-100],si),Ge(n,i,t-100,26,8,nr),Ge(n,i,t-100,20,5,"#4f8fc0"),He(n,[i,t-104,i,t-134],"#bfe2f7",5),n.strokeStyle="#9fd0f0",n.lineWidth=3;for(const r of[-1,1])n.beginPath(),n.moveTo(i,t-132),n.quadraticCurveTo(i+r*30,t-140,i+r*40,t-58),n.stroke()}});for(const n of uf)for(const e of wb)ze(Fr(n,e),{w:90,h:180,draw(t,i,r){const[s,a]=Tb(e),o=i/2;if(He(t,[o,r-2,o,8],ht,6),Ge(t,o,8,5,5,"#d8b237"),He(t,[o-32,22,o+32,22],tn,5),fe(t,[o-28,24,o+28,24,o+28,104,o,120,o-28,104],s),fe(t,[o-28,24,o+28,24,o+28,30,o-28,30],a),He(t,[o-28,104,o,120,o+28,104],a,4),n==="cross")fe(t,[o-5,34,o+5,34,o+5,106,o-5,106],a),fe(t,[o-24,58,o+24,58,o+24,68,o-24,68],a);else if(n==="slime")fe(t,[o-16,84,o-16,68,o-12,56,o,50,o+12,56,o+16,68,o+16,84],a),Ge(t,o-6,68,3,4,s),Ge(t,o+6,68,3,4,s);else if(n==="star"){const c=[];for(let l=0;l<10;l++){const u=-Math.PI/2+l*Math.PI/5,f=l%2?8:19;c.push(o+Math.cos(u)*f,68+Math.sin(u)*f)}fe(t,c,a)}}});ze("tower",{w:110,h:150,draw(n,e,t){fe(n,[14,36,e-14,36,e-14,t-2,14,t-2],si);for(let i=0;i<6;i++)for(let r=0;r<4;r++){const s=16+r*22+(i%2?11:0),a=42+i*18;s+19>e-14||fe(n,[s,a,s+19,a,s+19,a+15,s,a+15],["#a39c8f","#968f83","#aaa395"][(i+r)%3])}fe(n,[8,28,e-8,28,e-8,38,8,38],nr);for(const i of[8,46,e-32])fe(n,[i,6,i+24,6,i+24,30,i,30],si);fe(n,[e/2-3,66,e/2+3,66,e/2+3,92,e/2-3,92],"#2a2420")}});const ko="#1e150e";function Yt(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fill()}function Cn(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.stroke()}function Sp(n,e,t,i,r){Yt(n,e,t,30*i,26*i,"#f0d2b0"),Yt(n,e+8*i,t+6*i,18*i,16*i,"#e6c09c");for(const s of[-1,1])Yt(n,e+s*12*i,t-5*i,6*i,4.5*i,r),Cn(n,[e+s*19*i,t-13*i,e+s*6*i,t-14*i],"#5a3a22",3*i),Yt(n,e+s*20*i,t+6*i,5*i,3*i,"#e88a8a");Cn(n,[e,t-2*i,e+3*i,t+6*i,e-1*i,t+7*i],"#b48a68",2.5*i),n.fillStyle="#5a3a22";for(const s of[-1,1])n.beginPath(),n.ellipse(e+s*8*i,t+12*i,9*i,3.5*i,s*.25,0,Math.PI*2),n.fill(),Yt(n,e+s*17*i,t+9*i,3*i,3*i,"#5a3a22");Cn(n,[e-30*i,t-4*i,e-38*i,t-2*i],"#c9b38a",2*i),Cn(n,[e+30*i,t-4*i,e+38*i,t-2*i],"#c9b38a",2*i)}ze("vs_masked",{w:120,h:112,draw(n,e,t){Bo(n,e,t,!1),Sp(n,e/2,t-52,1,ko);for(const i of[-1,1])Yt(n,e/2+i*12-1.5,t-59,1.8,1.8,"#fff")}});ze("vs_mask",{w:90,h:70,draw(n,e,t){Sp(n,e/2,t-34,1.1,"#3b2a1e")}});function yp(n,e,t,i,r,s){const a=e/2,o=t-12;Yt(n,a,o,54,13,i),Yt(n,a+22,o+3,22,8,r),Yt(n,a-30,o+4,12,6,i),Yt(n,a-18,o-4,10,3,"#bfe0ff");for(const c of[-11,11])s?(Cn(n,[a+c-5,o-12,a+c+5,o-4],ko,3.5),Cn(n,[a+c+5,o-12,a+c-5,o-4],ko,3.5)):(Yt(n,a+c,o-9,6,8,ko),Yt(n,a+c-2,o-12,2.4,2.6,"#fff"))}ze("vs_puddle",{w:120,h:50,draw:(n,e,t)=>yp(n,e,t,"#4b95ec","#2f6fcc",!1)});ze("vs_ghost",{w:120,h:50,draw:(n,e,t)=>yp(n,e,t,"#b9c8d8","#9aaabb",!0)});const vc={x:.43,y:1.55};ze("vs_cage",{w:150,h:190,draw(n,e,t){const i=e/2-10,r=40,s=t-18;Cn(n,[e-18,t-4,e-18,34],"#5b3b22",7),n.fillStyle="#3a3330",n.beginPath(),n.moveTo(e-32,34),n.lineTo(e-4,34),n.lineTo(e-12,46),n.lineTo(e-24,46),n.closePath(),n.fill(),Yt(n,i,s,54,12,"#8d867a"),Yt(n,i,s-4,50,9,"#a39c8f"),n.strokeStyle="#3a3330",n.lineWidth=6,n.beginPath(),n.ellipse(i,r+22,46,22,0,Math.PI,2*Math.PI),n.stroke();for(let a=-3;a<=3;a++){const o=i+a*14,c=r+22-Math.sqrt(Math.max(0,1-(a*14/46)**2))*22;Cn(n,[o,c,o,s-6],a%2?"#4a4440":"#3a3330",5)}Cn(n,[i-46,r+22,i+46,r+22],"#3a3330",6),Cn(n,[i-48,s-10,i+48,s-10],"#3a3330",7),Cn(n,[i,r-2,i,r-16],"#3a3330",5),Yt(n,i,r-18,6,6,"#3a3330")}});const zn=20,cM=300,_n=8,lM=[1e3,707,0,-707,-1e3,-707,0,707,0],fM=[0,707,1e3,707,0,-707,-1e3,-707,0],ba=n=>Math.round(n*1e3/zn),uM=ba(4.5),dM=ba(4.5*.6),hM=ba(4),pM=ba(6),zo=5*zn,hs=300,Kn=0,$t=1,Vt=2,El=3,Qn=0,xd=1,mM=15*zn,wl=14,_M=Math.round(1.5*zn),xc=1800,wo=1400,gM=zn,Br=10*zn,vM=30*zn,bs=4*Br,xM=3*zn,bc=1e3,Er=0,Rr=1,mn={$:"UInt",size:32},bM={$:"Union",variants:{join:{$:"Struct",fields:{pid:mn,name:{$:"String"}}},team:{$:"Struct",fields:{pid:mn,r:{$:"UInt",size:2}}},start:{$:"Struct",fields:{pid:mn}},lobby:{$:"Struct",fields:{pid:mn}},leave:{$:"Struct",fields:{pid:mn}},here:{$:"Struct",fields:{pid:mn}},dir:{$:"Struct",fields:{pid:mn,d:{$:"UInt",size:4}}},use:{$:"Struct",fields:{pid:mn}},role:{$:"Struct",fields:{pid:mn,r:{$:"UInt",size:2}}},act:{$:"Struct",fields:{pid:mn}},melt:{$:"Struct",fields:{pid:mn}},run:{$:"Struct",fields:{pid:mn,on:{$:"UInt",size:1}}}}};function Ep(n){return{tick:0,players:{},doors:n.doors.map(()=>0),masks:n.masks.slice(),phase:Qn,started:0,order:[]}}const To=(n,e)=>n.role!==Vt&&!n.by&&n.cage<0&&n.hp>0&&e>=n.reformEnd,Zi=n=>n.order[0]??0,Mc=(n,e)=>Object.values(n.players).filter(t=>t.role===e).length,Sc=(n,e,t,i)=>(n-t)*(n-t)+(e-i)*(e-i);function MM(n){function e(f,p,h,_=!1){const g=hs;for(const[m,d]of[[-g,-g],[g,-g],[-g,g],[g,g]]){const x=Math.floor((p+m)/1e3),E=Math.floor((h+d)/1e3);if(x<0||E<0||x>=n.size||E>=n.size)return!0;const M=E*n.size+x;if(n.solid[M])return!0;const P=n.doorAt[M];if(P&&!f.doors[P-1]&&!_)return!0}return!1}function t(f,p,h){for(const _ in f.players){const g=f.players[_];if(g.x+hs>p*1e3&&g.x-hs<p*1e3+1e3&&g.z+hs>h*1e3&&g.z-hs<h*1e3+1e3)return!0}return!1}function i(f){let p=-1,h=xc*xc+1;return n.doors.forEach((_,g)=>{const m=_.tx*1e3+500-f.x,d=_.tz*1e3+500-f.z,x=m*m+d*d;x<h&&(h=x,p=g)}),p}const r=(f,p,h)=>f.doors.map((_,g)=>g===p?h:_);function s(f){const p=f.tick+1;let h=f.players,_=f.doors;const g=(m,d)=>{h===f.players&&(h={...h}),h[m]=d};if(f.phase===Qn){let m=f;for(const d in f.players)p-f.players[d].seen>mM&&(m=bd(m,Number(d)));m!==f&&(f=m,h=f.players,_=f.doors)}for(const m in f.players){let d=h[m];if(d.role===Vt)continue;if(d.act>=bc){const b=d.act-bc,v=Object.keys(h).find(y=>h[y].cage===b);if(!v)g(m,d={...d,act:-1});else if(p>=d.actEnd){const y=h[v];g(v,{...y,cage:-1,burnTo:y.hp,x:d.x,z:d.z}),g(m,d={...d,act:-1})}}else d.act>=0&&(_[d.act]?g(m,d={...d,act:-1}):p>=d.actEnd&&(_=_.map((b,v)=>v===d.act?1:b),g(m,d={...d,act:-1})));if(d.cage>=0){if(d.hp>d.burnTo){const b=d.hp-1;g(m,d=b>0?{...d,hp:b,nextBurn:b===d.burnTo?p+vM:d.nextBurn}:{...d,hp:0,cage:-1,form:Rr})}else p>=d.nextBurn&&g(m,d={...d,burnTo:Math.max(0,d.hp-Br)});continue}if(d.role===$t){const v=d.run&&!d.held&&d.d!==_n&&d.stam>0?d.stam-1:p%2?Math.min(zo,d.stam+1):d.stam;v!==d.stam&&g(m,d={...d,stam:v})}if(d.d===_n||!To(d,p))continue;const x=d.role===$t?d.run&&!d.held&&d.stam>0?pM:hM:d.form===Rr?dM:uM,E=Math.trunc(lM[d.d]*x/1e3),M=Math.trunc(fM[d.d]*x/1e3),P=_===f.doors?f:{...f,doors:_},C=d.form===Rr;let A=d.x,w=d.z;e(P,A+E,w+M,C)?(e(P,A+E,w,C)||(A+=E),e(P,A,w+M,C)||(w+=M)):(A+=E,w+=M),(A!==d.x||w!==d.z)&&g(m,{...d,x:A,z:w})}for(const m in h){const d=h[m];if(!d.by)continue;const x=h[d.by];!x||x.held!==Number(m)?g(m,{...d,by:0}):(x.x!==d.x||x.z!==d.z)&&g(m,{...d,x:x.x,z:x.z})}return{...f,tick:p,players:h,doors:_}}function a(f,p){if(f.$==="join"){const m=SM(f.name);if(p.players[f.pid])return p.players[f.pid].name===m?p:{...p,players:{...p.players,[f.pid]:{...p.players[f.pid],name:m,seen:p.tick}}};const d=p.phase===Qn&&Mc(p,Kn)<El?Kn:Vt,x={name:m,seen:p.tick,x:n.spawnX+500,z:n.spawnZ+500,d:_n,role:d,act:-1,actStart:0,actEnd:0,form:Er,reformEnd:0,mask:0,run:0,stam:zo,held:0,by:0,cage:-1,hp:bs,burnTo:bs,nextBurn:0},E={...p,players:{...p.players,[f.pid]:x},order:[...p.order,f.pid]};return{...E,players:{...E.players,[f.pid]:o(E,f.pid,x)}}}if(!p.players[f.pid])return p;p.players[f.pid].seen!==p.tick&&(p={...p,players:{...p.players,[f.pid]:{...p.players[f.pid],seen:p.tick}}});const h=p.players[f.pid],_=m=>({...p,players:{...p.players,[f.pid]:m}});if(f.$==="here")return p;if(f.$==="leave")return bd(p,f.pid);if(f.$==="team"){if(p.phase!==Qn||h.role===f.r||f.r>Vt||f.r===Kn&&Mc(p,Kn)>=El||f.r===$t&&Mc(p,$t)>=1)return p;const m=_({...h,role:f.r});return{...m,players:{...m.players,[f.pid]:o(m,f.pid,m.players[f.pid])}}}if(f.$==="start")return p.phase===Qn&&Zi(p)===f.pid?c({...p,phase:xd,started:p.tick}):p;if(f.$==="lobby")return p.phase===xd&&Zi(p)===f.pid?c({...p,phase:Qn}):p;if(h.role===Vt)return p;if(f.$==="dir")return h.d===f.d||f.d>_n?p:_({...h,d:f.d,act:f.d===_n?h.act:-1});if(f.$==="role"){if(f.r>$t||h.held||h.by||h.cage>=0||h.hp<=0)return p;const m={...h,role:f.r,act:-1,form:Er,mask:0};return{...p,players:{...p.players,[f.pid]:m},masks:h.mask?[...p.masks,h.x,h.z]:p.masks}}if(f.$==="run")return h.run===f.on?p:_({...h,run:f.on});if(f.$==="melt")return l(p,f.pid,h);if(f.$==="act")return u(p,f.pid,h);if(!To(h,p.tick)||h.form===Rr)return p;const g=i(h);if(g<0)return p;if(p.doors[g]){const m=n.doors[g];return t(p,m.tx,m.tz)?p:{...p,doors:r(p,g,0)}}return h.role===$t?{...p,doors:r(p,g,1)}:h.act===g?p:_({...h,d:_n,act:g,actStart:p.tick,actEnd:p.tick+_M})}function o(f,p,h){let _=n.spawnX+500,g=n.spawnZ+500;if(h.role===$t)_=n.hunterX,g=n.hunterZ;else{const m=f.order.filter(d=>f.players[d]&&f.players[d].role===h.role).indexOf(p);for(let d=Math.max(0,m)+(h.role===Vt?10:0);d<m+50;d++){const x=d%5,E=x%2?1:-1,M=n.spawnX+500+E*(x+1>>1)*1200,P=n.spawnZ+500+Math.floor(d/5)%5*1200;if(!e(f,M,P)){_=M,g=P;break}}}return{...h,x:_,z:g}}function c(f){const p={...f,doors:n.doors.map(()=>0),masks:n.masks.slice()},h={};for(const _ in f.players){const g=f.players[_];h[_]=o(p,Number(_),{...g,d:_n,act:-1,form:Er,reformEnd:0,mask:0,run:0,stam:zo,held:0,by:0,cage:-1,hp:bs,burnTo:bs,nextBurn:0})}return{...p,players:h}}function l(f,p,h){if(h.role!==Kn||!To(h,f.tick))return f;const _=(g,m=f.masks)=>({...f,masks:m,players:{...f.players,[p]:g}});return h.form===Er?_({...h,form:Rr,act:-1,mask:0},h.mask?[...f.masks,h.x,h.z]:f.masks):e(f,h.x,h.z)?f:_({...h,form:Er,reformEnd:f.tick+gM})}function u(f,p,h){if(!To(h,f.tick))return f;const _={...f.players},g=(P,C,A)=>Sc(h.x,h.z,P,C)<=A*A,m=()=>n.cages.findIndex(P=>g(P.x,P.z,xc)),d=P=>Object.keys(f.players).find(C=>f.players[C].cage===P);if(h.role===$t){if(h.held){const w=f.players[h.held];if(_[p]={...h,held:0},!w)return{...f,players:_};const b=m();if(b>=0&&!d(b)){const v=(Math.ceil(w.hp/Br)-1)*Br;_[h.held]={...w,by:0,cage:b,x:n.cages[b].x,z:n.cages[b].z,d:_n,burnTo:v,nextBurn:f.tick}}else _[h.held]={...w,by:0};return{...f,players:_}}let P="",C=wo*wo+1;for(const w in f.players){const b=f.players[w];if(b.role!==Kn||b.by||b.cage>=0||b.hp<=0)continue;const v=Sc(h.x,h.z,b.x,b.z);v<C&&(C=v,P=w)}if(!P)return f;const A=f.players[P];return _[p]={...h,held:Number(P),act:-1},_[P]={...A,by:p,act:-1,x:h.x,z:h.z},{...f,players:_}}const x=m();if(x>=0&&d(x)&&d(x)!==String(p))return _[p]={...h,d:_n,act:bc+x,actStart:f.tick,actEnd:f.tick+xM},{...f,players:_};if(h.form!==Er)return f;if(h.mask)return _[p]={...h,mask:0},{...f,players:_,masks:[...f.masks,h.x,h.z]};let E=-1,M=wo*wo+1;for(let P=0;P<f.masks.length;P+=2){const C=Sc(h.x,h.z,f.masks[P],f.masks[P+1]);C<M&&(M=C,E=P)}return E<0?f:(_[p]={...h,mask:1},{...f,players:_,masks:f.masks.filter((P,C)=>C!==E&&C!==E+1)})}return{on_tick:s,on_post:a}}function SM(n){return n.replace(/[\u0000-\u001f]/g,"").trim().slice(0,wl)||"Slime"}function bd(n,e){if(!n.players[e])return n;const t={};for(const i in n.players){if(Number(i)===e)continue;const r=n.players[i];t[i]=r.held===e?{...r,held:0}:r.by===e?{...r,by:0}:r}return{...n,players:t,order:n.order.filter(i=>i!==e)}}const Tl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",hf=5;function yM(){let n="";for(let e=0;e<hf;e++)n+=Tl[Math.floor(Math.random()*Tl.length)];return n}function wp(n){const e=n.toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===hf&&[...e].every(t=>Tl.includes(t))?e:null}const EM=n=>`svh${n}#5648`,Tp="vs-name",Md=["Wobble","Jelly","Puddin","Gloop","Squish","Blub","Mochi","Drip","Goo","Bloop"];function Al(){return localStorage.getItem(Tp)||Md[Math.floor(Math.random()*Md.length)]}const Sd=n=>Bb(n).toDataURL();let ea="",pf="";function Ap(){ea||(ea=Sd("player"),pf=Sd("scarecrow"))}function ut(n,e="",t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i}function wM(n){Ap();const e=ut("div","vs-panel vs-start"),t=ut("div","vs-logo");t.innerHTML=`<img src="${ea}"><span>vs</span><img src="${pf}">`;const i=ut("input","vs-input");i.maxLength=wl,i.placeholder="Your name",i.value=Al();const r=ut("button","vs-btn big","Create room"),s=ut("div","vs-row"),a=ut("input","vs-input code");a.maxLength=hf+2,a.placeholder="Code";const o=ut("button","vs-btn","Join");s.append(a,o),e.append(t,i,r,s),document.body.append(e);const c=()=>{const u=i.value.trim().slice(0,wl)||Al();return localStorage.setItem(Tp,u),u};r.onclick=()=>n(c(),null);const l=()=>{const u=wp(a.value);if(!u){a.classList.remove("bad"),a.offsetWidth,a.classList.add("bad");return}n(c(),u)};o.onclick=l,a.onkeydown=u=>{u.key==="Enter"&&l()},i.onkeydown=u=>{u.key==="Enter"&&n(c(),null)},i.focus()}class TM{constructor(e,t,i,r){Z(this,"panel",ut("div","vs-panel vs-lobby"));Z(this,"menu",ut("div","vs-panel vs-menu"));Z(this,"sig","");Z(this,"menuOpen",!1);this.code=e,this.pid=t,this.act=i,this.dev=r,Ap(),document.body.append(this.panel,this.menu),this.menu.style.display="none"}link(){return`${location.origin}${location.pathname}?code=${this.code}`}toggleMenu(e){if(this.menuOpen=!this.menuOpen,this.menu.style.display=this.menuOpen?"flex":"none",!this.menuOpen)return;if(this.menu.replaceChildren(),Zi(e)===this.pid&&e.phase!==Qn){const r=ut("button","vs-btn","Back to lobby");r.onclick=()=>{this.act.toLobby(),this.toggleMenu(e)},this.menu.append(r)}const t=ut("button","vs-btn","Leave room");t.onclick=()=>this.act.leave();const i=ut("button","vs-btn ghost","Back");i.onclick=()=>this.toggleMenu(e),this.menu.append(t,i)}update(e){if(e.phase!==Qn){this.panel.style.display="none",this.sig="";return}this.panel.style.display="flex";const t=JSON.stringify([e.order,e.order.map(x=>{var E,M;return[(E=e.players[x])==null?void 0:E.role,(M=e.players[x])==null?void 0:M.name]})]);if(t===this.sig)return;this.sig=t;const i=e.players[this.pid],r=Zi(e)===this.pid,s=this.panel;s.replaceChildren();const a=ut("div","vs-code");a.append(ut("span","",this.code));const o=ut("button","vs-btn small","🔗");o.title="Copy link",o.onclick=()=>{var x;(x=navigator.clipboard)==null||x.writeText(this.link()),o.textContent="✓",setTimeout(()=>o.textContent="🔗",1200)},a.append(o),s.append(a);const c=(x,E,M)=>{const P=ut("div","vs-team"+((i==null?void 0:i.role)===x?" mine":"")),C=e.order.filter(b=>{var v;return((v=e.players[b])==null?void 0:v.role)===x}),A=ut("div","vs-team-head");A.innerHTML=`<img src="${E}"><b>${C.length}/${M}</b>`,P.append(A);for(let b=0;b<M;b++){const v=C[b],y=ut("div","vs-slot"+(v?"":" empty"));v&&(y.textContent=e.players[v].name,v===Zi(e)&&y.prepend(ut("i","crown","👑")),v===this.pid&&y.classList.add("me")),P.append(y)}const w=C.length>=M;return i&&i.role!==x&&!w&&(P.classList.add("pick"),P.title=x===$t?"Be the hunter":"Be a slime",P.onclick=()=>this.act.team(x)),P},l=ut("div","vs-teams");l.append(c(Kn,ea,El),c($t,pf,1)),s.append(l);const u=e.order.filter(x=>{var E;return((E=e.players[x])==null?void 0:E.role)===Vt}),f=ut("div","vs-watch"+((i==null?void 0:i.role)===Vt?" mine":""));f.append(ut("span","eye","👁"));for(const x of u){const E=ut("span","vs-chip"+(x===this.pid?" me":""),e.players[x].name);x===Zi(e)&&E.prepend(ut("i","crown","👑")),f.append(E)}i&&i.role!==Vt&&(f.classList.add("pick"),f.title="Watch",f.onclick=()=>this.act.team(Vt)),s.append(f);const p=e.order.filter(x=>{var E;return((E=e.players[x])==null?void 0:E.role)===Kn}).length,h=e.order.filter(x=>{var E;return((E=e.players[x])==null?void 0:E.role)===$t}).length,_=this.dev||p>=1&&h===1,g=ut("button","vs-btn big","Start");g.disabled=!r||!_,r||(g.title="The host starts"),g.onclick=()=>this.act.start();const m=ut("button","vs-btn ghost","Leave");m.onclick=()=>this.act.leave();const d=ut("div","vs-row");d.append(m,g),s.append(d)}}const Qi=["T#########T#########T","#,,,,,|.......|,,,,,#","#,,,,,|.......|,,,,,#","#,,,,,D.......D,,,,,#","#,,,,,|.......|,,,,,#","#||D||||||D||||||D||#","#,,,,|.........|,,,,#","#,,,,D.........D,,,,#","#,,,,|.........|,,,,#","#|||||.........|||||#","#...................#","T#########D#########T"],AM={T:"tower","#":"battlement_wall","|":"stone_wall",D:"fence_gate"};function RM(n,e,t){const i=[],r=Qi.length,s=Qi[0].length;for(let a=-3;a<r+4;a++)for(let o=-3;o<s+3;o++){const c=e+o,l=t+a;if(!n.inBounds(c,l))continue;const u=l*n.size+c;n.objects[u]=null,(n.ground[u]===Rt.Water||n.ground[u]===Rt.Sand)&&(n.ground[u]=Rt.Grass)}for(let a=0;a<r;a++)for(let o=0;o<s;o++){const c=Qi[a][o],l=e+o,u=t+a;c===","?n.floor[u*n.size+l]=an.Wood:c==="."&&(n.floor[u*n.size+l]=an.Cobble);const f=AM[c];f&&(n.place(f,l,u,()=>.5),c==="D"&&i.push({tx:l,tz:u}))}return i}const Ma=new URLSearchParams(location.search),mf=Ma.get("dev")==="1",ta=wp(Ma.get("code")??""),Ns=ta?EM(ta):Ma.get("room");Ns||wM((n,e)=>{const t=new URLSearchParams(location.search);t.delete("room"),t.set("code",e??yM()),localStorage.setItem("vs-name",n),location.search="?"+t.toString()});let Fs=0;for(const n of Ns??"svhSTART#0000")Fs=Math.imul(Fs,31)+n.charCodeAt(0)|0;Fs=Math.abs(Fs)%1e5;const Et=Lb(96,Fs),Sa=Math.floor(Et.size/2)-(Qi[0].length>>1),ya=Math.floor(Et.size/2)-Qi.length,Ea=RM(Et,Sa,ya),Rp=new Uint8Array(Et.size*Et.size),_f=new Uint16Array(Et.size*Et.size);Ea.forEach((n,e)=>_f[n.tz*Et.size+n.tx]=e+1);for(let n=0;n<Et.size;n++)for(let e=0;e<Et.size;e++){const t=n*Et.size+e,i=Et.objectAt(e,n);Rp[t]=!_f[t]&&(!Et.walkable(e,n)||i&&i.def.radius>=.2)?1:0}const na=Qi[0].length,ia=Qi.length,Cp=(Sa+(na>>1))*1e3,Pp=(ya+ia+1)*1e3,gf=[[-2,3],[na+1,3],[-2,ia-4],[na+1,ia-4]].map(([n,e])=>({x:(Sa+n)*1e3+500,z:(ya+e)*1e3+500})),CM=[-3,0,3].flatMap(n=>[Cp+500+n*1e3,Pp+3500]),PM=(Sa+(na>>1))*1e3+500,IM=(ya+ia-3)*1e3+500,Os={size:Et.size,solid:Rp,doorAt:_f,doors:Ea,spawnX:Cp,spawnZ:Pp,hunterX:PM,hunterZ:IM,cages:gf,masks:CM},yd=MM(Os);let xt=Number(sessionStorage.getItem("vs-pid"));xt||(xt=1+Math.floor(Math.random()*4294967294),sessionStorage.setItem("vs-pid",String(xt)));const LM="wss://d3vuwrhag9ia0q.cloudfront.net",DM=/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),Ms=Ma.get("server")??(DM?"local":"cloud"),UM=Ms==="official"?void 0:Ms==="local"?`ws://${location.hostname}:8080`:Ms==="cloud"?LM:Ms,dt=Ns?new vl.game({server:UM,room:Ns,initial:Ep(Os),on_tick:yd.on_tick,on_post:yd.on_post,packer:bM,tick_rate:zn,tolerance:cM,on_desync:n=>console.error("desync",n),smooth:(n,e)=>{const t=e.players[xt];return t?{...n,players:{...n.players,[xt]:t}}:n}}):null;let ra=!1;dt==null||dt.on_sync(()=>{ra=!0,dt.post({$:"join",pid:xt,name:Al()})});dt&&setInterval(()=>ra&&dt.post({$:"here",pid:xt}),5e3);const NM=()=>{dt==null||dt.post({$:"leave",pid:xt}),setTimeout(()=>location.search="",150)},ps=ta&&dt?new TM(ta,xt,{team:n=>dt.post({$:"team",pid:xt,r:n}),start:()=>dt.post({$:"start",pid:xt}),leave:NM,toLobby:()=>dt.post({$:"lobby",pid:xt})},mf):null,Ip=document.getElementById("game"),sa=new cv({canvas:Ip,antialias:!0});sa.setPixelRatio(Math.min(devicePixelRatio,1.5));const bn=new lv;bn.background=new it("#1a1410");bn.add(Gb(Et));const Lp=new Hb(Et);bn.add(Lp.mesh);new Yb(bn,Et,Lp);const Dp=new aM(Et),vf=new rM(Et);bn.add(Dp.group,vf.group);const Ed=Ea.map(()=>0);function FM(n){n.doors.forEach((e,t)=>{if(e===Ed[t])return;Ed[t]=e;const i=Ea[t],r=Et.objectAt(i.tx,i.tz);r&&Et.replace(r,e?"fence_gate_open":"fence_gate"),vf.dirty=!0})}const Rl=new Map;function OM(n){let e=Rl.get(n);if(!e){const t=document.createElement("div");t.className="work-ring",t.innerHTML=`<svg viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="15" fill="rgba(30,21,14,.55)" stroke="#1e150e" stroke-width="7"/>
  <circle class="arc" cx="20" cy="20" r="15" fill="none" stroke="#e8c46a" stroke-width="4"
    stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 20 20)"/>
</svg>`,document.body.append(t),Rl.set(n,e={el:t,arc:t.querySelector(".arc")})}return e}const yc=(n,e,t)=>{const i=new X(n,e,t).project(Ut.camera);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}},Ut=new pb(innerWidth/innerHeight);Dt.uStretch.value=.55+.45/Math.cos(Ut.pitch);Ut.focus.set(Os.spawnX/1e3,0,Os.spawnZ/1e3);const Bt=new Sb(Ip),BM=new _b(document.getElementById("compass")),Up=document.getElementById("debug");mf||(Up.style.display="none");const kM=new bb(.3),Np=16,zM={slime:"player",masked:"vs_masked",puddle:"vs_puddle",ghost:"vs_ghost",hunter:"scarecrow"},gi=Object.fromEntries(Object.entries(zM).map(([n,e])=>[n,new Ws(bn,e,Np)])),Ec=new $b(bn,Np),Ao=new Map,Cl=1.9,HM=new Ws(bn,"vs_cage",4),Fp=new Ws(bn,"fire_flame",4);for(const n of gf)HM.add(n.x/1e3,0,n.z/1e3,Cl),Fp.add(n.x/1e3,0,n.z/1e3,0);const wd=new Ws(bn,"vs_mask",8),Ro=[],Pl=new Map;function VM(n){let e=Pl.get(n);return e||(e=document.createElement("div"),e.className="name-tag",document.body.append(e),Pl.set(n,e)),e}const Il=new Map;function GM(n){let e=Il.get(n);return e||(e=document.createElement("div"),e.className="life-pips",e.innerHTML="<i></i><i></i><i></i><i></i>",document.body.append(e),Il.set(n,e)),e}function Op(){sa.setSize(innerWidth,innerHeight,!1),Ut.camera.aspect=innerWidth/innerHeight,Ut.camera.updateProjectionMatrix()}addEventListener("resize",Op);Op();function WM(){const n=(Bt.isDown("KeyW")?1:0)-(Bt.isDown("KeyS")?1:0),e=(Bt.isDown("KeyD")?1:0)-(Bt.isDown("KeyA")?1:0);if(!n&&!e)return _n;const t=Ut.basis(),i=t.fx*n+t.rx*e,r=t.fz*n+t.rz*e,s=Math.atan2(r,i);return(Math.round(s/(Math.PI/4))%8+8)%8}let Td=_n,Ad=0,Rd=performance.now();function Bp(n){var f,p;const e=Math.min(.05,(n-Rd)/1e3);if(Rd=n,Bt.wasPressed("KeyQ")&&Ut.rotate(-1),Bt.wasPressed("KeyE")&&Ut.rotate(1),Bt.wheel&&Ut.zoom(Bt.wheel>0?1.12:1/1.12),ra&&dt){Bt.wasPressed("Escape")&&ps&&ps.toggleMenu(dt.compute_render_state()),Bt.wasPressed("Space")&&dt.post({$:"use",pid:xt}),Bt.wasPressed("KeyF")&&dt.post({$:"act",pid:xt}),Bt.wasPressed("KeyC")&&dt.post({$:"melt",pid:xt});const h=Bt.isDown("ShiftLeft")||Bt.isDown("ShiftRight")?1:0;if(h!==Ad&&(dt.post({$:"run",pid:xt,on:h}),Ad=h),mf&&Bt.wasPressed("KeyH")){const g=dt.compute_render_state().players[xt];g&&dt.post({$:"role",pid:xt,r:g.role===$t?Kn:$t})}const _=WM();_!==Td&&(dt.post({$:"dir",pid:xt,d:_}),Td=_)}const t=ra&&dt?dt.compute_render_state():Ep(Os);ps==null||ps.update(t);for(const[h,_]of Ao)if(!t.players[h]||t.players[h].role===Vt){for(const g of Object.keys(gi))gi[g].set(_.slots[g],_.x,0,_.z,0);Ec.move(_.shadow,_.x,_.z,0);for(const g of[(f=Rl.get(h))==null?void 0:f.el,Il.get(h),Pl.get(h)])g&&(g.style.display="none")}const i=((p=t.players[xt])==null?void 0:p.role)??Vt;FM(t),Dp.update(),vf.update();const r=Ut.basis(),s=1-Math.exp(-e*18);for(const h in t.players){const _=Number(h),g=t.players[_];if(g.role===Vt)continue;const m=g.x/1e3,d=g.z/1e3;let x=Ao.get(_);x||(x={slots:Object.fromEntries(Object.keys(gi).map(Q=>[Q,gi[Q].add(m,0,d,0)])),shadow:Ec.add(m,d,.42),x:m,z:d,y:0,facing:1,phase:0},Ao.set(_,x));const E=m-x.x,M=d-x.z;x.x+=E*s,x.z+=M*s,x.y+=((g.by?1.25:0)-x.y)*s;const P=E*r.rx+M*r.rz;Math.abs(P)>.01&&(x.facing=P>0?1:-1);const C=g.d!==_n&&!g.by&&g.cage<0&&g.hp>0,A=g.role===$t,w=A?"hunter":g.hp<=0?"ghost":g.form===Rr?"puddle":g.mask?"masked":"slime";let b=0,v=1+.035*Math.sin(n/420+_);if(C){x.phase=(x.phase+e/(w==="puddle"?.5:.34))%1;const I=Math.sin(Math.PI*x.phase);w==="puddle"?v=1+.1*I:(b=I*.22,v=.84+.26*I)}t.tick<g.reformEnd&&(v*=.35+.65*(1-(g.reformEnd-t.tick)/zn)),g.by&&(v=1+.12*Math.sin(n/60));const y=w==="hunter"?1.1:w==="puddle"||w==="ghost"?1.3:1.15;for(const I of Object.keys(gi)){const Q=I===w,$=Q?w==="slime"||w==="masked"?y/Math.sqrt(v):y:0;gi[I].set(x.slots[I],x.x,x.y+(A?b*.4:b),x.z,$*x.facing),Q&&gi[I].setSquash(x.slots[I],w==="slime"||w==="masked"?v*Math.sqrt(v):v)}const L=OM(_);if(g.act>=0){const I=Math.min(1,(t.tick-g.actStart)/(g.actEnd-g.actStart)),Q=yc(x.x,1.05*Dt.uStretch.value,x.z);L.el.style.display="block",L.el.style.transform=`translate(${Q.x-26}px, ${Q.y-52}px)`,L.arc.setAttribute("stroke-dashoffset",String(1-I)),gi[w].setSquash(x.slots[w],1+.08*Math.sin(n/70))}else L.el.style.display="none";const z=GM(_);if(!A&&g.hp>0&&(g.hp<bs||g.cage>=0)){const I=yc(x.x,x.y+(w==="puddle"?.5:1.15)*Dt.uStretch.value,x.z);z.style.display="flex",z.style.transform=`translate(${I.x-34}px, ${I.y-18}px)`,z.querySelectorAll("i").forEach((Q,$)=>Q.style.setProperty("--f",String(Math.max(0,Math.min(1,(g.hp-$*Br)/Br)))))}else z.style.display="none";Ec.move(x.shadow,x.x,x.z,w==="puddle"||w==="ghost"?0:.42-b*.4);const V=VM(_);if(t.phase===Qn||i===g.role&&_!==xt||i===Vt){const I=yc(x.x,x.y,x.z);V.textContent=g.name,V.style.display="block",V.style.transform=`translate(calc(${I.x}px - 50%), ${I.y+4}px)`}else V.style.display="none"}const a=Ut.basis();gf.forEach((h,_)=>{const m=Object.values(t.players).some(d=>d.cage===_&&d.hp>d.burnTo)?.75+.06*Math.sin(n/90+_):.3;Fp.set(_,h.x/1e3+a.rx*vc.x*Cl,vc.y*Dt.uStretch.value,h.z/1e3+a.rz*vc.x*Cl,m)});for(let h=0;h*2<t.masks.length||h<Ro.length;h++){h>=Ro.length&&Ro.push(wd.add(0,0,0,0));const _=h*2<t.masks.length;wd.set(Ro[h],_?t.masks[h*2]/1e3:0,0,_?t.masks[h*2+1]/1e3:0,_?.55:0)}const o=t.players[xt],c=o&&o.role!==Vt?xt:[Zi(t),...t.order].find(h=>t.players[h]&&t.players[h].role!==Vt),l=c?Ao.get(c):void 0;l?Ut.update(e,new X(l.x,0,l.z)):Ut.update(e,Ut.focus),kM.apply(Dt.uTint.value,Dt.uDesat,bn.background,Dt.uVig),sa.getDrawingBufferSize(Dt.uRes.value),Dt.uYaw.value=Ut.yaw,BM.update(Ut.yaw),sa.render(bn,Ut.camera);const u=o&&o.role===$t?` · breath ${Math.round(100*o.stam/zo)}%`:"";Up.textContent=`room ${Ns} · ${Ms} · ${Object.keys(t.players).length} players · tick ${t.tick} · ping ${Math.round((dt==null?void 0:dt.ping())??0)} ms${u}`,Bt.endFrame(),requestAnimationFrame(Bp)}requestAnimationFrame(Bp);
