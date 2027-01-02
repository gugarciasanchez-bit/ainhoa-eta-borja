var Af=0,Vc=1,Ef=2;var Oo=1,Rf=2,ii=3,Ti=0,on=1,Re=2,Si=0,_s=1,po=2,Gc=3,Hc=4,Cf=5,zi=100,If=101,Pf=102,Lf=103,Df=104,Uf=200,Nf=201,Ff=202,Of=203,Ga=204,Ha=205,Bf=206,zf=207,kf=208,Vf=209,Gf=210,Hf=211,Wf=212,Xf=213,qf=214,Wa=0,Xa=1,qa=2,bs=3,Ya=4,Za=5,$a=6,Ja=7,hc=0,Yf=1,Zf=2,wi=0,$f=1,Jf=2,Kf=3,Qf=4,jf=5,t0=6,e0=7,Wc="attached",n0="detached",su=300,Ss=301,ws=302,Ka=303,Qa=304,Bo=306,lr=1e3,Gi=1001,ja=1002,tn=1003,i0=1004;var Dr=1005;var fn=1006,la=1007;var ri=1008;var Vn=1009,ru=1010,ou=1011,cr=1012,uc=1013,li=1014,In=1015,Zi=1016,fc=1017,dc=1018,Ts=1020,au=35902,lu=1021,cu=1022,rn=1023,hu=1024,uu=1025,vs=1026,As=1027,pc=1028,mc=1029,fu=1030,gc=1031;var xc=1033,lo=33776,co=33777,ho=33778,uo=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,fo=36492,Ml=36494,bl=36495,du=36283,Sl=36284,wl=36285,Tl=36286;var mo=2300,Al=2301,ca=2302,Xc=2400,qc=2401,Yc=2402;var s0=3200,_c=3201;var vc=0,r0=1,bi="",sn="srgb",Ns="srgb-linear",zo="linear",Ee="srgb";var ts=7680;var Zc=519,o0=512,a0=513,l0=514,pu=515,c0=516,h0=517,u0=518,f0=519,$c=35044;var Jc="300 es",oi=2e3,go=2001,Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=1234567,nr=Math.PI/180,hr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function yc(i,t){return(i%t+t)%t}function d0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function p0(i,t,e){return i!==t?(e-i)/(t-i):0}function ir(i,t,e){return(1-e)*i+e*t}function m0(i,t,e,n){return ir(i,t,1-Math.exp(-e*n))}function g0(i,t=1){return t-Math.abs(yc(i,t*2)-t)}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function v0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function y0(i,t){return i+Math.random()*(t-i)}function M0(i){return i*(.5-Math.random())}function b0(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S0(i){return i*nr}function w0(i){return i*hr}function T0(i){return(i&i-1)===0&&i!==0}function A0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function R0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ri={DEG2RAD:nr,RAD2DEG:hr,generateUUID:Ei,clamp:Ze,euclideanModulo:yc,mapLinear:d0,inverseLerp:p0,lerp:ir,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:_0,randInt:v0,randFloat:y0,randFloatSpread:M0,seededRandom:b0,degToRad:S0,radToDeg:w0,isPowerOfTwo:T0,ceilPowerOfTwo:A0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:R0,normalize:cn,denormalize:ms},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],p=s[0],x=s[3],g=s[6],_=s[1],y=s[4],M=s[7],O=s[2],U=s[5],z=s[8];return r[0]=o*p+a*_+l*O,r[3]=o*x+a*y+l*U,r[6]=o*g+a*M+l*z,r[1]=c*p+h*_+d*O,r[4]=c*x+h*y+d*U,r[7]=c*g+h*M+d*z,r[2]=u*p+f*_+m*O,r[5]=u*x+f*y+m*U,r[8]=u*g+f*M+m*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return t[0]=d*p,t[1]=(s*c-h*n)*p,t[2]=(a*n-s*o)*p,t[3]=u*p,t[4]=(h*e-s*l)*p,t[5]=(s*r-a*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ha=new he;function mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=xo("canvas");return i.style.display="block",i}var Qc={};function tr(i){i in Qc||(Qc[i]=!0,console.warn(i))}function I0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function P0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function L0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?zo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jc=[.64,.33,.3,.6,.15,.06],th=[.2126,.7152,.0722],eh=[.3127,.329],nh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Ns]:{primaries:jc,whitePoint:eh,transfer:zo,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:th,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:jc,whitePoint:eh,transfer:Ee,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:th,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var es,El=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=xo("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},D0=0,_o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ua(s[o].image)):r.push(ua(s[o]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U0=0,Mn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=fn,o=ri,a=rn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ei(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=su;Mn.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],p=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-p)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+p)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,O=(g+1)/2,U=(h+u)/4,z=(d+p)/4,D=(m+x)/4;return y>M&&y>O?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=U/n,r=z/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=U/s,r=D/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=z/r,s=D/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(d-p)*(d-p)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(d-p)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],p=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=p;return}if(d!==p||l!==u||c!==f||h!==m){let x=1-a,g=l*u+c*f+h*m+d*p,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let O=Math.sqrt(y),U=Math.atan2(O,g*_);x=Math.sin(x*U)/O,a=Math.sin(a*U)/O}let M=a*_;if(l=l*x+u*M,c=c*x+f*M,h=h*x+m*M,d=d*x+p*M,x===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=O,c*=O,h*=O,d*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new W,sh=new Gn,Zn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Nr.subVectors(this.max,Zs),ns.subVectors(t.a,Zs),is.subVectors(t.b,Zs),ss.subVectors(t.c,Zs),gi.subVectors(is,ns),xi.subVectors(ss,is),Li.subVectors(ns,ss);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Li.z,Li.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Li.z,0,-Li.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Li.y,Li.x,0];return!da(e,ns,is,ss,Nr)||(e=[1,0,0,0,1,0,0,0,1],!da(e,ns,is,ss,Nr))?!1:(Fr.crossVectors(gi,xi),e=[Fr.x,Fr.y,Fr.z],da(e,ns,is,ss,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new W,new W,new W,new W,new W,new W,new W,new W],Bn=new W,Ur=new Zn,ns=new W,is=new W,ss=new W,gi=new W,xi=new W,Li=new W,Zs=new W,Nr=new W,Fr=new W,Di=new W;function da(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var N0=new Zn,$s=new W,pa=new W,$n=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):N0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(pa)),this.expandByPoint($s.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new W,ma=new W,Or=new W,_i=new W,ga=new W,Br=new W,xa=new W,ur=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=_i.dot(this.direction),l=-_i.dot(Or),c=_i.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let p=1/h;d*=p,u*=p,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ma).addScaledVector(Or,u),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),Br.subVectors(n,t),xa.crossVectors(ga,Br);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(Br.crossVectors(_i,Br));if(l<0)return null;let c=a*this.direction.dot(ga.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,x)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=p,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,p=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-p*c,e[9]=-a*l,e[2]=p-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,p=c*d;e[0]=u+p*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=p+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,p=c*d;e[0]=u-p*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=p-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,p=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+p,e[1]=l*d,e[5]=p*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,p=a*c;e[0]=l*h,e[4]=p-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-p*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,p=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+p,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,O0)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),vi.crossVectors(n,Rn),vi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),vi.crossVectors(n,Rn)),vi.normalize(),zr.crossVectors(Rn,vi),s[0]=vi.x,s[4]=zr.x,s[8]=Rn.x,s[1]=vi.y,s[5]=zr.y,s[9]=Rn.y,s[2]=vi.z,s[6]=zr.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],p=n[6],x=n[10],g=n[14],_=n[3],y=n[7],M=n[11],O=n[15],U=s[0],z=s[4],D=s[8],P=s[12],w=s[1],v=s[5],T=s[9],b=s[13],A=s[2],C=s[6],E=s[10],N=s[14],S=s[3],G=s[7],Q=s[11],$=s[15];return r[0]=o*U+a*w+l*A+c*S,r[4]=o*z+a*v+l*C+c*G,r[8]=o*D+a*T+l*E+c*Q,r[12]=o*P+a*b+l*N+c*$,r[1]=h*U+d*w+u*A+f*S,r[5]=h*z+d*v+u*C+f*G,r[9]=h*D+d*T+u*E+f*Q,r[13]=h*P+d*b+u*N+f*$,r[2]=m*U+p*w+x*A+g*S,r[6]=m*z+p*v+x*C+g*G,r[10]=m*D+p*T+x*E+g*Q,r[14]=m*P+p*b+x*N+g*$,r[3]=_*U+y*w+M*A+O*S,r[7]=_*z+y*v+M*C+O*G,r[11]=_*D+y*T+M*E+O*Q,r[15]=_*P+y*b+M*N+O*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],p=t[7],x=t[11],g=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+p*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+x*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+g*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],p=t[13],x=t[14],g=t[15],_=d*x*c-p*u*c+p*l*f-a*x*f-d*l*g+a*u*g,y=m*u*c-h*x*c-m*l*f+o*x*f+h*l*g-o*u*g,M=h*p*c-m*d*c+m*a*f-o*p*f-h*a*g+o*d*g,O=m*d*l-h*p*l-m*a*u+o*p*u+h*a*x-o*d*x,U=e*_+n*y+s*M+r*O;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=_*z,t[1]=(p*u*r-d*x*r-p*s*f+n*x*f+d*s*g-n*u*g)*z,t[2]=(a*x*r-p*l*r+p*s*c-n*x*c-a*s*g+n*l*g)*z,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*z,t[4]=y*z,t[5]=(h*x*r-m*u*r+m*s*f-e*x*f-h*s*g+e*u*g)*z,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*g-e*l*g)*z,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*z,t[8]=M*z,t[9]=(m*d*r-h*p*r-m*n*f+e*p*f+h*n*g-e*d*g)*z,t[10]=(o*p*r-m*a*r+m*n*c-e*p*c-o*n*g+e*a*g)*z,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*z,t[12]=O*z,t[13]=(h*p*s-m*d*s+m*n*u-e*p*u-h*n*x+e*d*x)*z,t[14]=(m*a*s-o*p*s-m*n*l+e*p*l+o*n*x-e*a*x)*z,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,p=o*h,x=o*d,g=a*d,_=l*c,y=l*h,M=l*d,O=n.x,U=n.y,z=n.z;return s[0]=(1-(p+g))*O,s[1]=(f+M)*O,s[2]=(m-y)*O,s[3]=0,s[4]=(f-M)*U,s[5]=(1-(u+g))*U,s[6]=(x+_)*U,s[7]=0,s[8]=(m+y)*z,s[9]=(x-_)*z,s[10]=(1-(u+p))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/o,d=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=oi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,m;if(a===oi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===go)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,m,p;if(a===oi)m=(o+r)*d,p=-2*d;else if(a===go)m=r*d,p=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=p,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new W,zn=new se,F0=new W(0,0,0),O0=new W(1,1,1),vi=new W,zr=new W,Rn=new W,rh=new se,oh=new Gn,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,ah=new W,os=new Gn,ti=new se,kr=new W,Js=new W,z0=new W,k0=new Gn,lh=new W(1,0,0),ch=new W(0,1,0),hh=new W(0,0,1),uh={type:"added"},V0={type:"removed"},as={type:"childadded",child:null},_a={type:"childremoved",child:null},De=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Hn,n=new Gn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new he}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Js,kr,this.up):ti.lookAt(kr,Js,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ti),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new W(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new W,ei=new W,va=new W,ni=new W,ls=new W,cs=new W,fh=new W,ya=new W,Ma=new W,ba=new W,Sa=new Oe,wa=new Oe,Ta=new Oe,ki=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ei.subVectors(n,e),va.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ei),l=kn.dot(va),c=ei.dot(ei),h=ei.dot(va),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sa.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sa,r.x),o.addScaledVector(wa,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ei.subVectors(t,e),kn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),kn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),ya.subVectors(t,n);let l=ls.dot(ya),c=cs.dot(ya);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,s);let h=ls.dot(Ma),d=cs.dot(Ma);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ls,o);ba.subVectors(t,r);let f=ls.dot(ba),m=cs.dot(ba);if(m>=0&&f<=m)return e.copy(r);let p=f*c-l*m;if(p<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(cs,a);let x=h*m-f*d;if(x<=0&&d-h>=0&&f-m>=0)return fh.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(fh,a);let g=1/(x+p+u);return o=p*g,a=u*g,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=yc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ve.fromWorkingColorSpace(nn.copy(this),t),Math.round(Ze(nn.r*255,0,255))*65536+Math.round(Ze(nn.g*255,0,255))*256+Math.round(Ze(nn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=sn){ve.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Vr);let n=ir(yi.h,Vr.h,e),s=ir(yi.s,Vr.s,e),r=ir(yi.l,Vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new kt;kt.NAMES=gu;var G0=0,ci=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ei(),this.name="",this.blending=_s,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new W,Gr=new At,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var Es=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mo=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=0,Un=new se,Ea=new De,hs=new W,Cn=new Zn,Ks=new Zn,Ke=new W,Ie=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?Mo:Es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Cn.min,Ks.min),Cn.expandByPoint(Ke),Ke.addVectors(Cn.max,Ks.max),Cn.expandByPoint(Ke)):(Cn.expandByPoint(Ks.min),Cn.expandByPoint(Ks.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),Ke.add(hs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new W,l[D]=new W;let c=new W,h=new W,d=new W,u=new At,f=new At,m=new At,p=new W,x=new W;function g(D,P,w){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let v=1/(f.x*m.y-m.x*f.y);isFinite(v)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(v),x.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(v),a[D].add(p),a[P].add(p),a[w].add(p),l[D].add(x),l[P].add(x),l[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,P=_.length;D<P;++D){let w=_[D],v=w.start,T=w.count;for(let b=v,A=v+T;b<A;b+=3)g(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let y=new W,M=new W,O=new W,U=new W;function z(D){O.fromBufferAttribute(s,D),U.copy(O);let P=a[D];y.copy(P),y.sub(O.multiplyScalar(O.dot(P))).normalize(),M.crossVectors(U,P);let v=M.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,v)}for(let D=0,P=_.length;D<P;++D){let w=_[D],v=w.start,T=w.count;for(let b=v,A=v+T;b<A;b+=3)z(t.getX(b+0)),z(t.getX(b+1)),z(t.getX(b+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),p=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let p=0,x=l.length;p<x;p++){a.isInterleavedBufferAttribute?f=l[p]*a.data.stride+a.offset:f=l[p]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new ke(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new se,Ui=new ur,Hr=new $n,ph=new W,Wr=new W,Xr=new W,qr=new W,Ra=new W,Yr=new W,mh=new W,Zr=new W,ae=class extends De{constructor(t=new Ie,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ra.fromBufferAttribute(d,t),o?Yr.addScaledVector(Ra,h):Yr.addScaledVector(Ra.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Hr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Hr,ph)===null||Ui.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){let x=u[m],g=o[x.materialIndex],_=Math.max(x.start,f.start),y=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,O=y;M<O;M+=3){let U=a.getX(M),z=a.getX(M+1),D=a.getX(M+2);s=$r(this,g,t,n,c,h,d,U,z,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let x=m,g=p;x<g;x+=3){let _=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=$r(this,o,t,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){let x=u[m],g=o[x.materialIndex],_=Math.max(x.start,f.start),y=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,O=y;M<O;M+=3){let U=M,z=M+1,D=M+2;s=$r(this,g,t,n,c,h,d,U,z,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let x=m,g=p;x<g;x+=3){let _=x,y=x+1,M=x+2;s=$r(this,o,t,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function W0(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:i}}function $r(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);let h=W0(i,t,e,n,Wr,Xr,qr,mh);if(h){let d=new W;ki.getBarycoord(mh,Wr,Xr,qr,d),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,d,new At)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,d,new At)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};ki.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=d}return h}var Ue=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function m(p,x,g,_,y,M,O,U,z,D,P){let w=M/z,v=O/D,T=M/2,b=O/2,A=U/2,C=z+1,E=D+1,N=0,S=0,G=new W;for(let Q=0;Q<E;Q++){let $=Q*v-b;for(let it=0;it<C;it++){let pt=it*w-T;G[p]=pt*_,G[x]=$*y,G[g]=A,c.push(G.x,G.y,G.z),G[p]=0,G[x]=0,G[g]=U>0?1:-1,h.push(G.x,G.y,G.z),d.push(it/z),d.push(1-Q/D),N+=1}}for(let Q=0;Q<D;Q++)for(let $=0;$<z;$++){let it=u+$+C*Q,pt=u+$+C*(Q+1),J=u+($+1)+C*(Q+1),rt=u+($+1)+C*Q;l.push(it,pt,rt),l.push(pt,J,rt),S+=6}a.addGroup(f,S,P),f+=S,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var q0={clone:Rs,merge:hn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new W,gh=new At,xh=new At,un=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,gh,xh),e.subVectors(xh,gh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,Il=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new un(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new un(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new un(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new un(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new un(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},So=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Si});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=fn),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=new W,$0=new W,J0=new he,si=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ca.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J0.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new $n,Jr=new W,fr=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],p=s[10],x=s[11],g=s[12],_=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,x-f,M-g).normalize(),n[1].setComponents(l+r,u+c,x+f,M+g).normalize(),n[2].setComponents(l+o,u+h,x+m,M+_).normalize(),n[3].setComponents(l-o,u-h,x-m,M-_).normalize(),n[4].setComponents(l-a,u-d,x-p,M-y).normalize(),e===oi)n[5].setComponents(l+a,u+d,x+p,M+y).normalize();else if(e===go)n[5].setComponents(a,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function K0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],p=d[f];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,d[u]=p)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let p=d[f];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ae=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],p=[],x=[];for(let g=0;g<h;g++){let _=g*u-o;for(let y=0;y<c;y++){let M=y*d-r;m.push(M,-_,0),p.push(0,0,1),x.push(y/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,M=_+c*(g+1),O=_+1+c*(g+1),U=_+1+c*g;f.push(y,M,U),f.push(M,O,U)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ud=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Md=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sd=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,Jd=`struct PhysicalMaterial {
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
}`,Kd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a1=`#if defined( USE_POINTS_UV )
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
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,sp=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#define LAMBERT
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,_p=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,yp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Sp=`#define TOON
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
}`,wp=`#define TOON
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
}`,Tp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Rp=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Q0,alphahash_pars_fragment:j0,alphamap_fragment:td,alphamap_pars_fragment:ed,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:od,batching_vertex:ad,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:hd,iridescence_fragment:ud,bumpmap_pars_fragment:fd,clipping_planes_fragment:dd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:xd,color_pars_fragment:_d,color_pars_vertex:vd,color_vertex:yd,common:Md,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Sd,displacementmap_pars_vertex:wd,displacementmap_vertex:Td,emissivemap_fragment:Ad,emissivemap_pars_fragment:Ed,colorspace_fragment:Rd,colorspace_pars_fragment:Cd,envmap_fragment:Id,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Wd,envmap_vertex:Ud,fog_vertex:Nd,fog_pars_vertex:Fd,fog_fragment:Od,fog_pars_fragment:Bd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:kd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Hd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:Zd,lights_physical_fragment:$d,lights_physical_pars_fragment:Jd,lights_fragment_begin:Kd,lights_fragment_maps:Qd,lights_fragment_end:jd,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:o1,map_particle_pars_fragment:a1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:c1,morphinstance_vertex:h1,morphcolor_vertex:u1,morphnormal_vertex:f1,morphtarget_pars_vertex:d1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:x1,normal_pars_vertex:_1,normal_vertex:v1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:w1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:E1,project_vertex:R1,dithering_fragment:C1,dithering_pars_fragment:I1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:U1,shadowmap_vertex:N1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:z1,skinnormal_vertex:k1,specularmap_fragment:V1,specularmap_pars_fragment:G1,tonemapping_fragment:H1,tonemapping_pars_fragment:W1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:Z1,uv_vertex:$1,worldpos_vertex:J1,background_vert:K1,background_frag:Q1,backgroundCube_vert:j1,backgroundCube_frag:tp,cube_vert:ep,cube_frag:np,depth_vert:ip,depth_frag:sp,distanceRGBA_vert:rp,distanceRGBA_frag:op,equirect_vert:ap,equirect_frag:lp,linedashed_vert:cp,linedashed_frag:hp,meshbasic_vert:up,meshbasic_frag:fp,meshlambert_vert:dp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:xp,meshnormal_frag:_p,meshphong_vert:vp,meshphong_frag:yp,meshphysical_vert:Mp,meshphysical_frag:bp,meshtoon_vert:Sp,meshtoon_frag:wp,points_vert:Tp,points_frag:Ap,shadow_vert:Ep,shadow_frag:Rp,sprite_vert:Cp,sprite_frag:Ip},Dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Yn={basic:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:hn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:hn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:hn([Dt.points,Dt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:hn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:hn([Dt.common,Dt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:hn([Dt.sprite,Dt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:hn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:hn([Dt.lights,Dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Yn.physical={uniforms:hn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Kr={r:0,b:0,g:0},Fi=new Hn,Pp=new se;function Lp(i,t,e,n,s,r,o){let a=new kt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function p(_){let y=!1,M=m(_);M===null?g(a,l):M&&M.isColor&&(g(M,1),y=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Bo)?(h===void 0&&(h=new ae(new Ue(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Rs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(y.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(Fi)),h.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,(d!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ae(new Ae(2,2),new pn({name:"BackgroundMaterial",uniforms:Rs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,y){_.getRGB(Kr,xu(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(a,l)},render:p,addToRenderList:x}}function Dp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(w,v,T,b,A){let C=!1,E=d(b,T,v);r!==E&&(r=E,c(r.object)),C=f(w,b,T,A),C&&m(w,b,T,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,M(w,v,T,b),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,v,T){let b=T.wireframe===!0,A=n[w.id];A===void 0&&(A={},n[w.id]=A);let C=A[v.id];C===void 0&&(C={},A[v.id]=C);let E=C[b];return E===void 0&&(E=u(l()),C[b]=E),E}function u(w){let v=[],T=[],b=[];for(let A=0;A<e;A++)v[A]=0,T[A]=0,b[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:T,attributeDivisors:b,object:w,attributes:{},index:null}}function f(w,v,T,b){let A=r.attributes,C=v.attributes,E=0,N=T.getAttributes();for(let S in N)if(N[S].location>=0){let Q=A[S],$=C[S];if($===void 0&&(S==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),S==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),Q===void 0||Q.attribute!==$||$&&Q.data!==$.data)return!0;E++}return r.attributesNum!==E||r.index!==b}function m(w,v,T,b){let A={},C=v.attributes,E=0,N=T.getAttributes();for(let S in N)if(N[S].location>=0){let Q=C[S];Q===void 0&&(S==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),S==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));let $={};$.attribute=Q,Q&&Q.data&&($.data=Q.data),A[S]=$,E++}r.attributes=A,r.attributesNum=E,r.index=b}function p(){let w=r.newAttributes;for(let v=0,T=w.length;v<T;v++)w[v]=0}function x(w){g(w,0)}function g(w,v){let T=r.newAttributes,b=r.enabledAttributes,A=r.attributeDivisors;T[w]=1,b[w]===0&&(i.enableVertexAttribArray(w),b[w]=1),A[w]!==v&&(i.vertexAttribDivisor(w,v),A[w]=v)}function _(){let w=r.newAttributes,v=r.enabledAttributes;for(let T=0,b=v.length;T<b;T++)v[T]!==w[T]&&(i.disableVertexAttribArray(T),v[T]=0)}function y(w,v,T,b,A,C,E){E===!0?i.vertexAttribIPointer(w,v,T,A,C):i.vertexAttribPointer(w,v,T,b,A,C)}function M(w,v,T,b){p();let A=b.attributes,C=T.getAttributes(),E=v.defaultAttributeValues;for(let N in C){let S=C[N];if(S.location>=0){let G=A[N];if(G===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),G!==void 0){let Q=G.normalized,$=G.itemSize,it=t.get(G);if(it===void 0)continue;let pt=it.buffer,J=it.type,rt=it.bytesPerElement,St=J===i.INT||J===i.UNSIGNED_INT||G.gpuType===uc;if(G.isInterleavedBufferAttribute){let dt=G.data,Rt=dt.stride,ct=G.offset;if(dt.isInstancedInterleavedBuffer){for(let Et=0;Et<S.locationSize;Et++)g(S.location+Et,dt.meshPerAttribute);w.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Et=0;Et<S.locationSize;Et++)x(S.location+Et);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Et=0;Et<S.locationSize;Et++)y(S.location+Et,$/S.locationSize,J,Q,Rt*rt,(ct+$/S.locationSize*Et)*rt,St)}else{if(G.isInstancedBufferAttribute){for(let dt=0;dt<S.locationSize;dt++)g(S.location+dt,G.meshPerAttribute);w.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let dt=0;dt<S.locationSize;dt++)x(S.location+dt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let dt=0;dt<S.locationSize;dt++)y(S.location+dt,$/S.locationSize,J,Q,$*rt,$/S.locationSize*dt*rt,St)}}else if(E!==void 0){let Q=E[N];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(S.location,Q);break;case 3:i.vertexAttrib3fv(S.location,Q);break;case 4:i.vertexAttrib4fv(S.location,Q);break;default:i.vertexAttrib1fv(S.location,Q)}}}}_()}function O(){D();for(let w in n){let v=n[w];for(let T in v){let b=v[T];for(let A in b)h(b[A].object),delete b[A];delete v[T]}delete n[w]}}function U(w){if(n[w.id]===void 0)return;let v=n[w.id];for(let T in v){let b=v[T];for(let A in b)h(b[A].object),delete b[A];delete v[T]}delete n[w.id]}function z(w){for(let v in n){let T=n[v];if(T[w.id]===void 0)continue;let b=T[w.id];for(let A in b)h(b[A].object),delete b[A];delete T[w.id]}}function D(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfProgram:z,initAttributes:p,enableAttribute:x,disableUnusedAttributes:_}}function Up(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let p=0;p<d;p++)m+=h[p]*u[p];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Np(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(z){return!(z!==rn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){let D=z===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Vn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==In&&!D)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=m>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:O,maxSamples:U}}function Fp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,p=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(m,u,y,f);for(let O=0;O!==y;++O)M[O]=e[O];g.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let p=d!==null?d.length:0,x=null;if(p!==0){if(x=l.value,m!==!0||x===null){let g=f+p*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let y=0,M=f;y!==p;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,x}}function Op(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Ss:a===Qa&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cs=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gs=4,_h=[.125,.215,.35,.446,.526,.582],Vi=20,Ia=new Cs,vh=new kt,Pa=null,La=0,Da=0,Ua=!1,Bi=(1+Math.sqrt(5))/2,ds=1/Bi,yh=[new W(-Bi,ds,0),new W(Bi,ds,0),new W(-ds,0,Bi),new W(ds,0,Bi),new W(0,Bi,-ds),new W(0,Bi,ds),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ua,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Zi,format:rn,colorSpace:Ns,depthBuffer:!1},s=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=zp(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let a=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(vh),h.toneMapping=wi,h.autoClear=!1;let f=new an({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new ae(new Ue,f),p=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,p=!0):(f.color.copy(vh),p=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let y=this._cubeSize;Qr(s,_*y,g>2?y:0,y,y),h.setRenderTarget(s),p&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yh[(s-r-1)%yh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ae(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),p=r/m,x=isFinite(r)?1+Math.floor(h*p):Vi;x>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Vi}`);let g=[],_=0;for(let z=0;z<Vi;++z){let D=z/p,P=Math.exp(-D*D/2);g.push(P),z===0?_+=P:z<x&&(_+=2*P)}for(let z=0;z<g.length;z++)g[z]=g[z]/_;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let M=this._sizeLods[s],O=3*M*(s>y-gs?s-y+gs:0),U=4*(this._cubeSize-M);Qr(e,O,U,3*M,2*M),l.setRenderTarget(e),l.render(d,Ia)}};function Bp(i){let t=[],e=[],n=[],s=i,r=i-gs+1+_h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-gs?l=_h[o-i+gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,p=3,x=2,g=1,_=new Float32Array(p*m*f),y=new Float32Array(x*m*f),M=new Float32Array(g*m*f);for(let U=0;U<f;U++){let z=U%3*2/3-1,D=U>2?0:-1,P=[z,D,0,z+2/3,D,0,z+2/3,D+1,0,z,D,0,z+2/3,D+1,0,z,D+1,0];_.set(P,p*m*U),y.set(u,x*m*U);let w=[U,U,U,U,U,U];M.set(w,g*m*U)}let O=new Ie;O.setAttribute("position",new ke(_,p)),O.setAttribute("uv",new ke(y,x)),O.setAttribute("faceIndex",new ke(M,g)),t.push(O),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mh(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zp(i,t,e){let n=new Float32Array(Vi),s=new W(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Sh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function kp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===Qa,h=l===Ss||l===ws;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Is(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Is(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gp(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let p=u.morphAttributes[m];for(let x=0,g=p.length;x<g;x++)t.remove(p[x])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let p=f[m];for(let x=0,g=p.length;x<g;x++)t.update(p[x],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,p=0;if(f!==null){let _=f.array;p=f.version;for(let y=0,M=_.length;y<M;y+=3){let O=_[y+0],U=_[y+1],z=_[y+2];u.push(O,U,U,z,z,O)}}else if(m!==void 0){let _=m.array;p=m.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let O=y+0,U=y+1,z=y+2;u.push(O,U,U,z,z,O)}}else return;let x=new(mu(u)?Mo:Es)(u,1);x.version=p;let g=r.get(d);g&&t.remove(g),r.set(d,x)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Hp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let x=0;for(let g=0;g<m;g++)x+=f[g];e.update(x,n,1)}function d(u,f,m,p){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<u.length;g++)c(u[g]/o,f[g],p[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,p,0,m);let g=0;for(let _=0;_<m;_++)g+=f[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Wp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){z.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),p===!0&&(y=3);let M=a.attributes.position.count*y,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let U=new Float32Array(M*O*4*d),z=new vo(U,M,O,d);z.type=In,z.needsUpdate=!0;let D=y*4;for(let w=0;w<d;w++){let v=x[w],T=g[w],b=_[w],A=M*O*4*w;for(let C=0;C<v.count;C++){let E=C*D;f===!0&&(s.fromBufferAttribute(v,C),U[A+E+0]=s.x,U[A+E+1]=s.y,U[A+E+2]=s.z,U[A+E+3]=0),m===!0&&(s.fromBufferAttribute(T,C),U[A+E+4]=s.x,U[A+E+5]=s.y,U[A+E+6]=s.z,U[A+E+7]=0),p===!0&&(s.fromBufferAttribute(b,C),U[A+E+8]=s.x,U[A+E+9]=s.y,U[A+E+10]=s.z,U[A+E+11]=b.itemSize===4?s.w:1)}}u={count:d,texture:z,size:new At(M,O)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ps=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h=vs){if(h!==vs&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=li),n===void 0&&h===As&&(n=Ts),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vu=new Mn,wh=new Ps(1,1),yu=new vo,Mu=new Cl,bu=new So,Th=[],Ah=[],Eh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Je(e,n)}}function Qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Je(e,n)}}function jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Je(e,n)}}function tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wh.compareFunction=pu,r=wh):r=vu,e.setTexture2D(t||r,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mu,s)}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bu,s)}function um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yu,s)}function fm(i){switch(i){case 5126:return Yp;case 35664:return Zp;case 35665:return $p;case 35666:return Jp;case 35674:return Kp;case 35675:return Qp;case 35676:return jp;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return om;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function dm(i,t){i.uniform1fv(this.addr,t)}function pm(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function mm(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function gm(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function xm(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _m(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vm(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ym(i,t){i.uniform1iv(this.addr,t)}function Mm(i,t){i.uniform2iv(this.addr,t)}function bm(i,t){i.uniform3iv(this.addr,t)}function Sm(i,t){i.uniform4iv(this.addr,t)}function wm(i,t){i.uniform1uiv(this.addr,t)}function Tm(i,t){i.uniform2uiv(this.addr,t)}function Am(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function Rm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vu,r[o])}function Cm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mu,r[o])}function Im(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bu,r[o])}function Pm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yu,r[o])}function Lm(i){switch(i){case 5126:return dm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return Mm;case 35668:case 35672:return bm;case 35669:case 35673:return Sm;case 5125:return wm;case 36294:return Tm;case 36295:return Am;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fm(e.type)}},Dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lm(e.type)}},Ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function Dm(i,t,e){let n=i.name,s=n.length;for(Na.lastIndex=0;;){let r=Na.exec(n),o=Na.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ih(e,c===void 0?new Ll(a,i,t):new Dl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ul(a),Ih(e,d)),e=d}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Um=37297,Nm=0;function Fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lh=new he;function Om(i){ve._getMatrix(Lh,ve.workingColorSpace,i);let t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fm(i.getShaderSource(t),o)}else return s}function Bm(i,t){let e=Om(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(i,t){let e;switch(t){case $f:e="Linear";break;case Jf:e="Reinhard";break;case Kf:e="Cineon";break;case Qf:e="ACESFilmic";break;case t0:e="AgX";break;case e0:e="Neutral";break;case jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jr=new W;function km(){ve.getLuminanceCoefficients(jr);let i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function er(i){return i!==""}function Uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(Wm,qm)}var Xm=new Map;function qm(i,t){let e=de[t];if(e===void 0){let n=Xm.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nl(e)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(Ym,Zm)}function Zm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $m(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Jm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function Qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yf:t="ENVMAP_BLENDING_MIX";break;case Zf:t="ENVMAP_BLENDING_ADD";break}return t}function jm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function t2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$m(e),c=Jm(e),h=Km(e),d=Qm(e),u=jm(e),f=Vm(e),m=Gm(r),p=s.createProgram(),x,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),g.length>0&&(g+=`
`)):(x=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),g=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?de.tonemapping_pars_fragment:"",e.toneMapping!==wi?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Nl(o),o=Uh(o,e),o=Nh(o,e),a=Nl(a),a=Uh(a,e),a=Nh(a,e),o=Fh(o),a=Fh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+x+o,M=_+g+a,O=Ph(s,s.VERTEX_SHADER,y),U=Ph(s,s.FRAGMENT_SHADER,M);s.attachShader(p,O),s.attachShader(p,U),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function z(v){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(p).trim(),b=s.getShaderInfoLog(O).trim(),A=s.getShaderInfoLog(U).trim(),C=!0,E=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,O,U);else{let N=Dh(s,O,"vertex"),S=Dh(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+T+`
`+N+`
`+S)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(b===""||A==="")&&(E=!1);E&&(v.diagnostics={runnable:C,programLog:T,vertexShader:{log:b,prefix:x},fragmentShader:{log:A,prefix:g}})}s.deleteShader(O),s.deleteShader(U),D=new Ms(s,p),P=Hm(s,p)}let D;this.getUniforms=function(){return D===void 0&&z(this),D};let P;this.getAttributes=function(){return P===void 0&&z(this),P};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,Um)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=O,this.fragmentShader=U,this}var e2=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ol(t),e.set(t,n)),n}},Ol=class{constructor(t){this.id=e2++,this.code=t,this.usedTimes=0}};function n2(i,t,e,n,s,r,o){let a=new yo,l=new Fl,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(P){return c.add(P),P===0?"uv":`uv${P}`}function x(P,w,v,T,b){let A=T.fog,C=b.geometry,E=P.isMeshStandardMaterial?T.environment:null,N=(P.isMeshStandardMaterial?e:t).get(P.envMap||E),S=N&&N.mapping===Bo?N.image.height:null,G=m[P.type];P.precision!==null&&(f=s.getMaxPrecision(P.precision),f!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",f,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=Q!==void 0?Q.length:0,it=0;C.morphAttributes.position!==void 0&&(it=1),C.morphAttributes.normal!==void 0&&(it=2),C.morphAttributes.color!==void 0&&(it=3);let pt,J,rt,St;if(G){let ee=Yn[G];pt=ee.vertexShader,J=ee.fragmentShader}else pt=P.vertexShader,J=P.fragmentShader,l.update(P),rt=l.getVertexShaderID(P),St=l.getFragmentShaderID(P);let dt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),ct=b.isInstancedMesh===!0,Et=b.isBatchedMesh===!0,$t=!!P.map,ht=!!P.matcap,gt=!!N,k=!!P.aoMap,Vt=!!P.lightMap,xt=!!P.bumpMap,Ut=!!P.normalMap,wt=!!P.displacementMap,Ft=!!P.emissiveMap,Lt=!!P.metalnessMap,F=!!P.roughnessMap,I=P.anisotropy>0,K=P.clearcoat>0,at=P.dispersion>0,ft=P.iridescence>0,lt=P.sheen>0,It=P.transmission>0,Tt=I&&!!P.anisotropyMap,Bt=K&&!!P.clearcoatMap,oe=K&&!!P.clearcoatNormalMap,bt=K&&!!P.clearcoatRoughnessMap,zt=ft&&!!P.iridescenceMap,Jt=ft&&!!P.iridescenceThicknessMap,Zt=lt&&!!P.sheenColorMap,Ot=lt&&!!P.sheenRoughnessMap,te=!!P.specularMap,re=!!P.specularColorMap,ot=!!P.specularIntensityMap,B=It&&!!P.transmissionMap,ut=It&&!!P.thicknessMap,nt=!!P.gradientMap,st=!!P.alphaMap,vt=P.alphaTest>0,_t=!!P.alphaHash,ie=!!P.extensions,be=wi;P.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(be=i.toneMapping);let Qt={shaderID:G,shaderType:P.type,shaderName:P.name,vertexShader:pt,fragmentShader:J,defines:P.defines,customVertexShaderID:rt,customFragmentShaderID:St,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:f,batching:Et,batchingColor:Et&&b._colorsTexture!==null,instancing:ct,instancingColor:ct&&b.instanceColor!==null,instancingMorph:ct&&b.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ns,alphaToCoverage:!!P.alphaToCoverage,map:$t,matcap:ht,envMap:gt,envMapMode:gt&&N.mapping,envMapCubeUVHeight:S,aoMap:k,lightMap:Vt,bumpMap:xt,normalMap:Ut,displacementMap:u&&wt,emissiveMap:Ft,normalMapObjectSpace:Ut&&P.normalMapType===r0,normalMapTangentSpace:Ut&&P.normalMapType===vc,metalnessMap:Lt,roughnessMap:F,anisotropy:I,anisotropyMap:Tt,clearcoat:K,clearcoatMap:Bt,clearcoatNormalMap:oe,clearcoatRoughnessMap:bt,dispersion:at,iridescence:ft,iridescenceMap:zt,iridescenceThicknessMap:Jt,sheen:lt,sheenColorMap:Zt,sheenRoughnessMap:Ot,specularMap:te,specularColorMap:re,specularIntensityMap:ot,transmission:It,transmissionMap:B,thicknessMap:ut,gradientMap:nt,opaque:P.transparent===!1&&P.blending===_s&&P.alphaToCoverage===!1,alphaMap:st,alphaTest:vt,alphaHash:_t,combine:P.combine,mapUv:$t&&p(P.map.channel),aoMapUv:k&&p(P.aoMap.channel),lightMapUv:Vt&&p(P.lightMap.channel),bumpMapUv:xt&&p(P.bumpMap.channel),normalMapUv:Ut&&p(P.normalMap.channel),displacementMapUv:wt&&p(P.displacementMap.channel),emissiveMapUv:Ft&&p(P.emissiveMap.channel),metalnessMapUv:Lt&&p(P.metalnessMap.channel),roughnessMapUv:F&&p(P.roughnessMap.channel),anisotropyMapUv:Tt&&p(P.anisotropyMap.channel),clearcoatMapUv:Bt&&p(P.clearcoatMap.channel),clearcoatNormalMapUv:oe&&p(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&p(P.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&p(P.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&p(P.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&p(P.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(P.sheenRoughnessMap.channel),specularMapUv:te&&p(P.specularMap.channel),specularColorMapUv:re&&p(P.specularColorMap.channel),specularIntensityMapUv:ot&&p(P.specularIntensityMap.channel),transmissionMapUv:B&&p(P.transmissionMap.channel),thicknessMapUv:ut&&p(P.thicknessMap.channel),alphaMapUv:st&&p(P.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ut||I),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!C.attributes.uv&&($t||st),fog:!!A,useFog:P.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:b.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:$t&&P.map.isVideoTexture===!0&&ve.getTransfer(P.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ft&&P.emissiveMap.isVideoTexture===!0&&ve.getTransfer(P.emissiveMap.colorSpace)===Ee,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Re,flipSided:P.side===on,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ie&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&P.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function g(P){let w=[];if(P.shaderID?w.push(P.shaderID):(w.push(P.customVertexShaderID),w.push(P.customFragmentShaderID)),P.defines!==void 0)for(let v in P.defines)w.push(v),w.push(P.defines[v]);return P.isRawShaderMaterial===!1&&(_(w,P),y(w,P),w.push(i.outputColorSpace)),w.push(P.customProgramCacheKey),w.join()}function _(P,w){P.push(w.precision),P.push(w.outputColorSpace),P.push(w.envMapMode),P.push(w.envMapCubeUVHeight),P.push(w.mapUv),P.push(w.alphaMapUv),P.push(w.lightMapUv),P.push(w.aoMapUv),P.push(w.bumpMapUv),P.push(w.normalMapUv),P.push(w.displacementMapUv),P.push(w.emissiveMapUv),P.push(w.metalnessMapUv),P.push(w.roughnessMapUv),P.push(w.anisotropyMapUv),P.push(w.clearcoatMapUv),P.push(w.clearcoatNormalMapUv),P.push(w.clearcoatRoughnessMapUv),P.push(w.iridescenceMapUv),P.push(w.iridescenceThicknessMapUv),P.push(w.sheenColorMapUv),P.push(w.sheenRoughnessMapUv),P.push(w.specularMapUv),P.push(w.specularColorMapUv),P.push(w.specularIntensityMapUv),P.push(w.transmissionMapUv),P.push(w.thicknessMapUv),P.push(w.combine),P.push(w.fogExp2),P.push(w.sizeAttenuation),P.push(w.morphTargetsCount),P.push(w.morphAttributeCount),P.push(w.numDirLights),P.push(w.numPointLights),P.push(w.numSpotLights),P.push(w.numSpotLightMaps),P.push(w.numHemiLights),P.push(w.numRectAreaLights),P.push(w.numDirLightShadows),P.push(w.numPointLightShadows),P.push(w.numSpotLightShadows),P.push(w.numSpotLightShadowsWithMaps),P.push(w.numLightProbes),P.push(w.shadowMapType),P.push(w.toneMapping),P.push(w.numClippingPlanes),P.push(w.numClipIntersection),P.push(w.depthPacking)}function y(P,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),P.push(a.mask)}function M(P){let w=m[P.type],v;if(w){let T=Yn[w];v=q0.clone(T.uniforms)}else v=P.uniforms;return v}function O(P,w){let v;for(let T=0,b=h.length;T<b;T++){let A=h[T];if(A.cacheKey===w){v=A,++v.usedTimes;break}}return v===void 0&&(v=new t2(i,w,P,r),h.push(v)),v}function U(P){if(--P.usedTimes===0){let w=h.indexOf(P);h[w]=h[h.length-1],h.pop(),P.destroy()}}function z(P){l.remove(P)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:O,releaseProgram:U,releaseShaderCache:z,programs:h,dispose:D}}function i2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,p,x){let g=i[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:p,group:x},i[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=p,g.group=x),t++,g}function a(d,u,f,m,p,x){let g=o(d,u,f,m,p,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(d,u,f,m,p,x){let g=o(d,u,f,m,p,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||s2),n.length>1&&n.sort(u||Bh),s.length>1&&s.sort(u||Bh)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function r2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function o2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new kt};break;case"SpotLight":e={position:new W,direction:new W,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function a2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l2=0;function c2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h2(i){let t=new o2,e=a2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new se,o=new se;function a(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,p=0,x=0,g=0,_=0,y=0,M=0,O=0,U=0,z=0;c.sort(c2);for(let P=0,w=c.length;P<w;P++){let v=c[P],T=v.color,b=v.intensity,A=v.distance,C=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=T.r*b,d+=T.g*b,u+=T.b*b;else if(v.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(v.sh.coefficients[E],b);z++}else if(v.isDirectionalLight){let E=t.get(v);if(E.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let N=v.shadow,S=e.get(v);S.shadowIntensity=N.intensity,S.shadowBias=N.bias,S.shadowNormalBias=N.normalBias,S.shadowRadius=N.radius,S.shadowMapSize=N.mapSize,n.directionalShadow[f]=S,n.directionalShadowMap[f]=C,n.directionalShadowMatrix[f]=v.shadow.matrix,_++}n.directional[f]=E,f++}else if(v.isSpotLight){let E=t.get(v);E.position.setFromMatrixPosition(v.matrixWorld),E.color.copy(T).multiplyScalar(b),E.distance=A,E.coneCos=Math.cos(v.angle),E.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),E.decay=v.decay,n.spot[p]=E;let N=v.shadow;if(v.map&&(n.spotLightMap[O]=v.map,O++,N.updateMatrices(v),v.castShadow&&U++),n.spotLightMatrix[p]=N.matrix,v.castShadow){let S=e.get(v);S.shadowIntensity=N.intensity,S.shadowBias=N.bias,S.shadowNormalBias=N.normalBias,S.shadowRadius=N.radius,S.shadowMapSize=N.mapSize,n.spotShadow[p]=S,n.spotShadowMap[p]=C,M++}p++}else if(v.isRectAreaLight){let E=t.get(v);E.color.copy(T).multiplyScalar(b),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),n.rectArea[x]=E,x++}else if(v.isPointLight){let E=t.get(v);if(E.color.copy(v.color).multiplyScalar(v.intensity),E.distance=v.distance,E.decay=v.decay,v.castShadow){let N=v.shadow,S=e.get(v);S.shadowIntensity=N.intensity,S.shadowBias=N.bias,S.shadowNormalBias=N.normalBias,S.shadowRadius=N.radius,S.shadowMapSize=N.mapSize,S.shadowCameraNear=N.camera.near,S.shadowCameraFar=N.camera.far,n.pointShadow[m]=S,n.pointShadowMap[m]=C,n.pointShadowMatrix[m]=v.shadow.matrix,y++}n.point[m]=E,m++}else if(v.isHemisphereLight){let E=t.get(v);E.skyColor.copy(v.color).multiplyScalar(b),E.groundColor.copy(v.groundColor).multiplyScalar(b),n.hemi[g]=E,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==p||D.rectAreaLength!==x||D.hemiLength!==g||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==O||D.numLightProbes!==z)&&(n.directional.length=f,n.spot.length=p,n.rectArea.length=x,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+O-U,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=z,D.directionalLength=f,D.pointLength=m,D.spotLength=p,D.rectAreaLength=x,D.hemiLength=g,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=O,D.numLightProbes=z,n.version=l2++)}function l(c,h){let d=0,u=0,f=0,m=0,p=0,x=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let y=c[g];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function kh(i){let t=new h2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function u2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kh(i),t.set(s,[a])):r>=o.length?(a=new kh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dr=class extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},f2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d2=`uniform sampler2D shadow_pass;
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
}`;function p2(i,t,e){let n=new fr,s=new At,r=new At,o=new Oe,a=new dr({depthPacking:_c}),l=new Bl,c={},h=e.maxTextureSize,d={[Ti]:on,[on]:Ti,[Re]:Re},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:f2,fragmentShader:d2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ae(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let g=this.type;this.render=function(U,z,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;let P=i.getRenderTarget(),w=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Si),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let b=g!==ii&&this.type===ii,A=g===ii&&this.type!==ii;for(let C=0,E=U.length;C<E;C++){let N=U[C],S=N.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);let G=S.getFrameExtents();if(s.multiply(G),r.copy(S.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,S.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,S.mapSize.y=r.y)),S.map===null||b===!0||A===!0){let $=this.type!==ii?{minFilter:tn,magFilter:tn}:{};S.map!==null&&S.map.dispose(),S.map=new dn(s.x,s.y,$),S.map.texture.name=N.name+".shadowMap",S.camera.updateProjectionMatrix()}i.setRenderTarget(S.map),i.clear();let Q=S.getViewportCount();for(let $=0;$<Q;$++){let it=S.getViewport($);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),T.viewport(o),S.updateMatrices(N,$),n=S.getFrustum(),M(z,D,S.camera,N,this.type)}S.isPointLightShadow!==!0&&this.type===ii&&_(S,D),S.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(P,w,v)};function _(U,z){let D=t.update(p);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new dn(s.x,s.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(z,null,D,u,p,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(z,null,D,f,p,null)}function y(U,z,D,P){let w=null,v=D.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(v!==void 0)w=v;else if(w=D.isPointLight===!0?l:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let T=w.uuid,b=z.uuid,A=c[T];A===void 0&&(A={},c[T]=A);let C=A[b];C===void 0&&(C=w.clone(),A[b]=C,z.addEventListener("dispose",O)),w=C}if(w.visible=z.visible,w.wireframe=z.wireframe,P===ii?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:d[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let T=i.properties.get(w);T.light=D}return w}function M(U,z,D,P,w){if(U.visible===!1)return;if(U.layers.test(z.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===ii)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,U.matrixWorld);let b=t.update(U),A=U.material;if(Array.isArray(A)){let C=b.groups;for(let E=0,N=C.length;E<N;E++){let S=C[E],G=A[S.materialIndex];if(G&&G.visible){let Q=y(U,G,P,w);U.onBeforeShadow(i,U,z,D,b,Q,S),i.renderBufferDirect(D,null,b,Q,U,S),U.onAfterShadow(i,U,z,D,b,Q,S)}}}else if(A.visible){let C=y(U,A,P,w);U.onBeforeShadow(i,U,z,D,b,C,null),i.renderBufferDirect(D,null,b,C,U,null),U.onAfterShadow(i,U,z,D,b,C,null)}}let T=U.children;for(let b=0,A=T.length;b<A;b++)M(T[b],z,D,P,w)}function O(U){U.target.removeEventListener("dispose",O);for(let D in c){let P=c[D],w=U.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}var m2={[Wa]:Xa,[qa]:$a,[Ya]:Ja,[bs]:Za,[Xa]:Wa,[$a]:qa,[Ja]:Ya,[Za]:bs};function g2(i,t){function e(){let B=!1,ut=new Oe,nt=null,st=new Oe(0,0,0,0);return{setMask:function(vt){nt!==vt&&!B&&(i.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){B=vt},setClear:function(vt,_t,ie,be,Qt){Qt===!0&&(vt*=be,_t*=be,ie*=be),ut.set(vt,_t,ie,be),st.equals(ut)===!1&&(i.clearColor(vt,_t,ie,be),st.copy(ut))},reset:function(){B=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,nt=null,st=null,vt=null;return{setReversed:function(_t){if(ut!==_t){let ie=t.get("EXT_clip_control");ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let be=vt;vt=null,this.setClear(be)}ut=_t},getReversed:function(){return ut},setTest:function(_t){_t?dt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!B&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(ut&&(_t=m2[_t]),st!==_t){switch(_t){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=_t}},setLocked:function(_t){B=_t},setClear:function(_t){vt!==_t&&(ut&&(_t=1-_t),i.clearDepth(_t),vt=_t)},reset:function(){B=!1,nt=null,st=null,vt=null,ut=!1}}}function s(){let B=!1,ut=null,nt=null,st=null,vt=null,_t=null,ie=null,be=null,Qt=null;return{setTest:function(ee){B||(ee?dt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(ee){ut!==ee&&!B&&(i.stencilMask(ee),ut=ee)},setFunc:function(ee,R,H){(nt!==ee||st!==R||vt!==H)&&(i.stencilFunc(ee,R,H),nt=ee,st=R,vt=H)},setOp:function(ee,R,H){(_t!==ee||ie!==R||be!==H)&&(i.stencilOp(ee,R,H),_t=ee,ie=R,be=H)},setLocked:function(ee){B=ee},setClear:function(ee){Qt!==ee&&(i.clearStencil(ee),Qt=ee)},reset:function(){B=!1,ut=null,nt=null,st=null,vt=null,_t=null,ie=null,be=null,Qt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,p=!1,x=null,g=null,_=null,y=null,M=null,O=null,U=null,z=new kt(0,0,0),D=0,P=!1,w=null,v=null,T=null,b=null,A=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,N=0,S=i.getParameter(i.VERSION);S.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(S)[1]),E=N>=1):S.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),E=N>=2);let G=null,Q={},$=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),pt=new Oe().fromArray($),J=new Oe().fromArray(it);function rt(B,ut,nt,st){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<nt;ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ut+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let St={};St[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(bs),xt(!1),Ut(Vc),dt(i.CULL_FACE),k(Si);function dt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Rt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ct(B,ut){return d[B]!==ut?(i.bindFramebuffer(B,ut),d[B]=ut,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Et(B,ut){let nt=f,st=!1;if(B){nt=u.get(ut),nt===void 0&&(nt=[],u.set(ut,nt));let vt=B.textures;if(nt.length!==vt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,ie=vt.length;_t<ie;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=vt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function $t(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let ht={[zi]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};ht[Lf]=i.MIN,ht[Df]=i.MAX;let gt={[Uf]:i.ZERO,[Nf]:i.ONE,[Ff]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(B,ut,nt,st,vt,_t,ie,be,Qt,ee){if(B===Si){p===!0&&(Rt(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),B!==Cf){if(B!==x||ee!==P){if((g!==zi||M!==zi)&&(i.blendEquation(i.FUNC_ADD),g=zi,M=zi),ee)switch(B){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,O=null,U=null,z.set(0,0,0),D=0,x=B,P=ee}return}vt=vt||ut,_t=_t||nt,ie=ie||st,(ut!==g||vt!==M)&&(i.blendEquationSeparate(ht[ut],ht[vt]),g=ut,M=vt),(nt!==_||st!==y||_t!==O||ie!==U)&&(i.blendFuncSeparate(gt[nt],gt[st],gt[_t],gt[ie]),_=nt,y=st,O=_t,U=ie),(be.equals(z)===!1||Qt!==D)&&(i.blendColor(be.r,be.g,be.b,Qt),z.copy(be),D=Qt),x=B,P=!1}function Vt(B,ut){B.side===Re?Rt(i.CULL_FACE):dt(i.CULL_FACE);let nt=B.side===on;ut&&(nt=!nt),xt(nt),B.blending===_s&&B.transparent===!1?k(Si):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let st=B.stencilWrite;a.setTest(st),st&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function Ut(B){B!==Af?(dt(i.CULL_FACE),B!==v&&(B===Vc?i.cullFace(i.BACK):B===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),v=B}function wt(B){B!==T&&(E&&i.lineWidth(B),T=B)}function Ft(B,ut,nt){B?(dt(i.POLYGON_OFFSET_FILL),(b!==ut||A!==nt)&&(i.polygonOffset(ut,nt),b=ut,A=nt)):Rt(i.POLYGON_OFFSET_FILL)}function Lt(B){B?dt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function F(B){B===void 0&&(B=i.TEXTURE0+C-1),G!==B&&(i.activeTexture(B),G=B)}function I(B,ut,nt){nt===void 0&&(G===null?nt=i.TEXTURE0+C-1:nt=G);let st=Q[nt];st===void 0&&(st={type:void 0,texture:void 0},Q[nt]=st),(st.type!==B||st.texture!==ut)&&(G!==nt&&(i.activeTexture(nt),G=nt),i.bindTexture(B,ut||St[B]),st.type=B,st.texture=ut)}function K(){let B=Q[G];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Zt(B){pt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),pt.copy(B))}function Ot(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function te(B,ut){let nt=c.get(ut);nt===void 0&&(nt=new WeakMap,c.set(ut,nt));let st=nt.get(B);st===void 0&&(st=i.getUniformBlockIndex(ut,B.name),nt.set(B,st))}function re(B,ut){let st=c.get(ut).get(B);l.get(ut)!==st&&(i.uniformBlockBinding(ut,st,B.__bindingPointIndex),l.set(ut,st))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Q={},d={},u=new WeakMap,f=[],m=null,p=!1,x=null,g=null,_=null,y=null,M=null,O=null,U=null,z=new kt(0,0,0),D=0,P=!1,w=null,v=null,T=null,b=null,A=null,pt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Rt,bindFramebuffer:ct,drawBuffers:Et,useProgram:$t,setBlending:k,setMaterial:Vt,setFlipSided:xt,setCullFace:Ut,setLineWidth:wt,setPolygonOffset:Ft,setScissorTest:Lt,activeTexture:F,bindTexture:I,unbindTexture:K,compressedTexImage2D:at,compressedTexImage3D:ft,texImage2D:zt,texImage3D:Jt,updateUBOMapping:te,uniformBlockBinding:re,texStorage2D:oe,texStorage3D:bt,texSubImage2D:lt,texSubImage3D:It,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Bt,scissor:Zt,viewport:Ot,reset:ot}}function Vh(i,t,e,n){let s=x2(n);switch(e){case lu:return i*t;case hu:return i*t;case uu:return i*t*2;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case fu:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case cu:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case du:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x2(i){switch(i){case Vn:case ru:return{byteLength:1,components:1};case cr:case ou:case Zi:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case li:case uc:case In:return{byteLength:4,components:1};case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,I){return f?new OffscreenCanvas(F,I):xo("canvas")}function p(F,I,K){let at=1,ft=Lt(F);if((ft.width>K||ft.height>K)&&(at=K/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let lt=Math.floor(at*ft.width),It=Math.floor(at*ft.height);d===void 0&&(d=m(lt,It));let Tt=I?m(lt,It):d;return Tt.width=lt,Tt.height=It,Tt.getContext("2d").drawImage(F,0,0,lt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+It+")."),Tt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),F;return F}function x(F){return F.generateMipmaps}function g(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,I,K,at,ft=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let lt=I;if(I===i.RED&&(K===i.FLOAT&&(lt=i.R32F),K===i.HALF_FLOAT&&(lt=i.R16F),K===i.UNSIGNED_BYTE&&(lt=i.R8)),I===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.R8UI),K===i.UNSIGNED_SHORT&&(lt=i.R16UI),K===i.UNSIGNED_INT&&(lt=i.R32UI),K===i.BYTE&&(lt=i.R8I),K===i.SHORT&&(lt=i.R16I),K===i.INT&&(lt=i.R32I)),I===i.RG&&(K===i.FLOAT&&(lt=i.RG32F),K===i.HALF_FLOAT&&(lt=i.RG16F),K===i.UNSIGNED_BYTE&&(lt=i.RG8)),I===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RG8UI),K===i.UNSIGNED_SHORT&&(lt=i.RG16UI),K===i.UNSIGNED_INT&&(lt=i.RG32UI),K===i.BYTE&&(lt=i.RG8I),K===i.SHORT&&(lt=i.RG16I),K===i.INT&&(lt=i.RG32I)),I===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),K===i.UNSIGNED_INT&&(lt=i.RGB32UI),K===i.BYTE&&(lt=i.RGB8I),K===i.SHORT&&(lt=i.RGB16I),K===i.INT&&(lt=i.RGB32I)),I===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),K===i.UNSIGNED_INT&&(lt=i.RGBA32UI),K===i.BYTE&&(lt=i.RGBA8I),K===i.SHORT&&(lt=i.RGBA16I),K===i.INT&&(lt=i.RGBA32I)),I===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),I===i.RGBA){let It=ft?zo:ve.getTransfer(at);K===i.FLOAT&&(lt=i.RGBA32F),K===i.HALF_FLOAT&&(lt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(lt=It===Ee?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(F,I){let K;return F?I===null||I===li||I===Ts?K=i.DEPTH24_STENCIL8:I===In?K=i.DEPTH32F_STENCIL8:I===cr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===li||I===Ts?K=i.DEPTH_COMPONENT24:I===In?K=i.DEPTH_COMPONENT32F:I===cr&&(K=i.DEPTH_COMPONENT16),K}function O(F,I){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==tn&&F.minFilter!==fn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function U(F){let I=F.target;I.removeEventListener("dispose",U),D(I),I.isVideoTexture&&h.delete(I)}function z(F){let I=F.target;I.removeEventListener("dispose",z),w(I)}function D(F){let I=n.get(F);if(I.__webglInit===void 0)return;let K=F.source,at=u.get(K);if(at){let ft=at[I.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&P(F),Object.keys(at).length===0&&u.delete(K)}n.remove(F)}function P(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let K=F.source,at=u.get(K);delete at[I.__cacheKey],o.memory.textures--}function w(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(I.__webglFramebuffer[at]))for(let ft=0;ft<I.__webglFramebuffer[at].length;ft++)i.deleteFramebuffer(I.__webglFramebuffer[at][ft]);else i.deleteFramebuffer(I.__webglFramebuffer[at]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[at])}else{if(Array.isArray(I.__webglFramebuffer))for(let at=0;at<I.__webglFramebuffer.length;at++)i.deleteFramebuffer(I.__webglFramebuffer[at]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let at=0;at<I.__webglColorRenderbuffer.length;at++)I.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[at]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let K=F.textures;for(let at=0,ft=K.length;at<ft;at++){let lt=n.get(K[at]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(K[at])}n.remove(F)}let v=0;function T(){v=0}function b(){let F=v;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),v+=1,F}function A(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function C(F,I){let K=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){let at=F.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,F,I);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+I)}function E(F,I){let K=n.get(F);if(F.version>0&&K.__version!==F.version){J(K,F,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+I)}function N(F,I){let K=n.get(F);if(F.version>0&&K.__version!==F.version){J(K,F,I);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+I)}function S(F,I){let K=n.get(F);if(F.version>0&&K.__version!==F.version){rt(K,F,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+I)}let G={[lr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Q={[tn]:i.NEAREST,[i0]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},$={[o0]:i.NEVER,[f0]:i.ALWAYS,[a0]:i.LESS,[pu]:i.LEQUAL,[l0]:i.EQUAL,[u0]:i.GEQUAL,[c0]:i.GREATER,[h0]:i.NOTEQUAL};function it(F,I){if(I.type===In&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===fn||I.magFilter===la||I.magFilter===Dr||I.magFilter===ri||I.minFilter===fn||I.minFilter===la||I.minFilter===Dr||I.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,G[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,G[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,G[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Q[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Q[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,$[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===tn||I.minFilter!==Dr&&I.minFilter!==ri||I.type===In&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function pt(F,I){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",U));let at=I.source,ft=u.get(at);ft===void 0&&(ft={},u.set(at,ft));let lt=A(I);if(lt!==F.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[lt].usedTimes++;let It=ft[F.__cacheKey];It!==void 0&&(ft[F.__cacheKey].usedTimes--,It.usedTimes===0&&P(I)),F.__cacheKey=lt,F.__webglTexture=ft[lt].texture}return K}function J(F,I,K){let at=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(at=i.TEXTURE_3D);let ft=pt(F,I),lt=I.source;e.bindTexture(at,F.__webglTexture,i.TEXTURE0+K);let It=n.get(lt);if(lt.version!==It.__version||ft===!0){e.activeTexture(i.TEXTURE0+K);let Tt=ve.getPrimaries(ve.workingColorSpace),Bt=I.colorSpace===bi?null:ve.getPrimaries(I.colorSpace),oe=I.colorSpace===bi||Tt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let bt=p(I.image,!1,s.maxTextureSize);bt=Ft(I,bt);let zt=r.convert(I.format,I.colorSpace),Jt=r.convert(I.type),Zt=y(I.internalFormat,zt,Jt,I.colorSpace,I.isVideoTexture);it(at,I);let Ot,te=I.mipmaps,re=I.isVideoTexture!==!0,ot=It.__version===void 0||ft===!0,B=lt.dataReady,ut=O(I,bt);if(I.isDepthTexture)Zt=M(I.format===As,I.type),ot&&(re?e.texStorage2D(i.TEXTURE_2D,1,Zt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,bt.width,bt.height,0,zt,Jt,null));else if(I.isDataTexture)if(te.length>0){re&&ot&&e.texStorage2D(i.TEXTURE_2D,ut,Zt,te[0].width,te[0].height);for(let nt=0,st=te.length;nt<st;nt++)Ot=te[nt],re?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ot.width,Ot.height,zt,Jt,Ot.data):e.texImage2D(i.TEXTURE_2D,nt,Zt,Ot.width,Ot.height,0,zt,Jt,Ot.data);I.generateMipmaps=!1}else re?(ot&&e.texStorage2D(i.TEXTURE_2D,ut,Zt,bt.width,bt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,zt,Jt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,bt.width,bt.height,0,zt,Jt,bt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){re&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Zt,te[0].width,te[0].height,bt.depth);for(let nt=0,st=te.length;nt<st;nt++)if(Ot=te[nt],I.format!==rn)if(zt!==null)if(re){if(B)if(I.layerUpdates.size>0){let vt=Vh(Ot.width,Ot.height,I.format,I.type);for(let _t of I.layerUpdates){let ie=Ot.data.subarray(_t*vt/Ot.data.BYTES_PER_ELEMENT,(_t+1)*vt/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,_t,Ot.width,Ot.height,1,zt,ie)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ot.width,Ot.height,bt.depth,zt,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Zt,Ot.width,Ot.height,bt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ot.width,Ot.height,bt.depth,zt,Jt,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Zt,Ot.width,Ot.height,bt.depth,0,zt,Jt,Ot.data)}else{re&&ot&&e.texStorage2D(i.TEXTURE_2D,ut,Zt,te[0].width,te[0].height);for(let nt=0,st=te.length;nt<st;nt++)Ot=te[nt],I.format!==rn?zt!==null?re?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Ot.width,Ot.height,zt,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ot.width,Ot.height,zt,Jt,Ot.data):e.texImage2D(i.TEXTURE_2D,nt,Zt,Ot.width,Ot.height,0,zt,Jt,Ot.data)}else if(I.isDataArrayTexture)if(re){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Zt,bt.width,bt.height,bt.depth),B)if(I.layerUpdates.size>0){let nt=Vh(bt.width,bt.height,I.format,I.type);for(let st of I.layerUpdates){let vt=bt.data.subarray(st*nt/bt.data.BYTES_PER_ELEMENT,(st+1)*nt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,bt.width,bt.height,1,zt,Jt,vt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,zt,Jt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,zt,Jt,bt.data);else if(I.isData3DTexture)re?(ot&&e.texStorage3D(i.TEXTURE_3D,ut,Zt,bt.width,bt.height,bt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,zt,Jt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,zt,Jt,bt.data);else if(I.isFramebufferTexture){if(ot)if(re)e.texStorage2D(i.TEXTURE_2D,ut,Zt,bt.width,bt.height);else{let nt=bt.width,st=bt.height;for(let vt=0;vt<ut;vt++)e.texImage2D(i.TEXTURE_2D,vt,Zt,nt,st,0,zt,Jt,null),nt>>=1,st>>=1}}else if(te.length>0){if(re&&ot){let nt=Lt(te[0]);e.texStorage2D(i.TEXTURE_2D,ut,Zt,nt.width,nt.height)}for(let nt=0,st=te.length;nt<st;nt++)Ot=te[nt],re?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,zt,Jt,Ot):e.texImage2D(i.TEXTURE_2D,nt,Zt,zt,Jt,Ot);I.generateMipmaps=!1}else if(re){if(ot){let nt=Lt(bt);e.texStorage2D(i.TEXTURE_2D,ut,Zt,nt.width,nt.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Jt,bt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,zt,Jt,bt);x(I)&&g(at),It.__version=lt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function rt(F,I,K){if(I.image.length!==6)return;let at=pt(F,I),ft=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let lt=n.get(ft);if(ft.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+K);let It=ve.getPrimaries(ve.workingColorSpace),Tt=I.colorSpace===bi?null:ve.getPrimaries(I.colorSpace),Bt=I.colorSpace===bi||It===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let oe=I.isCompressedTexture||I.image[0].isCompressedTexture,bt=I.image[0]&&I.image[0].isDataTexture,zt=[];for(let st=0;st<6;st++)!oe&&!bt?zt[st]=p(I.image[st],!0,s.maxCubemapSize):zt[st]=bt?I.image[st].image:I.image[st],zt[st]=Ft(I,zt[st]);let Jt=zt[0],Zt=r.convert(I.format,I.colorSpace),Ot=r.convert(I.type),te=y(I.internalFormat,Zt,Ot,I.colorSpace),re=I.isVideoTexture!==!0,ot=lt.__version===void 0||at===!0,B=ft.dataReady,ut=O(I,Jt);it(i.TEXTURE_CUBE_MAP,I);let nt;if(oe){re&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,te,Jt.width,Jt.height);for(let st=0;st<6;st++){nt=zt[st].mipmaps;for(let vt=0;vt<nt.length;vt++){let _t=nt[vt];I.format!==rn?Zt!==null?re?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,_t.width,_t.height,Zt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,te,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,_t.width,_t.height,Zt,Ot,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,te,_t.width,_t.height,0,Zt,Ot,_t.data)}}}else{if(nt=I.mipmaps,re&&ot){nt.length>0&&ut++;let st=Lt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,te,st.width,st.height)}for(let st=0;st<6;st++)if(bt){re?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,zt[st].width,zt[st].height,Zt,Ot,zt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,te,zt[st].width,zt[st].height,0,Zt,Ot,zt[st].data);for(let vt=0;vt<nt.length;vt++){let ie=nt[vt].image[st].image;re?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,ie.width,ie.height,Zt,Ot,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,te,ie.width,ie.height,0,Zt,Ot,ie.data)}}else{re?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Zt,Ot,zt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,te,Zt,Ot,zt[st]);for(let vt=0;vt<nt.length;vt++){let _t=nt[vt];re?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,Zt,Ot,_t.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,te,Zt,Ot,_t.image[st])}}}x(I)&&g(i.TEXTURE_CUBE_MAP),lt.__version=ft.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function St(F,I,K,at,ft,lt){let It=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),Bt=y(K.internalFormat,It,Tt,K.colorSpace),oe=n.get(I),bt=n.get(K);if(bt.__renderTarget=I,!oe.__hasExternalTextures){let zt=Math.max(1,I.width>>lt),Jt=Math.max(1,I.height>>lt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,Bt,zt,Jt,I.depth,0,It,Tt,null):e.texImage2D(ft,lt,Bt,zt,Jt,0,It,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Ut(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ft,bt.__webglTexture,0,xt(I)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ft,bt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(F,I,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let at=I.depthTexture,ft=at&&at.isDepthTexture?at.type:null,lt=M(I.stencilBuffer,ft),It=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=xt(I);Ut(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,lt,I.width,I.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,lt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,F)}else{let at=I.textures;for(let ft=0;ft<at.length;ft++){let lt=at[ft],It=r.convert(lt.format,lt.colorSpace),Tt=r.convert(lt.type),Bt=y(lt.internalFormat,It,Tt,lt.colorSpace),oe=xt(I);K&&Ut(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Bt,I.width,I.height):Ut(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Bt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(I.depthTexture);at.__renderTarget=I,(!at.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),C(I.depthTexture,0);let ft=at.__webglTexture,lt=xt(I);if(I.depthTexture.format===vs)Ut(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(I.depthTexture.format===As)Ut(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ct(F){let I=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let at=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),at){let ft=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),I.__depthDisposeCallback=ft}I.__boundDepthTexture=at}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Rt(I.__webglFramebuffer,F)}else if(K){I.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[at]),I.__webglDepthbuffer[at]===void 0)I.__webglDepthbuffer[at]=i.createRenderbuffer(),dt(I.__webglDepthbuffer[at],F,!1);else{let ft=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=I.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),dt(I.__webglDepthbuffer,F,!1);else{let at=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(F,I,K){let at=n.get(F);I!==void 0&&St(at.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ct(F)}function $t(F){let I=F.texture,K=n.get(F),at=n.get(I);F.addEventListener("dispose",z);let ft=F.textures,lt=F.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=I.version,o.memory.textures++),lt){K.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[Tt]=[];for(let Bt=0;Bt<I.mipmaps.length;Bt++)K.__webglFramebuffer[Tt][Bt]=i.createFramebuffer()}else K.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let Tt=0;Tt<I.mipmaps.length;Tt++)K.__webglFramebuffer[Tt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(It)for(let Tt=0,Bt=ft.length;Tt<Bt;Tt++){let oe=n.get(ft[Tt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ut(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ft.length;Tt++){let Bt=ft[Tt];K.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Tt]);let oe=r.convert(Bt.format,Bt.colorSpace),bt=r.convert(Bt.type),zt=y(Bt.internalFormat,oe,bt,Bt.colorSpace,F.isXRRenderTarget===!0),Jt=xt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,zt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),it(i.TEXTURE_CUBE_MAP,I);for(let Tt=0;Tt<6;Tt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Bt=0;Bt<I.mipmaps.length;Bt++)St(K.__webglFramebuffer[Tt][Bt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt);else St(K.__webglFramebuffer[Tt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);x(I)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Tt=0,Bt=ft.length;Tt<Bt;Tt++){let oe=ft[Tt],bt=n.get(oe);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),it(i.TEXTURE_2D,oe),St(K.__webglFramebuffer,F,oe,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),x(oe)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,at.__webglTexture),it(Tt,I),I.mipmaps&&I.mipmaps.length>0)for(let Bt=0;Bt<I.mipmaps.length;Bt++)St(K.__webglFramebuffer[Bt],F,I,i.COLOR_ATTACHMENT0,Tt,Bt);else St(K.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,Tt,0);x(I)&&g(Tt),e.unbindTexture()}F.depthBuffer&&ct(F)}function ht(F){let I=F.textures;for(let K=0,at=I.length;K<at;K++){let ft=I[K];if(x(ft)){let lt=_(F),It=n.get(ft).__webglTexture;e.bindTexture(lt,It),g(lt),e.unbindTexture()}}}let gt=[],k=[];function Vt(F){if(F.samples>0){if(Ut(F)===!1){let I=F.textures,K=F.width,at=F.height,ft=i.COLOR_BUFFER_BIT,lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(F),Tt=I.length>1;if(Tt)for(let Bt=0;Bt<I.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Bt=0;Bt<I.length;Bt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Bt]);let oe=n.get(I[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,K,at,0,0,K,at,ft,i.NEAREST),l===!0&&(gt.length=0,k.length=0,gt.push(i.COLOR_ATTACHMENT0+Bt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(gt.push(lt),k.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Bt=0;Bt<I.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Bt]);let oe=n.get(I[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function xt(F){return Math.min(s.maxSamples,F.samples)}function Ut(F){let I=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function wt(F){let I=o.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function Ft(F,I){let K=F.colorSpace,at=F.format,ft=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Ns&&K!==bi&&(ve.getTransfer(K)===Ee?(at!==rn||ft!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}function Lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=T,this.setTexture2D=C,this.setTexture2DArray=E,this.setTexture3D=N,this.setTextureCube=S,this.rebindTextures=Et,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ut}function v2(i,t){function e(n,s=bi){let r,o=ve.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.BYTE;if(n===ou)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===rn)return i.RGBA;if(n===hu)return i.LUMINANCE;if(n===uu)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===fu)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},y2={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let p of t.hand.values()){let x=e.getJointPose(p,n),g=this._getHandJoint(c,p);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:M2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,p=new kl,x=e.getContextAttributes(),g=null,_=null,y=[],M=[],O=new At,U=null,z=new un;z.viewport=new Oe;let D=new un;D.viewport=new Oe;let P=[z,D],w=new zl,v=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=y[J];return rt===void 0&&(rt=new sr,y[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=y[J];return rt===void 0&&(rt=new sr,y[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=y[J];return rt===void 0&&(rt=new sr,y[J]=rt),rt.getHandSpace()};function b(J){let rt=M.indexOf(J.inputSource);if(rt===-1)return;let St=y[rt];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function A(){s.removeEventListener("select",b),s.removeEventListener("selectstart",b),s.removeEventListener("selectend",b),s.removeEventListener("squeeze",b),s.removeEventListener("squeezestart",b),s.removeEventListener("squeezeend",b),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let J=0;J<y.length;J++){let rt=M[J];rt!==null&&(M[J]=null,y[J].disconnect(rt))}v=null,T=null,p.reset(),t.setRenderTarget(g),f=null,u=null,d=null,s=null,_=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",b),s.addEventListener("selectstart",b),s.addEventListener("selectend",b),s.addEventListener("squeeze",b),s.addEventListener("squeezestart",b),s.addEventListener("squeezeend",b),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new dn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let rt=null,St=null,dt=null;x.depth&&(dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?As:vs,St=x.stencil?Ts:li);let Rt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new dn(u.textureWidth,u.textureHeight,{format:rn,type:Vn,depthTexture:new Ps(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function C(J){for(let rt=0;rt<J.removed.length;rt++){let St=J.removed[rt],dt=M.indexOf(St);dt>=0&&(M[dt]=null,y[dt].disconnect(St))}for(let rt=0;rt<J.added.length;rt++){let St=J.added[rt],dt=M.indexOf(St);if(dt===-1){for(let ct=0;ct<y.length;ct++)if(ct>=M.length){M.push(St),dt=ct;break}else if(M[ct]===null){M[ct]=St,dt=ct;break}if(dt===-1)break}let Rt=y[dt];Rt&&Rt.connect(St)}}let E=new W,N=new W;function S(J,rt,St){E.setFromMatrixPosition(rt.matrixWorld),N.setFromMatrixPosition(St.matrixWorld);let dt=E.distanceTo(N),Rt=rt.projectionMatrix.elements,ct=St.projectionMatrix.elements,Et=Rt[14]/(Rt[10]-1),$t=Rt[14]/(Rt[10]+1),ht=(Rt[9]+1)/Rt[5],gt=(Rt[9]-1)/Rt[5],k=(Rt[8]-1)/Rt[0],Vt=(ct[8]+1)/ct[0],xt=Et*k,Ut=Et*Vt,wt=dt/(-k+Vt),Ft=wt*-k;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ft),J.translateZ(wt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Lt=Et+wt,F=$t+wt,I=xt-Ft,K=Ut+(dt-Ft),at=ht*$t/F*Lt,ft=gt*$t/F*Lt;J.projectionMatrix.makePerspective(I,K,at,ft,Lt,F),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function G(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let rt=J.near,St=J.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),w.near=D.near=z.near=rt,w.far=D.far=z.far=St,(v!==w.near||T!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),v=w.near,T=w.far),z.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,w.layers.mask=z.layers.mask|D.layers.mask;let dt=J.parent,Rt=w.cameras;G(w,dt);for(let ct=0;ct<Rt.length;ct++)G(Rt[ct],dt);Rt.length===2?S(w,z,D):w.projectionMatrix.copy(z.projectionMatrix),Q(J,w,dt)};function Q(J,rt,St){St===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)};let $=null;function it(J,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let dt=!1;St.length!==w.cameras.length&&(w.cameras.length=0,dt=!0);for(let ct=0;ct<St.length;ct++){let Et=St[ct],$t=null;if(f!==null)$t=f.getViewport(Et);else{let gt=d.getViewSubImage(u,Et);$t=gt.viewport,ct===0&&(t.setRenderTargetTextures(_,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(_))}let ht=P[ct];ht===void 0&&(ht=new un,ht.layers.enable(ct),ht.viewport=new Oe,P[ct]=ht),ht.matrix.fromArray(Et.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Et.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set($t.x,$t.y,$t.width,$t.height),ct===0&&(w.matrix.copy(ht.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),dt===!0&&w.cameras.push(ht)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let ct=d.getDepthInformation(St[0]);ct&&ct.isValid&&ct.texture&&p.init(t,ct,s.renderState)}}for(let St=0;St<y.length;St++){let dt=M[St],Rt=y[St];dt!==null&&Rt!==void 0&&Rt.update(dt,rt,c||o)}$&&$(J,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let pt=new _u;pt.setAnimationLoop(it),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},Oi=new Hn,S2=new se;function w2(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,xu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,y,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&f(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),p(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,_,y):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===on&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===on&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(x.envMap.value=y,Oi.copy(M),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),x.envMapRotation.value.setFromMatrix4(S2.makeRotationFromEuler(Oi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,y){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=y*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,_){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function p(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function c(_,y){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",x));let O=y.program;n.updateUBOMapping(_,O);let U=t.render.frame;r[_.id]!==U&&(u(_),r[_.id]=U)}function h(_){let y=d();_.__bindingPointIndex=y;let M=i.createBuffer(),O=_.__size,U=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=s[_.id],M=_.uniforms,O=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let U=0,z=M.length;U<z;U++){let D=Array.isArray(M[U])?M[U]:[M[U]];for(let P=0,w=D.length;P<w;P++){let v=D[P];if(f(v,U,P,O)===!0){let T=v.__offset,b=Array.isArray(v.value)?v.value:[v.value],A=0;for(let C=0;C<b.length;C++){let E=b[C],N=p(E);typeof E=="number"||typeof E=="boolean"?(v.__data[0]=E,i.bufferSubData(i.UNIFORM_BUFFER,T+A,v.__data)):E.isMatrix3?(v.__data[0]=E.elements[0],v.__data[1]=E.elements[1],v.__data[2]=E.elements[2],v.__data[3]=0,v.__data[4]=E.elements[3],v.__data[5]=E.elements[4],v.__data[6]=E.elements[5],v.__data[7]=0,v.__data[8]=E.elements[6],v.__data[9]=E.elements[7],v.__data[10]=E.elements[8],v.__data[11]=0):(E.toArray(v.__data,A),A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,O){let U=_.value,z=y+"_"+M;if(O[z]===void 0)return typeof U=="number"||typeof U=="boolean"?O[z]=U:O[z]=U.clone(),!0;{let D=O[z];if(typeof U=="number"||typeof U=="boolean"){if(D!==U)return O[z]=U,!0}else if(D.equals(U)===!1)return D.copy(U),!0}return!1}function m(_){let y=_.uniforms,M=0,O=16;for(let z=0,D=y.length;z<D;z++){let P=Array.isArray(y[z])?y[z]:[y[z]];for(let w=0,v=P.length;w<v;w++){let T=P[w],b=Array.isArray(T.value)?T.value:[T.value];for(let A=0,C=b.length;A<C;A++){let E=b[A],N=p(E),S=M%O,G=S%N.boundary,Q=S+G;M+=G,Q!==0&&O-Q<N.storage&&(M+=O-Q),T.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=M,M+=N.storage}}}let U=M%O;return U>0&&(M+=O-U),_.__size=M,_.__cache={},this}function p(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var wo=class{constructor(t={}){let{canvas:e=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),p=new Int32Array(4),x=null,g=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=wi,this.toneMappingExposure=1;let M=this,O=!1,U=0,z=0,D=null,P=-1,w=null,v=new Oe,T=new Oe,b=null,A=new kt(0),C=0,E=e.width,N=e.height,S=1,G=null,Q=null,$=new Oe(0,0,E,N),it=new Oe(0,0,E,N),pt=!1,J=new fr,rt=!1,St=!1,dt=new se,Rt=new se,ct=new W,Et=new Oe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function gt(){return D===null?S:1}let k=n;function Vt(L,q){return e.getContext(L,q)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),k===null){let q="webgl2";if(k=Vt(q,L),k===null)throw Vt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let xt,Ut,wt,Ft,Lt,F,I,K,at,ft,lt,It,Tt,Bt,oe,bt,zt,Jt,Zt,Ot,te,re,ot,B;function ut(){xt=new Vp(k),xt.init(),re=new v2(k,xt),Ut=new Np(k,xt,t,re),wt=new g2(k,xt),Ut.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Ft=new Wp(k),Lt=new i2,F=new _2(k,xt,wt,Lt,Ut,re,Ft),I=new Op(M),K=new kp(M),at=new K0(k),ot=new Dp(k,at),ft=new Gp(k,at,Ft,ot),lt=new qp(k,ft,at,Ft),Zt=new Xp(k,Ut,F),bt=new Fp(Lt),It=new n2(M,I,K,xt,Ut,ot,bt),Tt=new w2(M,Lt),Bt=new r2,oe=new u2(xt),Jt=new Lp(M,I,K,wt,lt,f,l),zt=new p2(M,lt,Ut),B=new T2(k,Ft,Ut,wt),Ot=new Up(k,xt,Ft),te=new Hp(k,xt,Ft),Ft.programs=It.programs,M.capabilities=Ut,M.extensions=xt,M.properties=Lt,M.renderLists=Bt,M.shadowMap=zt,M.state=wt,M.info=Ft}ut();let nt=new Vl(M,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=xt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=xt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(L){L!==void 0&&(S=L,this.setSize(E,N,!1))},this.getSize=function(L){return L.set(E,N)},this.setSize=function(L,q,j=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=L,N=q,e.width=Math.floor(L*S),e.height=Math.floor(q*S),j===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(E*S,N*S).floor()},this.setDrawingBufferSize=function(L,q,j){E=L,N=q,S=j,e.width=Math.floor(L*j),e.height=Math.floor(q*j),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(v)},this.getViewport=function(L){return L.copy($)},this.setViewport=function(L,q,j,et){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,q,j,et),wt.viewport(v.copy($).multiplyScalar(S).round())},this.getScissor=function(L){return L.copy(it)},this.setScissor=function(L,q,j,et){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,q,j,et),wt.scissor(T.copy(it).multiplyScalar(S).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(L){wt.setScissorTest(pt=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){Q=L},this.getClearColor=function(L){return L.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(L=!0,q=!0,j=!0){let et=0;if(L){let X=!1;if(D!==null){let Mt=D.texture.format;X=Mt===xc||Mt===gc||Mt===mc}if(X){let Mt=D.texture.type,Pt=Mt===Vn||Mt===li||Mt===cr||Mt===Ts||Mt===fc||Mt===dc,Xt=Jt.getClearColor(),qt=Jt.getClearAlpha(),Yt=Xt.r,ce=Xt.g,Gt=Xt.b;Pt?(m[0]=Yt,m[1]=ce,m[2]=Gt,m[3]=qt,k.clearBufferuiv(k.COLOR,0,m)):(p[0]=Yt,p[1]=ce,p[2]=Gt,p[3]=qt,k.clearBufferiv(k.COLOR,0,p))}else et|=k.COLOR_BUFFER_BIT}q&&(et|=k.DEPTH_BUFFER_BIT),j&&(et|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt.dispose(),oe.dispose(),Lt.dispose(),I.dispose(),K.dispose(),lt.dispose(),ot.dispose(),B.dispose(),It.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Y),nt.removeEventListener("sessionend",V),Z.stop()};function st(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let L=Ft.autoReset,q=zt.enabled,j=zt.autoUpdate,et=zt.needsUpdate,X=zt.type;ut(),Ft.autoReset=L,zt.enabled=q,zt.autoUpdate=j,zt.needsUpdate=et,zt.type=X}function _t(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let q=L.target;q.removeEventListener("dispose",ie),be(q)}function be(L){Qt(L),Lt.remove(L)}function Qt(L){let q=Lt.get(L).programs;q!==void 0&&(q.forEach(function(j){It.releaseProgram(j)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,j,et,X,Mt){q===null&&(q=$t);let Pt=X.isMesh&&X.matrixWorld.determinant()<0,Xt=He(L,q,j,et,X);wt.setMaterial(et,Pt);let qt=j.index,Yt=1;if(et.wireframe===!0){if(qt=ft.getWireframeAttribute(j),qt===void 0)return;Yt=2}let ce=j.drawRange,Gt=j.attributes.position,pe=ce.start*Yt,Se=(ce.start+ce.count)*Yt;Mt!==null&&(pe=Math.max(pe,Mt.start*Yt),Se=Math.min(Se,(Mt.start+Mt.count)*Yt)),qt!==null?(pe=Math.max(pe,0),Se=Math.min(Se,qt.count)):Gt!=null&&(pe=Math.max(pe,0),Se=Math.min(Se,Gt.count));let we=Se-pe;if(we<0||we===1/0)return;ot.setup(X,et,Xt,j,qt);let Xe,_e=Ot;if(qt!==null&&(Xe=at.get(qt),_e=te,_e.setIndex(Xe)),X.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*gt()),_e.setMode(k.LINES)):_e.setMode(k.TRIANGLES);else if(X.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*gt()),X.isLineSegments?_e.setMode(k.LINES):X.isLineLoop?_e.setMode(k.LINE_LOOP):_e.setMode(k.LINE_STRIP)}else X.isPoints?_e.setMode(k.POINTS):X.isSprite&&_e.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ht=X._multiDrawStarts,je=X._multiDrawCounts,Me=X._multiDrawCount,On=qt?at.get(qt).bytesPerElement:1,ji=Lt.get(et).currentProgram.getUniforms();for(let En=0;En<Me;En++)ji.setValue(k,"_gl_DrawID",En),_e.render(Ht[En]/On,je[En])}else if(X.isInstancedMesh)_e.renderInstances(pe,we,X.count);else if(j.isInstancedBufferGeometry){let Ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,je=Math.min(j.instanceCount,Ht);_e.renderInstances(pe,we,je)}else _e.render(pe,we)};function ee(L,q,j){L.transparent===!0&&L.side===Re&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,jt(L,q,j),L.side=Ti,L.needsUpdate=!0,jt(L,q,j),L.side=Re):jt(L,q,j)}this.compile=function(L,q,j=null){j===null&&(j=L),g=oe.get(j),g.init(q),y.push(g),j.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),L!==j&&L.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let et=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){let Xt=Mt[Pt];ee(Xt,j,X),et.add(Xt)}else ee(Mt,j,X),et.add(Mt)}),y.pop(),g=null,et},this.compileAsync=function(L,q,j=null){let et=this.compile(L,q,j);return new Promise(X=>{function Mt(){if(et.forEach(function(Pt){Lt.get(Pt).currentProgram.isReady()&&et.delete(Pt)}),et.size===0){X(L);return}setTimeout(Mt,10)}xt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let R=null;function H(L){R&&R(L)}function Y(){Z.stop()}function V(){Z.start()}let Z=new _u;Z.setAnimationLoop(H),typeof self<"u"&&Z.setContext(self),this.setAnimationLoop=function(L){R=L,nt.setAnimationLoop(L),L===null?Z.stop():Z.start()},nt.addEventListener("sessionstart",Y),nt.addEventListener("sessionend",V),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(q),q=nt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,q,D),g=oe.get(L,y.length),g.init(q),y.push(g),Rt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Rt),St=this.localClippingEnabled,rt=bt.init(this.clippingPlanes,St),x=Bt.get(L,_.length),x.init(),_.push(x),nt.enabled===!0&&nt.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&tt(Mt,q,-1/0,M.sortObjects)}tt(L,q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(G,Q),ht=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ht&&Jt.addToRenderList(x,L),this.info.render.frame++,rt===!0&&bt.beginShadows();let j=g.state.shadowsArray;zt.render(j,L,q),rt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=x.opaque,X=x.transmissive;if(g.setupLights(),q.isArrayCamera){let Mt=q.cameras;if(X.length>0)for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let qt=Mt[Pt];yt(et,X,L,qt)}ht&&Jt.render(L);for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let qt=Mt[Pt];mt(x,L,qt,qt.viewport)}}else X.length>0&&yt(et,X,L,q),ht&&Jt.render(L),mt(x,L,q);D!==null&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(M,L,q),ot.resetDefaultState(),P=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],rt===!0&&bt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function tt(L,q,j,et){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){et&&Et.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Rt);let Pt=lt.update(L),Xt=L.material;Xt.visible&&x.push(L,Pt,Xt,j,Et.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){let Pt=lt.update(L),Xt=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Et.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Et.copy(Pt.boundingSphere.center)),Et.applyMatrix4(L.matrixWorld).applyMatrix4(Rt)),Array.isArray(Xt)){let qt=Pt.groups;for(let Yt=0,ce=qt.length;Yt<ce;Yt++){let Gt=qt[Yt],pe=Xt[Gt.materialIndex];pe&&pe.visible&&x.push(L,Pt,pe,j,Et.z,Gt)}}else Xt.visible&&x.push(L,Pt,Xt,j,Et.z,null)}}let Mt=L.children;for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++)tt(Mt[Pt],q,j,et)}function mt(L,q,j,et){let X=L.opaque,Mt=L.transmissive,Pt=L.transparent;g.setupLightsView(j),rt===!0&&bt.setGlobalState(M.clippingPlanes,j),et&&wt.viewport(v.copy(et)),X.length>0&&Nt(X,q,j),Mt.length>0&&Nt(Mt,q,j),Pt.length>0&&Nt(Pt,q,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function yt(L,q,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new dn(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Zi:Vn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Mt=g.state.transmissionRenderTarget[et.id],Pt=et.viewport||v;Mt.setSize(Pt.z,Pt.w);let Xt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(A),C=M.getClearAlpha(),C<1&&M.setClearColor(16777215,.5),M.clear(),ht&&Jt.render(j);let qt=M.toneMapping;M.toneMapping=wi;let Yt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),rt===!0&&bt.setGlobalState(M.clippingPlanes,et),Nt(L,j,et),F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Gt=0,pe=q.length;Gt<pe;Gt++){let Se=q[Gt],we=Se.object,Xe=Se.geometry,_e=Se.material,Ht=Se.group;if(_e.side===Re&&we.layers.test(et.layers)){let je=_e.side;_e.side=on,_e.needsUpdate=!0,Wt(we,j,et,Xe,_e,Ht),_e.side=je,_e.needsUpdate=!0,ce=!0}}ce===!0&&(F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Xt),M.setClearColor(A,C),Yt!==void 0&&(et.viewport=Yt),M.toneMapping=qt}function Nt(L,q,j){let et=q.isScene===!0?q.overrideMaterial:null;for(let X=0,Mt=L.length;X<Mt;X++){let Pt=L[X],Xt=Pt.object,qt=Pt.geometry,Yt=et===null?Pt.material:et,ce=Pt.group;Xt.layers.test(j.layers)&&Wt(Xt,q,j,qt,Yt,ce)}}function Wt(L,q,j,et,X,Mt){L.onBeforeRender(M,q,j,et,X,Mt),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(M,q,j,et,L,Mt),X.transparent===!0&&X.side===Re&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,M.renderBufferDirect(j,q,et,X,L,Mt),X.side=Ti,X.needsUpdate=!0,M.renderBufferDirect(j,q,et,X,L,Mt),X.side=Re):M.renderBufferDirect(j,q,et,X,L,Mt),L.onAfterRender(M,q,j,et,X,Mt)}function jt(L,q,j){q.isScene!==!0&&(q=$t);let et=Lt.get(L),X=g.state.lights,Mt=g.state.shadowsArray,Pt=X.state.version,Xt=It.getParameters(L,X.state,Mt,q,j),qt=It.getProgramCacheKey(Xt),Yt=et.programs;et.environment=L.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(L.isMeshStandardMaterial?K:I).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",ie),Yt=new Map,et.programs=Yt);let ce=Yt.get(qt);if(ce!==void 0){if(et.currentProgram===ce&&et.lightsStateVersion===Pt)return Ye(L,Xt),ce}else Xt.uniforms=It.getUniforms(L),L.onBeforeCompile(Xt,M),ce=It.acquireProgram(Xt,qt),Yt.set(qt,ce),et.uniforms=Xt.uniforms;let Gt=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=bt.uniform),Ye(L,Xt),et.needsLights=We(L),et.lightsStateVersion=Pt,et.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.lightProbe.value=X.state.probe,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.directionalShadowMap.value=X.state.directionalShadowMap,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotShadowMap.value=X.state.spotShadowMap,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMap.value=X.state.pointShadowMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=ce,et.uniformsList=null,ce}function ye(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Ms.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Ye(L,q){let j=Lt.get(L);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function He(L,q,j,et,X){q.isScene!==!0&&(q=$t),F.resetTextureUnits();let Mt=q.fog,Pt=et.isMeshStandardMaterial?q.environment:null,Xt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ns,qt=(et.isMeshStandardMaterial?K:I).get(et.envMap||Pt),Yt=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,we=wi;et.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(we=M.toneMapping);let Xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=Xe!==void 0?Xe.length:0,Ht=Lt.get(et),je=g.state.lights;if(rt===!0&&(St===!0||L!==w)){let Dn=L===w&&et.id===P;bt.setState(et,L,Dn)}let Me=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==je.state.version||Ht.outputColorSpace!==Xt||X.isBatchedMesh&&Ht.batching===!1||!X.isBatchedMesh&&Ht.batching===!0||X.isBatchedMesh&&Ht.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ht.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ht.instancing===!1||!X.isInstancedMesh&&Ht.instancing===!0||X.isSkinnedMesh&&Ht.skinning===!1||!X.isSkinnedMesh&&Ht.skinning===!0||X.isInstancedMesh&&Ht.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ht.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ht.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ht.instancingMorph===!1&&X.morphTexture!==null||Ht.envMap!==qt||et.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==bt.numPlanes||Ht.numIntersection!==bt.numIntersection)||Ht.vertexAlphas!==Yt||Ht.vertexTangents!==ce||Ht.morphTargets!==Gt||Ht.morphNormals!==pe||Ht.morphColors!==Se||Ht.toneMapping!==we||Ht.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Ht.__version=et.version);let On=Ht.currentProgram;Me===!0&&(On=jt(et,q,X));let ji=!1,En=!1,qs=!1,Fe=On.getUniforms(),qn=Ht.uniforms;if(wt.useProgram(On.program)&&(ji=!0,En=!0,qs=!0),et.id!==P&&(P=et.id,En=!0),ji||w!==L){wt.buffers.depth.getReversed()?(dt.copy(L.projectionMatrix),P0(dt),L0(dt),Fe.setValue(k,"projectionMatrix",dt)):Fe.setValue(k,"projectionMatrix",L.projectionMatrix),Fe.setValue(k,"viewMatrix",L.matrixWorldInverse);let pi=Fe.map.cameraPosition;pi!==void 0&&pi.setValue(k,ct.setFromMatrixPosition(L.matrixWorld)),Ut.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,En=!0,qs=!0)}if(X.isSkinnedMesh){Fe.setOptional(k,X,"bindMatrix"),Fe.setOptional(k,X,"bindMatrixInverse");let Dn=X.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Fe.setValue(k,"boneTexture",Dn.boneTexture,F))}X.isBatchedMesh&&(Fe.setOptional(k,X,"batchingTexture"),Fe.setValue(k,"batchingTexture",X._matricesTexture,F),Fe.setOptional(k,X,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",X._indirectTexture,F),Fe.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",X._colorsTexture,F));let Ys=j.morphAttributes;if((Ys.position!==void 0||Ys.normal!==void 0||Ys.color!==void 0)&&Zt.update(X,j,On),(En||Ht.receiveShadow!==X.receiveShadow)&&(Ht.receiveShadow=X.receiveShadow,Fe.setValue(k,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(qn.envMap.value=qt,qn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(qn.envMapIntensity.value=q.environmentIntensity),En&&(Fe.setValue(k,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&xe(qn,qs),Mt&&et.fog===!0&&Tt.refreshFogUniforms(qn,Mt),Tt.refreshMaterialUniforms(qn,et,S,N,g.state.transmissionRenderTarget[L.id]),Ms.upload(k,ye(Ht),qn,F)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ms.upload(k,ye(Ht),qn,F),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Fe.setValue(k,"center",X.center),Fe.setValue(k,"modelViewMatrix",X.modelViewMatrix),Fe.setValue(k,"normalMatrix",X.normalMatrix),Fe.setValue(k,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Dn=et.uniformsGroups;for(let pi=0,mi=Dn.length;pi<mi;pi++){let kc=Dn[pi];B.update(kc,On),B.bind(kc,On)}}return On}function xe(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function We(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,q,j){Lt.get(L.texture).__webglTexture=q,Lt.get(L.depthTexture).__webglTexture=j;let et=Lt.get(L);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=j===void 0,et.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){let j=Lt.get(L);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,j=0){D=L,U=q,z=j;let et=!0,X=null,Mt=!1,Pt=!1;if(L){let qt=Lt.get(L);if(qt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(k.FRAMEBUFFER,null),et=!1;else if(qt.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(qt.__hasExternalTextures)F.rebindTextures(L,Lt.get(L.texture).__webglTexture,Lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Gt=L.depthTexture;if(qt.__boundDepthTexture!==Gt){if(Gt!==null&&Lt.has(Gt)&&(L.width!==Gt.image.width||L.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}let Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);let ce=Lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ce[q])?X=ce[q][j]:X=ce[q],Mt=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?X=Lt.get(L).__webglMultisampledFramebuffer:Array.isArray(ce)?X=ce[j]:X=ce,v.copy(L.viewport),T.copy(L.scissor),b=L.scissorTest}else v.copy($).multiplyScalar(S).floor(),T.copy(it).multiplyScalar(S).floor(),b=pt;if(wt.bindFramebuffer(k.FRAMEBUFFER,X)&&et&&wt.drawBuffers(L,X),wt.viewport(v),wt.scissor(T),wt.setScissorTest(b),Mt){let qt=Lt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,qt.__webglTexture,j)}else if(Pt){let qt=Lt.get(L.texture),Yt=q||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.__webglTexture,j||0,Yt)}P=-1},this.readRenderTargetPixels=function(L,q,j,et,X,Mt,Pt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Xt=Xt[Pt]),Xt){wt.bindFramebuffer(k.FRAMEBUFFER,Xt);try{let qt=L.texture,Yt=qt.format,ce=qt.type;if(!Ut.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-et&&j>=0&&j<=L.height-X&&k.readPixels(q,j,et,X,re.convert(Yt),re.convert(ce),Mt)}finally{let qt=D!==null?Lt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,q,j,et,X,Mt,Pt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Xt=Xt[Pt]),Xt){let qt=L.texture,Yt=qt.format,ce=qt.type;if(!Ut.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-et&&j>=0&&j<=L.height-X){wt.bindFramebuffer(k.FRAMEBUFFER,Xt);let Gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(q,j,et,X,re.convert(Yt),re.convert(ce),0);let pe=D!==null?Lt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,pe);let Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await I0(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.deleteBuffer(Gt),k.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,j=0){L.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);let et=Math.pow(2,-j),X=Math.floor(L.image.width*et),Mt=Math.floor(L.image.height*et),Pt=q!==null?q.x:0,Xt=q!==null?q.y:0;F.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Pt,Xt,X,Mt),wt.unbindTexture()},this.copyTextureToTexture=function(L,q,j=null,et=null,X=0){L.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,L=arguments[1],q=arguments[2],X=arguments[3]||0,j=null);let Mt,Pt,Xt,qt,Yt,ce,Gt,pe,Se,we=L.isCompressedTexture?L.mipmaps[X]:L.image;j!==null?(Mt=j.max.x-j.min.x,Pt=j.max.y-j.min.y,Xt=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,Yt=j.min.y,ce=j.isBox3?j.min.z:0):(Mt=we.width,Pt=we.height,Xt=we.depth||1,qt=0,Yt=0,ce=0),et!==null?(Gt=et.x,pe=et.y,Se=et.z):(Gt=0,pe=0,Se=0);let Xe=re.convert(q.format),_e=re.convert(q.type),Ht;q.isData3DTexture?(F.setTexture3D(q,0),Ht=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Ht=k.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Ht=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let je=k.getParameter(k.UNPACK_ROW_LENGTH),Me=k.getParameter(k.UNPACK_IMAGE_HEIGHT),On=k.getParameter(k.UNPACK_SKIP_PIXELS),ji=k.getParameter(k.UNPACK_SKIP_ROWS),En=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,qt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Yt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ce);let qs=L.isDataArrayTexture||L.isData3DTexture,Fe=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let qn=Lt.get(L),Ys=Lt.get(q),Dn=Lt.get(qn.__renderTarget),pi=Lt.get(Ys.__renderTarget);wt.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Xt;mi++)qs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,X,ce+mi),L.isDepthTexture?(Fe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(q).__webglTexture,X,Se+mi),k.blitFramebuffer(qt,Yt,Mt,Pt,Gt,pe,Mt,Pt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Fe?k.copyTexSubImage3D(Ht,X,Gt,pe,Se+mi,qt,Yt,Mt,Pt):k.copyTexSubImage2D(Ht,X,Gt,pe,Se+mi,qt,Yt,Mt,Pt);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fe?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Ht,X,Gt,pe,Se,Mt,Pt,Xt,Xe,_e,we.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(Ht,X,Gt,pe,Se,Mt,Pt,Xt,Xe,we.data):k.texSubImage3D(Ht,X,Gt,pe,Se,Mt,Pt,Xt,Xe,_e,we):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,Gt,pe,Mt,Pt,Xe,_e,we.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,Gt,pe,we.width,we.height,Xe,we.data):k.texSubImage2D(k.TEXTURE_2D,X,Gt,pe,Mt,Pt,Xe,_e,we);k.pixelStorei(k.UNPACK_ROW_LENGTH,je),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me),k.pixelStorei(k.UNPACK_SKIP_PIXELS,On),k.pixelStorei(k.UNPACK_SKIP_ROWS,ji),k.pixelStorei(k.UNPACK_SKIP_IMAGES,En),X===0&&q.generateMipmaps&&k.generateMipmap(Ht),wt.unbindTexture()},this.copyTextureToTexture3D=function(L,q,j=null,et=null,X=0){return L.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,et=arguments[1]||null,L=arguments[2],q=arguments[3],X=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,j,et,X)},this.initRenderTarget=function(L){Lt.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),wt.unbindTexture()},this.resetState=function(){U=0,z=0,D=null,wt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}},To=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ls=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gh=new W,Hh=new Oe,Wh=new Oe,A2=new W,Xh=new se,to=new W,Fa=new $n,qh=new se,Oa=new ur,Ao=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(s),t.ray.intersectsSphere(Fa)!==!1&&(qh.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(qh),!(this.boundingBox!==null&&Oa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===n0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Hh.fromBufferAttribute(s.attributes.skinIndex,t),Wh.fromBufferAttribute(s.attributes.skinWeight,t),Gh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Wh.getComponent(r);if(o!==0){let a=Hh.getComponent(r);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(A2.copy(Gh).applyMatrix4(Xh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},pr=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,h=tn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new se,E2=new se,Eo=class i{constructor(t=[],e=[]){this.uuid=Ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new se;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:E2;Yh.multiplyMatrices(a,e[r]),Yh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ds(e,t,t,rn,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new se().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Hi=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new se,Zh=new se,eo=[],$h=new Zn,R2=new se,Qs=new ae,js=new $n,Pn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),$h.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union($h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),js.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Zh.multiplyMatrices(n,ps),Qs.matrixWorld=Zh,Qs.raycast(t,eo);for(let o=0,a=eo.length;o<a;o++){let l=eo[o];l.instanceId=r,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,pc,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mr=class extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jh=new se,Gl=new ur,no=new $n,io=new W,Ro=class extends De{constructor(t=new Ie,e=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Jh.copy(s).invert(),Gl.copy(t.ray).applyMatrix4(Jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,p=f;m<p;m++){let x=c.getX(m);io.fromBufferAttribute(d,x),Kh(io,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,p=f;m<p;m++)io.fromBufferAttribute(d,m),Kh(io,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kh(i,t,e,n,s,r,o){let a=Gl.distanceSqToPoint(i);if(a<e){let l=new W;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Co=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,l=new se;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hl=class extends gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var so=new W,Ba=new bc,za=new bc,ka=new bc,Wl=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);p<1e-4&&(p=1),m<1e-4&&(m=p),x<1e-4&&(x=p),Ba.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,p,x),za.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,p,x),ka.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,p,x)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),za.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ka.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ba.calc(l),za.calc(l),ka.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function C2(i,t){let e=1-i;return e*e*t}function I2(i,t){return 2*(1-i)*i*t}function P2(i,t){return i*i*t}function rr(i,t,e,n){return C2(i,t)+I2(i,e)+P2(i,n)}function L2(i,t){let e=1-i;return e*e*e*t}function D2(i,t){let e=1-i;return 3*e*e*i*t}function U2(i,t){return 3*(1-i)*i*i*t}function N2(i,t){return i*i*i*t}function or(i,t,e,n,s){return L2(i,t)+D2(i,e)+U2(i,n)+N2(i,s)}var Io=class extends Nn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends Nn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Nn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Nn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Nn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Nn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qh(a,l.x,c.x,h.x,d.x),Qh(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Wl,CubicBezierCurve:Io,CubicBezierCurve3:Xl,EllipseCurve:gr,LineCurve:Po,LineCurve3:ql,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Yl,SplineCurve:Do}),$l=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}},Wi=class extends $l{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Po(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Io(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new gr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xr=class i extends Ie{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new W,u=new At,f=new W,m=new W,p=new W,x=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-x,f.z=g*0,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-x,f.z=g*0,m.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(m)}for(let _=0;_<=e;_++){let y=n+_*h*s,M=Math.sin(y),O=Math.cos(y);for(let U=0;U<=t.length-1;U++){d.x=t[U].x*M,d.y=t[U].y,d.z=t[U].x*O,o.push(d.x,d.y,d.z),u.x=_/e,u.y=U/(t.length-1),a.push(u.x,u.y);let z=l[3*U+0]*M,D=l[3*U+1],P=l[3*U+0]*O;c.push(z,D,P)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,O=M,U=M+t.length,z=M+t.length+1,D=M+1;r.push(O,U,D),r.push(z,D,U)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hi=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,p=[],x=n/2,g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function _(){let M=new W,O=new W,U=0,z=(e-t)/n;for(let D=0;D<=r;D++){let P=[],w=D/r,v=w*(e-t)+t;for(let T=0;T<=s;T++){let b=T/s,A=b*l+a,C=Math.sin(A),E=Math.cos(A);O.x=v*C,O.y=-w*n+x,O.z=v*E,d.push(O.x,O.y,O.z),M.set(C,z,E).normalize(),u.push(M.x,M.y,M.z),f.push(b,1-w),P.push(m++)}p.push(P)}for(let D=0;D<s;D++)for(let P=0;P<r;P++){let w=p[P][D],v=p[P+1][D],T=p[P+1][D+1],b=p[P][D+1];(t>0||P!==0)&&(h.push(w,v,b),U+=3),(e>0||P!==r-1)&&(h.push(v,T,b),U+=3)}c.addGroup(g,U,0),g+=U}function y(M){let O=m,U=new At,z=new W,D=0,P=M===!0?t:e,w=M===!0?1:-1;for(let T=1;T<=s;T++)d.push(0,x*w,0),u.push(0,w,0),f.push(.5,.5),m++;let v=m;for(let T=0;T<=s;T++){let A=T/s*l+a,C=Math.cos(A),E=Math.sin(A);z.x=P*E,z.y=x*w,z.z=P*C,d.push(z.x,z.y,z.z),u.push(0,w,0),U.x=C*.5+.5,U.y=E*.5*w+.5,f.push(U.x,U.y),m++}for(let T=0;T<s;T++){let b=O+T,A=v+T;M===!0?h.push(A,A+1,b):h.push(A+1,A,b),D+=3}c.addGroup(g,D,M===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class i extends me{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mn=class extends Wi{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wi().fromJSON(s))}return this}},F2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Su(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=V2(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return _r(r,o,e,a,l,f,0),o}};function Su(i,t,e,n,s){let r,o;if(s===Q2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=jh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=jh(r,i[r],i[r+1],o);return o&&Vo(o,o.next)&&(yr(o),o=o.next),o}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||ze(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&q2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?B2(i,n,s,r):O2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=z2(Xi(i),t,e),_r(i,t,e,n,s,r,2)):o===2&&k2(i,t,e,n,s,r):_r(Xi(i),t,e,n,s,r,1);break}}}function O2(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&xs(s,a,r,l,o,c,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function B2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,p=a>l?a>c?a:c:l>c?l:c,x=h>d?h>u?h:u:d>u?d:u,g=Jl(f,m,t,e,n),_=Jl(p,x,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=p&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&xs(a,h,l,d,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=p&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&xs(a,h,l,d,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=p&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&xs(a,h,l,d,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=p&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&xs(a,h,l,d,c,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function z2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Vo(s,r)&&wu(s,n,n.next,r)&&vr(s,r)&&vr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),yr(n),yr(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function k2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$2(o,a)){let l=Tu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),_r(o,t,e,n,s,r,0),_r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Su(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Z2(c));for(s.sort(G2),r=0;r<s.length;r++)e=H2(s[r],e);return e}function G2(i,t){return i.x-t.x}function H2(i,t){let e=W2(i,t);if(!e)return t;let n=Tu(e,i);return Xi(n,n.next),Xi(e,e.next)}function W2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&xs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),vr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&X2(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function X2(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function q2(i,t,e,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y2(s)}function Y2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Z2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!J2(i,t)&&(vr(i,t)&&vr(t,i)&&K2(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Vo(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vo(i,t){return i.x===t.x&&i.y===t.y}function wu(i,t,e,n){let s=oo(ze(i,t,e)),r=oo(ze(i,t,n)),o=oo(ze(e,n,i)),a=oo(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||o===0&&ro(e,i,n)||a===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function J2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vr(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function K2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tu(i,t){let e=new Kl(i.i,i.x,i.y),n=new Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jh(i,t,e,n){let s=new Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];tu(t),eu(n,t);let o=t.length;e.forEach(tu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,eu(n,e[l]);let a=F2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function tu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bn=class i extends Ie{constructor(t=new mn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:j2,y,M=!1,O,U,z,D;g&&(y=g.getSpacedPoints(h),M=!0,u=!1,O=g.computeFrenetFrames(h,!1),U=new W,z=new W,D=new W),u||(x=0,f=0,m=0,p=0);let P=a.extractPoints(c),w=P.shape,v=P.holes;if(!ar.isClockWise(w)){w=w.reverse();for(let ht=0,gt=v.length;ht<gt;ht++){let k=v[ht];ar.isClockWise(k)&&(v[ht]=k.reverse())}}let b=ar.triangulateShape(w,v),A=w;for(let ht=0,gt=v.length;ht<gt;ht++){let k=v[ht];w=w.concat(k)}function C(ht,gt,k){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(gt,k)}let E=w.length,N=b.length;function S(ht,gt,k){let Vt,xt,Ut,wt=ht.x-gt.x,Ft=ht.y-gt.y,Lt=k.x-ht.x,F=k.y-ht.y,I=wt*wt+Ft*Ft,K=wt*F-Ft*Lt;if(Math.abs(K)>Number.EPSILON){let at=Math.sqrt(I),ft=Math.sqrt(Lt*Lt+F*F),lt=gt.x-Ft/at,It=gt.y+wt/at,Tt=k.x-F/ft,Bt=k.y+Lt/ft,oe=((Tt-lt)*F-(Bt-It)*Lt)/(wt*F-Ft*Lt);Vt=lt+wt*oe-ht.x,xt=It+Ft*oe-ht.y;let bt=Vt*Vt+xt*xt;if(bt<=2)return new At(Vt,xt);Ut=Math.sqrt(bt/2)}else{let at=!1;wt>Number.EPSILON?Lt>Number.EPSILON&&(at=!0):wt<-Number.EPSILON?Lt<-Number.EPSILON&&(at=!0):Math.sign(Ft)===Math.sign(F)&&(at=!0),at?(Vt=-Ft,xt=wt,Ut=Math.sqrt(I)):(Vt=wt,xt=Ft,Ut=Math.sqrt(I/2))}return new At(Vt/Ut,xt/Ut)}let G=[];for(let ht=0,gt=A.length,k=gt-1,Vt=ht+1;ht<gt;ht++,k++,Vt++)k===gt&&(k=0),Vt===gt&&(Vt=0),G[ht]=S(A[ht],A[k],A[Vt]);let Q=[],$,it=G.concat();for(let ht=0,gt=v.length;ht<gt;ht++){let k=v[ht];$=[];for(let Vt=0,xt=k.length,Ut=xt-1,wt=Vt+1;Vt<xt;Vt++,Ut++,wt++)Ut===xt&&(Ut=0),wt===xt&&(wt=0),$[Vt]=S(k[Vt],k[Ut],k[wt]);Q.push($),it=it.concat($)}for(let ht=0;ht<x;ht++){let gt=ht/x,k=f*Math.cos(gt*Math.PI/2),Vt=m*Math.sin(gt*Math.PI/2)+p;for(let xt=0,Ut=A.length;xt<Ut;xt++){let wt=C(A[xt],G[xt],Vt);dt(wt.x,wt.y,-k)}for(let xt=0,Ut=v.length;xt<Ut;xt++){let wt=v[xt];$=Q[xt];for(let Ft=0,Lt=wt.length;Ft<Lt;Ft++){let F=C(wt[Ft],$[Ft],Vt);dt(F.x,F.y,-k)}}}let pt=m+p;for(let ht=0;ht<E;ht++){let gt=u?C(w[ht],it[ht],pt):w[ht];M?(z.copy(O.normals[0]).multiplyScalar(gt.x),U.copy(O.binormals[0]).multiplyScalar(gt.y),D.copy(y[0]).add(z).add(U),dt(D.x,D.y,D.z)):dt(gt.x,gt.y,0)}for(let ht=1;ht<=h;ht++)for(let gt=0;gt<E;gt++){let k=u?C(w[gt],it[gt],pt):w[gt];M?(z.copy(O.normals[ht]).multiplyScalar(k.x),U.copy(O.binormals[ht]).multiplyScalar(k.y),D.copy(y[ht]).add(z).add(U),dt(D.x,D.y,D.z)):dt(k.x,k.y,d/h*ht)}for(let ht=x-1;ht>=0;ht--){let gt=ht/x,k=f*Math.cos(gt*Math.PI/2),Vt=m*Math.sin(gt*Math.PI/2)+p;for(let xt=0,Ut=A.length;xt<Ut;xt++){let wt=C(A[xt],G[xt],Vt);dt(wt.x,wt.y,d+k)}for(let xt=0,Ut=v.length;xt<Ut;xt++){let wt=v[xt];$=Q[xt];for(let Ft=0,Lt=wt.length;Ft<Lt;Ft++){let F=C(wt[Ft],$[Ft],Vt);M?dt(F.x,F.y+y[h-1].y,y[h-1].x+k):dt(F.x,F.y,d+k)}}}J(),rt();function J(){let ht=s.length/3;if(u){let gt=0,k=E*gt;for(let Vt=0;Vt<N;Vt++){let xt=b[Vt];Rt(xt[2]+k,xt[1]+k,xt[0]+k)}gt=h+x*2,k=E*gt;for(let Vt=0;Vt<N;Vt++){let xt=b[Vt];Rt(xt[0]+k,xt[1]+k,xt[2]+k)}}else{for(let gt=0;gt<N;gt++){let k=b[gt];Rt(k[2],k[1],k[0])}for(let gt=0;gt<N;gt++){let k=b[gt];Rt(k[0]+E*h,k[1]+E*h,k[2]+E*h)}}n.addGroup(ht,s.length/3-ht,0)}function rt(){let ht=s.length/3,gt=0;St(A,gt),gt+=A.length;for(let k=0,Vt=v.length;k<Vt;k++){let xt=v[k];St(xt,gt),gt+=xt.length}n.addGroup(ht,s.length/3-ht,1)}function St(ht,gt){let k=ht.length;for(;--k>=0;){let Vt=k,xt=k-1;xt<0&&(xt=ht.length-1);for(let Ut=0,wt=h+x*2;Ut<wt;Ut++){let Ft=E*Ut,Lt=E*(Ut+1),F=gt+Vt+Ft,I=gt+xt+Ft,K=gt+xt+Lt,at=gt+Vt+Lt;ct(F,I,K,at)}}}function dt(ht,gt,k){l.push(ht),l.push(gt),l.push(k)}function Rt(ht,gt,k){Et(ht),Et(gt),Et(k);let Vt=s.length/3,xt=_.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);$t(xt[0]),$t(xt[1]),$t(xt[2])}function ct(ht,gt,k,Vt){Et(ht),Et(gt),Et(Vt),Et(gt),Et(k),Et(Vt);let xt=s.length/3,Ut=_.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);$t(Ut[0]),$t(Ut[1]),$t(Ut[3]),$t(Ut[1]),$t(Ut[2]),$t(Ut[3])}function Et(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function $t(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new i(n,t.options)}},j2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new At(r,o),new At(a,l),new At(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],p=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new At(o,1-l),new At(c,1-d),new At(u,1-m),new At(p,1-g)]:[new At(a,1-l),new At(h,1-d),new At(f,1-m),new At(x,1-g)]}};function tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kt=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new W,u=new W,f=[],m=[],p=[],x=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let O=0;O<=e;O++){let U=O/e;d.x=-t*Math.cos(s+U*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+U*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),p.push(u.x,u.y,u.z),x.push(U+M,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],O=h[g+1][_],U=h[g+1][_+1];(g!==0||o>0)&&f.push(y,M,U),(g!==n-1||l<Math.PI)&&f.push(M,O,U)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ne=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new W,d=new W,u=new W;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let p=m/s*r,x=f/n*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(p),d.y=(t+e*Math.cos(x))*Math.sin(p),d.z=e*Math.sin(x),a.push(d.x,d.y,d.z),h.x=t*Math.cos(p),h.y=t*Math.sin(p),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let p=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(p,x,_),o.push(x,g,_)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var le=class extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gn=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fi=class extends ci{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qc:r=t,a=2*e-n;break;case Yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:o=t,l=2*n-e;break;case Yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),p=m*m,x=p*m,g=-u*x+2*u*p-u*m,_=(1+u)*x+(-1.5-2*u)*p+(-.5+u)*m+1,y=(-1-f)*x+(1.5+f)*p+.5*m,M=f*x-f*p;for(let O=0;O!==a;++O)r[O]=g*o[h+O]+_*o[c+O]+y*o[l+O]+M*o[d+O];return r}},jl=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},tc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&eg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let p=e[d+m];if(p!==e[u+m]||p!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Al;var qi=class extends Wn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=mo;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Wn{};ec.prototype.ValueTypeName="color";var nc=class extends Wn{};nc.prototype.ValueTypeName="number";var ic=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends Wn{InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Wn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=mo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Wn{};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},ng=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fo=class extends No{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Va=new se,nu=new W,iu=new W,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lc=class extends ac{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Sc="\\[\\]\\.:\\/",ig=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",sg="[^"+Sc.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",wc),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),cg=new RegExp("^"+rg+og+ag+lg+"$"),hg=["material","materials","bones","map"],cc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=cc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Sn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ie,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Au(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let p=0;p<o[h].length;++p)f.push(o[h][p][u]);let m=Au(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Au(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let p=h.getComponent(u,m);a.setComponent(u+d,m,p)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Te={hitos:{hospital:[2364,-701],repsol:[3462,-20],basoa:[602,11],estrellas:[1146,14],social:[236,-32],iglesia:[298,30],ayuntamiento:[70,-19],caserio:[5558,-25]},paso:2,zonas:[["kareaga",0],["arizgoiti",78],["bares",406],["lehendakari",706],["ariz",960],["enlace",1166],["a8",1658],["salida",3132],["subida",3272],["tunel",4112],["desvio",4408],["bosque",4702],["finca",5560]],x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.3,1,2.5,4.7,7.7,11.1,14.8,18.8,22.8,26.8,30.8,34.8,38.8,42.8,46.8,50.8,54.8,58.8,62.8,66.8,70.7,74.7,78.7,82.7,86.7,90.7,94.7,98.7,102.7,106.7,110.7,114.7,118.7,122.7,126.7,130.7,134.7,138.7,142.6,146.6,150.6,154.6,158.6,162.6,166.6,170.6,174.6,178.6,182.6,186.5,190.5,194.5,198.4,202.4,206.3,210.1,213.9,217.7,221.5,225.4,229.2,233,236.8,240.6,244.4,248.2,252.1,255.9,259.8,263.7,267.6,271.5,275.4,279.3,283.1,286.9,290.8,294.6,298.4,302.2,306,309.8,313.6,317.2,320.5,323.3,325.5,327,328,328.6,329,329.5,329.9,330.3,330.7,331.1,331.5,331.8,332.1,332.5,332.8,333.1,333.5,333.9,334.5,335.7,337.5,340,343.1,346.6,350.5,354.5,358.5,362.5,366.5,370.5,374.4,378.4,382.4,386.4,390.4,394.4,398.4,402.4,406.4,410.4,414.4,418.4,422.4,426.4,430.4,434.4,438.4,442.4,446.4,450.4,454.4,458.4,462.4,466.3,470.1,473.6,477,480.3,483.5,486.8,490,493.3,496.6,499.8,503.1,506.3,509.6,512.8,516.1,519.4,522.7,526.1,529.5,533.1,537,541,545,548.9,552.8,556.6,560.4,564.2,568,571.8,575.7,579.5,583.3,587.1,590.9,594.7,598.5,602.2,606,609.8,613.6,617.4,621.2,625,628.7,632.5,636.3,640.1,643.9,647.7,651.5,655.3,659.1,662.9,666.7,670.6,674.4,678.2,682,685.8,689.6,693.4,697.2,701,704.8,708.6,712.4,716.2,720,723.8,727.6,731.4,735.1,738.9,742.7,746.5,750.3,754.1,757.9,761.7,765.5,769.3,773.1,776.9,780.7,784.5,788.3,792.1,795.9,799.7,803.5,807.3,811.1,814.9,818.7,822.5,826.3,830,833.8,837.6,841.4,845.1,848.9,852.6,856.4,860.2,863.9,867.7,871.5,875.2,879,882.8,886.6,890.4,894.1,897.9,901.7,905.5,909.3,913.1,916.8,920.6,924.4,928.2,932,935.8,939.6,943.4,947.2,951,954.8,958.5,962.2,965.6,968.7,971.6,974.3,976.6,978.7,980.5,982,983.2,984,984.5,984.7,984.8,984.9,985,985.1,985.1,985,984.9,984.7,984.6,984.4,984.3,984.1,983.9,983.6,983.3,983,982.7,982.3,981.9,981.4,981.1,980.7,980.4,980.1,979.7,979.4,979.1,979,979,979,979.2,979.6,980.1,980.7,981.4,982.2,983.2,984.3,985.5,986.8,988.3,990,991.8,993.7,995.7,997.9,1000.1,1002.6,1005.2,1007.9,1010.9,1014.1,1017.5,1020.9,1024.4,1028,1031.7,1035.4,1039.3,1043.3,1047.2,1051.2,1055.2,1059.2,1063.2,1067.2,1071.1,1075,1078.8,1082.5,1086.2,1089.7,1093.2,1096.6,1099.9,1103.1,1106.3,1109.6,1112.8,1116.1,1119.5,1122.9,1126.4,1130.1,1133.8,1137.6,1141.5,1145.5,1149.4,1153.4,1157.4,1161.4,1165.4,1169.4,1173.4,1177.4,1181.4,1185.4,1189.3,1193.3,1197.3,1201.3,1205.3,1209.3,1213.3,1217.2,1221.2,1225.2,1229.2,1233.2,1237.2,1241.2,1245.2,1249.2,1253.2,1257.1,1261.1,1265,1268.9,1272.8,1276.7,1280.5,1284.3,1288.1,1291.9,1295.6,1299.3,1303,1306.6,1310.2,1313.7,1317.2,1320.7,1324.1,1327.6,1331.1,1334.7,1338.3,1342,1345.7,1349.4,1353.1,1356.9,1360.7,1364.5,1368.3,1372.1,1375.9,1379.7,1383.5,1387.3,1391.1,1394.9,1398.7,1402.5,1406.3,1410.2,1414.1,1418,1422,1425.9,1429.9,1433.8,1437.8,1441.8,1445.7,1449.7,1453.6,1457.5,1461.4,1465.3,1469.2,1473,1476.9,1480.8,1484.7,1488.6,1492.5,1496.5,1500.4,1504.4,1508.4,1512.4,1516.4,1520.4,1524.4,1528.4,1532.4,1536.3,1540.3,1544.3,1548.3,1552.2,1556.1,1560.1,1564,1567.8,1571.7,1575.5,1579.4,1583.2,1587.1,1590.9,1594.7,1598.4,1602.2,1605.9,1609.5,1613.1,1616.7,1620.2,1623.7,1627.2,1630.6,1633.9,1637.2,1640.5,1643.7,1646.8,1649.9,1652.9,1655.9,1658.8,1661.6,1664.4,1667.2,1670.1,1673,1675.9,1679,1682.1,1685.2,1688.4,1691.7,1695,1698.3,1701.7,1705.2,1708.7,1712.2,1715.8,1719.5,1723.1,1726.8,1730.6,1734.3,1738.1,1742,1745.8,1749.7,1753.6,1757.5,1761.4,1765.4,1769.4,1773.3,1777.3,1781.3,1785.3,1789.3,1793.3,1797.3,1801.3,1805.3,1809.3,1813.2,1817.2,1821.2,1825.1,1829.1,1833.1,1837.1,1841.1,1845,1849,1853,1857,1861,1865,1869,1873,1877,1881,1885,1889,1892.9,1896.9,1900.8,1904.7,1908.6,1912.5,1916.3,1920.1,1923.9,1927.6,1931.4,1935,1938.7,1942.3,1945.9,1949.4,1952.9,1956.3,1959.7,1963.1,1966.3,1969.6,1972.8,1975.9,1979.1,1982.2,1985.4,1988.7,1992,1995.4,1998.8,2002.3,2005.7,2009.3,2012.8,2016.3,2019.9,2023.4,2027,2030.5,2034,2037.5,2041,2044.5,2048,2051.6,2055.2,2058.8,2062.5,2066.2,2070,2073.8,2077.6,2081.4,2085.3,2089.1,2093,2097,2100.9,2104.9,2108.8,2112.8,2116.8,2120.8,2124.8,2128.8,2132.8,2136.8,2140.8,2144.8,2148.7,2152.7,2156.7,2160.6,2164.5,2168.4,2172.3,2176.2,2180,2183.8,2187.6,2191.3,2195.1,2198.7,2202.4,2206,2209.6,2213.1,2216.6,2220,2223.4,2226.7,2230.1,2233.4,2236.9,2240.3,2243.8,2247.2,2250.7,2254.2,2257.7,2261.2,2264.8,2268.3,2271.9,2275.6,2279.3,2283,2286.8,2290.5,2294.4,2298.2,2302.1,2306,2309.9,2313.8,2317.7,2321.7,2325.7,2329.6,2333.6,2337.6,2341.6,2345.6,2349.6,2353.6,2357.6,2361.6,2365.6,2369.6,2373.6,2377.6,2381.6,2385.6,2389.6,2393.6,2397.6,2401.5,2405.5,2409.5,2413.5,2417.4,2421.4,2425.4,2429.3,2433.3,2437.3,2441.3,2445.3,2449.3,2453.3,2457.3,2461.3,2465.3,2469.2,2473.2,2477.1,2481.1,2485,2488.9,2492.8,2496.7,2500.6,2504.5,2508.5,2512.4,2516.4,2520.4,2524.3,2528.3,2532.3,2536.3,2540.3,2544.3,2548.3,2552.3,2556.3,2560.3,2564.3,2568.3,2572.2,2576.2,2580.2,2584.2,2588.2,2592.2,2596.2,2600.2,2604.1,2608.1,2612.1,2616,2620,2623.9,2627.9,2631.8,2635.8,2639.7,2643.6,2647.6,2651.5,2655.4,2659.3,2663.3,2667.3,2671.2,2675.2,2679.2,2683.2,2687.2,2691.2,2695.2,2699.1,2703.1,2707.1,2711.1,2715.1,2719.1,2723.1,2727.1,2731.1,2735.1,2739.1,2743.1,2747.1,2751.1,2755,2758.9,2762.6,2766.3,2769.8,2773.2,2776.5,2779.6,2782.7,2785.7,2788.5,2791.2,2793.8,2796.2,2798.5,2800.7,2802.7,2804.5,2806.2,2807.8,2809.2,2810.4,2811.5,2812.4,2813.4,2814.5,2815.7,2816.9,2818.1,2819.3,2820.5,2821.7,2823,2824.2,2825.4,2826.6,2827.8,2829.1,2830.3,2831.5,2832.7,2833.9,2835.1,2836.3,2837.6,2838.8,2840,2841.2,2842.4,2843.7,2844.9,2846.1,2847.3,2848.5,2849.8,2851,2852.2,2853.5,2854.7,2856,2857.2,2858.5,2859.7,2861,2862.3,2863.6,2864.9,2866.2,2867.6,2869,2870.4,2871.8,2873.2,2874.6,2876,2877.4,2878.8,2880.1,2881.4,2882.6,2883.8,2884.9,2886,2887,2887.9,2888.9,2889.8,2890.6,2891.5,2892.3,2893.1,2893.8,2894.6,2895.3,2896,2896.8,2897.6,2898.4,2899.2,2900,2900.9,2901.9,2902.9,2903.9,2905,2906.1,2907.2,2908.4,2909.6,2910.9,2912.3,2913.7,2915.2,2916.7,2918.3,2919.9,2921.5,2923.2,2925,2926.8,2928.6,2930.5,2932.4,2934.4,2936.4,2938.4,2940.5,2942.6,2944.8,2947,2949.3,2951.6,2954,2956.4,2958.8,2961.3,2963.8,2966.3,2968.9,2971.6,2974.2,2977,2979.7,2982.5,2985.4,2988.2,2991.1,2994.1,2997.1,3000.1,3003.2,3006.3,3009.4,3012.5,3015.7,3018.9,3022.1,3025.3,3028.6,3032,3035.3,3038.7,3042.1,3045.6,3049,3052.5,3056,3059.6,3063.2,3066.7,3070.3,3073.9,3077.6,3081.2,3084.9,3088.7,3092.4,3096.1,3099.9,3103.7,3107.4,3111.2,3115,3118.8,3122.5,3126.3,3130.1,3133.8,3137.6,3141.4,3145.1,3148.9,3152.6,3156.4,3160.1,3163.8,3167.6,3171.3,3175,3178.7,3182.4,3186,3189.7,3193.3,3197,3200.6,3204.2,3207.8,3211.4,3214.9,3218.5,3222.1,3225.6,3229.1,3232.6,3236.1,3239.6,3243,3246.5,3249.9,3253.3,3256.7,3260,3263.4,3266.8,3270.2,3273.5,3276.9,3280.3,3283.7,3287,3290.3,3293.7,3297,3300.3,3303.6,3307,3310.3,3313.7,3317.1,3320.5,3323.9,3327.4,3330.8,3334.2,3337.7,3341.2,3344.6,3348.1,3351.6,3355,3358.5,3361.9,3365.2,3368.6,3371.9,3375.1,3378.3,3381.5,3384.6,3387.6,3390.6,3393.6,3396.4,3399.3,3402.1,3404.8,3407.5,3410.1,3412.6,3415.2,3417.7,3420.2,3422.8,3425.5,3428.2,3430.9,3433.8,3436.6,3439.6,3442.6,3445.6,3448.6,3451.6,3454.5,3457.4,3460.3,3463.1,3465.8,3468.5,3471.1,3473.7,3476.2,3478.6,3481.1,3483.5,3485.9,3488.4,3490.8,3493.4,3496.1,3499.2,3502.5,3506,3509.7,3513.5,3517.5,3521.5,3525.5,3529.5,3533.5,3537.5,3541.5,3545.5,3549.5,3553.4,3557.4,3561.2,3565,3568.6,3572.1,3575.5,3578.8,3581.9,3585,3588.1,3591.1,3593.9,3596.8,3599.5,3602,3604.4,3606.6,3608.6,3610.4,3612.2,3613.9,3615.6,3617.3,3619,3620.6,3622.2,3623.9,3625.8,3627.7,3630,3632.5,3635.4,3638.5,3641.9,3645.3,3648.7,3651.9,3654.8,3657.4,3659.6,3661.4,3662.8,3663.7,3664.2,3664.3,3663.9,3663,3661.7,3660,3657.8,3655.3,3652.5,3649.3,3645.8,3642.1,3638.3,3634.3,3630.3,3626.3,3622.4,3618.5,3614.6,3610.7,3606.8,3602.9,3599,3595.1,3591.2,3587.4,3583.7,3580,3576.3,3572.6,3569,3565.3,3561.7,3558,3554.3,3550.7,3547,3543.4,3539.7,3536.1,3532.4,3528.8,3525.1,3521.5,3517.8,3514.2,3510.5,3506.9,3503.2,3499.6,3495.9,3492.3,3488.6,3484.9,3481.3,3477.6,3473.9,3470.3,3466.6,3462.9,3459.2,3455.5,3451.8,3448.1,3444.4,3440.7,3437,3433.2,3429.5,3425.8,3422.1,3418.4,3414.7,3411,3407.3,3403.7,3400,3396.3,3392.7,3389,3385.3,3381.7,3378,3374.3,3370.7,3367,3363.3,3359.6,3355.9,3352.2,3348.5,3344.7,3341,3337.3,3333.5,3329.8,3326.1,3322.3,3318.6,3314.9,3311.1,3307.4,3303.6,3299.9,3296.2,3292.4,3288.7,3285,3281.2,3277.5,3273.7,3270,3266.3,3262.5,3258.8,3255.1,3251.3,3247.6,3243.8,3240.1,3236.4,3232.6,3228.9,3225.2,3221.4,3217.7,3214,3210.2,3206.5,3202.8,3199.1,3195.3,3191.6,3187.9,3184.1,3180.4,3176.7,3173,3169.2,3165.5,3161.8,3158,3154.3,3150.6,3146.8,3143.1,3139.4,3135.6,3131.9,3128.2,3124.4,3120.7,3116.9,3113.2,3109.5,3105.7,3102,3098.3,3094.5,3090.8,3087,3083.3,3079.6,3075.8,3072.1,3068.4,3064.6,3060.9,3057.2,3053.4,3049.7,3045.9,3042.2,3038.5,3034.7,3031,3027.3,3023.5,3019.8,3016,3012.3,3008.6,3004.8,3001.1,2997.4,2993.6,2989.9,2986.1,2982.4,2978.7,2974.9,2971.2,2967.4,2963.7,2960,2956.2,2952.5,2948.8,2945.1,2941.4,2937.6,2933.9,2930.2,2926.5,2922.8,2919.1,2915.4,2911.7,2908,2904.3,2900.6,2896.8,2893,2889.2,2885.3,2881.4,2877.5,2873.6,2869.6,2865.7,2861.8,2858,2854.1,2850.2,2846.4,2842.5,2838.6,2834.8,2830.9,2827.1,2823.2,2819.3,2815.5,2811.6,2807.8,2803.9,2800.1,2796.2,2792.3,2788.5,2784.6,2780.8,2776.9,2773,2769.2,2765.3,2761.5,2757.6,2753.8,2749.9,2746,2742.2,2738.3,2734.5,2730.6,2726.7,2722.9,2719,2715.2,2711.3],y:[0,-4,-8,-12,-16,-20,-24,-28,-32,-36,-40,-44,-48,-52,-56,-60,-64,-67.9,-71.6,-74.9,-77.7,-79.7,-81.1,-81.7,-81.7,-81.4,-81.2,-81,-80.8,-80.7,-80.5,-80.4,-80.2,-80.1,-80,-79.8,-79.7,-79.5,-79.3,-79.2,-79,-78.8,-78.6,-78.4,-78.2,-78,-77.8,-77.5,-77.3,-77,-76.8,-76.5,-76.3,-76.1,-75.9,-75.7,-75.4,-75.2,-75,-74.7,-74.4,-74.1,-73.8,-73.5,-73.1,-72.8,-72.4,-71.8,-71.2,-70.4,-69.5,-68.5,-67.3,-66.1,-64.8,-63.6,-62.4,-61.2,-59.9,-58.7,-57.5,-56.3,-55.2,-54.2,-53.3,-52.4,-51.5,-50.6,-49.6,-48.6,-47.5,-46.4,-45.2,-44,-42.8,-41.6,-40.4,-39.2,-37.8,-36,-33.8,-30.9,-27.6,-23.9,-20,-16.1,-12.1,-8.1,-4.2,-.2,3.8,7.8,11.8,15.8,19.7,23.7,27.7,31.7,35.7,39.7,43.6,47.4,51,54.1,56.6,58.4,59.6,60,60.1,60,59.9,59.8,59.7,59.7,59.6,59.5,59.4,59.3,59.2,59.1,59,58.9,58.9,58.7,58.6,58.4,58.2,58,57.8,57.6,57.4,57.2,57,56.9,57,57.6,59,60.8,63,65.3,67.6,69.9,72.3,74.6,76.9,79.2,81.6,83.9,86.2,88.5,90.8,93.1,95.4,97.5,99.5,101.2,102.3,102.8,102.7,102,101.1,99.9,98.7,97.5,96.2,95,93.8,92.6,91.4,90.1,88.9,87.6,86.3,85,83.7,82.5,81.2,79.9,78.6,77.3,76,74.7,73.4,72.2,70.9,69.7,68.5,67.2,66,64.7,63.5,62.3,61,59.8,58.6,57.3,56.1,54.8,53.6,52.4,51.1,49.9,48.6,47.4,46.1,44.8,43.6,42.3,41,39.7,38.5,37.2,35.9,34.7,33.4,32.1,30.9,29.6,28.4,27.2,26,24.8,23.5,22.3,21,19.8,18.5,17.2,16,14.7,13.4,12.1,10.8,9.5,8.2,6.9,5.5,4.1,2.8,1.4,0,-1.3,-2.7,-4,-5.4,-6.7,-8,-9.3,-10.6,-11.9,-13.2,-14.5,-15.8,-17.1,-18.4,-19.7,-21,-22.3,-23.5,-24.8,-26.1,-27.4,-28.7,-30,-31.2,-32.5,-33.7,-35.1,-36.7,-38.8,-41.3,-44,-47,-50.3,-53.7,-57.2,-61,-64.8,-68.7,-72.7,-76.7,-80.7,-84.7,-88.7,-92.7,-96.7,-100.7,-104.7,-108.6,-112.6,-116.6,-120.6,-124.6,-128.6,-132.6,-136.6,-140.6,-144.6,-148.6,-152.5,-156.5,-160.5,-164.5,-168.5,-172.5,-176.4,-180.4,-184.4,-188.4,-192.4,-196.4,-200.4,-204.4,-208.4,-212.3,-216.3,-220.2,-224,-227.9,-231.7,-235.5,-239.2,-242.8,-246.4,-249.9,-253.4,-256.7,-260,-263.2,-266.3,-269.1,-271.8,-274.2,-276.4,-278.4,-280.4,-282.1,-283.7,-285,-286,-286.8,-287.2,-287.6,-287.7,-287.8,-287.6,-287.2,-286.6,-285.6,-284.3,-282.9,-281.2,-279.3,-277.4,-275.2,-273,-270.6,-268.3,-265.9,-263.6,-261.3,-259.2,-257.1,-255.2,-253.5,-252.1,-250.9,-250,-249.4,-249,-248.7,-248.6,-248.6,-248.6,-248.6,-248.8,-249,-249.4,-249.9,-250.4,-250.8,-251.2,-251.5,-251.9,-252.2,-252.5,-252.8,-253,-253.1,-253,-252.8,-252.6,-252.3,-252,-251.6,-251.1,-250.6,-249.9,-249.2,-248.4,-247.4,-246.4,-245.3,-244.1,-242.9,-241.5,-240.1,-238.5,-236.9,-235.2,-233.4,-231.6,-229.6,-227.6,-225.6,-223.6,-221.8,-220,-218.2,-216.6,-215,-213.6,-212.2,-210.9,-209.6,-208.4,-207.2,-206,-204.7,-203.4,-202.1,-200.8,-199.5,-198.3,-197,-195.9,-194.8,-193.8,-192.9,-192,-191.3,-190.6,-190,-189.5,-189,-188.5,-187.9,-187.3,-186.6,-185.8,-184.9,-184,-182.9,-181.9,-180.8,-179.8,-178.9,-178.1,-177.4,-176.7,-176.2,-175.7,-175.4,-175.1,-174.9,-174.8,-174.8,-174.9,-175.1,-175.4,-175.7,-176.2,-176.7,-177.4,-178.1,-178.9,-179.8,-180.8,-181.9,-182.9,-184,-185.1,-186.3,-187.5,-188.8,-190.1,-191.6,-193.1,-194.8,-196.5,-198.2,-200.1,-202.1,-204.1,-206.2,-208.4,-210.6,-213,-215.4,-217.9,-220.4,-223,-225.7,-228.5,-231.3,-234.2,-237,-239.8,-242.6,-245.3,-247.9,-250.4,-252.9,-255.3,-257.6,-259.9,-262,-264.1,-266.1,-268.1,-269.9,-271.7,-273.4,-275,-276.5,-277.9,-279.2,-280.5,-281.6,-282.7,-283.7,-284.6,-285.4,-286.1,-286.7,-287.2,-287.6,-288,-288.2,-288.4,-288.4,-288.4,-288.3,-288.1,-287.8,-287.4,-286.9,-286.3,-285.7,-285.1,-284.6,-284.2,-283.9,-283.7,-283.6,-283.5,-283.6,-283.7,-283.8,-283.8,-283.8,-283.6,-283.4,-283.1,-282.7,-282.2,-281.6,-280.9,-280.1,-279.3,-278.3,-277.3,-276.2,-275,-273.7,-272.3,-270.8,-269.3,-267.6,-265.9,-264.1,-262.2,-260.2,-258.2,-256.1,-253.9,-251.6,-249.3,-246.8,-244.4,-241.9,-239.4,-237.1,-234.8,-232.5,-230.4,-228.3,-226.3,-224.3,-222.4,-220.5,-218.7,-216.8,-215,-213.1,-211.2,-209.3,-207.4,-205.4,-203.5,-201.6,-199.8,-198,-196.4,-194.8,-193.3,-191.9,-190.6,-189.4,-188.2,-187.2,-186.2,-185.3,-184.6,-183.9,-183.3,-182.7,-182.3,-182,-181.8,-181.6,-181.6,-181.6,-181.7,-182,-182.3,-182.7,-183.2,-183.8,-184.5,-185.2,-186.1,-187,-188.1,-189.2,-190.4,-191.8,-193.1,-194.6,-196.2,-197.8,-199.6,-201.4,-203.3,-205.2,-207.3,-209.4,-211.6,-213.8,-216,-218.1,-220.1,-222.1,-224.1,-226.1,-228.1,-230,-231.9,-233.7,-235.5,-237.2,-238.9,-240.4,-241.9,-243.3,-244.5,-245.7,-246.9,-247.9,-248.8,-249.7,-250.5,-251.1,-251.7,-252.2,-252.6,-252.9,-253.2,-253.4,-253.6,-253.7,-253.8,-253.8,-253.9,-253.9,-253.8,-253.7,-253.5,-253.3,-253.1,-252.8,-252.5,-252.2,-251.9,-251.5,-251,-250.5,-250,-249.4,-248.9,-248.5,-248.1,-247.8,-247.6,-247.5,-247.5,-247.6,-247.8,-248.1,-248.5,-248.9,-249.5,-250.1,-250.8,-251.6,-252.5,-253.5,-254.4,-255.2,-256,-256.7,-257.3,-257.8,-258.2,-258.5,-258.7,-258.8,-258.9,-258.8,-258.7,-258.5,-258.1,-257.7,-257.3,-257,-256.7,-256.6,-256.5,-256.5,-256.6,-256.8,-257.1,-257.5,-257.9,-258.5,-259.1,-259.7,-260.3,-260.9,-261.5,-262.1,-262.6,-263.3,-264,-264.8,-265.6,-266.5,-267.2,-267.9,-268.4,-268.9,-269.3,-269.7,-270.1,-270.5,-270.8,-271.1,-271.4,-271.7,-271.9,-272.1,-272.4,-272.6,-272.8,-273,-273.3,-273.5,-273.7,-273.9,-274.1,-274,-273.6,-273,-271.9,-270.6,-269,-267,-264.9,-262.6,-260.2,-257.6,-254.9,-252.1,-249.2,-246.1,-242.9,-239.7,-236.3,-232.8,-229.3,-225.7,-222,-218.2,-214.4,-210.6,-206.7,-202.8,-199,-195.1,-191.3,-187.5,-183.7,-179.9,-176.1,-172.3,-168.5,-164.7,-160.8,-157,-153.2,-149.4,-145.6,-141.8,-138,-134.2,-130.3,-126.5,-122.7,-118.9,-115.1,-111.3,-107.5,-103.7,-99.9,-96.1,-92.3,-88.5,-84.6,-80.8,-77,-73.2,-69.4,-65.6,-61.8,-58,-54.2,-50.5,-46.7,-42.9,-39.1,-35.4,-31.6,-27.9,-24.1,-20.4,-16.6,-12.9,-9.1,-5.4,-1.6,2.2,6,9.8,13.7,17.5,21.4,25.3,29.1,33,37,40.9,44.8,48.7,52.6,56.6,60.5,64.4,68.3,72.3,76.2,80.1,84,87.9,91.8,95.7,99.5,103.4,107.2,111.1,114.9,118.7,122.5,126.2,130,133.7,137.4,141.1,144.8,148.4,152,155.6,159.2,162.7,166.3,169.8,173.3,176.7,180.2,183.6,187,190.3,193.6,196.9,200.2,203.4,206.6,209.8,213,216.1,219.2,222.2,225.2,228.2,231.1,234,236.8,239.7,242.5,245.2,247.9,250.6,253.2,255.7,258.3,260.8,263.3,265.7,268.1,270.5,272.8,275.1,277.3,279.5,281.6,283.7,285.7,287.7,289.7,291.6,293.5,295.3,297,298.8,300.5,302.2,303.8,305.3,306.8,308.2,309.6,311,312.4,313.7,315,316.4,317.6,319,320.3,321.6,323,324.4,325.7,327.1,328.4,329.8,331.2,332.6,334.1,335.6,337.1,338.6,340.1,341.6,343.3,344.9,346.5,348.2,349.9,351.6,353.4,355.2,357,358.8,360.6,362.5,364.4,366.3,368.3,370.2,372.2,374.3,376.4,378.5,380.7,382.8,384.9,387.1,389.2,391.4,393.5,395.7,397.8,400,402.2,404.5,406.7,408.9,411.2,413.3,415.5,417.6,419.7,421.8,423.9,426,428.1,430.1,432.1,434.1,436.1,438.1,440.1,442.1,444.1,446.2,448.4,450.6,452.9,455.2,457.6,460.1,462.6,465.2,467.8,470.5,473.3,476.1,479,481.9,484.9,487.9,491,494.1,497.2,500.3,503.4,506.3,509.3,512.2,515,517.8,520.5,523.2,525.8,528.4,531.1,533.8,536.5,539.3,542.2,545.1,548.1,551.1,554.2,557.3,560.4,563.6,566.8,570,573.1,576.3,579.4,582.3,584.9,587.2,589.1,590.5,591.6,592.3,592.6,592.7,592.7,592.6,592.5,592.5,592.5,592.6,593.1,593.8,594.9,596.3,597.9,599.8,601.9,604.2,606.7,609.3,611.8,614.5,617.3,620.1,623.1,626.2,629.4,632.7,636.2,639.7,643.3,646.9,650.5,654.1,657.8,661.4,665.1,668.7,672.3,675.8,679.1,682.2,685,687.5,689.6,691.6,693.7,696.1,698.9,701.9,705.3,708.9,712.6,716.5,720.5,724.5,728.4,732.3,736.1,739.7,743.1,746.2,749,751.4,753.4,755,756,756.5,756.6,756.2,755.5,754.7,753.8,753,752.1,751.2,750.3,749.4,748.3,747,745.5,744,742.5,740.9,739.3,737.7,736.1,734.5,732.8,731.2,729.6,727.9,726.3,724.7,723,721.4,719.8,718.1,716.5,714.9,713.2,711.6,709.9,708.3,706.7,705.1,703.5,701.9,700.3,698.7,697.1,695.5,693.9,692.4,690.8,689.3,687.8,686.3,684.8,683.3,681.8,680.4,678.9,677.4,675.9,674.4,672.9,671.3,669.7,668.1,666.5,664.9,663.3,661.7,660.1,658.5,656.9,655.3,653.7,652.2,650.6,649.1,647.6,646.1,644.6,643.2,641.8,640.3,638.9,637.5,636,634.6,633.2,631.7,630.3,628.9,627.5,626,624.6,623.2,621.8,620.3,618.9,617.5,616.1,614.6,613.2,611.8,610.4,608.9,607.5,606.1,604.6,603.2,601.8,600.4,598.9,597.5,596.1,594.6,593.2,591.7,590.3,588.8,587.4,585.9,584.5,583.1,581.6,580.2,578.7,577.3,575.8,574.4,572.9,571.5,570.1,568.6,567.2,565.8,564.3,562.9,561.5,560,558.6,557.2,555.7,554.3,552.9,551.5,550,548.6,547.2,545.8,544.3,542.9,541.5,540.1,538.6,537.2,535.8,534.3,532.9,531.5,530.1,528.6,527.2,525.8,524.4,522.9,521.5,520.1,518.7,517.2,515.8,514.4,513,511.5,510.1,508.7,507.3,505.9,504.4,503,501.6,500.2,498.8,497.3,495.9,494.5,493,491.5,490.1,488.6,487.1,485.6,484.1,482.6,481.1,479.6,478.1,476.6,475.1,473.6,472.1,470.7,469.4,468.3,467.2,466.3,465.5,464.8,464.1,463.3,462.3,461.3,460.3,459.2,458.2,457.2,456.2,455.1,454.1,453,452,450.9,449.9,448.8,447.8,446.7,445.7,444.6,443.5,442.5,441.4,440.4,439.3,438.3,437.2,436.2,435.1,434.1,433,431.9,430.9,429.8,428.8,427.7,426.7,425.6,424.6,423.5,422.4,421.4],h:[84.6,84.7,84.7,84.7,84.8,84.8,84.8,84.8,84.8,84.8,84.8,84.7,84.7,84.6,84.5,84.4,84.3,84.2,84.1,83.9,83.7,83.6,83.4,83.2,83,82.7,82.5,82.3,82,81.8,81.6,81.3,81.1,80.8,80.6,80.4,80.2,80,79.7,79.5,79.3,79.1,79,78.8,78.6,78.4,78.2,78,77.8,77.7,77.5,77.3,77.1,76.9,76.6,76.4,76.2,75.9,75.7,75.4,75.1,74.9,74.6,74.3,74,73.7,73.3,73,72.7,72.4,72,71.7,71.4,71.1,70.7,70.4,70.1,69.8,69.5,69.2,68.9,68.6,68.3,68.1,67.8,67.6,67.4,67.2,67,66.8,66.6,66.5,66.4,66.3,66.2,66.2,66.2,66.2,66.3,66.4,66.5,66.6,66.8,67,67.2,67.5,67.8,68,68.3,68.7,69,69.3,69.6,69.9,70.2,70.5,70.7,71,71.2,71.4,71.6,71.8,71.9,72,72.1,72.2,72.3,72.3,72.4,72.4,72.5,72.5,72.5,72.6,72.6,72.7,72.8,72.9,72.9,73,73.1,73.3,73.4,73.5,73.6,73.8,73.9,74,74.1,74.2,74.4,74.5,74.5,74.6,74.7,74.8,74.8,74.9,74.9,74.9,75,75,75,75,74.9,74.9,74.9,74.9,74.8,74.8,74.7,74.6,74.6,74.5,74.4,74.3,74.2,74.1,74,73.9,73.8,73.7,73.5,73.4,73.2,73.1,72.9,72.8,72.6,72.4,72.2,72,71.8,71.6,71.4,71.1,70.9,70.6,70.4,70.1,69.9,69.6,69.3,69,68.7,68.4,68.1,67.8,67.5,67.2,66.9,66.6,66.3,66,65.7,65.4,65.1,64.9,64.6,64.3,64.1,63.9,63.6,63.4,63.2,63,62.8,62.6,62.4,62.3,62.1,61.9,61.7,61.6,61.4,61.2,61,60.9,60.7,60.5,60.2,60,59.8,59.5,59.3,59,58.7,58.5,58.2,57.9,57.6,57.3,57,56.7,56.4,56,55.7,55.4,55.1,54.8,54.5,54.2,53.9,53.6,53.3,53.1,52.8,52.6,52.3,52.1,51.9,51.8,51.6,51.5,51.5,51.4,51.4,51.4,51.4,51.5,51.6,51.7,51.8,51.9,52,52.2,52.3,52.4,52.6,52.7,52.8,52.9,53,53.2,53.3,53.4,53.5,53.6,53.8,53.9,54.1,54.2,54.4,54.6,54.7,54.9,55.1,55.3,55.5,55.7,55.9,56.1,56.3,56.5,56.7,56.9,57.1,57.3,57.5,57.7,57.9,58.1,58.3,58.5,58.7,58.9,59.1,59.3,59.5,59.7,59.9,60.1,60.3,60.5,60.7,60.9,61.1,61.3,61.5,61.7,61.9,62.1,62.3,62.5,62.7,62.9,63.1,63.3,63.4,63.6,63.8,63.9,64.1,64.2,64.3,64.4,64.5,64.6,64.7,64.8,64.8,64.9,64.9,65,65,65,65,65,65,65,64.9,64.9,64.8,64.7,64.6,64.5,64.3,64.2,64,63.9,63.7,63.5,63.4,63.2,63,62.8,62.7,62.5,62.3,62.2,62.1,61.9,61.8,61.7,61.6,61.5,61.4,61.3,61.2,61.1,61,60.9,60.8,60.7,60.6,60.5,60.4,60.2,60.1,59.9,59.7,59.6,59.4,59.2,59.1,58.9,58.8,58.6,58.4,58.3,58.1,58,57.9,57.7,57.6,57.5,57.4,57.4,57.3,57.3,57.3,57.3,57.4,57.4,57.5,57.6,57.7,57.8,57.9,58.1,58.2,58.4,58.5,58.6,58.8,58.9,59.1,59.2,59.3,59.5,59.6,59.8,59.9,60,60.2,60.3,60.5,60.6,60.7,60.9,61,61.2,61.3,61.4,61.5,61.7,61.8,61.8,61.9,62,62,62,62,62,61.9,61.9,61.8,61.7,61.6,61.4,61.3,61.2,61,60.9,60.8,60.6,60.5,60.3,60.2,60.1,59.9,59.8,59.6,59.5,59.4,59.2,59.1,58.9,58.8,58.7,58.5,58.4,58.3,58.2,58.1,58.1,58,58,58,58,58.1,58.1,58.2,58.3,58.4,58.5,58.6,58.8,58.9,59,59.2,59.3,59.4,59.6,59.7,59.8,60,60.1,60.2,60.2,60.3,60.3,60.4,60.4,60.3,60.3,60.2,60.1,60,59.9,59.8,59.7,59.6,59.4,59.3,59.1,59,58.9,58.7,58.6,58.5,58.4,58.4,58.3,58.3,58.2,58.2,58.3,58.3,58.4,58.5,58.6,58.7,58.8,58.9,59.1,59.2,59.3,59.4,59.6,59.7,59.8,59.8,59.9,59.9,59.9,59.9,59.9,59.9,59.8,59.7,59.7,59.6,59.5,59.3,59.2,59.2,59.1,59,59,58.9,58.9,59,59,59,59.1,59.2,59.3,59.4,59.6,59.7,59.8,60,60.1,60.2,60.4,60.5,60.7,60.8,60.9,61.1,61.2,61.4,61.5,61.6,61.8,61.9,62.1,62.2,62.3,62.4,62.6,62.7,62.8,62.8,62.9,62.9,62.9,62.9,62.9,62.9,62.8,62.7,62.6,62.5,62.4,62.3,62.2,62,61.9,61.8,61.7,61.5,61.4,61.3,61.3,61.2,61.1,61.1,61,60.9,60.9,60.9,60.8,60.8,60.7,60.7,60.7,60.6,60.6,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.6,60.6,60.7,60.8,60.9,61,61.2,61.3,61.4,61.6,61.7,61.9,62,62.1,62.3,62.4,62.6,62.7,62.8,63,63.1,63.3,63.4,63.5,63.7,63.8,64,64.1,64.2,64.4,64.5,64.7,64.8,64.9,65.1,65.2,65.4,65.5,65.6,65.8,65.9,66.1,66.2,66.3,66.5,66.6,66.8,66.9,67,67.2,67.3,67.4,67.5,67.6,67.7,67.8,67.8,67.9,67.9,67.9,67.8,67.8,67.7,67.6,67.6,67.5,67.3,67.3,67.2,67.1,67,67,66.9,66.9,67,67,67,67.1,67.2,67.3,67.4,67.6,67.7,67.8,68,68.1,68.2,68.4,68.5,68.6,68.7,68.8,68.9,69,69.1,69.1,69.2,69.2,69.3,69.3,69.3,69.3,69.4,69.4,69.4,69.4,69.4,69.5,69.5,69.5,69.5,69.5,69.5,69.4,69.4,69.3,69.3,69.2,69.1,69,68.9,68.9,68.8,68.7,68.6,68.5,68.4,68.4,68.3,68.3,68.2,68.2,68.2,68.1,68.1,68.1,68,68,68,67.9,67.8,67.8,67.7,67.5,67.4,67.3,67.1,66.9,66.7,66.5,66.3,66.1,65.9,65.7,65.6,65.4,65.2,65.1,65,65,65,65,65,65.1,65.2,65.4,65.6,65.8,66.1,66.3,66.6,66.9,67.3,67.6,67.9,68.3,68.6,69,69.3,69.7,70,70.4,70.8,71.1,71.5,71.8,72.2,72.6,72.9,73.3,73.6,74,74.4,74.7,75.1,75.4,75.8,76.2,76.5,76.9,77.2,77.6,78,78.3,78.7,79,79.4,79.8,80.1,80.5,80.8,81.2,81.6,81.9,82.3,82.6,83,83.3,83.7,84.1,84.4,84.8,85.1,85.4,85.7,86.1,86.3,86.6,86.9,87.2,87.4,87.6,87.8,88,88.2,88.4,88.6,88.8,89,89.2,89.4,89.6,89.8,90.1,90.3,90.6,90.8,91.1,91.4,91.7,92.1,92.4,92.7,93.1,93.4,93.8,94.1,94.4,94.8,95.1,95.5,95.9,96.2,96.6,96.9,97.3,97.6,98,98.3,98.7,99.1,99.4,99.8,100.1,100.5,100.8,101.1,101.4,101.8,102.1,102.3,102.6,102.9,103.1,103.3,103.5,103.7,103.9,104,104.2,104.3,104.5,104.6,104.7,104.8,105,105.1,105.3,105.4,105.6,105.8,106,106.2,106.4,106.7,107,107.3,107.6,107.9,108.2,108.5,108.9,109.2,109.5,109.8,110,110.3,110.5,110.7,110.9,111,111.1,111.1,111.2,111.2,111.1,111.1,111,110.9,110.8,110.7,110.6,110.5,110.4,110.4,110.4,110.4,110.4,110.5,110.6,110.7,110.9,111.1,111.3,111.6,111.9,112.2,112.5,112.9,113.2,113.5,113.9,114.2,114.6,114.9,115.3,115.6,115.9,116.2,116.5,116.7,116.9,117.2,117.3,117.5,117.7,117.8,117.9,118,118.1,118.2,118.3,118.4,118.4,118.5,118.6,118.7,118.8,118.8,118.9,119,119.1,119.2,119.2,119.3,119.4,119.5,119.5,119.6,119.6,119.6,119.7,119.7,119.7,119.6,119.6,119.6,119.5,119.5,119.4,119.3,119.2,119.2,119.1,119,118.9,118.8,118.8,118.7,118.6,118.5,118.4,118.4,118.3,118.2,118.1,118,118,117.9,117.8,117.7,117.6,117.6,117.5,117.4,117.3,117.2,117.2,117.1,117,116.8,116.7,116.6,116.4,116.2,116,115.8,115.5,115.2,114.9,114.6,114.3,114,113.6,113.3,112.9,112.6,112.2,111.9,111.5,111.2,110.8,110.5,110.2,110,109.7,109.5,109.3,109.1,109,108.9,108.9,108.9,108.9,109,109.1,109.2,109.3,109.4,109.5,109.6,109.7,109.7,109.7,109.7,109.6,109.5,109.3,109.1,108.9,108.7,108.4,108,107.7,107.4,107,106.7,106.3,106,105.6,105.3,105,104.7,104.4,104.2,104,103.8,103.6,103.5,103.4,103.4,103.3,103.3,103.4,103.4,103.5,103.5,103.6,103.7,103.7,103.8,103.9,103.9,103.9,104,104,104,103.9,103.9,103.8,103.8,103.7,103.6,103.5,103.4,103.3,103.2,103.1,103.1,103,102.9,102.9,102.8,102.8,102.7,102.7,102.7,102.7,102.7,102.8,102.8,102.8,102.9,102.9,103,103,103.1,103.2,103.2,103.3,103.3,103.4,103.4,103.4,103.5,103.5,103.5,103.6,103.6,103.6,103.6,103.6,103.7,103.7,103.7,103.7,103.8,103.8,103.8,103.9,103.9,104,104.1,104.2,104.3,104.4,104.5,104.6,104.8,104.9,105.1,105.3,105.5,105.8,106,106.3,106.5,106.8,107.1,107.4,107.7,108,108.4,108.7,109.1,109.4,109.8,110.1,110.5,110.8,111.2,111.6,111.9,112.3,112.6,113,113.4,113.7,114.1,114.4,114.8,115.2,115.5,115.9,116.2,116.6,117,117.3,117.7,118,118.4,118.8,119.1,119.5,119.8,120.2,120.6,120.9,121.3,121.6,122,122.4,122.7,123.1,123.4,123.8,124.2,124.5,124.9,125.2,125.6,126,126.3,126.7,127,127.4,127.8,128.1,128.5,128.8,129.2,129.6,129.9,130.3,130.6,131,131.4,131.7,132.1,132.4,132.8,133.2,133.5,133.9,134.2,134.6,134.9,135.3,135.6,136,136.3,136.6,136.9,137.3,137.6,137.8,138.1,138.4,138.7,138.9,139.2,139.4,139.7,139.9,140.1,140.3,140.6,140.8,141,141.2,141.4,141.6,141.8,142,142.2,142.4,142.7,142.9,143.1,143.3,143.5,143.7,143.9,144.2,144.4,144.6,144.8,145.1,145.3,145.5,145.8,146,146.2,146.5,146.7,147,147.2,147.5,147.8,148,148.3,148.5,148.8,149,149.3,149.5,149.8,150,150.3,150.5,150.7,150.9,151.1,151.3,151.5,151.7,151.8,152,152.1,152.2,152.3,152.4,152.4,152.5,152.5,152.5,152.5,152.5,152.4,152.4,152.4,152.3,152.2,152.2,152.1,152,151.9,151.8,151.7,151.7,151.6,151.5,151.4,151.4],w:[6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.4,6.4,6.3,6.3,6.2,6.2,6.1,6.1,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5.9,5.8,5.7,5.5,5.4,5.3,5.2,5.1,5,4.9,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.9,5,5.1,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6.4,6.9,7.3,7.7,8.1,8.6,9,9.4,9.9,10.3,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.3,9.9,9.5,9.2,8.8,8.4,8,7.6,7.3,6.9,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.6,6.7,6.8,6.9,7,7.1,7.2,7.3,7.4,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.4,7.4,7.3,7.3,7.2,7.2,7.1,7.1,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,6.9,6.8,6.6,6.5,6.4,6.2,6.1,5.9,5.8,5.6,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.4,5.3,5.1,5,4.9,4.8,4.6,4.5,4.4,4.3,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.4,4.7,5.1,5.5,5.8,6.2,6.6,6.9,7.3,7.6,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],off:[-170,-90,-45,-20,20,45,90,170],lado:[[21,22,22,22,22,23,21,14,4,-5,-9,-9,-10,-10,-11,-12,-13,-14,-15,-16,-17,-18,-19,-20,-20,-21,-21,-21,-21,-21,-20,-19,-19,-18,-17,-17,-16,-16,-15,-13,-8,0,6,8,7,6,5,4,0,-7,-15,-19,-20,-20,-20,-21,-21,-21,-21,-21,-21,-19,-16,-13,-12,-11,-11,-11,-11,-10,-9,-7,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-8,-8,-7,-7,-6,-6,-5,-4,-3,-2,-1,0,0,0,0,0,0,1,1,1,0,-2,-5,-7,-8,-8,-9,-9,-9,-8,-6,-4,-1,1,1,1,0,0,0,0,1,0,0,0,1,2,2,4,6,9,10,10,9,9,10,10,11,11,11,10,9,8,7,7,6,6,6,5,3,0,0,0,-1,-2,-3,-5,-9,-12,-15,-16,-16,-15,-14,-14,-15,-17,-18,-17,-15,-14,-12,-11,-10,-9,-10,-12,-14,-15,-15,-13,-10,-7,-3,-1,0,0,-1,-2,-3,-4,-5,-6,-7,-6,-5,-4,-3,-4,-4,0,8,16,19,17,13,10,9,9,10,11,11,11,10,7,4,1,0,3,11,23,34,40,42,40,39,39,40,42,46,49,51,51,51,51,51,51,50,49,48,49,48,46,42,37,31,26,23,20,18,16,14,13,12,11,9,4,-1,-5,-5,-3,-1,-1,-3,-5,-7,-9,-9,-8,-8,-9,-12,-15,-15,-13,-9,-4,-1,2,2,0,-4,-8,-11,-11,-8,-3,2,4,4,4,4,3,2,1,0,-1,-2,-3,-3,-4,-4,-4,-4,-5,-5,-5,-5,-4,-1,2,3,3,3,3,3,2,1,1,1,1,0,0,0,0,-1,-1,-1,-2,-3,-5,-7,-9,-11,-13,-16,-18,-20,-22,-22,-22,-22,-21,-21,-21,-20,-20,-20,-21,-21,-21,-21,-21,-21,-20,-20,-20,-20,-21,-22,-22,-22,-22,-22,-22,-21,-21,-20,-18,-17,-15,-14,-13,-13,-12,-11,-10,-10,-9,-10,-10,-11,-12,-14,-16,-18,-19,-20,-21,-21,-20,-20,-20,-21,-21,-20,-17,-13,-8,-3,1,1,0,-2,-3,-2,2,7,13,17,20,22,24,23,21,18,16,16,16,17,15,13,10,9,8,9,10,12,16,19,20,19,17,16,18,21,25,27,28,28,26,25,23,22,22,25,29,32,32,27,17,9,8,13,17,18,17,15,13,11,9,7,6,7,7,8,8,8,8,8,8,8,8,8,7,6,6,6,8,10,11,11,10,9,8,6,4,3,2,1,0,-1,-2,-3,-5,-6,-7,-9,-10,-12,-13,-14,-15,-15,-16,-16,-17,-17,-18,-18,-19,-19,-20,-20,-20,-20,-20,-20,-20,-20,-20,-20,-19,-19,-19,-19,-19,-19,-18,-17,-15,-14,-12,-11,-10,-10,-11,-12,-11,-11,-10,-9,-9,-9,-8,-8,-7,-7,-6,-4,-3,-2,-1,1,1],[11,11,11,11,11,11,10,7,2,-2,-4,-4,-4,-4,-5,-5,-6,-7,-8,-9,-10,-10,-11,-12,-12,-13,-13,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-12,-7,-1,3,5,5,4,3,2,0,-3,-6,-7,-7,-7,-6,-5,-5,-4,-4,-4,-3,-2,-1,0,0,0,0,0,-1,0,0,1,2,2,2,2,2,2,1,1,0,-1,-1,-2,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-3,-3,-2,-1,-1,-1,-1,-1,-2,-3,-3,-3,-4,-4,-4,-5,-5,-5,-5,-4,-4,-4,-3,-1,1,2,2,1,1,0,0,1,1,1,2,2,2,2,2,3,5,6,6,6,6,5,5,6,6,6,5,5,4,3,3,3,3,3,3,3,2,0,0,0,-1,-2,-3,-5,-7,-10,-12,-13,-12,-11,-9,-8,-8,-9,-9,-8,-7,-6,-5,-4,-4,-4,-5,-6,-8,-9,-10,-9,-8,-6,-3,-1,-1,-1,-1,-2,-3,-3,-4,-4,-5,-4,-3,-2,-2,-3,-3,-2,2,5,7,6,5,4,4,4,4,4,5,5,4,3,1,-1,-1,0,3,7,11,13,14,14,14,15,17,19,22,24,26,26,25,24,23,22,21,20,19,19,20,20,20,18,15,12,8,5,3,1,0,0,0,0,-2,-4,-7,-9,-9,-8,-7,-8,-9,-11,-12,-12,-11,-10,-9,-9,-9,-10,-9,-8,-7,-6,-6,-6,-6,-6,-7,-8,-9,-9,-8,-6,-4,-3,-4,-4,-5,-4,-3,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,0,0,0,-1,-2,-2,-2,-3,-3,-4,-4,-4,-4,-5,-5,-5,-6,-6,-7,-8,-9,-10,-11,-13,-14,-15,-16,-16,-16,-15,-15,-14,-14,-13,-13,-14,-14,-14,-15,-15,-15,-14,-14,-13,-12,-11,-11,-11,-10,-9,-8,-8,-8,-8,-8,-7,-7,-6,-5,-4,-4,-3,-3,-2,-2,-1,-1,-1,-1,-2,-3,-4,-5,-7,-8,-8,-9,-9,-10,-10,-11,-11,-11,-11,-9,-6,-3,1,3,4,3,3,2,3,4,6,8,8,8,8,9,10,10,9,8,8,9,10,11,11,11,11,11,11,11,11,12,13,13,12,10,8,8,11,14,17,19,21,20,19,18,16,14,14,14,15,15,12,8,4,4,6,7,7,6,5,4,3,2,2,2,3,3,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,3,4,4,3,1,0,-2,-2,-3,-3,-3,-3,-3,-4,-4,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-7,-7,-7,-7,-7,-8,-8,-8,-8,-7,-7,-7,-7,-7,-7,-7,-6,-6,-5,-4,-3,-2,-2,-2,-2,-2,-1,-1,0,0,0,0,0,1,1,1,2,2,3,4,5,6,6],[5,5,5,6,6,6,5,4,1,-1,-2,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-5,-6,-6,-7,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-5,-2,0,1,1,1,0,0,-1,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,1,1,1,1,0,0,0,0,0,0,1,1,1,2,2,2,2,2,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,0,0,-1,-1,-1,-1,0,0,0,0,0,-1,-1,-1,-1,-2,-1,-1,-1,0,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,2,3,3,3,3,3,2,2,3,3,3,3,3,2,2,2,1,1,1,1,1,1,0,0,0,0,-1,-1,-2,-4,-5,-6,-7,-6,-5,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-1,-2,-3,-4,-5,-6,-6,-6,-5,-4,-2,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-1,-1,-1,-2,-2,-1,0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,-1,-1,0,1,2,4,5,6,6,6,6,7,8,9,10,11,10,10,9,8,7,7,6,6,6,7,8,9,8,7,5,2,0,-1,-2,-1,-1,0,-1,-2,-4,-6,-7,-7,-6,-6,-6,-6,-7,-7,-6,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-5,-5,-4,-4,-4,-5,-5,-4,-4,-3,-3,-3,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,0,0,0,0,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-4,-4,-5,-5,-6,-7,-8,-8,-8,-8,-8,-8,-7,-7,-7,-7,-8,-8,-8,-8,-8,-8,-8,-7,-7,-6,-5,-5,-4,-3,-2,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-3,-3,-4,-4,-5,-5,-5,-6,-6,-6,-5,-3,-1,0,1,2,2,1,2,2,3,4,4,3,3,3,3,4,4,4,4,4,4,5,6,7,7,7,7,6,6,6,7,7,6,6,5,4,4,5,7,8,10,11,10,10,9,8,7,6,6,6,6,5,3,2,2,3,3,3,2,2,1,1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,0,0,1,1,1,1,1,1,2,2,2,2,2,2,2,3,3,3,4,4,4,4,4],[2,2,2,2,2,2,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-2,-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,2,1,1,1,1,1,2,2,2,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-3,-3,-3,-3,-3,-2,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,2,3,3,2,2,2,3,3,4,4,4,3,3,2,2,2,2,2,2,3,3,3,3,3,2,1,0,-1,-1,-1,0,0,0,-1,-2,-3,-4,-4,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-2,-2,-2,-2,-2,-3,-3,-3,-2,-1,-1,0,0,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,2,2,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,3,3,4,4,4,4,4,3,3,2,2,2,2,2,1,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2],[-2,-2,-1,-1,-1,-2,-2,-1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-2,-1,-1,-2,-2,-2,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,0,0,0,0,0,1,2,2,3,3,3,2,1,1,2,2,2,1,1,1,1,1,1,1,1,1,2,3,3,3,3,3,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,1,1,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-2,-3,-2,-2,-2,-2,-3,-3,-3,-3,-2,-2,-2,-1,-1,-1,-1,-2,-2,-3,-3,-3,-2,-1,0,1,1,1,1,1,1,1,2,3,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,3,3,3,3,3,3,2,2,2,1,1,1,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,-1,-1,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,2,2,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,3,3,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,2,2,2,2,2,2,1,1,0,0,0,0,-1,-1,-1,-2,-2,-2,-2,-1,0,1,0,0,-1,-1,-1,-2,-2,-3,-3,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-1,-1,-2,-3,-4,-4,-5,-5,-5,-5,-4,-3,-2,-1,0,0,0,1,1,0,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3],[-2,-2,-2,-2,-3,-3,-3,-2,-1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,4,5,5,5,5,5,5,5,5,5,5,5,5,4,4,3,3,2,2,1,1,0,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-2,-1,-1,-1,-1,0,0,0,1,1,1,1,1,1,0,0,0,1,1,2,2,2,2,3,3,4,4,4,4,4,4,3,2,2,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-3,-3,-3,-3,-4,-4,-4,-4,-3,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-1,-1,-1,0,0,2,4,6,7,7,6,4,3,3,4,5,4,3,3,3,3,3,2,1,2,3,6,8,9,9,8,7,6,4,3,3,4,4,4,3,2,2,2,2,2,3,4,4,4,3,2,1,0,-1,-2,-2,-2,-2,-2,-2,-3,-3,-3,-2,-2,-1,0,0,1,1,1,0,-2,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-3,-3,-3,-2,-2,-2,-3,-4,-5,-6,-6,-4,-1,2,2,2,3,4,4,4,5,6,7,9,9,9,9,8,8,8,8,8,8,7,7,7,7,7,7,7,6,5,5,6,6,6,6,6,6,5,5,4,3,3,3,4,5,6,6,5,4,2,2,1,2,2,2,2,2,2,2,2,1,1,0,-1,-2,-3,-4,-4,-3,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,1,1,1,2,3,3,4,5,6,7,7,6,6,6,6,7,7,8,8,9,9,9,8,7,6,4,3,1,1,0,0,0,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-3,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,1,1,1,2,2,3,3,4,4,5,4,4,2,1,0,0,0,0,-1,-2,-4,-5,-6,-6,-4,-2,0,1,1,0,-1,-2,-3,-4,-5,-7,-8,-8,-8,-8,-8,-7,-7,-6,-5,-4,-3,-3,-3,-3,-4,-6,-9,-10,-11,-11,-10,-8,-5,-3,-1,0,0,1,2,1,0,-1,-2,-2,-2,-2,-1,-1,0,0,0,1,1,1,2,2,2,2,2,3,3,3,2,1,0,1,1,2,2,1,1,1,0,0,0,0,-1,-1,-1,-2,-2,-2,-3,-3,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-5,-5,-6,-6,-6,-7,-6,-6,-6,-6,-6,-6,-6,-7,-7],[-4,-4,-5,-5,-5,-6,-6,-4,-2,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,3,4,5,6,6,6,7,7,7,7,8,8,8,8,8,8,7,6,5,4,3,1,0,-1,-2,-2,-2,-1,0,1,2,2,2,1,1,0,0,1,1,1,0,0,-1,-2,-2,-3,-3,-3,-4,-3,-3,-3,-3,-2,-2,-2,-1,-1,0,0,0,0,0,0,-1,-1,-2,-2,-2,-3,-3,-3,-2,-2,-1,-1,0,1,1,2,2,1,0,0,-1,-1,0,1,2,3,4,5,5,6,6,6,6,6,6,5,5,4,3,2,2,2,2,2,1,0,0,0,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-4,-4,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-3,-3,-4,-4,-4,-3,-3,-2,-1,1,4,8,13,15,14,11,7,4,5,7,9,8,7,6,6,7,6,4,3,4,8,14,18,20,20,18,16,13,10,8,9,11,12,11,8,5,4,4,5,6,8,10,10,10,8,6,3,1,-2,-3,-4,-4,-4,-4,-4,-5,-6,-6,-6,-5,-3,-1,1,2,3,3,3,1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,-2,-6,-8,-8,-4,2,6,8,8,8,9,10,12,13,16,18,19,19,18,18,18,18,19,19,18,16,14,14,15,16,16,15,15,14,13,12,12,12,12,12,12,12,11,10,8,6,5,7,10,12,13,13,11,8,6,5,4,4,4,4,4,4,4,3,3,2,2,1,-1,-4,-6,-7,-7,-6,-6,-5,-5,-5,-5,-5,-4,-3,-2,-2,-2,-2,-2,-1,-1,0,1,3,4,6,7,8,9,10,10,10,11,11,11,11,12,13,14,15,15,16,15,14,12,10,7,5,2,0,-1,-2,-3,-4,-5,-6,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-6,-6,-6,-5,-5,-4,-3,-3,-2,-1,0,1,2,3,4,5,6,6,7,6,6,4,3,1,0,0,0,-1,-3,-8,-13,-16,-15,-11,-5,-1,1,1,0,-2,-4,-6,-9,-11,-13,-15,-15,-15,-14,-12,-10,-7,-6,-5,-5,-4,-4,-3,-3,-4,-6,-8,-9,-10,-10,-9,-7,-5,-3,-2,0,1,2,3,3,2,2,3,4,4,5,5,6,7,7,7,7,8,8,9,9,10,11,11,12,13,13,12,10,7,4,3,2,2,1,0,0,1,1,0,0,-1,-2,-3,-5,-6,-7,-8,-9,-10,-11,-12,-12,-13,-14,-14,-14,-14,-14,-14,-14,-14,-13,-13,-12,-12,-12,-11,-11,-11,-10,-10,-10,-10,-9,-9,-8,-8,-8,-8,-8,-8,-8,-9,-9,-9,-10,-10,-11,-11,-11,-12,-12,-12,-12,-13,-13,-13,-13,-13,-13,-13,-12,-12,-12,-12,-12,-12,-12],[-7,-8,-8,-8,-9,-10,-10,-9,-7,-6,-7,-8,-8,-8,-8,-7,-7,-7,-8,-8,-8,-7,-6,-5,-5,-4,-3,-2,-1,0,0,1,2,2,3,4,4,5,5,6,8,10,11,10,8,7,5,3,1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-2,-2,-1,-1,0,0,0,1,1,1,2,2,2,2,2,1,1,0,-1,-2,-3,-4,-4,-5,-5,-5,-4,-4,-4,-3,-2,-2,-1,0,0,1,2,2,2,2,2,2,2,4,7,9,10,10,9,9,8,8,7,6,5,4,3,3,4,3,2,1,0,-1,-2,-2,-3,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-4,-4,-3,-2,-2,-3,-4,-4,-4,-4,-4,-4,-5,-5,-6,-7,-8,-7,-5,-3,-2,-1,1,6,13,20,24,22,17,11,6,6,10,14,15,14,14,13,13,11,8,6,8,16,26,35,38,37,34,30,26,22,20,23,27,27,23,16,10,7,7,9,12,16,19,20,19,16,14,10,6,3,0,-2,-4,-6,-7,-8,-9,-9,-8,-7,-5,-2,2,6,9,11,13,14,14,13,11,10,11,12,14,14,13,13,12,12,11,10,11,12,12,10,5,-1,-5,-4,1,8,13,15,17,19,23,26,29,32,34,34,33,32,32,32,34,37,39,39,37,34,33,34,35,34,32,30,28,27,26,26,25,25,24,24,24,24,21,17,13,11,12,18,24,28,27,24,21,17,14,12,11,10,10,9,8,7,6,5,4,4,3,2,-2,-7,-10,-12,-12,-12,-12,-12,-11,-11,-11,-10,-10,-9,-8,-7,-6,-4,-3,-1,0,2,3,4,6,8,9,10,11,11,11,11,11,12,13,14,15,16,17,18,19,20,19,18,16,12,8,3,-2,-6,-10,-13,-15,-16,-17,-18,-19,-20,-21,-21,-20,-20,-19,-19,-19,-18,-17,-16,-16,-15,-15,-13,-11,-9,-7,-5,-4,-2,0,1,2,3,3,4,5,6,7,7,7,6,5,3,3,3,1,-6,-15,-24,-30,-29,-23,-15,-7,-3,0,-1,-3,-7,-12,-16,-18,-19,-18,-17,-14,-11,-6,-1,4,7,5,2,-1,-2,-2,-1,-2,-4,-6,-8,-8,-8,-7,-5,-3,0,2,4,6,9,11,9,8,11,16,20,21,21,22,23,24,25,25,24,23,23,25,26,27,28,30,32,33,33,30,25,19,15,12,12,14,16,17,15,12,9,6,4,3,2,1,-1,-3,-5,-7,-10,-13,-15,-17,-19,-21,-23,-25,-26,-27,-28,-29,-29,-30,-29,-29,-29,-29,-29,-29,-29,-29,-29,-29,-28,-28,-28,-28,-27,-27,-26,-25,-24,-24,-25,-26,-27,-28,-28,-28,-28,-28,-27,-26,-26,-26,-27,-27,-27,-28,-28,-28,-28,-27,-26,-26,-26,-25,-25,-25,-25]],suelo:["000000000000000000000000000330000000000000000000000000000000000000000000000000000000000000000000000000000003330000000033300000000000000000000000000000000000000000000000300300000000000000011011100100000000000000000000103000000000000000000011111111111111111111111111001110011000010001111110000000011110000101110111111100011101111000000000010000000000011000011011000000100000000000000011111111010000011111100000000111100011111101111111111111111100111111110000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110","000000000000000000000000000000003333333300000000000000000000000000000000000000000000000000000000000000000033333000000300000000000000000000000000000000000000000000000000000000000000000000011011100010000000000000000000010300000000000000000300011111111111111111111111001000010001001101000000000000010110000000110010010011100000000000000000111111100000000000000000000000000000000000000011111000010000011111100000000100100000001011111111111111111101111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111001111100000000011","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003333300000000000000000000000000000000000000000000000000000000000000000000000000001000110001101001101101110000010300000000000000000300011111111111111111110111000000000000000000000000000000000001000000010000000011001100000100000000001111100000000001110000000000000000000000000000000000000000000001100000000100000000111011111111111111111101111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000011111","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003300000000000000000000000000000000000000000000000000000000000000000000000000000010011000001100000000001111110000000000000000000000000000111111111111100000000000000000000000001000000001111111111111111100000000000000000000000000000000000000011111000000001000000000000000000000000000000000000000000000000000000000111011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000001100000000000000000011","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000330000000000000000000000000000000000000000000000000000000000000001111000000000011111111111110000000001001110030000000000000000000000111111111111111111100000000000000000111111111111111111000101010100001000000000011000000000000000000000000000001000000010010000000000000000000000000010000000000000111110000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110001100000000000000000011","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003330000000000000000000000000000000000000000000000000000000000000111000000000011111111111111111100001001100003000000000000003000000111111111111111111100000000000001000111111111111111110000110001110010000000000000000011110110000000000000000000011000100000000000000000000000000111111100000000000000111100000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000011111111111111111111"],casas:[[987.1,-362.8,46,40.3,1.9,2.6,5,1422],[1156.3,-347.4,10.7,9.2,.27,2,5,1502],[1134.2,-359.2,16.8,4.1,1.8,2,5,1488],[1132,-297.2,8.4,17.4,1.59,2,5,1512],[916.3,-327.8,20.5,43,3.07,4,5,1390],[-49.3,-141.8,15.7,8.4,1.21,1.9,1,78],[-51.2,-144.1,18.1,10.3,1.7,7,1,78],[-41.3,-132.4,15.1,14.3,1.75,6,1,78],[-51.4,-144.3,17.4,9,.2,7,1,78],[-70.3,-0,99.4,89.4,1.95,4.7,0,0],[-59.1,-42,75.9,12,3.09,7,0,42],[-33.3,-69,36.7,28.5,.12,6,0,64],[-24.8,-112.8,16.4,8.2,1.23,1.8,1,78],[-43,-134.4,17.8,9.7,1.18,7,1,78],[83.4,-139,36.3,19.1,.72,3.3,1,154],[29.2,-30,35.5,17.7,.17,7,0,30],[28.1,-2,35.5,44.6,.17,5,0,2],[68.6,0,55.1,52.2,.04,3.7,0,0],[145.8,12.3,39.7,43.1,.06,1.4,1,224],[-36.8,-143.2,47.9,34.8,.39,5,1,80],[-46.8,-138.8,18,16.4,2.71,5,1,78],[171.2,-160.3,44.7,15.4,.04,2.8,1,238],[396,-71.5,142.3,47.7,2.87,5,2,406],[311.9,-52,16.6,3.6,.35,2,1,386],[238.9,-72.9,16.4,3.8,.32,2,1,310],[276.7,-63.5,16.6,3.6,.35,2,1,350],[203.1,-96.1,20.3,22.3,1.95,7,1,272],[165.6,-115.4,49.7,36,1.03,7,1,236],[214.1,-35.4,52,22,3.1,5,1,298],[224.9,13.1,81.8,61.4,1.51,4.5,1,322],[280.3,120.1,50.8,10.5,.83,6,2,492],[296.3,102.4,101.8,68.5,3.13,7,2,492],[292.6,33,64.7,39,3.07,5,2,466],[381.5,108.4,71,76.1,3.05,4.7,2,534],[279.8,120.7,66.5,31.4,1.5,7,2,492],[276.7,124.1,14,11.8,3.04,5,2,492],[60.9,0,57.3,56.7,.13,4.1,0,0],[15.3,0,8,7.3,.03,1,0,0],[37.9,0,22.5,20.4,.08,7,0,0],[936.6,55.9,8.2,5.6,.84,4.5,4,1098],[897.1,50.3,88.7,57.9,.9,6.6,4,1062],[856,45.8,59.9,25.3,.9,5.7,4,1024],[822.6,69.2,82.7,23.3,.9,5,4,986],[847.3,71.7,24.1,13.3,.89,6,4,1008],[792.4,70.1,48.3,10.6,.88,4,3,958],[783.7,91.6,9.8,20.4,1.19,2.8,3,942],[768.7,90.7,84.4,45.2,.88,4.2,3,928],[765.8,69.6,9.3,20.1,1.26,3.7,3,932],[724.2,143.2,57.4,40.8,.82,4.8,3,870],[744.7,113.8,72.6,10.3,.88,3.6,3,898],[510.3,169.5,112.1,88.1,1.83,5,2,700],[592.2,43.1,60.4,46.2,1.09,5,3,776],[624.4,94.3,22.9,10.4,2.84,7,3,790],[603.1,139,79.6,58.2,1.26,6,3,756],[624,111.5,28.5,13.1,1.25,6,3,784],[636.2,110.3,24,10.3,1.23,6,3,796],[652.1,132.8,33.8,41.7,1.26,6,3,804],[685.4,133.9,8.7,6.4,1.29,2,3,836],[695.1,99,64.7,39.6,1.22,6,3,856],[652.1,89.6,36.2,19.3,2.83,6,3,818],[656.7,26.1,76.6,55,2.79,7,3,842],[734.2,.3,59.7,56.7,2.79,7,3,924],[796.6,-20.8,70.6,57.1,2.81,7,4,990],[783.1,-72.6,7.3,5.2,.6,2.3,4,994],[860.9,12.5,7.8,6.4,3.07,2,4,1040],[982.4,8.4,67.8,39.1,.63,4.9,4,1150],[938,-154.7,7.1,5.2,3.01,1.4,5,1282],[1003.9,-94.8,11.7,5.3,2.01,2,5,1218],[1028.5,-95.1,5.8,10.1,2.01,2,5,1218],[1054.4,23.4,14.2,46,1.57,2.6,5,1166],[1014.6,-64.3,46,18.4,1.44,3.9,5,1192],[1039.5,18.6,24.2,24.9,.82,6,4,1164],[1258.9,-130,46,33.9,.75,2.6,6,1726],[1408.6,-305.5,12.8,21.7,1.34,2,6,1790],[1398,-275,28.2,21.8,1.38,2.6,6,1790],[1382.3,-236.2,14,25.5,1.54,2,6,1788],[1435.4,-304.5,8.1,6.2,.95,2,6,1824],[1416.7,-220.5,21.3,10.4,2.95,2,6,1828],[1381.9,-113.6,13.6,4.9,1.75,2,6,1822],[1366.3,-81.5,12.4,2.9,1.8,2,6,1818],[1351.6,-88.1,16.6,5.3,.04,2,6,1806],[1360.7,-108.6,8.2,4.9,1.53,2,6,1808],[1367.1,-134.1,8,10.9,.01,2,6,1806],[1430.4,-129.3,9,8.8,.89,2,6,1856],[1430,-91.1,9.7,3.7,2.9,2,6,1862],[1402,-110.3,5.9,6.8,2.98,2,6,1836],[1443.2,-276.2,8,10.6,1.5,2,6,1850],[1488.7,-253,46,27,2.07,2.6,6,1888],[1489.7,-217.5,4.9,7.3,2.7,2,6,1900],[1535.8,-202,6.6,6.1,3.13,2,6,1958],[1525.6,-244.8,6.1,8.6,.2,2,6,1948],[1515.9,-214.8,22.8,9.9,.21,2,6,1934],[1519.6,-290,31.8,17.9,2.03,2.6,6,1936],[1494.8,-129.1,11,4.5,1.31,2,6,1920],[1492.2,-82.3,7.2,5,1.76,2,6,1922],[1556.9,-262.8,23.1,12.8,1.55,2,6,2e3],[1565.3,-226.5,22.6,15.3,0,2,6,1998],[1320.8,-264.1,10.5,20.5,2.36,2,6,1716],[1364.2,-317.2,22.3,13.4,.91,2,6,1726],[1331.9,-320.9,23.1,3.1,2.39,2,6,1706],[1318.3,-327.5,9.4,6.6,.9,2,6,1696],[1308.5,-360.2,19,5.9,2.58,2,6,1684],[1296.7,-298.3,21.5,11.3,2.47,2,6,1688],[1299.1,-260.4,31.3,4.6,.34,2,6,1700],[1269.1,-193.6,3,30.3,.47,2,6,1694],[1224.6,-168.6,5.4,26,2.52,2,5,1634],[1250.5,-200.1,6.8,6.8,3.14,2,6,1666],[1267.6,-358.4,24.8,17.2,2.52,2,6,1660],[1291.5,-320.8,9.6,7.9,1.03,2,6,1680],[1851.2,-362,12.1,8.8,.15,2,6,2304],[1859.4,-387.2,13.3,7.7,.22,2,6,2312],[1888.9,-364.5,14.4,13.2,2.38,2,6,2332],[1894.3,-387.1,11.2,8.2,1.99,2,6,2334],[1934.5,-377,14.5,6.5,.09,2,6,2360],[1882.7,-220.1,24.5,14.8,.08,2,6,2344],[1798.5,-180.1,29.5,5.6,.29,2,6,2264],[1824.5,-216.5,16.8,4.2,.03,2,6,2282],[1834.5,-334.7,14.1,5.2,1.61,2,6,2280],[1847,-401,9.2,7.1,3.11,2,6,2296],[1805.6,-348.7,11.8,9.1,2.71,2,6,2252],[1805.3,-312.4,8.8,8.2,1.12,2,6,2254],[1821.7,-316,10.6,6,.14,2,6,2268],[1805,-238.4,46,9.2,.22,2,6,2262],[1787.9,-220.9,7,7.3,.17,2,6,2238],[1757.6,-390.6,12.2,6.4,.49,2,6,2220],[1762.4,-308.9,19.3,5.6,3.07,2,6,2216],[1772.8,-232.5,9.8,5.7,2.33,2,6,2216],[1766.2,-184.2,26.7,24.9,2.51,2.6,6,2184],[1731.6,-195.5,13.6,13.5,2.55,2,6,2132],[1637,-298.3,43.4,45.2,2.48,2.6,6,2120],[1656.5,-359.7,31.5,13.5,1.24,2,6,2154],[1749.7,-327.3,5.2,6.8,1.25,2,6,2208],[1587.7,-316.7,16.9,14.4,.47,2,6,2104],[1697.5,-192.7,15.4,13.9,.36,2,6,2094],[1592.7,-280.7,16,20.6,1.89,15,6,2072],[1597.5,-238.2,13.3,8,3.09,2,6,2042],[1649.3,-122.9,11.2,10.4,.03,2,6,2036],[1656.9,-107.7,13.1,4.9,2.73,2,6,2036],[1635.5,-110.3,7.6,6.2,3.11,2,6,2024],[1626.3,-240.3,6,14.6,2.25,2,6,2074],[1713.3,-160.2,25.9,15.7,1.56,2,6,2086],[1733.2,-148.2,12.3,5.6,1.45,2,6,2090],[1920.7,-140.3,15.3,11,2.11,2,6,2450],[1947.1,-152.6,13.8,12,2.01,2,6,2460],[1961.4,-138,10.7,10.9,.91,2,6,2474],[2099.5,-123.3,19.3,12,1.63,2,6,2582],[2083.9,-76.4,16.9,16.6,3.14,2,6,2576],[2121.3,-134.1,10.9,17.8,3.02,2,6,2598],[2160.3,-238,12.9,2.8,2.32,2,6,2650],[2149.2,-256.4,16.5,11.1,2.52,2,6,2640],[2164.9,-289.3,29.4,22.9,2.59,2.6,6,2692],[2186.5,-263.8,22.7,14.7,2.9,2,6,2702],[2244.2,-285.7,24,11,2.64,2,6,2756],[2253,-340.3,18.8,17.9,1.74,2,6,2776],[2206.5,-330.8,21.6,20.9,.89,2,6,2746],[2224.4,-297.1,20.2,7.7,2.56,2,6,2746],[1893.1,-158.3,16.1,10.5,.94,2,6,2408],[1959.7,-300.7,7.2,6.8,.96,2,6,2396],[1976.2,-310.4,12.3,5.1,.7,2,6,2404],[1952.7,-336.8,32.4,46,1.81,2.6,6,2380],[2585.9,-292.1,19.3,11.6,3.01,2,6,3080],[2583.2,-359.2,46,39.6,1.59,2.6,6,3084],[2606.1,-297,5.3,13.8,2.83,2,6,3104],[2559.2,-307.2,18,16.6,.26,2,6,3046],[2544.8,-178.9,16.9,5.6,2.28,2,6,3044],[2543.6,-151.3,20,7,.55,2,6,3046],[2523.9,-187.7,5.6,18.7,.69,2,6,3008],[2449.7,-302,17.2,17.8,.26,2,6,2942],[2489.7,-179.5,4.2,9,3,2,6,2968],[2441.4,-356.9,13.5,4.5,1.54,2,6,2924],[2417.4,-297.7,18.9,5.2,1.3,2,6,2902],[2392.8,-138.3,46,46,1.63,2.6,6,2896],[2387.3,-278.7,6.5,10,3.07,2,6,2876],[2379.9,-303.3,13.2,5.6,2.99,2,6,2868],[2382.3,-358,7.1,6.2,1.89,2,6,2868],[2384.1,-341,28.3,3.7,3.02,2,6,2870],[2400.2,-311.9,11.5,11.3,1.35,2,6,2886],[2411.7,-328.7,13.1,9.5,.15,2,6,2894],[2347.3,-334.9,26.8,8.1,2.78,2,6,2840],[2359.5,-288,6.2,6,1.41,2,6,2850],[2344.9,-136.6,11.1,5.7,2.95,2,6,2830],[2266.7,-300.9,10.6,12.9,2.9,2,6,2776],[2278.1,-268.3,23.1,11.6,2.73,2,6,2776],[2801.9,-292,13.2,6,2.03,2,8,3274],[2738.4,-210.6,9.7,5.8,2.47,2,8,3274],[2828.4,-325.9,46,15,.45,2.6,8,3274],[2716.4,-182.5,9.7,7.3,.7,2,8,3274],[2749.3,-306.5,28,20.6,2.02,2.6,7,3240],[2690,-152.9,12.3,4.9,1.87,2,7,3172],[2654,-176.8,25.9,6.7,1.61,2,6,3130],[2629.7,-287.5,9.3,13.5,2.93,2,6,3126],[2709.1,-342.8,24.7,4.9,2.93,2,7,3206],[2861.6,490.5,19.1,18.9,2.92,2,11,5558],[3373.5,510.3,19.9,9.6,2.3,2,9,4312],[3455.9,709.1,16.4,8.7,.35,2,11,4920],[3601.9,599.7,22.8,8.9,.66,2,10,4550],[3700.3,753.2,20,19.2,.36,2,10,4700],[3117.9,396.5,13.8,10.9,1.51,2,8,4006],[3134.4,356.7,5.6,6.7,1.86,2,8,4008],[3113.6,372.4,15.1,13.4,3.06,2,8,3994],[3118.7,347.1,8.7,5.8,1.41,2,8,3990],[3130.4,290.1,6.5,10.2,.77,2,8,3982],[3115.7,273.5,8.9,3.9,.7,2,8,3962],[3122.1,190.8,11.6,17.4,.87,2,8,3928],[3117.6,231.2,15.3,12.4,2.48,2,8,3948],[3045.4,403.1,13,11.9,2.36,2,8,3944],[2958.4,321,35,14.1,1.94,2.6,8,3854],[3018.6,169,12.9,10,2.29,2,8,3790],[3011.8,182.6,5.9,5.9,.12,2,8,3798],[3001.1,299.6,9.5,15.7,1.62,2,8,3872],[2989.7,170.7,19.4,17.4,.86,2,8,3770],[3028.9,103.1,22,28.2,1.3,2.6,8,3720],[2752.2,-225,9.2,7.8,.48,2,8,3278],[2768.5,-244.1,8.5,4.5,.43,2,8,3278],[2899.1,-248.1,6.3,25.7,2.9,2,8,3328],[2934.2,-149.1,30.7,27.3,1.14,2.6,8,3432],[2874.8,-98.6,20.6,17.4,2.84,2,8,3462],[2786.6,-116.5,27.7,17.9,.93,2.6,8,3418],[2817.8,-90.8,20.6,17.4,2.82,2,8,3452],[2847.7,-159.1,10.5,3.5,1.39,2,8,3396],[2846.9,-182.1,10.4,18,1.25,2,8,3374],[2862.5,-268.9,20.3,15.7,.62,2,8,3310],[2827.7,-288.9,7.3,6.8,1.83,2,8,3288],[2786.8,-156.4,13.5,16.9,1.77,2,8,3380],[2744,-180.5,6.1,7.5,1.41,2,8,3346],[2767,-213.6,16.5,12,2.2,2,8,3312],[2748.9,-106.5,15.8,7.2,2.1,2,8,3416],[2826,43.7,16.2,13.6,3.11,2,8,3588],[2850.4,28.9,12.6,4.7,1.32,2,8,3578],[2920.3,5.9,9.4,11.9,2.7,2,8,3574],[2970.1,-18.2,21.7,7.3,.91,2,8,3566],[2980.9,5.5,9.4,7.6,2.76,2,8,3586],[2933.9,47.2,9.9,10.3,1.26,2,8,3614],[2923.5,67.1,19.7,13.4,2.25,2,8,3632],[2982.4,117,46,28.9,.36,2.6,8,3708],[2900.1,190.3,20.6,15.7,2.53,2,8,3738],[2932.8,221.9,15,14.4,2.27,2,8,3778],[2907.7,262.5,22.6,19.4,1.71,2,8,3792],[3288.4,368,12.9,10.2,.57,2,9,4152],[3258.3,440,15.3,10.1,.6,2,9,4166],[344.1,-22.7,15,12,1.41,6,2,416],[311.9,-17.4,15,12,1.41,7,2,416],[345.8,-5.9,15,12,1.46,6,2,432],[348.7,26.4,15,12,1.49,5,2,464],[358.2,44.1,15,12,3.13,7,2,512],[390.1,43.4,15,12,3.12,5,2,544],[421.7,42.6,15,12,3.1,7,2,576],[439.2,73.8,15,12,3.09,6,2,592],[453.8,41,15,12,3.1,5,2,608],[477.2,44.6,15,12,.46,5,2,624],[463.1,73.3,15,12,.46,6,2,624],[492.8,54.6,15,12,.62,5,2,640],[487.3,89.9,15,12,.62,5,2,656],[518.9,73.2,15,12,.62,6,2,672],[539.6,86,15,12,.16,7,2,704],[562.8,79.9,15,12,2.83,6,3,736]],montes:[[.8,1.3,2.2,2.6,2.9,3.2,3.5,4,4.4,5.1,5.7,6.2,6.1,6,6.1,5.2,4.8,5.1,5.1,4.5,4.2,4.5,4.6,4.2,4.2,4.1,3.1,2.9,2.9,2.5,2,1.8,1.5,1.2,1.1,.9,.9,.3,.3,.9,2.2,3.5,4.5,6.4,6.9,7.5,8.1,7.8,7.8,8,8.1,7.6,8.1,8.6,8.7,8.8,8.7,8.4,8.7,9.7,10.5,10.5,9.8,9.1,7.9,7.2,6.4,6,4.8,4,3.3,2.7,2.4,2.6,3.6,4.8,4.2,3.2,3.2,4.2,4.4,3.7,3.4,3.2,3,2.9,2.9,2.4,2.3,2,1.7,1,.8,1.6,1.4,.9],[1,1.7,1.8,1.5,1,1.6,2.3,2.8,3.3,3.5,3.7,4.2,4.6,5.3,5.9,6.6,7.1,7.3,6.9,6.9,6.6,6,5.9,5.8,5.7,5,4.9,5.1,4.9,4.6,4.5,3.9,3.1,3.1,3.1,2.6,2,1.9,1.5,1.2,1,.8,.4,.3,1,2.4,3.6,4.8,6.2,6.7,7.1,6.5,6.7,6.9,7,7.1,7.7,7.6,7.8,7.9,8.2,9.1,9.8,9.9,9.1,8.3,7.6,7.1,6.5,5.8,5,4.5,3.8,2.8,3.4,2.7,2.8,3.5,4.8,5.1,3.7,3.3,3.8,5.1,4.3,3.8,3.6,3.4,3.3,3.4,3.4,2.6,2.6,2.3,2,1.3],[1.4,2,2.6,3,3.4,3.9,4.2,4.6,5.2,5.4,6.2,6.8,7.5,8.1,7.9,7.7,7.5,6.9,6,5.9,5.9,5.5,4.9,4.5,4.9,5.2,4.4,4.6,3.9,3.2,3,3,2.4,2,1.4,1.2,1,1,.3,.3,.3,.9,1.9,1.9,3.5,4.3,5.1,5.4,5.5,5.3,5.2,5.5,6,6.2,6.2,6.3,7.2,8.1,7.8,7.3,6.4,6,5.4,4.5,4.2,3.7,3.1,2.2,2.2,3,2.6,2.7,3.7,4.8,4.7,3.4,3.1,3.9,4.9,4.3,3.6,3.8,3.5,3.3,3.5,3.2,2.4,2.2,2.4,2.3,1.7,1,1.2,1.8,1.7,1.1],[1.5,2.4,2.7,3.1,3.5,4.2,4.4,4.6,5,5.7,6.1,6.2,6.5,7,7.6,8.4,8.8,8.9,8.3,7.7,7,5.9,6.2,5.9,5.4,4.9,4.9,5.1,4.5,4.4,3.5,3.1,3.1,2.7,2.7,2.6,2.5,2.5,2.5,2.5,2.8,3.1,3.1,3.5,3.5,4.6,5,5.2,5.1,5.2,5.3,5.7,6,6.2,7.2,8.2,7.6,6.8,6.6,6.1,5.2,4.8,4.4,3.8,3.3,2.4,1.9,2.3,2.6,3.2,3,3.9,5,5.4,4.2,3.8,3.6,4.9,5.3,4.8,4.5,4.5,4.3,3.9,4.4,3.9,3.1,2.9,2.8,2.6,2.1,1.6,1.2,1.8,2.1,1.9],[1.5,1,1.5,2,2.9,3.2,3.8,4,4.1,4.4,4.5,4.8,5.4,5.4,5,4.9,5.2,5.6,6,6.9,7.2,7.4,6.7,5.8,5.3,4.8,4.1,4.2,4.1,3.7,3.4,2.6,2.5,2.2,1.7,1.3,.9,.9,.3,.5,.4,1.1,2.3,3.1,3.6,3.5,3.6,4,4.1,4.8,5.4,6.5,5.9,5.3,5,6,5.6,5.1,4.7,4.2,3.8,3.8,2.2,1.7,1.1,1.4,3,3,4.5,4.6,5.3,6.1,6.7,6.6,6.6,6.2,6.2,6.3,6.1,5.5,4.9,4.4,4.7,5.1,4.8,4,3.6,3.4,3.1,2.7,2.3,1.7,1.3,1.8,2.1,2],[4.8,4.7,5.5,5.9,5.9,6.3,6.9,7.4,8.2,8.5,8.4,8.8,8.7,8.5,8.7,8.6,8.5,8.7,8.9,9.1,9.4,9.1,9.3,9.3,9.7,9.9,9.9,10.3,10.3,10,10,9.6,8.6,7.9,7.9,6.8,7.1,6.5,5.7,5.7,5.3,4.9,4.3,3.7,3,2.6,2.4,2.4,2.4,3,3.6,4.1,3.8,4.6,4.2,3.4,3.2,3.2,3.1,3,2.7,3.3,3.2,3.6,4.1,4.5,4.5,5.1,5.3,5.6,5.4,5.4,4.9,4.4,4.3,4.4,4.1,3.3,2.9,2.6,2.8,3.4,3.3,2.7,3,2.9,3.2,3.1,2.4,2,2.5,3.1,3.3,3.5,4.2,4.7],[10.1,8.6,8.6,4.8,4.8,4.2,4,3.8,3.3,3.3,4,4.5,5.5,5.8,6.4,7.3,7.5,8,8.3,8.5,8.7,8.8,9,9.7,10.1,10.1,10.2,9.4,9.1,8.7,8.4,7.8,7.2,6.4,6.4,5.5,4.7,4,3.5,3.3,3,2.7,2.2,1.9,2,2.5,3,2.9,3.8,2.7,2.6,2.5,3.1,3.7,4,4.1,4.5,4,4.5,4.3,3.4,3.5,3.5,3.6,4.3,4.6,5,4,3.6,3.6,3.4,3.4,4,4.7,5.6,5.9,5.9,6.7,6.7,7.3,9,9.9,11.2,11.7,12.5,12.5,12.7,13.5,13.4,13.4,12.9,12.9,12.1,11.2,11.2,10.1],[2.3,2.3,4,4.4,5.9,5.9,8,9.6,9.2,10.3,10.3,10.1,9.5,9.4,9.3,9.5,9.5,11.3,11.3,12.1,12.1,11.8,11.8,10.6,9.4,9.2,8.8,7.9,7.2,6.6,6.4,5.4,5.4,4.7,4.2,4.2,3.1,2.8,3.7,4.2,4.6,4.4,3.9,2.8,2.3,2.9,4,5.5,6.2,7.1,7.8,8.3,9.2,10,10.5,10.4,10.6,11,10.9,10.9,10.9,10.8,10.7,10.4,9.9,10.7,11.5,12,12.7,12.9,12.9,12.6,12.1,11.6,11.2,10.3,9.5,8.5,8.2,7.4,7.2,8.1,8.1,7.6,7.6,6.6,6,5.2,4.3,4.2,4,3.7,2.7,2,2.1,2.1],[3.5,3.1,2.3,2.2,2.2,2.2,1.8,2.3,2.5,2.6,2.9,3.4,4,4.3,4.4,4.6,4.7,4.2,4.4,4.8,4,4.4,5,5,4.6,4.1,4,4,3.6,2.6,3.4,4.6,4.7,4.6,5.3,5.7,5.8,5.8,5.7,5.7,4.9,4,3.4,3.2,2.7,2.1,1.2,.9,2,2.6,3,3.3,3.5,3.8,4.5,4.5,5.7,5.8,6.4,6.9,7.2,7.8,8.3,8.8,9.4,9.6,8.7,7.8,7.4,7.1,6.5,6.3,5.5,5.2,4.5,4.9,5.1,4.6,5.2,5.1,4.9,4.7,4.7,4.5,4.1,3.6,3.1,2,1.3,.9,1.6,2,2.2,2.5,2.4,3.1],[4.5,4.6,5.2,4.9,4.5,4.7,4.7,4.3,4.5,4.7,4.7,4.2,4.3,4.5,4.1,3.5,3.9,4.6,4.2,4.7,4.9,5.6,5.2,5.1,5.2,4.9,4.8,4.6,3.9,3.4,2.6,2.4,1.9,1.6,1.2,1.2,1.3,2.5,2.5,1.8,1,1,1.6,2.1,2,1.6,1,.5,.6,1.2,1.5,1.6,1.9,2.3,3.2,2.6,1.6,2,2.6,1.9,2.1,1.9,1.4,1.6,2.5,3.7,4,4.3,4.4,4.5,4.7,4.8,5.3,5.3,4.7,4.7,4.7,4.5,4.3,3.5,3.2,3,2.8,2.8,2.5,1.8,2.7,3.2,2.7,2.3,3.4,3.2,3.3,3.4,3.4,4.1],[5.7,5.6,5.6,5.7,6.2,6.5,6.7,7.2,6.6,6.6,6.5,6.6,6.7,6.7,6.3,5.9,5.1,5.1,4.7,4.5,4.8,5,5.3,6.2,6,6.1,5.6,5.2,4.8,4.9,5.1,4.9,4.5,4.2,3.6,3.3,2.7,1.8,1.5,1.3,1.6,2.3,1.5,1.1,.9,1.4,1.5,1.2,.6,.3,.7,1,1,1,1.7,2.3,1.8,1.6,2.1,1.7,1.7,1.5,1.1,1.3,2.4,2.9,3.4,3.5,3.9,4.1,4.2,4.6,4.5,4,4.2,4.4,4.2,3.9,3.1,2.5,1.3,.9,1.5,2.5,2.6,2.3,1.8,3,4,4.5,4.6,4.8,5.5,5.8,5.5,5.5],[3.1,3,2.7,2.5,2.4,2,2,1.6,1.8,2.1,2.2,1.6,1.8,1.1,1.3,1.5,1.7,2.7,3.3,4,4.7,5.4,6.4,7,7.6,8.3,8.2,7.9,7.9,8.5,8.5,8.4,7.6,6.8,6.4,6.1,5.7,4.9,4.8,4.5,4.3,3.5,2.9,2.6,2.8,2.7,2.6,3.1,3.4,4,4,3.4,3.8,4.4,4.8,5.3,5.7,5.7,6.4,6.6,7.5,7.9,7.9,8.2,8.4,8.8,8.8,8.7,8.7,8.3,8.3,8.2,7.8,7.6,7.3,7.3,7,6.7,6.3,6.2,5.2,4.5,4.1,3.9,4,4,4,4.1,4.1,3.7,3.4,3.5,4,5.2,4.9,4.2],[3.5,3.2,3.3,2.7,2.7,2.8,3.2,3.6,4.4,4.3,3.1,3.9,4.6,4.6,4.9,4.9,5.2,5.3,5.4,6.1,6.4,6.8,7.8,8.1,9.1,10.2,10,10.5,11.2,10.9,10.2,9.9,10.1,9.9,9.5,7.9,7.3,6.8,7,7.2,6.4,5.9,5.4,5.1,5.4,5.7,5.8,6.2,6.4,6.1,5.6,4.2,4,3.5,3.8,4.2,4.7,4.7,5,5.6,5.7,6.1,6.3,6.4,6.5,6.7,6.2,6.5,6.5,6.5,6.3,6.6,6.6,6.2,6.2,5.6,4.9,3.9,4.1,4.2,4.6,5.1,5,5.2,5.3,5.1,5.7,5.5,5.4,5.4,6,5.8,5,4.1,3.4,3.3],[3,3.2,3.7,4.5,4.9,4.5,3.6,3,2.5,2.7,2.4,2.3,2,1.6,1.4,1.9,2.1,2.3,1.8,1.8,1.4,1.5,1.5,3,3.7,3.8,4.7,5.3,6.1,6.9,7.9,8.5,9.4,9.9,9.4,9.1,9.2,9.2,9.5,9.4,9.1,8.2,7.3,6.9,6.6,6.8,6.3,5.7,5,4.9,4.8,4.8,4.8,5,4.6,4.6,3.4,3.4,2.8,2.9,3.4,3.4,2.7,2.7,2.9,3.5,3.9,4.1,4.3,4.2,4.4,4.9,5.1,5.2,5.3,5.5,5.5,5.2,5.6,5.4,5.1,5.3,5.1,5,4.9,4.6,3.7,2.8,3.4,3,2.7,3.3,3.2,2.6,2.6,2.6],[4.5,3.9,2.8,2.3,2,1.8,1.6,1.6,1.1,.9,1.6,1.1,1.9,1.6,1.6,1.1,1.6,2.4,2.8,3.5,4.5,5.6,6.7,7.1,8.3,8.4,8.4,8.3,8.3,8.5,9.2,9,9.1,9,8.5,7.4,7,6.8,6.6,5.5,5.3,4.8,4.2,4,4,3.7,3.4,2.9,2,1.8,1.8,1.8,1.7,1.6,1.4,2.1,2.1,1.2,2,2.4,1.7,1.4,1.6,1.3,1.3,1.6,1.6,2.3,2.2,2.4,2.6,2.8,3.1,3.3,3.3,3.2,3.3,3.6,3.6,3.4,3.4,3.3,3.1,3,2.9,2.5,2.1,2.1,2.3,2.1,2.4,2.3,2.6,2.9,3.1,3.6]]};var Ec=Te.paso*2,Ho=Te.x.length,zs=(Ho-1)*Ec,Ce=zs-100,ug=Te.x,fg=Te.y.map(i=>-i),dg=Te.h,Tc=Te.w,Ac=(i,t,e)=>{let n=i[Math.max(0,t-1)],s=i[t],r=i[Math.min(Ho-1,t+1)],o=i[Math.min(Ho-1,t+2)];return .5*(2*s+(r-n)*e+(2*n-5*s+4*r-o)*e*e+(3*s-n-3*r+o)*e*e*e)},wn=Math.floor(zs)+1,Os=new Float32Array(wn),Bs=new Float32Array(wn),Wo=new Float32Array(wn),Cc=new Float32Array(wn),Jn=new Float32Array(wn),Eu=new Float32Array(wn),Ru=new Float32Array(wn);for(let i=0;i<wn;i++){let t=Math.min(Ho-2,Math.floor(i/Ec)),e=i/Ec-t;Os[i]=Ac(ug,t,e),Bs[i]=Ac(fg,t,e),Wo[i]=Ac(dg,t,e),Cc[i]=Tc[t]+(Tc[t+1]-Tc[t])*e}for(let i=0;i<wn;i++){let t=Math.max(0,i-2),e=Math.min(wn-1,i+2);if(Jn[i]=Math.atan2(Os[e]-Os[t],Bs[e]-Bs[t]),i){for(;Jn[i]-Jn[i-1]>Math.PI;)Jn[i]-=Math.PI*2;for(;Jn[i]-Jn[i-1]<-Math.PI;)Jn[i]+=Math.PI*2}Ru[i]=Math.atan2(Wo[e]-Wo[t],e-t)}for(let i=0;i<wn;i++){let t=Math.max(0,i-4),e=Math.min(wn-1,i+4);Eu[i]=(Jn[e]-Jn[t])/(e-t)}function Ct(i,t=0,e={}){i=Math.min(Math.max(i,0),wn-1.001);let n=i|0,s=i-n,r=o=>o[n]+(o[n+1]-o[n])*s;return e.angle=r(Jn),e.half=r(Cc),e.curve=r(Eu),e.pitch=r(Ru),e.s=i,e.x=r(Os)+Math.cos(e.angle)*t,e.z=r(Bs)-Math.sin(e.angle)*t,e.y=r(Wo),e}var xn=Te.zonas.map(([i,t],e)=>({id:i,start:t,end:Te.zonas[e+1]?.[1]??zs})),ks=i=>{let t=xn.length-1;for(;t&&xn[t].start>i;)t--;return xn[t]},Sr=24,Rc=new Map;for(let i=0;i<wn;i+=3){let t=`${Math.floor(Os[i]/Sr)},${Math.floor(Bs[i]/Sr)}`;(Rc.get(t)??Rc.set(t,[]).get(t)).push(i)}function wr(i,t,e=48){let n=1e9,s=0,r=Math.floor(i/Sr),o=Math.floor(t/Sr),a=Math.ceil(e/Sr);for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++)for(let h of Rc.get(`${r+l},${o+c}`)??[]){let d=(Os[h]-i)**2+(Bs[h]-t)**2;d<n&&(n=d,s=h)}return n=Math.sqrt(n),{distance:n,edge:n-Cc[s],s}}var pg=new Set(["kareaga","arizgoiti","bares","lehendakari","finca"]),br=Te.off,Go=Te.lado;function di(i,t){let e=Ct(i).half,n=Math.abs(t)-e,s=ks(i);if(n<=2.5)return-.04;if(s.id==="tunel")return-.04+Math.min(1,Math.max(0,Math.min(i-s.start,s.end-i)/7))*(n<4?(n-2.5)*8.5:12.7+Math.min(n-4,60)*.3+Math.sin(i*.07+t*.09)*1.2);let r=Math.min(Go[0].length-1.001,i/(Te.paso*5)),o=Math.floor(r),a=r-o,l=0;for(;l<br.length-2&&br[l+1]<t;)l++;let c=m=>Go[m][o]+(Go[m][o+1]-Go[m][o])*a,h=Math.min(1,Math.max(0,(t-br[l])/(br[l+1]-br[l]))),d=c(l)+(c(l+1)-c(l))*h,u=Math.min(1,(n-2.5)/(pg.has(s.id)?90:26));if(d*=u*u*(3-2*u),s.id==="ariz"||s.id==="enlace"&&i<s.start+60){let m=Math.min(Math.abs(i-Ln)/62,1);d-=9*(1-m**6)*Math.min(1,Math.max(0,n-.5)/3)}let f=Te.hitos.repsol[0]+12;return Math.abs(i-f)<75&&n<40&&(d*=Math.max(Math.min(1,Math.max(0,(Math.abs(i-f)-50)/25)),Math.min(1,Math.max(0,(n-27)/13)))),d-.04}var Ln=xn.find(i=>i.id==="ariz").start+105;function ge(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Cu=4,Iu=i=>{Cu=i};function ne(i,t,e,{repeat:n=!0,color:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d",{willReadFrequently:!1});e(o,i,t);let a=new Co(r);return n&&(a.wrapS=a.wrapT=lr),s&&(a.colorSpace=sn),a.anisotropy=Cu,a.minFilter=ri,a}function $i(i,t,e,n,s,r=1,o=2){let a=ge(r);for(let l=0;l<n;l++){i.fillStyle=s[l%s.length];let c=.6+a()*o;i.fillRect(a()*t,a()*e,c,c)}}function Fn(i,t,e,n,s,r){let o=ge(r);for(let a=0;a<n;a++){let l=o()*t,c=o()*e,h=30+o()*110,d=i.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,s),d.addColorStop(1,"#0000"),i.fillStyle=d,i.fillRect(l-h,c-h,h*2,h*2)}}var Xo=(i,t,e,n="#7d7f83")=>{i.fillStyle=n,i.fillRect(0,0,t,e),Fn(i,t,e,16,"#0000001c",3),Fn(i,t,e,10,"#ffffff10",9),$i(i,t,e,16e3,["#ffffff1c","#00000030","#ffffff10","#00000020"],5)},qo=(i,t,e,n)=>{for(let s of n){let r=i.createLinearGradient(s-t*.035,0,s+t*.035,0);r.addColorStop(0,"#0000"),r.addColorStop(.5,"#00000026"),r.addColorStop(1,"#0000"),i.fillStyle=r,i.fillRect(s-t*.035,0,t*.07,e)}},Pu={calle:()=>ne(512,512,(i,t,e)=>{Xo(i,t,e),qo(i,t,e,[.15,.35,.65,.85].map(n=>n*t)),i.fillStyle="#e9e6dc",i.fillRect(t*.03,0,7,e),i.fillRect(t*.97-7,0,7,e),i.fillRect(t/2-4,0,8,e*.5)}),plaza:()=>ne(512,512,(i,t,e)=>{i.fillStyle="#3d4145",i.fillRect(0,0,t,e);let n=ge(4);for(let s=0;s<32;s++)for(let r=0;r<21;r++){let o=84+n()*30;i.fillStyle=`rgb(${o},${o+3},${o+8})`,i.fillRect((r+s%2*.5)*t/20-t/40+1,s*16+1,t/20-2,14)}i.fillStyle="#d9a62c",i.fillRect(t*.02,0,9,e),i.fillRect(t*.98-9,0,9,e)}),baldosa:()=>ne(512,512,(i,t,e)=>{i.fillStyle="#80858b",i.fillRect(0,0,t,e);let n=ge(8);for(let s=0;s<16;s++)for(let r=0;r<9;r++){let o=138+n()*30;i.fillStyle=`rgb(${o},${o+2},${o+6})`,i.fillRect((r+s%2*.5)*64-32+1,s*32+1,62,30)}i.fillStyle="#4d5157",i.fillRect(t*.2,0,12,e),i.fillRect(t*.8-12,0,12,e),$i(i,t,e,5e3,["#ffffff18","#0000001c"],6)}),autopista:()=>ne(1024,512,(i,t,e)=>{Xo(i,t,e,"#86888b"),qo(i,t,e,[.13,.22,.41,.5,.68,.78].map(n=>n*t)),i.fillStyle="#f1efe8",i.fillRect(t*.055,0,9,e),i.fillRect(t*.875,0,9,e);for(let n of[.325,.6])i.fillRect(t*n,0,8,e*.42)}),carretera:()=>ne(512,512,(i,t,e)=>{Xo(i,t,e,"#818386"),qo(i,t,e,[.16,.36,.64,.84].map(n=>n*t)),i.fillStyle="#efece2",i.fillRect(t*.05,0,7,e),i.fillRect(t*.95-7,0,7,e),i.fillRect(t/2-4,0,8,e*.4)}),camino:()=>ne(512,512,(i,t,e)=>{Xo(i,t,e,"#8f8a80"),qo(i,t,e,[.3,.7].map(s=>s*t));let n=ge(12);for(let s=0;s<2600;s++){let r=Math.pow(n(),2.4)*.22,o=(n()<.5?r:1-r)*t;i.fillStyle=["#8a5b32b0","#6d4526a0","#a9783f90","#56683c90"][s%4],i.save(),i.translate(o,n()*e),i.rotate(n()*6),i.fillRect(-5,-1,10,2),i.restore()}}),patio:()=>ne(512,512,(i,t,e)=>{i.fillStyle="#5c5b5c",i.fillRect(0,0,t,e);let n=ge(15);for(let s=0;s<32;s++)for(let r=0;r<17;r++){let o=104+n()*40;i.fillStyle=`rgb(${o},${o-3},${o-5})`,i.fillRect((r+s%2*.5)*32-16+1,s*16+1,30,14)}})},Lu=()=>ne(512,512,(i,t,e)=>{i.fillStyle="#8fa35c",i.fillRect(0,0,t,e),Fn(i,t,e,22,"#6a874c55",2),Fn(i,t,e,18,"#bfb97344",7);let n=ge(3);for(let s=0;s<9e3;s++){i.strokeStyle=["#7d9650","#a0b168","#6c8748","#b9bd7a"][s%4]+"90";let r=n()*t,o=n()*e;i.beginPath(),i.moveTo(r,o),i.lineTo(r+n()*4-2,o-3-n()*6),i.stroke()}}),Pc=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#8d8b86",i.fillRect(0,0,t,e);let n=ge(21);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=160+n()*26;i.fillStyle=`rgb(${o},${o-3},${o-9})`,i.fillRect(r*32+1,s*32+1,30,30)}}),Yo=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#b5b2a9",i.fillRect(0,0,t,e),Fn(i,t,e,12,"#3a3a3030",4),$i(i,t,e,4e3,["#ffffff20","#00000018"],4),i.fillStyle="#00000030",i.fillRect(0,0,3,e)});function mg(i,t,e,n,s){let r=ge(s);for(let o=0;o<e/6;o++)for(let a=-1;a<t/14+1;a++)i.fillStyle=n[Math.floor(r()*n.length)],i.fillRect(a*14+o%2*7+.5,o*6+.5,13,5)}function Ic(i,t,e,n,s,r,o="#f2efe6"){i.fillStyle="#0003",i.fillRect(t-3,e-2,n+8,s+7),i.fillStyle=o,i.fillRect(t-3,e-3,n+6,s+6);let a=i.createLinearGradient(0,e,0,e+s);a.addColorStop(0,"#8fb0c4"),a.addColorStop(.5,"#4d6578"),a.addColorStop(1,"#2c3a47"),i.fillStyle=a,i.fillRect(t,e,n,s);let l=[0,.25,.45,.8,1][Math.floor(r()*5)]*s;i.fillStyle=["#d8cfba","#b9a98b","#8a6a4c"][Math.floor(r()*3)],i.fillRect(t,e,n,l),i.fillStyle="#0002";for(let c=3;c<l;c+=4)i.fillRect(t,e+c,n,1);i.fillStyle=o,i.fillRect(t+n/2-1.5,e,3,s)}var Vs=(i,{mortar:t="#c9b9a6",balcony:e=[],rail:n="#4a4d50",band:s=null,seed:r=1,frame:o}={})=>()=>ne(512,512,(a,l,c)=>{a.fillStyle=t,a.fillRect(0,0,l,c),i.length>1?mg(a,l,c,i,r):(a.fillStyle=i[0],a.fillRect(0,0,l,c),Fn(a,l,c,12,"#00000014",r));let h=ge(r*31);for(let d=0;d<4;d++){s&&(a.fillStyle=s,a.fillRect(0,d*128+118,l,10),a.fillStyle="#0002",a.fillRect(0,d*128,l,3));for(let u=0;u<4;u++){let f=u*128,m=d*128;if(e.includes(u)){a.fillStyle="#0005",a.fillRect(f+10,m+18,108,100),Ic(a,f+26,m+26,76,84,h,o),a.fillStyle="#e4ded0",a.fillRect(f+6,m+112,116,9),a.strokeStyle=n,a.lineWidth=2;for(let p=8;p<118;p+=7)a.beginPath(),a.moveTo(f+p,m+78),a.lineTo(f+p,m+112),a.stroke();if(a.fillStyle=n,a.fillRect(f+6,m+75,116,4),h()<.35){a.fillStyle=["#b6453c","#d98e3f","#4f7d46"][Math.floor(h()*3)];for(let p=0;p<9;p++)a.fillRect(f+12+p*11,m+69+h()*5,8,7)}}else Ic(a,f+36,m+32,56,68,h,o)}}}),Du=[Vs(["#a4573f","#b06349","#98503a","#ad5d45"],{balcony:[0,3],band:"#d9cdb8",seed:2}),Vs(["#bd8a62","#c59469","#b2805a","#c99a72"],{balcony:[1,2],band:"#eadfca",seed:5,rail:"#7c5b3a"}),Vs(["#d2cdc2","#dcd7cc","#c9c3b6"],{balcony:[1],mortar:"#b9b3a6",band:"#aa5b43",seed:8}),Vs(["#c8675e","#d0716a","#c9635b"],{balcony:[],mortar:"#dd9188",band:"#f0e5d6",seed:11}),Vs(["#e3b75e"],{balcony:[],band:"#8d8676",seed:14,frame:"#6f7370"}),Vs(["#8d4a39","#97523f","#834434"],{balcony:[0,1,2,3],band:"#c5b79f",seed:17,rail:"#2f4a5c"})],Uu=()=>ne(512,512,(i,t,e)=>{i.fillStyle="#eee8da",i.fillRect(0,0,t,e),Fn(i,t,e,12,"#6b5a4018",4);let n=ge(6);for(let s=0;s<4;s++)for(let r=0;r<4;r++)Ic(i,r*128+42,s*128+34,44,58,n,"#7a3b2c"),i.fillStyle="#7a3b2c",i.fillRect(r*128+18,s*128+32,20,62),i.fillRect(r*128+90,s*128+32,20,62)}),Nu=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#c3c8c9",i.fillRect(0,0,t,e);for(let n=0;n<t;n+=8)i.fillStyle="#00000018",i.fillRect(n,0,3,e);i.fillStyle="#5b7f95",i.fillRect(0,20,t,34),i.fillStyle="#7d8a90",i.fillRect(30,130,90,126)}),Fu=()=>ne(1024,128,(i,t,e)=>{let n=["TABERNA","KAFETEGIA","OKINDEGIA","PINTXOS","JATETXEA","LIBURUDENDA","SAGARDOTEGIA","LOREDENDA"],s=["#223244","#7c2e33","#3c5b4a","#26282b","#8a5a2b","#2f5570","#5d3b2a","#9c5a6c"],r=ge(3);for(let o=0;o<8;o++){let a=o*128;i.fillStyle="#cbc2b1",i.fillRect(a,0,128,e),i.fillStyle=s[o],i.fillRect(a+4,4,120,26),i.fillStyle="#f4ecd8",i.font="600 15px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n[o],a+64,18,112);let l=i.createLinearGradient(0,30,0,128);l.addColorStop(0,"#f5d79a"),l.addColorStop(.6,"#a98451"),l.addColorStop(1,"#3a342d"),i.fillStyle=l,i.fillRect(a+8,34,72,86),i.fillStyle="#2c3236",i.fillRect(a+84,34,34,94),i.fillStyle="#8fa4ad",i.fillRect(a+88,40,26,70);for(let c=0;c<9;c++)i.fillStyle=["#7d3b2f","#e7d3a5","#40574a"][c%3],i.fillRect(a+12+r()*62,78+r()*26,6,12)}}),Zo=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#9a4c33",i.fillRect(0,0,t,e);let n=ge(9);for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.fillStyle=`hsl(${12+n()*9} ${44+n()*14}% ${36+n()*13}%)`,i.fillRect(r*16+1,s*16,14,14),i.fillStyle="#0004",i.fillRect(r*16,s*16+13,16,3)}),$o=()=>ne(512,512,(i,t,e)=>{i.fillStyle="#8b7355",i.fillRect(0,0,t,e);let n=ge(22),s=0;for(;s<e;){let r=26+n()*26,o=-n()*40;for(;o<t;){let a=34+n()*66;i.fillStyle=`hsl(${30+n()*12} ${26+n()*20}% ${46+n()*22}%)`,i.beginPath(),i.roundRect(o+2,s+2,a-4,r-4,7),i.fill(),o+=a}s+=r}$i(i,t,e,6e3,["#ffffff1c","#0000001c"],2)}),Ou=(i,t,e,n,s)=>Array.from({length:n},()=>{let r=i()*7,o=Math.sqrt(i())*s;return[t/2+Math.cos(r)*o,e/2+Math.sin(r)*o*.86,20+i()*26]}),Bu=()=>ne(256,256,(i,t,e)=>{let n=ge(31);for(let[s,r,o]of Ou(n,t,e,30,92))for(let a=0;a<46;a++){let l=n()*7,c=Math.sqrt(n())*o,h=s+Math.cos(l)*c,d=r+Math.sin(l)*c*.55;i.strokeStyle=`hsl(${88+n()*34} ${26+n()*16}% ${26+n()*20+(o-(d-r))/o*7}%)`,i.lineWidth=1.9;for(let u=0;u<3;u++)i.beginPath(),i.moveTo(h,d),i.lineTo(h+(n()-.5)*24,d+(n()-.35)*18),i.stroke()}},{repeat:!1}),zu=()=>ne(256,256,(i,t,e)=>{let n=ge(41);for(let[s,r,o]of Ou(n,t,e,38,90))for(let a=0;a<44;a++){let l=n()*7,c=Math.sqrt(n())*o*.9,h=Math.sin(l)*c*.8;i.save(),i.translate(s+Math.cos(l)*c,r+h),i.rotate(n()*7),i.fillStyle=`hsl(${74+n()*34} ${34+n()*18}% ${33+n()*17-h/o*9}%)`,i.beginPath(),i.ellipse(0,0,6+n()*5,3.5+n()*2,0,0,7),i.fill(),i.restore()}},{repeat:!1}),ku=()=>ne(128,256,(i,t,e)=>{i.fillStyle="#6b4a37",i.fillRect(0,0,t,e);let n=ge(51);for(let s=0;s<700;s++)i.fillStyle=["#8a6047","#503527","#9c7257","#3f2b20"][s%4],i.fillRect(n()*t,n()*e,2+n()*5,10+n()*26)}),Tr=(i,{bg:t="#1f58a5",ink:e="#fff",w:n=512,h:s=256,font:r='600 62px "Helvetica Neue", Arial, sans-serif',border:o=!0}={})=>ne(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),o&&(a.strokeStyle=e,a.lineWidth=7,a.beginPath(),a.roundRect(12,12,n-24,s-24,20),a.stroke()),a.fillStyle=e,a.font=r,a.textAlign="center",a.textBaseline="middle",i.forEach((l,c)=>a.fillText(l,n/2,s*(c+.5+.18)/(i.length+.36),n-56))},{repeat:!1}),Jo=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#3b2a20",i.fillRect(0,0,t,e);let n=ge(61);for(let s=0;s<260;s++)i.fillStyle=["#4d382b","#2c1f18","#5a4434"][s%3],i.fillRect(n()*t,n()*e,60+n()*120,1+n()*2)}),Vu=()=>ne(2048,1024,(i,t,e)=>{let n=ge(71);i.clearRect(0,0,t,e);for(let s=0;s<17;s++){let r=n()*t,o=e*(.33+n()*.4),a=34+n()*78,l=Array.from({length:22},()=>{let c=(n()-.5)*2;return[r+c*a*2.7,o-(1-c*c)*a*(.1+n()*.75),a*(.22+(1-c*c)*.34+n()*.12)]});for(let[c,h,d]of[["214,224,234",.16,1.04],["255,255,255",0,1]])for(let[u,f,m]of l){let p=m*d;for(let x of[0,t,-t]){if(u+x+p<0||u+x-p>t)continue;let g=i.createRadialGradient(u+x,f+h*a,p*.2,u+x,f+h*a,p);g.addColorStop(0,`rgba(${c},.85)`),g.addColorStop(.6,`rgba(${c},.55)`),g.addColorStop(1,`rgba(${c},0)`),i.fillStyle=g,i.fillRect(u+x-p,f+h*a-p,p*2,p*2)}}}}),Lc=(i="#a9a49b",t="#8d8981")=>ne(512,512,(e,n,s)=>{let r=ge(33);e.fillStyle="#77736c",e.fillRect(0,0,n,s);for(let o=0;o<4;o++)for(let a=-1;a<4;a++)e.fillStyle=i,e.fillRect(a*128+o%2*64+1,o*128+1,126,126),e.fillStyle=t,e.globalAlpha=r()*.28,e.fillRect(a*128+o%2*64+1,o*128+1,126,126),e.globalAlpha=1;$i(e,n,s,15e3,["#ffffff24","#00000020","#ffffff14","#00000014"],34);for(let o=0;o<16;o++){let a=r()*n,l=e.createLinearGradient(0,0,0,200);l.addColorStop(0,"#3d3a3526"),l.addColorStop(1,"#3d3a3500"),e.fillStyle=l,e.fillRect(a,0,6+r()*22,200)}}),Dc=(i=["#b5583b","#bf6142","#a95035","#b95c3e"],t="#c9a58d")=>ne(512,512,(e,n,s)=>{e.fillStyle=t,e.fillRect(0,0,n,s);let r=ge(37);for(let o=0;o<52;o++)for(let a=-1;a<19;a++)e.fillStyle=i[Math.floor(r()*i.length)],e.fillRect(a*28.4+o%2*14+1,o*9.85+1,26.6,8.2);Fn(e,n,s,8,"#00000018",38)}),Ji=i=>ne(256,256,(t,e,n)=>{t.fillStyle=i,t.fillRect(0,0,e,n),Fn(t,e,n,9,"#00000012",43),Fn(t,e,n,7,"#ffffff14",44),$i(t,e,n,5e3,["#ffffff14","#00000010"],45,1.4)}),Gu=()=>ne(256,256,(i,t,e)=>{i.fillStyle="#7c3a22",i.fillRect(0,0,t,e),Fn(i,t,e,20,"#c0602e55",46),Fn(i,t,e,14,"#3f1d1455",47),$i(i,t,e,6e3,["#d9793a30","#2d140e30"],48),i.fillStyle="#2b120c90";for(let n=0;n<4;n++)i.fillRect(n*64,0,2,e),i.fillRect(0,n*64,t,2)}),Hu=()=>ne(256,256,(i,t,e)=>{let n=ge(49);i.fillStyle="#2c4a26",i.fillRect(0,0,t,e);for(let s=0;s<4200;s++)i.fillStyle=`hsl(${92+n()*24} ${34+n()*18}% ${24+n()*26}%)`,i.beginPath(),i.ellipse(n()*t,n()*e,3.6,2.2,n()*6,0,7),i.fill()}),Wu=(i,{w:t=1024,h:e=128,font:n="700 96px Georgia, serif",ink:s="#e0b35a",edge:r=null,spacing:o="0px"}={})=>ne(t,e,a=>{a.clearRect(0,0,t,e),a.font=n,"letterSpacing"in a&&(a.letterSpacing=o),a.textAlign="center",a.textBaseline="middle",r&&(a.lineWidth=8,a.lineJoin="round",a.strokeStyle=r,a.strokeText(i,t/2,e/2+4,t-20)),a.fillStyle=s,a.fillText(i,t/2,e/2+4,t-20)},{repeat:!1}),Ko=()=>ne(128,128,i=>{let t=i.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#000000ff"),t.addColorStop(.45,"#000000a8"),t.addColorStop(.75,"#00000038"),t.addColorStop(1,"#00000000"),i.fillStyle=t,i.fillRect(0,0,128,128)},{repeat:!1}),Xu=[[0,3],[1,2],[1],[],[],[0,1,2,3]],qu=i=>ne(i.width,i.height,(t,e,n)=>{t.drawImage(i,0,0);let s=t.getImageData(0,0,e,n),r=s.data;for(let o=0;o<r.length;o+=4){let a=r[o+2]>r[o]+14&&r[o+2]>r[o+1]+4?1:0;r[o]=255,r[o+1]=a?40:228,r[o+2]=a?130:0}t.putImageData(s,0,0)},{color:!1});var{clamp:Yu,smoothstep:gg}=Ri,fe=(i,t,e)=>new W(i,t,e),Tn=fe(0,1,0),Qu=fe(0,0,1);function xg(i,t){let e=[],n=i.length,s=(r,o,a,l,c)=>.5*(2*o+(a-r)*c+(2*r-5*o+4*a-l)*c*c+(3*o-r-3*a+l)*c*c*c);for(let r=0;r<n-1;r++)for(let o=0;o<t;o++){let a=o/t,[l,c,h,d]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(n-1,r+2)]],u=new Map;for(let[f,m]of[[c.w,1-a],[h.w,a]]){let p=f.reduce((x,g)=>x+g[1],0);for(let[x,g]of f)u.set(x,(u.get(x)??0)+g/p*m)}e.push({...c,c:c.c.map((f,m)=>s(l.c[m],c.c[m],h.c[m],d.c[m],a)),a:s(l.a,c.a,h.a,d.a,a),b:s(l.b,c.b,h.b,d.b,a),gap:c.gap===void 0?void 0:s(l.gap,c.gap,h.gap,d.gap,a),w:[...u].sort((f,m)=>m[1]-f[1]).slice(0,2)})}return e.push(i[n-1]),e}function Gs(i){let t=Object.keys(i),e=Object.fromEntries(t.map((l,c)=>[l,c])),n=new Map,s=l=>n.get(l)??n.set(l,{pos:[],uv:[],si:[],sw:[],col:[],idx:[]}).get(l),r=new kt,o=(l,c,h,d,u,f,m=0,p=0)=>{l.pos.push(c,h,d),l.uv.push(m,p);let x=u[0],g=u[1]??[x[0],0],_=x[1]+g[1];l.si.push(e[x[0]],e[g[0]],0,0),l.sw.push(x[1]/_,g[1]/_,0,0),r.set(f),l.col.push(r.r,r.g,r.b)},a={names:t,bones:i,index:e,parts:n,tube(l,c,h=18,{cap:d=[!0,!0],hide:u=null,power:f=1,tone:m="#ffffff",fine:p=1}={}){p>1&&(c=xg(c,p));let x=s(l),g=x.pos.length/3,_=c.length,y=fe(),M=fe(),O=fe(),U=fe(),z=fe();c.forEach((b,A)=>{U.fromArray(c[Math.max(0,A-1)].c),z.fromArray(c[Math.min(_-1,A+1)].c),y.copy(b.dir??z.sub(U)).normalize(),Math.abs(y.z)>.92?M.set(1,0,0):M.crossVectors(y,Qu).normalize(),M.x<0&&M.negate(),O.crossVectors(M,y).normalize(),(O.z<0||Math.abs(y.z)>.92&&O.y<0)&&O.negate();for(let C=0;C<=h;C++){let E=(b.gap??0)+C/h*(Math.PI*2-2*(b.gap??0)),N=Math.sin(E),S=Math.cos(E),G=b.k?b.k(E):1,Q=Math.sign(N)*Math.abs(N)**f*G,$=Math.sign(S)*Math.abs(S)**f*G;o(x,b.c[0]+M.x*b.a*Q+O.x*b.b*$,b.c[1]+M.y*b.a*Q+O.y*b.b*$,b.c[2]+M.z*b.a*Q+O.z*b.b*$,typeof b.w=="function"?b.w(E):b.w,b.t??m,C/h,A/(_-1))}});let D=h+1,P=(b,A,C)=>{let E=(it,pt)=>pt.fromArray(x.pos,(g+it)*3),N=E(b,fe()),S=E(A,fe()),G=E(C,fe()),Q=S.sub(N).cross(G.sub(N)),$=fe().fromArray(c[Math.floor(b/D)].c).add(fe().fromArray(c[Math.min(_-1,Math.floor(b/D)+1)].c)).multiplyScalar(.5);return Q.dot(N.sub($))>0},w=Math.floor((_-1)/2)*D,v=!P(w,w+1,w+D),T=(b,A,C)=>v?x.idx.push(g+b,g+C,g+A):x.idx.push(g+b,g+A,g+C);for(let b=0;b<_-1;b++)for(let A=0;A<h;A++){if(u&&u((A+.5)/h*Math.PI*2,b,b/(_-1)))continue;let C=b*D+A;T(C,C+1,C+D),T(C+1,C+D+1,C+D)}return d.forEach((b,A)=>{if(!b)return;let C=A?_-1:0,E=c[C],N=x.pos.length/3-g;o(x,...E.c,typeof E.w=="function"?E.w(0):E.w,E.t??m,.5,A);for(let S=0;S<h;S++)A?T(C*D+S,C*D+S+1,N):T(C*D+S+1,C*D+S,N)}),a},add(l,c,h,d="#ffffff"){let u=s(l),f=u.pos.length/3,m=c.attributes,p=typeof h=="function"?h:()=>[[h,1]];for(let x=0;x<m.position.count;x++){let g=m.position.getX(x),_=m.position.getY(x),y=m.position.getZ(x);o(u,g,_,y,p(g,_,y),d,m.uv?.getX(x)??0,m.uv?.getY(x)??0)}if(c.index)for(let x of c.index.array)u.idx.push(f+x);else for(let x=0;x<m.position.count;x++)u.idx.push(f+x);return a},sheet(l,c,h,d,u,f="#ffffff",m=(x,g)=>[x,g],p=null){let x=s(l),g=x.pos.length/3,_=fe(),y=typeof u=="function"?u:()=>[[u,1]];for(let M=0;M<=h;M++)for(let O=0;O<=c;O++)d(O/c,M/h,_),o(x,_.x,_.y,_.z,y(O/c,M/h,_),f,...m(O/c,M/h,_));for(let M=0;M<h;M++)for(let O=0;O<c;O++){if(p?.((O+.5)/c,(M+.5)/h))continue;let U=g+M*(c+1)+O,z=U+1,D=U+c+1,P=D+1;x.idx.push(U,D,z,z,D,P)}return a},geometry(l=[...n.keys()]){let c=[],h=[],d=[],u=[],f=[],m=[];for(let x of l){let g=n.get(x),_=c.length/3;for(let[y,M]of[[c,g.pos],[h,g.uv],[d,g.si],[u,g.sw],[f,g.col]])for(let O of M)y.push(O);for(let y of g.idx)m.push(y+_)}let p=new Ie;return p.setAttribute("position",new ue(c,3)),p.setAttribute("uv",new ue(h,2)),p.setAttribute("color",new ue(f,3)),p.setAttribute("skinIndex",new Es(d,4)),p.setAttribute("skinWeight",new ue(u,4)),p.setIndex(m),p.computeVertexNormals(),_g(p),p},rig(){let l=t.map(d=>{let u=new pr;return u.name=d,u}),c=Object.fromEntries(t.map((d,u)=>[d,l[u]])),h=new Le;for(let d of t){let[u,f]=i[d],m=u?i[u][1]:[0,0,0];c[d].position.set(f[0]-m[0],f[1]-m[1],f[2]-m[2]),(u?c[u]:h).add(c[d])}return h.updateMatrixWorld(!0),{root:h,list:l,map:c,skeleton:new Eo(l),rest:Object.fromEntries(t.map(d=>[d,c[d].position.clone()]))}},build(l){let c=a.rig();for(let h of n.keys()){let d=new Ao(a.geometry([h]),l[h]);d.castShadow=!l[h].transparent,d.receiveShadow=!0,d.frustumCulled=!1,c.root.add(d),d.bind(c.skeleton,new se)}return c}};return a}function _g(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let o=0;o<t.count;o++){let a=`${Math.round(t.getX(o)*5e3)},${Math.round(t.getY(o)*5e3)},${Math.round(t.getZ(o)*5e3)}`;(n.get(a)??n.set(a,[]).get(a)).push(o)}let s=fe(),r=fe();for(let o of n.values())if(o.length>1){let a=i.attributes.color;s.set(0,0,0);for(let l of o)s.add(r.fromBufferAttribute(e,l));if(s.lengthSq()<.2)continue;s.normalize();for(let l of o)r.fromBufferAttribute(e,l).dot(s)>.3&&e.setXYZ(l,s.x,s.y,s.z)}}var Zu=.84;function Ar({h:i=1.75,shoulder:t=.19,hip:e=.1,arm:n=1,hair:s=!1}){let r=Math.sin(Zu),o=Math.cos(Zu),a=.812*i,l=.165*i*n,c=.15*i*n,h={hips:[null,[0,.525*i,0]],spine:["hips",[0,.59*i,0]],chest:["spine",[0,.69*i,0]],neck:["chest",[0,.842*i,-.004]],head:["neck",[0,.882*i,.004]]};for(let[d,u]of[["L",1],["R",-1]])h["clav"+d]=["chest",[u*.03,a+.01,0]],h["arm"+d]=["clav"+d,[u*t,a,-.005]],h["fore"+d]=["arm"+d,[u*(t+r*l),a-o*l,-.005]],h["hand"+d]=["fore"+d,[u*(t+r*(l+c)),a-o*(l+c),-.005]],h["leg"+d]=["hips",[u*e*.9,.505*i,0]],h["shin"+d]=["leg"+d,[u*e*.92,.275*i,.005]],h["foot"+d]=["shin"+d,[u*e*.95,.048*i,-.01]];return s&&(h.hair1=["head",[0,.86*i,-.09]],h.hair2=["hair1",[0,.78*i,-.11]]),h}var Ki=fe(),$u=fe(),Qo=fe(),Fc=fe(),Nc=new Gn,Ju=new Gn;function Ku(i,t,e,n,s,r,o){let a=e.length(),l=n.length();Ki.subVectors(r,s);let c=Yu(Ki.length(),Math.abs(a-l)+.01,(a+l)*.997);Ki.normalize(),$u.copy(o).addScaledVector(Ki,-o.dot(Ki)).normalize();let h=Yu((a*a+c*c-l*l)/(2*a*c),-1,1),d=Math.sqrt(1-h*h);Qo.copy(Ki).multiplyScalar(h).addScaledVector($u,d),Fc.copy(Ki).multiplyScalar(c).addScaledVector(Qo,-a).normalize();let u=e.clone().normalize(),f=n.clone().normalize();Nc.setFromUnitVectors(u,Qo),i.quaternion.copy(Nc),Ju.setFromUnitVectors(f,Fc.applyQuaternion(Nc.invert())),t.quaternion.copy(Ju)}function jo(i,t){let e=i.map,n=i.rest;e.hips.position.copy(n.hips),e.hips.position.x+=t.hips[0],e.hips.position.y+=t.hips[1],e.hips.position.z+=t.hips[2],e.hips.rotation.set(t.tilt?.[0]??0,t.turn??0,t.tilt?.[1]??0),e.spine.rotation.set(t.chest[0]*.45,t.chest[1]*.4,t.chest[2]*.45),e.chest.rotation.set(t.chest[0]*.55,t.chest[1]*.6,t.chest[2]*.55),e.neck.rotation.set(t.head[0]*.35,t.head[1]*.35,t.head[2]*.4),e.head.rotation.set(t.head[0]*.65,t.head[1]*.65,t.head[2]*.6);for(let r of["L","R"]){let o=t[r],a=t["lift"+r]??0;e["clav"+r].rotation.set(0,0,(r==="L"?1:-1)*a),Ku(e["arm"+r],e["fore"+r],n["fore"+r],n["hand"+r],n["arm"+r].clone().add(n["clav"+r]),Fc.fromArray(o.at).clone(),Qo.fromArray(o.pole).clone());let l=o.hand??[0,0,0];e["hand"+r].rotation.set(...l)}e.hips.updateMatrix();let s=new se().copy(e.hips.matrix).invert();for(let r of["L","R"]){let o=t["foot"+r],a=fe(o[0],o[1],o[2]).applyMatrix4(s);Ku(e["leg"+r],e["shin"+r],n["shin"+r],n["foot"+r],n["leg"+r].clone(),a,fe(o[4]??(r==="L"?.18:-.18),0,1));let l=e["foot"+r];l.quaternion.copy(e.hips.quaternion).multiply(e["leg"+r].quaternion).multiply(e["shin"+r].quaternion).invert(),l.rotateX(o[3]??0)}}var vg=(i,t)=>{let e=0;for(;e<t.length-1&&i>t[e+1][1];)e++;let[n,s]=t[e],r=t[e+1];if(!r)return[[n,1]];let o=gg(i,s,r[1]);return[[n,1-o+1e-4],[r[0],o]]};function Er(i,t){let{h:e,shoulder:n,hip:s,waist:r=.14,depth:o=.11,belly:a=0,bust:l=0,armR:c=.05,legR:h=.075,seg:d=20,cloth:u="ropa",skin:f="piel",sleeve:m=1,tones:p,skirt:x=null,hands:g=!0}=t,_=i.bones,y=v=>vg(v/e,[["hips",.54],["spine",.62],["chest",.72],["chest",.84]]);return{torso:(v=0)=>[[.475,s*1,o*.98],[.5,s*1.3,o*1.06],[.535,s*1.34,o*1.08],[.57,s*1.2+r*.12,o*1.03+a*.7],[.61,r,o*.98+a],[.655,r*1.04,o*1+a*.7],[.7,(r+n)*.53,o*1.06+l*.7],[.74,n*.9,o*1.08+l],[.775,n*.93,o*1.03+l*.5],[.8,n*.9,o*.94],[.824,n*.74,o*.78],[.843,n*.45,o*.62]].map(([T,b,A],C)=>({c:[0,T*e,C>3&&C<9?a*.35+l*.3:0],a:b+v,b:A+v,w:y(T*e),t:p.top,dir:Tn})),arms:(v,T,b,A,C=0,E=Math.max(8,d*.6|0))=>{for(let[N,S]of[["L",1],["R",-1]]){let G=fe(..._["arm"+N][1]),Q=fe(..._["fore"+N][1]),$=fe(..._["hand"+N][1]),pt=[[-.2,.5,0],[-.15,.86,0],[-.06,1.08,0],[.08,1.12,0],[.25,1.02,0],[.42,.94,.06],[.5,.92,.5],[.58,.94,.94],[.7,.86,1],[.85,.7,1],[1,.6,1]].filter(J=>J[0]>=b&&J[0]<=A).map(([J,rt,St])=>{let dt=J<.5?G.clone().lerp(Q,J*2):Q.clone().lerp($,(J-.5)*2),Rt=J<-.12?[["chest",.55],["arm"+N,.45]]:J<.06?[["clav"+N,.45],["arm"+N,.55]]:[["arm"+N,1-St+1e-4],["fore"+N,St]];return{c:dt.toArray(),a:c*rt+C,b:c*rt*.96+C,w:Rt,t:T,dir:$.clone().sub(G).normalize()}});i.tube(v,pt,E,{fine:d>20?3:1})}},handsUp:()=>{for(let[v,T]of[["L",1],["R",-1]]){let b=fe(..._["hand"+v][1]),A=fe(..._["arm"+v][1]),C=b.clone().sub(A).normalize(),E=fe(0,0,1),N=fe().crossVectors(C,E).normalize(),S=(it,pt,J=0)=>b.clone().addScaledVector(C,it).addScaledVector(E,pt).addScaledVector(N,J).toArray(),G=e/1.75*(t.handK??1),Q=[["hand"+v,1]],$=(it,pt,J,rt,St=0)=>({c:S(it*G,pt*G,St*G),a:rt*G,b:J*G,w:Q,t:p.skin,dir:C});i.tube(f,[$(-.03,0,.026,.023),$(.01,0,.031,.02),$(.045,.002,.041,.018),$(.085,.002,.042,.017),$(.1,.002,.038,.014)],10),g?([-.031,-.01,.011,.031].forEach((it,pt)=>{let J=[.058,.072,.07,.055][pt],rt=.0098;i.tube(f,[$(.088,it,rt,rt),$(.1+J*.45,it*1.07,rt*.98,rt,-.004*T),$(.1+J*.85,it*1.12,rt*.88,rt*.9,-.011*T),$(.1+J,it*1.13,rt*.5,rt*.5,-.015*T)],7)}),i.tube(f,[$(.012,.03,.013,.014),$(.045,.05,.012,.012),$(.075,.062,.0105,.0105),$(.092,.066,.006,.006)],7)):i.tube(f,[$(.1,0,.034,.014),$(.15,0,.03,.012),$(.175,0,.016,.008)],7)}},legs:(v,T,b,A,C=1,E=0)=>{for(let N of["L","R"]){let S=fe(..._["leg"+N][1]),G=fe(..._["shin"+N][1]),Q=fe(..._["foot"+N][1]),$=[[-.06,1.02,0],[.1,1.1,0],[.28,1,0],[.43,.86,.08],[.5,.8,.5],[.57,.78,.92],[.68,.8,1],[.82,.66,1],[.94,.5,1],[1.02,.48,1]].filter(it=>it[0]>=b&&it[0]<=A).map(([it,pt,J])=>({c:(it<.5?S.clone().lerp(G,it*2):G.clone().lerp(Q,(it-.5)*2)).toArray(),a:h*pt*C+E,b:h*pt*C*1.04+E,w:it<0?[["hips",.7],["leg"+N,.3]]:[["leg"+N,1-J+1e-4],["shin"+N,J]],t:T,dir:Tn}));i.tube(v,$,Math.max(8,d*.7|0),{fine:d>20?3:1})}},shoes:(v,T,b=e/1.75)=>{for(let A of["L","R"]){let C=_["foot"+A][1],E=A==="L"?1:-1,N=[["foot"+A,1]],S=(G,Q,$,it)=>({c:[C[0]+E*G*.12,Q*b,C[2]+G*b],a:$*b,b:it*b,w:N,t:T,dir:Qu});i.tube(v,[S(-.075,.04,.022,.026),S(-.06,.046,.036,.043),S(-.01,.046,.042,.045),S(.05,.038,.046,.037),S(.11,.031,.049,.03),S(.155,.027,.04,.025),S(.18,.025,.02,.015)],Math.max(8,d*.6|0))}},skirtAt:(v,T,b,A,C,E=null)=>{let S=Array.from({length:9},(G,Q)=>{let $=Q/8;return{c:[0,(b+(A-b)*$)*e,0],a:s*1.3+C*$+.008,b:o*1.08+C*.9*$+.008,k:pt=>1+Math.sin(pt*11)*.035*$,w:pt=>[["hips",1-$*.55],[Math.sin(pt)>0?"legL":"legR",$*.55]],t:E&&(Q===7||Q===5)?E:T,dir:Tn}});i.tube(v,S,Math.max(12,d*1.6|0),{cap:[!1,!1]})},neck:(v=f)=>{let T=.842*e,b=t.neck??.055;i.tube(v,[{c:[0,T-.03,-.006],a:b*1.25,b:b*1.15,w:[["chest",.8],["neck",.2]]},{c:[0,T+.01,-.004],a:b,b,w:[["neck",.8],["chest",.2]]},{c:[0,T+.05,.002],a:b*.95,b:b*.98,w:[["neck",.5],["head",.5]]},{c:[0,T+.09,.006],a:b*.95,b,w:[["head",1]]}].map(A=>({...A,t:p.skin,dir:Tn})),Math.max(9,d*.6|0),{cap:[!1,!1]})},W:y}}var Ci=32,ta=5,Pe=Math.sin,ea=Math.PI*2;function yg(i,t){let e=t*ea,n=1.72,s=(m,p=0,x=0)=>[m*.11,.083+p,m*.03,x],r=[Pe(e)*.02,-.02+Pe(e*2)*.008,0],o=Pe(e)*.06,a=[.02,0,Pe(e)*.05],l=[-.06,Pe(e)*.12,-Pe(e)*.06],c={at:[.24,-.3,.08],pole:[.5,0,-1]},h={at:[-.24,-.3,.08],pole:[-.5,0,-1]},d=0,u=s(1),f=s(-1);if(i===0){let m=Math.abs(Pe(e*2));c={at:[.05+m*.17,.2,.34],pole:[1,-.6,-.2],hand:[0,.5,0]},h={at:[-.05-m*.17,.2,.34],pole:[-1,-.6,-.2],hand:[0,-.5,0]},r[1]-=m*.02}if(i===1){let m=Math.max(0,Pe(e*2))*.13,p=Math.abs(Pe(e));r[1]=-.04+m,c={at:[.33+Pe(e)*.07,.58-p*.08,.08],pole:[1,-.2,-.4]},h={at:[-.33+Pe(e)*.07,.58-p*.08,.08],pole:[-1,-.2,-.4]},d=.3,a[0]=-.1,l[0]=-.15,u=s(1,Math.max(0,m-.04),m>.04?.4:0),f=s(-1,Math.max(0,m-.04),m>.04?.4:0)}if(i===2&&(c={at:[.38+Pe(e*3)*.1,.47,.16],pole:[.9,-.7,-.2],hand:[0,0,Pe(e*3-.6)*.35]},d=.15),i===3&&(r=[Pe(e)*.055,-.05+Math.abs(Pe(e))*.03,0],o=Pe(e)*.24,a=[.03,-Pe(e)*.34,Pe(e)*.07],c={at:[.25+Pe(e)*.06,.06+Pe(e*2)*.09,.26],pole:[1,-.6,-.5]},h={at:[-.25+Pe(e)*.06,.06-Pe(e*2)*.09,.26],pole:[-1,-.6,-.5]},u=s(1,Math.max(0,Pe(e))*.05,.2*Math.max(0,Pe(e))),f=s(-1,Math.max(0,-Pe(e))*.05,.2*Math.max(0,-Pe(e)))),i===4){let m=Pe(e*2)*.1;h={at:[-.2,.42+m,.2],pole:[-1,-.5,-.3]},c={at:[.17,-.06,.2],pole:[1,-.2,-.6]},r[1]-=.02+m*.12,a[2]=-.06}return{hips:r,turn:o,tilt:[0,-r[0]*1.2],chest:a,head:l,L:c,R:h,liftL:d,liftR:i===1?d:0,footL:u,footR:f}}function ju({skin:i="#dca684",hair:t="#2e211b",long:e=!1,top:n,vest:s,legs:r,skirt:o,stripe:a,scarf:l,hat:c,sock:h="#f4f1ea",beard:d},u=!1){let m=Gs(Ar({h:1.72,shoulder:.185,hip:.098}));if(u){let _=m.tube,y=m.add;m.tube=(M,O,U,z)=>_.call(m,M,O.filter((D,P)=>!P||P===O.length-1||P%2===1),Math.max(5,Math.round(U*.6)),{...z,fine:1}),m.add=(M,O,...U)=>{O.computeBoundingSphere(),O.boundingSphere.radius>.07&&y.call(m,M,O,...U)}}let p=Er(m,{h:1.72,shoulder:o?.17:.19,hip:.1,waist:o?.125:.145,depth:.108,bust:o?.02:0,armR:.05,legR:.074,seg:8,cloth:"x",skin:"x",hands:!1,tones:{skin:i,top:n}}),x=(_,y)=>y.map(M=>_[M]);m.tube("x",x(p.torso(),[0,2,3,4,6,8,10,11]).map((_,y)=>y<3&&r?{..._,t:r,a:_.a+.012,b:_.b+.012}:_),9),s&&m.tube("x",x(p.torso(.014),[3,4,6,8,9]).map(_=>({..._,t:s})),12,{cap:[!1,!1],hide:_=>{let y=_>Math.PI?_-ea:_;return Math.abs(y)<.5}}),p.arms("x",n,-.2,.58,.008,6),p.arms("x",i,.5,1,0,6),p.handsUp(),p.neck("x"),o?(p.skirtAt("x",o,.54,.3,.12,a),p.legs("x",h,.5,1.02)):p.legs("x",r,-.1,1.02,1.08),p.shoes("x","#26221f");let g=.965*1.72;m.add("x",new Kt(.125,u?7:11,u?5:9).scale(.86,1.06,.95).translate(0,g,.012),"head",i),m.add("x",new Kt(.13,u?7:11,u?4:7,0,ea,0,1.62).scale(.93,1.05,1.02).rotateX(-.42).translate(0,g+.012,0),"head",t);for(let _ of[-1,1])m.add("x",new Kt(.014,5,4).translate(_*.04,g+.008,.122),"head","#20130e");return m.add("x",new Kt(.018,5,4).translate(0,g-.02,.132),"head",i),m.add("x",new Ne(.036,.008,4,7,Math.PI).rotateZ(Math.PI).translate(0,g-.045,.113),"head","#8d3a35"),d&&m.add("x",new Kt(.118,10,5,0,ea,2.02,.8).translate(0,g-.004,.02),"head",t),e&&m.tube("x",[[.05,.112,.07],[-.08,.12,.066],[-.2,.125,.05],[-.27,.07,.03]].map(([_,y,M])=>({c:[0,g+_,-.072],a:y,b:M,w:[["head",_>-.1?1:.5],["chest",_>-.1?0:.5]],t,dir:Tn})),8),l&&(m.add("x",new Ne(.073,.024,5,9).rotateX(Math.PI/2+.2).translate(0,.845*1.72,.004),"chest",l),m.tube("x",[[.83,.09],[.78,.06],[.74,.006]].map(([_,y])=>({c:[0,_*1.72,-.098],a:y,b:.012,w:[["chest",1]],t:l,dir:Tn})),6)),c&&m.tube("x",[[.06,.2],[.07,.2],[.072,.115],[.15,.1],[.158,.05]].map(([_,y])=>({c:[0,g+_,0],a:y,b:y,w:[["head",1]],t:c,dir:Tn})),10),m}function tf(i,t,e,n,s=!0){let r=[{top:"#fbf8f0",vest:"#1d1f24",legs:"#2a2d34",scarf:"#cf2430",beard:!0},{top:"#f8f5ec",vest:"#8d98a6",skirt:"#33507c",stripe:"#c33a42",scarf:"#f7f4ec",hair:"#3a2519",long:!0},{top:"#fbf8f0",vest:"#2f62a8",legs:"#30343d",scarf:"#2b6fc2",hair:"#77573a"},{top:"#f8f3e6",vest:"#24262b",skirt:"#b9333c",stripe:"#26201f",scarf:"#f7f4ec",hair:"#251813",long:!0},{top:"#8d929b",legs:"#33435c",scarf:"#cf2430",hair:"#9a948c"}],o=[{top:"#2c3e50",legs:"#26333f",scarf:null},{top:"#8fb3a2",skirt:"#8fb3a2",sock:"#dca684",hair:"#3a2519",long:!0},{top:"#d8a24a",skirt:"#d8a24a",sock:"#dca684",hair:"#6a4427",hat:"#ecd9ab"},{top:"#8a7f6e",legs:"#6f6657",hair:"#8c8379",beard:!0},{top:"#c0647a",skirt:"#c0647a",sock:"#dca684",hair:"#221713",long:!0}],a=[r,o].map(T=>T.map(b=>ju(b))),l=[r,o].map(T=>T.map(b=>ju(b,!0))),c=a[0][0],h=c.rig(),d=c.names.length,u=new Float32Array(d*3*Ci*ta*4),f=new se;for(let T=0;T<ta;T++)for(let b=0;b<Ci;b++)jo(h,yg(T,b/Ci)),h.root.updateMatrixWorld(!0),h.list.forEach((A,C)=>{f.multiplyMatrices(A.matrixWorld,h.skeleton.boneInverses[C]);let E=f.elements,N=((T*Ci+b)*d*3+C*3)*4;for(let S=0;S<3;S++)u.set([E[S],E[S+4],E[S+8],E[S+12]],N+S*4)});let m=new Ds(u,d*3,Ci*ta,rn,In);m.minFilter=m.magFilter=tn,m.needsUpdate=!0;let p={value:0},x=T=>(T.onBeforeCompile=b=>{b.uniforms.crowdTime=p,b.uniforms.crowdBones={value:m},b.vertexShader=`uniform float crowdTime;uniform sampler2D crowdBones;attribute vec2 move;attribute vec4 skinIndex,skinWeight;mat4 joint(float b,int f){int x=int(b+.5)*3;vec4 p=texelFetch(crowdBones,ivec2(x,f),0),q=texelFetch(crowdBones,ivec2(x+1,f),0),r=texelFetch(crowdBones,ivec2(x+2,f),0);return mat4(p.x,q.x,r.x,0.,p.y,q.y,r.y,0.,p.z,q.z,r.z,0.,p.w,q.w,r.w,1.);}
mat4 crowdPose(){float t=fract(crowdTime*.5+move.y)*${Ci}.;int a=int(t),b=(a+1)%${Ci},k=int(move.x+.5)*${Ci};float u=fract(t);return (joint(skinIndex.x,k+a)*(1.-u)+joint(skinIndex.x,k+b)*u)*skinWeight.x+(joint(skinIndex.y,k+a)*(1.-u)+joint(skinIndex.y,k+b)*u)*skinWeight.y;}
`+b.vertexShader.replace("#include <beginnormal_vertex>","mat4 cp=crowdPose();vec3 objectNormal=normalize(mat3(cp)*normal);").replace("#include <begin_vertex>",`${b.vertexShader.includes("#include <beginnormal_vertex>")&&b.vertexShader.indexOf("#include <beginnormal_vertex>")<b.vertexShader.indexOf("#include <begin_vertex>")&&!b.vertexShader.includes("USE_DISPLACEMENTMAP")?"":"mat4 cq=crowdPose();"}vec3 transformed=(${b.vertexShader.includes("USE_DISPLACEMENTMAP")?"cq":"cp"}*vec4(position,1.)).xyz;`)},T),g=x(new fi({vertexColors:!0,side:Re})),_=x(new dr({depthPacking:_c,side:Re})),y=new Map,M=new Map,O=new De,U=(T,b,A)=>{let C=T*10+b+(A?100:0);if(!y.has(C)){let E=(A?l:a)[T][b].geometry();E.deleteAttribute("uv"),y.set(C,E)}return y.get(C)};for(let T of i){let b=T.wedding?1:0,A=Math.floor(t()*5),C=`${b}-${A}-${Math.floor(T.s/e)}`;(M.get(C)??M.set(C,{set:b,k:A,s:T.s,list:[]}).get(C)).list.push(T)}let z=[],D=26,P=0;for(let{set:T,k:b,s:A,list:C}of M.values()){let E=C.map(S=>(O.position.set(S.x,S.y,S.z),O.rotation.y=S.face+(t()-.5)*.7,O.scale.setScalar(.92+t()*.16),O.updateMatrix(),{x:S.x,z:S.z,matrix:O.matrix.clone(),dance:Math.floor(t()*ta),beat:t()})),N=S=>{let G=U(T,b,S).clone(),Q=new Pn(G,g,C.length);return E.forEach(($,it)=>Q.setMatrixAt(it,$.matrix)),G.setAttribute("move",new Hi(new Float32Array(C.length*2),2)),Q.customDepthMaterial=_,Q.computeBoundingSphere(),Q.boundingSphere.radius+=1,Q.castShadow=!S||s,n(A).add(Q),Q};z.push({spots:E,near:N(!1),far:N(!0),key:""})}let w=(T,b)=>{let A=T.geometry.attributes.move;b.forEach((C,E)=>{T.setMatrixAt(E,C.matrix),A.setXY(E,C.dance,C.beat)}),T.count=b.length,T.visible=b.length>0,T.instanceMatrix.needsUpdate=A.needsUpdate=!0},v=T=>{for(let b of z){if(!b.near.parent.visible&&b.key)continue;let A="",C=[],E=[];for(let N of b.spots){let S=Math.hypot(N.x-T.x,N.z-T.z)<D;(S?C:E).push(N),A+=S?1:0}A!==b.key&&(b.key=A,w(b.near,C),w(b.far,E))}};return{tick(T,b){p.value=T,P++%6===0&&v(b)},sort:v}}var Mg=i=>xn.find(t=>t.id===i),na=Te.hitos,ln={ayuntamiento:[66,-33],social:[240,-35],iglesia:[302,33],basoa:[na.basoa[0],17.2],estrellas:[na.estrellas[0]+4,24.5],hospital:[na.hospital[0],-118],repsol:[na.repsol[0],0]},ef=[[...ln.ayuntamiento,40],[...ln.social,30],[244,-18,24],[...ln.iglesia,30],[...ln.basoa,14],[...ln.estrellas,27],[...ln.hospital,92],[ln.repsol[0],-24,30],[ln.repsol[0],24,30],[ln.repsol[0]+26,-22,20],[Ce+62,0,70]];function nf({put:i,place:t,box:e,mat:n,std:s,chunkAt:r,strip:o,wall:a,rail:l,table:c,planter:h,spans:d,hip:u,gable:f,chunk:m}){let p={slab:s({map:Lc()}),slabDark:s({map:Lc("#6d6b69","#55534f")}),pink:s({map:Ji("#c99a86")}),brick:s({map:Dc()}),maroon:s({map:Ji("#a62b2c"),roughness:.8}),cream:s({map:Ji("#efe3c6")}),beige:s({map:Ji("#c9ab82")}),corten:s({map:Gu(),roughness:.75}),lime:s({map:Ji("#f6f2e8")}),glass:s({color:"#5d86a3",metalness:.82,roughness:.1}),tower:new le({color:"#7fc9d8",metalness:.7,roughness:.08,transparent:!0,opacity:.62}),dark:s({color:"#3a3632",roughness:.6}),black:s({color:"#1c1a19",roughness:.55}),hedge:s({map:Hu()}),pinkFlower:s({color:"#e8638c"}),white:s({color:"#f3f1ea",roughness:.7}),basoaStone:s({color:"#4a403a",roughness:.45}),redBrick:s({map:Dc(["#a8413d","#b14a45","#9d3a37","#ad4641"],"#8f3532")}),awningGreen:s({color:"#157a5b",side:2,roughness:.7}),parasol:s({color:"#f7f3e9",side:2,roughness:.8}),gold:s({color:"#d9a94e",metalness:.85,roughness:.28}),orange:s({color:"#ff7a10",roughness:.45}),navy:s({color:"#14294f",roughness:.4}),redGloss:s({color:"#d8232f",roughness:.4}),hospital:s({map:Ji("#e9e5da")}),blind:s({color:"#8b6a50"}),glow:new an({color:"#fff1cf"}),tunnelLamp:new an({color:"#ffdf9a"}),lining:s({map:Yo(),side:2,color:"#d8cfbd"})};p.glow.color.multiplyScalar(1.8),p.tunnelLamp.color.multiplyScalar(2.6);let x=(v,T,b,A=0,C=new se)=>{let E={g:(N,S,G=0,Q=0,$=0,it=0)=>{it&&N.rotateY(it),N.translate(G,Q,$).applyMatrix4(C),i(v,S,t(N,v,T,A,b))},b:(N,S,G,Q,$,it,pt,J=0,rt=J)=>E.g(e(N,S,G,J,rt),pt,Q,$,it),sub:(N,S,G,Q=0)=>x(v,T,b,A,C.clone().multiply(new se().makeTranslation(N,S,G)).multiply(new se().makeRotationY(Q))),mesh:(N,S,G=0,Q=0,$=0,it=0)=>{it&&N.rotateY(it),N.translate(G,Q,$).applyMatrix4(C);let pt=new ae(t(N,v,T,A,b),S);return r(v).add(pt),pt},text:(N,S,G,Q,$,it,pt={},J=0)=>{let rt=Wu(N,{w:1024,h:Math.round(1024*G/S),...pt});return E.mesh(new Ae(S,G),new le({map:rt,transparent:!0,alphaTest:.2,roughness:.5,emissive:J?"#ffffff":"#000000",emissiveMap:J?rt:null,emissiveIntensity:J}),Q,$,it)},picture:(N,S,G,Q,$,it,pt={})=>E.mesh(new Ae(S,G),new le({map:N,roughness:.7,...pt}),Q,$,it),win:(N,S,G,Q,$,{frame:it=p.white,glass:pt=p.glass,sill:J=null,cols:rt=2,top:St=.36,reveal:dt=null,head:Rt=null}={})=>{dt&&E.b(Q+.5,$+.5,.16,N,S,G,dt),E.b(Q+.14,$+.14,.2,N,S,G+.02,it),E.b(Q,$,.22,N,S,G+.03,pt);for(let ct=1;ct<rt;ct++)E.b(.07,$*(1-St),.26,N-Q/2+Q*ct/rt,S-$*St/2,G+.03,it);St&&E.b(Q,.07,.26,N,S+$/2-$*St,G+.03,it),J&&E.b(Q+.5,.14,.5,N,S-$/2-.14,G+.1,J),Rt&&(E.b(Q+.9,.2,.5,N,S+$/2+.32,G+.12,Rt),E.g(g(Q+1,.5,.4),Rt,N,S+$/2+.42,G+.02))}};return E},g=(v,T,b)=>{let A=new mn;return A.moveTo(-v/2,0),A.lineTo(v/2,0),A.lineTo(0,T),new bn(A,{depth:b,bevelEnabled:!1})},_=(v,T,b,A,{open:C=.66,spring:E=.5,low:N=0}={})=>{let S=new mn;S.moveTo(-v/2,0),S.lineTo(v/2,0),S.lineTo(v/2,T),S.lineTo(-v/2,T);let G=v/A;for(let it=0;it<A;it++){let pt=-v/2+G*(it+.5),J=G*C/2,rt=T*E,St=new Wi;St.moveTo(pt-J,N+.01),St.lineTo(pt-J,rt),St.absarc(pt,rt,J,Math.PI,0,!0),St.lineTo(pt+J,N+.01),St.lineTo(pt-J,N+.01),S.holes.push(St)}let Q=new bn(S,{depth:b,bevelEnabled:!1,curveSegments:10}),$=Q.attributes.uv;for(let it=0;it<$.count;it++)$.setXY(it,$.getX(it)/4,$.getY(it)/4);return Q},y=(v=.75)=>new xr([[.07,0],[.07,.06],[.035,.1],[.085,.28],[.04,.55],[.04,.64],[.07,.7],[.07,.75]].map(([T,b])=>new At(T,b*v/.75)),7),M=(v,T,b,A,C,E,N=.34)=>{v.b(b-T,.14,.34,(T+b)/2,A+.07,C,E),v.b(b-T+.1,.15,.4,(T+b)/2,A+.97,C,E);for(let S=T+N/2;S<b;S+=N)v.g(y(),E,S,A+.14,C);for(let S=0,G=Math.max(1,Math.round((b-T)/5));S<=G;S++)v.b(.4,1.1,.42,T+(b-T)*S/G,A+.5,C,E)},O=(v,T)=>ne(192,128,b=>T(b),{repeat:!1});{let v=x(...ln.ayuntamiento,Math.PI/2),T=6.5,b=13,A={frame:p.white,sill:p.slab};v.b(48,5.6,21,0,-1.2,1,p.slabDark,4),v.b(48,.12,21,0,1.62,1,n.pavement,2),v.b(33,4,7.5,-6,3.6,-2.6,p.black),v.b(14,4,7.5,16,3.6,-2.6,p.slabDark,4);for(let[E,N]of[[-18.5,5],[-13,5],[-7.5,5]])v.win(E,3.4,1.2,N,3,{frame:n.metal,cols:3,top:.25});v.win(0,3.2,1.2,4.4,2.8,{cols:3,top:.2,frame:p.dark});for(let[E,N]of[[7.2,6],[13,4],[19.6,4]])v.win(E,3.6,1.2,N,2,{cols:4,top:.25});for(let E of[-22,-13.6,-5.2,3.2,11.6,22])v.g(new me(.46,.46,4.1,16),p.slab,E,3.65,T-.9);v.b(46.4,4.7,b,0,8,0,p.slab,4),v.b(47.6,.34,b+1.3,0,10.5,0,p.slabDark,4),v.b(46.2,.1,b-.2,0,5.63,0,p.cream),v.b(32.6,1.1,b-.4,-6.9,11.2,-.2,p.pink,3),v.b(32.6,2.9,b-.6,-6.9,13,-.3,p.slab,4),v.b(20.6,.75,b-.4,-12.9,14.8,-.2,p.pink,3),v.b(21.6,.3,b+.8,-12.9,15.3,0,p.slabDark,4);for(let E=0;E<12;E++){let N=-21.6+E*2.58;v.win(N,8.1,T+.02,1.75,2.7,A),v.win(N,13,T-.55,1.75,2.35,A)}v.b(31.4,.16,.5,-7.4,6.55,T+.1,p.slabDark),v.b(31.4,.16,.5,-7.4,11.7,T-.4,p.slabDark),v.b(13.2,8.3,b,2.8,15.9,-.1,p.slab,4),v.b(13.6,.3,b+.5,2.8,20.2,-.1,p.slabDark,4);for(let E=0;E<6;E++)v.win(-3.55+E*2.58,13,T+.42,1.75,2.35,A);for(let E=0;E<3;E++)v.win(4.2+E*2.58,17.7,T+.42,1.8,2.5,A);v.b(8,.16,.45,6.8,16.3,T+.5,p.slabDark),v.g(new Ne(1.25,.06,8,40),p.white,-.5,17.5,T+.5);for(let E=0;E<12;E++){let N=E*Math.PI/6;v.g(new Ue(.07,.3,.07).rotateZ(-N),p.white,-.5+Math.sin(N)*1.25,17.5+Math.cos(N)*1.25,T+.5)}v.g(new Ue(.09,.78,.06).translate(0,.34,0).rotateZ(-1.43),p.white,-.5,17.5,T+.52),v.g(new Ue(.07,1.05,.06).translate(0,.48,0).rotateZ(2.1),p.white,-.5,17.5,T+.54),v.b(9.4,5.6,9,14.6,13.2,-2.5,p.brick,3.4),v.b(9.8,.3,9.4,14.6,16.1,-2.5,p.black),v.g(new me(.05,.08,9,5),n.metal,12.5,20.5,-3);for(let E of[20.5,23])v.g(new Ue(2.6,.05,.05),n.metal,12.5,E,-3,.5);v.b(2.2,3,.2,14.4,8.1,T+.06,p.slabDark),v.b(1.7,2.4,.3,14.4,8.1,T+.1,p.dark),v.g(new me(.62,.2,1.5,6).scale(1,1,.2),p.slabDark,14.4,8.1,T+.3),v.b(9,.35,2,-1.2,5.75,T+.9,p.slabDark);{let E=ne(256,40,N=>{N.fillStyle="#d8232f",N.fillRect(0,0,256,40),N.fillStyle="#1f6b43",N.fillRect(0,13,256,5),N.fillRect(0,24,256,5),N.fillStyle="#fff",N.fillRect(0,18,256,6)},{repeat:!1});v.picture(E,9,1.4,-1.2,6.5,T+1.95),v.b(9,1.35,.05,-1.2,6.5,T+1.9,p.redGloss)}[O(0,E=>{E.fillStyle="#d5212e",E.fillRect(0,0,192,128),E.strokeStyle="#1d8a4b",E.lineWidth=17,E.beginPath(),E.moveTo(0,0),E.lineTo(192,128),E.moveTo(192,0),E.lineTo(0,128),E.stroke(),E.fillStyle="#fff",E.fillRect(0,56,192,16),E.fillRect(88,0,16,128)}),O(0,E=>{E.fillStyle="#c8202c",E.fillRect(0,0,192,128),E.fillStyle="#f6c022",E.fillRect(0,32,192,64)}),O(0,E=>{E.fillStyle="#c8202c",E.fillRect(0,0,192,128),E.fillStyle="#2d4da0",E.fillRect(0,42,192,44),E.fillStyle="#efe7d8",E.fillRect(74,32,44,60)}),O(0,E=>{E.fillStyle="#24479c",E.fillRect(0,0,192,128),E.fillStyle="#ffd43b";for(let N=0;N<12;N++)E.beginPath(),E.arc(96+Math.cos(N*Math.PI/6)*40,64+Math.sin(N*Math.PI/6)*40,6,0,7),E.fill()})].forEach((E,N)=>{let S=-1.6+N*2.3;v.g(new me(.05,.07,7.4,7),n.metal,S,23.9,2),v.g(new Kt(.13,8,6),n.metal,S,27.6,2);let G=new Ae(2.5,1.65,10,1),Q=G.attributes.position;for(let $=0;$<Q.count;$++){let it=Q.getX($)/2.5+.5;Q.setZ($,Math.sin(it*7+N)*.22*it),Q.setY($,Q.getY($)-it*.2)}G.computeVertexNormals(),v.mesh(G,new le({map:E,side:2,roughness:.8}),S+1.3,26.5,2)}),v.b(23,2.1,.6,12.4,.8,12.6,p.slab,4),v.b(22.4,1.15,1.5,12.4,2.5,11.3,p.hedge,1.4),v.b(22.4,.5,.9,12.4,1.85,12.2,p.hedge,1.4);for(let E=0;E<90;E++)v.g(new Kt(.13,5,4),p.pinkFlower,1.6+E*.24,2.1+E%3*.07,12.3+E%4*.1);v.b(22.5,1.5,.5,-12.6,.5,12.6,p.slabDark,4);for(let E of[2,2.4,2.8])v.g(new Ue(22.5,.06,.06),n.metal,-12.6,E,11.4);for(let E=0;E<=10;E++)v.b(.07,1.3,.07,-23.8+E*2.25,2.2,11.4,n.metal);v.text("AYUNTAMIENTO DE BASAURI",11,.9,-13.5,5.02,T-.2,{ink:"#f4efe2",font:"600 62px Georgia, serif"})}{let v=x(...ln.social,Math.PI/2),T=21,b=17.2,A={frame:p.dark,cols:3,top:.5};v.b(24,b+5,30,1,b/2-2.5,T-15,p.maroon,4),v.b(25,.7,31,1,b,T-15,p.cream,4),v.b(25.6,.25,31.6,1,b+.45,T-15,p.cream,4);for(let S of[-10.6,9,12.6]){v.b(1.7,b,.7,S,b/2,T+.2,p.cream,2);for(let G=.9;G<b-1;G+=1.25)v.b(1.8,.07,.74,S,G,T+.2,p.beige)}for(let S of[4.9,10.8])v.b(18,.35,.5,-.8,S,T+.15,p.cream);for(let S of[-4.3,2.7])v.b(1,8.6,.6,S,8.9,T+.25,p.cream);for(let S of[-9.2,7.6])v.b(.8,8.6,.5,S,8.9,T+.2,p.cream);v.b(8.6,.5,1,-.8,13.2,T+.4,p.cream),v.g(g(9.2,1.5,.9),p.cream,-.8,13.4,T),v.g(g(7,.95,.2),p.beige,-.8,13.6,T+.85);for(let S of[-6.8,-.8,5.2])v.win(S,11.8,T+.1,3.4,2,{...A,reveal:S===-.8?p.cream:null}),v.win(S,7,T+.1,3.4,2.2,{...A,reveal:p.cream}),S!==-.8&&(v.b(3,1.3,.2,S,9.3,T+.1,p.cream),v.g(new Kt(.34,8,6).scale(1,1.3,.4),p.corten,S,9.3,T+.25));for(let S of[-6.8,5.2])v.win(S,15,T+.1,3,1.5,{...A,reveal:p.cream,top:0});for(let S of[7,11.6])v.win(10.8,S,T+.1,1.4,2.2,{...A,cols:2,reveal:p.cream,head:p.cream});v.win(10.8,15,T+.1,1.4,1.5,{...A,cols:2,reveal:p.cream,top:0}),v.text("SOCIAL  ANTZOKIA",15.5,1.5,-.8,16.35,T+.5,{ink:"#eebd57",edge:"#4c2410",font:'800 78px "Futura", "Trebuchet MS", sans-serif',spacing:"9px"},.35),v.b(21,.7,4.6,-.9,4.75,T+2.3,p.cream,3),v.b(20.4,.1,4.2,-.9,4.38,T+2.3,p.glow),M(v,-11.2,9.4,5.1,T+4.35,p.cream);for(let S of[-10.6,-5.8,-.9,4,8.8])v.b(.85,4.4,.85,S,2.2,T+3.9,p.cream,2);for(let S of[-7.8,-2.8,2.2,6.6])v.win(S,1.9,T+.1,3.6,3.5,{...A,glass:p.glass,cols:4,top:.2});v.b(23,.25,8,0,.12,T+3.5,n.pavement,2),v.b(3.4,b-.6,3.4,-13.2,b/2-.3,T-1.2,p.tower);for(let S=1.6;S<b-1;S+=1.6)v.b(3.5,.07,3.5,-13.2,S,T-1.2,n.metal);for(let S of[-14.9,-13.2,-11.5])v.b(.08,b-.6,.08,S,b/2-.3,T+.52,n.metal);v.g(new me(7.4,7.4,b+3,30,1,!1,-Math.PI/2,Math.PI).scale(.75,1,.7),p.beige,-20,b/2-1.5,T-5),v.g(new me(7.9,7.9,.7,30,1,!1,-Math.PI/2,Math.PI).scale(.75,1,.7),p.cream,-20,b+.2,T-5),v.b(11,b+3,12,-20,b/2-1.5,T-11,p.beige,4);for(let S of[7,10.8,14.4])v.win(-20,S,T+.05,3,2,{...A,reveal:p.cream});let C=v.sub(13,0,T,Math.PI/2),E=(S,G=6.7,Q=.1)=>C.win(S,G,Q,1.9,2.3,{...A,cols:2,reveal:p.cream,head:p.cream});C.b(20,11,12,21,5.5,-8,p.maroon,4),C.b(14,11,14,37,5.5,-4.6,p.maroon,4),C.b(30.5,.5,.5,15.2,3.6,.1,p.cream),C.b(30.5,.4,.5,15.2,9.8,.1,p.cream),C.b(30.6,.35,.6,15.2,11.3,.1,p.cream),C.b(14.5,.5,14.5,37,11.2,-4.6,p.cream,3);for(let S of[3.6,9.6])C.b(14.4,.4,14.4,37,S,-4.6,p.cream,3);C.b(44,1.1,.5,22,.5,.1,p.cream,3);for(let S of[4.6,10.2,21,26.6,30])C.b(.9,6,.5,S,6.7,.15,p.cream);for(let S of[2.3,7.4,28.4])E(S);for(let S of[30.8,35,39.2,43.4])C.b(.9,11,.5,S,5.5,2.5,p.cream);for(let S of[32.9,37.1,41.3])E(S,6.7,2.45),C.win(S,2.2,2.45,1.5,1.4,{...A,cols:2,reveal:p.cream,top:0});C.b(6.6,.5,.9,15.6,9.5,.3,p.cream),C.g(g(7.2,1.3,.8),p.cream,15.6,9.7,0);for(let S of[12.8,18.4])C.b(.8,6,.6,S,6.6,.2,p.cream);C.win(15.6,6.8,.1,1.7,2.8,{...A,cols:2,reveal:p.cream}),C.g(new me(1.05,1.05,.2,18,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(-Math.PI/2),p.cream,15.6,8.3,.15);let N=ne(128,192,(S,G,Q)=>{S.fillStyle="#c79a3c",S.fillRect(0,0,G,Q),S.fillStyle="#8fc3de",S.fillRect(10,10,G-20,Q-20),S.lineWidth=15;for(let[$,it]of[[92,"#3a6fa6"],[70,"#f0e7cd"],[50,"#3a6fa6"],[30,"#d9a640"]])S.strokeStyle=it,S.beginPath(),S.arc(28,128,$,-1.5,.6),S.stroke()},{repeat:!1});for(let S of[11.4,19.8])C.b(2,3.4,.2,S,6.6,.12,p.cream),C.picture(N,1.7,3,S,6.6,.26);for(let[S,G]of[[3,2],[7,2],[12,2],[18,2],[24,2]])C.win(S,G,.1,1.5,1.3,{...A,cols:2,reveal:p.cream,top:0});C.b(17,2.5,9,21.5,12.6,-6,p.maroon,4);for(let S=0;S<6;S++)C.b(.5,2.4,.4,13.6+S*3.2,12.6,-1.4,p.cream);C.b(18,.5,10.4,21.5,14,-6,p.cream,3),C.g(u(18,10,1.6,.3),n.tiles,21.5,14.2,-6),C.b(9,7,9,33.5,14.4,-7,p.cream,3);for(let S of[31,33.2])for(let G of[14,16])C.win(S,G,-2.45,1.1,1.1,{cols:1,top:0});C.b(12,4.8,9,39,16.4,-5.2,p.corten,4),C.b(8,2,6,38.5,12.6,-6,p.black),C.text("SOCIAL",9.4,2.2,39,17,-.64,{font:'900 210px "Arial Black", Arial, sans-serif',ink:"#e9c9a8",edge:null},.12)}{let v=x(...ln.iglesia,-Math.PI/2),T=38;v.b(T,14,15,0,5,-5,p.lime,4),v.b(T+.6,.5,15.8,0,11.9,-5,p.white),v.g(f(15,T-1,3,.5),n.tiles,0,12.2,-5,Math.PI/2);for(let N of[-T/2,T/2-.1])v.g(g(15,3,.4),p.lime,N,12.1,-5,Math.PI/2);for(let N=0;N<7;N++){let S=-15+N*5;v.win(S,9.6,2.55,1.2,1.5,{reveal:p.white,frame:p.dark,cols:1,top:0}),v.b(.5,6,.5,S+2.5,9,2.6,p.white)}v.g(_(T-4,6,.6,8,{open:.68,spring:.52}),p.lime,1,0,7.6),v.b(T-4,.4,1,1,6.1,7.8,p.white),v.g(e(T-3,.22,6.4,4).rotateX(.24),n.tiles,1,6.9,5.3),v.b(T-4,5.5,.3,1,2.8,2.8,p.beige,4);for(let N=0;N<8;N++){let S=-16+4.25*(N+.5);v.b(1.7,2.8,.15,S,1.5,3,n.wood),v.g(new Ne(1.46,.11,6,14,Math.PI),p.white,S,3.12,8.22),v.b(.6,.3,.8,S+2.12,3.1,7.9,p.white)}v.b(T-2,.3,7,0,.1,5,n.pavement,2);let b=v.sub(-T/2,0,-5,-Math.PI/2),A=new mn;A.moveTo(-9,0),A.lineTo(9,0),A.lineTo(9,10.5),A.quadraticCurveTo(6,10.8,5.4,13),A.quadraticCurveTo(3,13.4,2.4,15.2),A.lineTo(-2.4,15.2),A.quadraticCurveTo(-3,13.4,-5.4,13),A.quadraticCurveTo(-6,10.8,-9,10.5),b.g(new bn(A,{depth:.9,bevelEnabled:!1,curveSegments:8}).translate(0,0,0),p.white,0,0,0);for(let N of[-8.3,-4,4,8.3])b.b(.9,10.4,.5,N,5.2,1,p.white);b.b(18.6,.5,1.5,0,10.5,.6,p.white),b.b(18.6,.35,1.4,0,6.4,.7,p.white),b.g(new Ne(1.2,.22,8,24),p.beige,0,8.5,1),b.g(new hi(1.15,24),p.glass,0,8.5,1);for(let N of[-6.1,0,6.1])b.g(new me(1.35,1.35,.3,20,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(-Math.PI/2),p.dark,N,3.4,.95),b.b(2.7,3.4,.3,N,1.7,.95,n.wood),b.g(new Ne(1.5,.16,6,16,Math.PI),p.white,N,3.4,1.05);for(let N of[-6.1,6.1])b.g(new Ne(.6,.13,6,18),p.white,N,8.5,1),b.g(new hi(.58,18),p.glass,N,8.5,1);b.b(1.7,1,1.2,0,15.7,.5,p.white),b.g(new me(.3,.55,1.9,9),p.white,0,17.1,.5),b.g(new Kt(.28,10,8),p.white,0,18.25,.5);for(let N of[-5.2,5.2])b.g(new ui(.32,1.5,6),p.white,N,13.9,.5),b.g(new Kt(.3,8,6),p.white,N,13.2,.5);let C=v.sub(13.5,0,-5),E=(N,S,G,Q,$,it=8)=>C.g(new me(N,S,G,it,1).rotateY(Math.PI/it),$,0,Q,0);C.b(8,6,8,0,14.5,0,p.lime,4),C.b(8.8,.5,8.8,0,17.7,0,p.beige);for(let[N,S]of[[0,1],[0,-1],[1,0],[-1,0]])M(C.sub(N*4.1,0,S*4.1,N?Math.PI/2:0),-4.1,4.1,17.9,0,p.white,.5);for(let N of[-1,1])for(let S of[-1,1])C.g(new ui(.3,1.2,6),p.white,N*4.1,19.6,S*4.1);E(2.9,2.9,1,18.4,p.lime);for(let N=0;N<8;N++){let S=N*Math.PI/4,G=C.sub(Math.sin(S)*2.45,0,Math.cos(S)*2.45,S);G.g(_(2.2,4.4,.4,1,{open:.58,spring:.6}),p.lime,0,18.8,0),G.b(.45,4.4,.55,1.06,21,.1,p.white)}E(1.7,1.7,4.2,20.9,p.black),C.g(new Kt(.75,12,8,0,7,0,1.9),p.gold,0,21,1.9),E(3.3,3,.5,23.4,p.beige),E(3,3.3,.35,23.8,p.white),C.g(new Kt(2.75,24,12,0,7,0,1.5),p.cream,0,23.9,0);for(let N=0;N<4;N++){let S=N*Math.PI/2+Math.PI/4;C.g(new me(.42,.42,.5,14).rotateX(Math.PI/2),p.white,Math.sin(S)*2.45,24.9,Math.cos(S)*2.45,S),C.g(new hi(.3,12),p.black,Math.sin(S)*2.72,24.9,Math.cos(S)*2.72,S)}E(.95,1.05,1.8,27.2,p.white);for(let N=0;N<4;N++){let S=N*Math.PI/2;C.g(new Ue(.5,1,.1),p.black,Math.sin(S)*.93,27.2,Math.cos(S)*.93,S)}C.g(new Kt(1,14,8,0,7,0,1.6),p.gold,0,28.1,0),C.g(new Kt(.24,8,6),p.dark,0,29.3,0),C.b(.12,2.6,.12,0,30.5,0,p.dark),C.b(1.3,.12,.12,0,30.9,0,p.dark)}let U=(v,T,b,A,C,E,N,S,G=!1)=>{v.b(T,A*3,b,0,C+A*1.5,0,E,3.4),v.b(T+1.6,.35,b+1.6,0,C+A*3+.2,0,p.cream,3),v.g(u(T+1,b+1,2.2,.5),n.tiles,0,C+A*3+.35,0);for(let $=0;$<A;$++){let it=C+$*3;for(let pt of[1,-1])v.b(T+.1,.26,.2,0,it+.1,pt*b/2,N);for(let pt of[1,-1])v.b(.2,.26,b+.1,pt*T/2,it+.1,0,N);for(let pt of[v.sub(0,0,b/2),v.sub(T/2,0,0,Math.PI/2),v.sub(-T/2,0,0,-Math.PI/2)]){let J=pt===null?T:0}}let Q=($,it,pt)=>{for(let J=0;J<A;J++)for(let rt=0;rt<pt;rt++){let St=(rt-(pt-1)/2)*it/pt,dt=C+J*3+1.75;$.b(2,.75,.18,St,dt-1.15,.04,N),$.win(St,dt,.02,1.5,1.5,{frame:p.white,cols:2,top:0,sill:N});let Rt=[0,.5,1.1,.8,0,1.45][(rt*5+J*3)%6];Rt&&$.b(1.5,Rt,.24,St,dt+.75-Rt/2,.06,p.blind)}};Q(v.sub(0,0,b/2),T,S),Q(v.sub(T/2,0,0,Math.PI/2),b,Math.round(b/4)),Q(v.sub(-T/2,0,0,-Math.PI/2),b,Math.round(b/4))},z=(v,T,b,A,C,E,N,S=.9)=>{v.g(new Ue(b,.06,Math.hypot(E,S)).rotateX(Math.atan2(S,E)),N,T,A-S/2,C+E/2),v.b(b,.3,.04,T,A-S-.12,C+E,N);for(let G of[-1,1])v.g(new Ue(.04,.04,E*1.05).rotateX(.1),n.metal,T+G*(b/2-.1),A-S-.05,C+E/2)},D=(v,T,b)=>{v.b(.44,.06,.44,T,.62,b,n.metal),v.b(.44,.5,.05,T,.9,b-.2,n.metal),v.b(.38,.55,.38,T,.32,b,p.dark)},P=(v,T,b)=>{v.b(.75,.05,.75,T,.9,b,p.white),v.g(new me(.04,.2,.86,6),n.metal,T,.45,b),D(v,T-.75,b),D(v,T+.75,b)},w=(v,T,b,A,C,E,N)=>{v.b(.22,1.5,3.4,T,b,A+2,E),v.b(.1,.1,2,T,b+.9,A+1,n.metal);for(let S of[-1,1])v.sub(T,b,A+2,S*Math.PI/2).text(C,3.1,1.1,0,0,.125,{w:1024,h:363,font:'900 150px "Trebuchet MS", Arial, sans-serif',ink:N},.9)};{let v=x(...ln.basoa,-Math.PI/2),T=6.5;U(v,20,13,5,4.2,p.brick,p.cream,5),v.b(20,7,12.9,0,.7,0,p.beige,4),w(v,-5.4,5.2,T,"KAFE BASOA",p.black,"#fffaf0");let b=(A,C,E,N)=>{v.b(C-.3,.8,.5,A,3.6,T+.25,E),v.win(A-C*.12,1.7,T+.05,C*.6,2.5,{frame:E,cols:2,top:0}),v.b(C*.2,2.7,.2,A+C*.34,1.6,T+.05,n.wood),v.text(N,C*.8,.62,A,3.6,T+.53,{font:'600 84px "Trebuchet MS", sans-serif',ink:"#fff6e0"})};b(-7.5,5,s({color:"#c8467e"}),"EST\xC9TICA"),b(7.6,4.8,s({color:"#e07a2c"}),"OKINDEGIA"),v.b(9.6,3.2,.3,0,1.6,T,p.basoaStone),v.b(3,2.9,.2,-3,1.5,T+.1,p.black),v.b(1.1,2.4,.1,-2.4,1.3,T+.24,p.glass),v.win(1.9,1.75,T+.1,4.2,2.6,{frame:p.black,cols:2,top:0}),v.b(4,2.4,.05,1.9,1.75,T+.24,p.glass);for(let A of[-4.6,-1,4.6])v.b(.55,3.3,.5,A,1.65,T+.2,p.basoaStone);v.b(9.8,1.25,1.5,0,3.85,T+.75,p.black),v.text("KAFE BASOA",7.4,1.1,.2,3.9,T+1.53,{font:'900 128px "Copperplate", "Trebuchet MS", fantasy',ink:"#fffaf0",spacing:"6px"},.9);{let A=ne(128,128,C=>{C.clearRect(0,0,128,128),C.fillStyle="#e9e2d2",C.beginPath(),C.arc(64,64,60,0,7),C.fill(),C.strokeStyle=C.fillStyle="#1c1a19",C.lineWidth=7,C.lineCap="round";for(let[E,N,S,G]of[[64,112,64,62],[64,76,42,46],[64,76,88,44],[42,46,30,42],[42,46,46,28],[88,44,82,26],[88,44,102,40],[64,62,62,24]])C.beginPath(),C.moveTo(E,N),C.lineTo(S,G),C.stroke()},{repeat:!1});v.mesh(new hi(.44,20),new le({map:A,transparent:!0}),-4.2,3.9,T+1.53)}z(v,0,9.6,3.3,T+1.3,3,p.black,.5),v.g(new xr([[.28,0],[.36,.2],[.4,.48],[.36,.76],[.28,.96],[0,.96]].map(([A,C])=>new At(A,C)),14),n.wood,-4.2,0,T+2.2);for(let A of[.22,.74])v.g(new Ne(.38,.02,5,18).rotateX(Math.PI/2),n.metal,-4.2,A,T+2.2);for(let A of[1,3.4]){v.b(.7,.07,.7,A,1.12,T+1.3,n.wood);for(let C of[-.3,.3])v.b(.05,1.1,.6,A+C,.55,T+1.3,p.white)}for(let A of[-1.8,1.4,4.4])P(v,A,T+3.1)}{let v=x(...ln.estrellas,-Math.PI/2),T=7;U(v,27,14,6,4.4,p.redBrick,p.cream,6),v.b(27,8,13.9,0,.4,0,p.cream,3),v.b(27.2,.5,14.4,0,4.3,0,p.cream,3);for(let b of[-10,-5.6,-1.2,3.2])v.win(b,1.8,T,3.6,2.8,{frame:p.gold,cols:3,top:.2});v.b(2,3,.2,7,1.6,T+.05,p.dark),v.b(5,3.2,.2,10.8,1.7,T+.05,p.black);for(let b of[-10.2,-5.2,-.2])z(v,b+.4,4.9,3.9,T,2.6,p.awningGreen,.8);z(v,10.8,5.2,3.8,T,2.4,p.awningGreen,.8),v.b(13,.95,.25,-4.6,4.45,T+.2,p.awningGreen),v.text("BAR 5 ESTRELLAS",9.6,.8,-4.6,4.45,T+.36,{font:'800 74px "Trebuchet MS", sans-serif',ink:"#fffdf4"},.7);{let b=ne(320,64,A=>{A.clearRect(0,0,320,64),A.fillStyle="#ffd25e";for(let C=0;C<5;C++){A.beginPath();for(let E=0;E<10;E++){let N=E*Math.PI/5,S=E%2?11:26;A.lineTo(32+C*64+Math.sin(N)*S,33-Math.cos(N)*S)}A.fill()}},{repeat:!1});v.mesh(new Ae(4,.8),new le({map:b,transparent:!0,alphaTest:.3,emissive:"#fff",emissiveMap:b,emissiveIntensity:.8}),-4.6,5.25,T+.3)}v.b(30,.16,9.4,0,.1,T+5,n.pavement,2);for(let b of[-10.5,-5.6,-.7]){v.g(new ui(2.3,.8,8,1,!0),p.parasol,b,3.15,T+5),v.g(new me(2.26,2.26,.2,8,1,!0),p.parasol,b,2.68,T+5),v.g(new me(.045,.045,3.3,6),n.metal,b,1.65,T+5);for(let[A,C]of[[-1.3,3.9],[1.3,3.9],[-1.3,6],[1.3,6]])P(v,b+A,T+C)}for(let b=0;b<10;b++){let A=8.9+b%5*.85,C=T+1.2+Math.floor(b/5)*.6;v.b(.78,.3,.5,A,.75-Math.floor(b/5)*.28,C,n.wood);for(let E=0;E<5;E++)v.g(new Kt(.1,6,5),[p.orange,p.redGloss,n.green][(b+E)%3],A-.28+E*.14,.95-Math.floor(b/5)*.28,C+E%2*.15)}for(let b=-14.5;b<14;b+=1.9)v.b(.07,1,.07,b,.55,T+9.3,n.metal);for(let b of[.55,.8,1.05])v.b(29,.05,.05,-.3,b,T+9.3,n.metal)}{let v=Ln-58,T=Ln+58,b=Ct(Ln).half,A=()=>{let C=new mn;C.moveTo(-17.2,0),C.lineTo(-14.2,0),C.absellipse(0,1.2,14.2,5.9,Math.PI,0,!0),C.lineTo(14.2,0),C.lineTo(17.2,0),C.lineTo(17.2,8.4),C.lineTo(-17.2,8.4);let E=new bn(C,{depth:.9,bevelEnabled:!1,curveSegments:20}),N=E.attributes.uv;for(let S=0;S<N.count;S++)N.setXY(S,N.getX(S)/4,N.getY(S)/4);return E};for(let C of[-1,1])for(let E=v;E<T-1;E+=4){let N=E+2,S=C*(b+2.45),G=x(N,S,Math.PI/2);G.b(4.05,.22,.4,0,.2,0,p.white),G.b(4.05,.17,.5,0,1.2,0,p.white);for(let Q=0;Q<11;Q++)G.g(y(.86),p.white,-1.82+Q*.364,.28,0);G.b(.5,1.3,.55,-2,.65,0,p.white),G.b(.62,.12,.66,-2,1.35,0,p.white)}for(let C of[-1,1])for(let E of[-34,0,34]){let N=x(Ln+E,C*(b+2.2),C>0?Math.PI/2:-Math.PI/2);N.g(A(),n.stone,0,-8.6,-.2),N.b(34.4,.5,1.1,0,-.15,.3,n.stone,3)}for(let C of[-51,-17,17,51])i(Ln+C,n.stone,t(e(5.6,9,(b+3.4)*2,3).rotateY(Math.PI/2),Ln+C,0,-4.9))}{let[v,T]=ln.hospital,b=Math.max(-2,di(v,T)),A=x(v,T,Math.PI/2,b),C=11;A.b(96,26,46,0,-12.9,0,n.concrete,6),A.b(62,C*3.3+1,15,8,C*1.65+5,-8,p.hospital,5),A.b(63,1,16,8,C*3.3+5.8,-8,p.white),A.b(12,5,9,2,C*3.3+8,-8,p.hospital,4),A.b(9,C*3.3+7,18,-26,C*1.65+7,-8,p.pink,4);for(let E=0;E<C;E++){let N=6.4+E*3.3;A.b(60,1.5,.3,8,N,-.45,p.glass);for(let Q=0;Q<=24;Q++)A.b(.3,1.5,.4,-22+Q*2.5,N,-.45,p.hospital);A.sub(39,0,-8,Math.PI/2).b(6,1.4,.3,0,N,.05,p.glass),A.sub(-30.5,0,-8,-Math.PI/2).b(8,1.4,.3,0,N,.05,p.glass)}A.b(84,6.6,20,0,3.2,8,p.hospital,5),A.b(85,.7,21,0,6.6,8,p.white);for(let E=0;E<62;E++)A.b(.5,2.6,.4,-40+E*1.3,4.4,18.1,p.beige);A.b(80,1.6,.2,0,1.4,18.05,p.glass),A.b(36,2.4,.5,4,8.3,18.2,p.white),A.text("HOSPITAL GALDAKAO-USANSOLO",34,2,4,8.3,18.5,{font:'700 56px "Helvetica Neue", Arial, sans-serif',ink:"#1f4f8f"},.25),A.text("H",4.5,6,2,C*3.3+8.2,-3.4,{w:256,h:340,font:"800 300px Arial, sans-serif",ink:"#1f5fae"},.5)}for(let v of[-1,1]){let T=ln.repsol[0]+(v>0?0:24),b=Ct(T).half,A=x(T,v*(b+13),v>0?-Math.PI/2:Math.PI/2);A.b(62,6,24,0,-2.92,0,n.concrete,5),A.b(27,.9,13,0,5.6,1,p.white),A.b(27.1,.55,13.1,0,5.6,1,p.navy),A.b(27.15,.2,13.15,0,5.25,1,p.orange),A.b(25.5,.06,11.5,0,5.13,1,p.glow);for(let S of[-9,0,9]){for(let G of[-2.4,4.4])A.b(.6,5.2,.6,S,2.6,G,p.white);A.b(1.5,.25,8.6,S,.14,1,p.white);for(let G of[-.6,2.6])A.b(.9,1.9,1.1,S,1.2,G,p.navy),A.b(.94,.5,1.14,S,1.5,G,p.orange),A.b(.96,.35,.8,S,1.95,G,p.glass)}A.b(17,4,6.5,2,2,-8.4,p.white),A.b(17.2,.9,6.7,2,3.9,-8.4,p.navy),A.b(17.25,.2,6.75,2,3.4,-8.4,p.orange),A.win(2,1.6,-5.12,13,2.4,{cols:6,top:0,frame:p.navy});let C=ne(256,256,S=>{S.clearRect(0,0,256,256),S.save(),S.beginPath(),S.arc(128,120,92,0,7),S.clip(),S.fillStyle="#ff8a14",S.fillRect(0,0,256,130),S.fillStyle="#fff",S.fillRect(0,120,256,16),S.fillStyle="#e0262e",S.fillRect(0,136,256,90),S.restore(),S.fillStyle="#12306b",S.beginPath(),S.ellipse(128,222,76,14,0,0,7),S.fill()},{repeat:!1}),E=(S,G,Q,$,it=A)=>it.mesh(new Ae(S,S),new le({map:C,transparent:!0,alphaTest:.3,emissive:"#fff",emissiveMap:C,emissiveIntensity:.45}),G,Q,$);for(let[S,G]of[[A,7.62],[A.sub(0,0,1,Math.PI/2),13.62],[A.sub(0,0,1,-Math.PI/2),13.62]])E(2.1,-3.4,5.7,G,S),S.text("REPSOL",7,1.05,2,5.6,G,{font:"900 140px Arial, sans-serif",ink:"#ffffff"},.8);A.b(2.5,7.6,.5,-20,3.8,7,p.white),A.b(2.56,4,.54,-20,2,7,p.navy),E(2.1,-20,6.3,7.28),A.text("REPSOL",2.2,.5,-20,4.7,7.28,{ink:"#14294f",font:"900 190px Arial, sans-serif",h:232},0);let N=[A.sub(-20,0,7,Math.PI/2),A.sub(-20,0,7,-Math.PI/2)];for(let S of N)S.b(.5,7.6,.02,0,3.8,1.27,p.white),S.b(.5,1,.04,0,6,1.28,p.orange)}{let v=Mg("tunel"),T=A=>A.half+1.6,b=A=>{let C=T(A),E=[];for(let N=0;N<=14;N++){let S=N/14*Math.PI;E.push([Math.cos(S)*C,2.1+Math.sin(S)*5.1])}return[[C,-.2],...E,[-C,-.2]]};d(v.start,v.end,m,(A,C)=>{i((A+C)/2,p.lining,o(A,C,5,b,(E,N,S)=>[N/6,Math.acos(Math.max(-1,Math.min(1,E/T(S))))*1.1]));for(let E of[-1,1])i((A+C)/2,p.cream,o(A,C,5,N=>E>0?[[T(N)-.05,1.9],[T(N)-.05,-.1]]:[[-T(N)+.05,-.1],[-T(N)+.05,1.9]],(N,S)=>[S/4,N/4])),i((A+C)/2,p.slab,o(A,C,5,N=>E>0?[[T(N),.14],[N.half+.15,.14],[N.half+.15,-.1]]:[[-N.half-.15,-.1],[-N.half-.15,.14],[-T(N),.14]],(N,S)=>[S/4,N/4])),i((A+C)/2,p.orange,o(A,C,5,N=>E>0?[[T(N)-.08,2.1],[T(N)-.08,1.9]]:[[-T(N)+.08,1.9],[-T(N)+.08,2.1]],(N,S)=>[S/4,N/4]))});for(let A=v.start+5;A<v.end-3;A+=10)for(let C of[-1,1])i(A,p.tunnelLamp,t(e(.34,.1,4.4),A,C*3.1,6.55),!1);for(let[A,C]of[[v.start,1],[v.end,-1]]){let E=Ct(A),N=T(E),S=new mn;S.moveTo(-26,-2),S.lineTo(26,-2),S.lineTo(20,8),S.lineTo(12,11),S.lineTo(-12,11),S.lineTo(-20,8);let G=new Wi;G.moveTo(-N,-1.9);for(let it=0;it<=18;it++){let pt=Math.PI-it/18*Math.PI;G.lineTo(Math.cos(pt)*N,2.1+Math.sin(pt)*5.1)}G.lineTo(N,-1.9),S.holes.push(G);let Q=new bn(S,{depth:1.1,bevelEnabled:!1}),$=Q.attributes.uv;for(let it=0;it<$.count;it++)$.setXY(it,$.getX(it)/4,$.getY(it)/4);i(A,p.slab,t(Q,A,0,0,0)),i(A,n.concrete,t(e(25,.6,1.7,4),A+.5,0,11.2))}{let A=x(v.start-.1,0,Math.PI);A.b(13,1.3,.1,0,9.3,.1,p.white),A.text("T\xDANEL DE URDINBIDE",12,1.1,0,9.3,.2,{font:'700 70px "Helvetica Neue", Arial, sans-serif',ink:"#2c3e50"})}}return{materials:p}}var{lerp:Rr,clamp:ia,smoothstep:y3}=Ri,_n=150,vn=i=>xn.find(t=>t.id===i);function sf(i,{density:t=1}={}){let e=Array.from({length:Math.ceil(zs/_n)},(R,H)=>{let Y=new Le,V=Ct(H*_n+_n/2);return Y.userData={x:V.x,z:V.z},i.add(Y),Y}),n=R=>e[ia(Math.floor(R/_n),0,e.length-1)],s=ge(2027),r=new Map,o=(R,H,Y,V=!0)=>{let Z=n(R),tt=H.uuid+e.indexOf(Z);r.has(tt)||r.set(tt,{c:Z,material:H,shadow:V,list:[]}),Y.index&&(Y=Y.toNonIndexed());for(let mt of Object.keys(Y.attributes))["position","normal","uv",...H.vertexColors?["color"]:[]].includes(mt)||Y.deleteAttribute(mt);r.get(tt).list.push(Y)},a=R=>new le({roughness:.88,metalness:0,...R}),l={grass:new fi({map:Lu(),side:Re}),pavement:a({map:Pc()}),square:a({map:Pc(),color:"#dcd8cf",side:Re}),concrete:a({map:Yo()}),kerb:a({color:"#b9b5ab"}),roofFlat:a({color:"#8a8680"}),tiles:a({map:Zo()}),stone:a({map:$o()}),wood:a({map:Jo()}),white:a({color:"#eee9dd"}),plaster:a({color:"#f1ece0",roughness:.95}),metal:a({color:"#b9bfc3",metalness:.65,roughness:.42}),dark:a({color:"#25292d",roughness:.7}),blue:a({color:"#1f5c8c",roughness:.5}),awning:a({color:"#23262a",side:Re}),red:a({color:"#a4323c"}),cream:a({color:"#ead9bd"}),green:a({color:"#54764f"}),screen:a({color:"#a9c4aa",side:Re}),glass:a({color:"#40586a",metalness:.5,roughness:.18}),lamp:new an({color:"#fff0c8"}),redFence:a({color:"#c4473a"}),flower:a({color:"#c04f86"}),tint:a({vertexColors:!0,side:Re}),water:a({color:"#3f6660",roughness:.3,metalness:.1}),shops:a({map:Fu(),emissive:"#ffcf8a",emissiveIntensity:.05}),farm:a({map:Uu()}),shed:a({map:Nu(),roughness:.6}),facades:Du.map(R=>{let H=R(),Y=qu(H.image);return a({map:H,roughnessMap:Y,metalnessMap:Y,roughness:1,metalness:1})})},c=Object.fromEntries(Object.entries(Pu).map(([R,H])=>[R,a({map:H(),roughness:R==="camino"?.95:.82})])),h={kareaga:"calle",arizgoiti:"plaza",bares:"baldosa",lehendakari:"calle",ariz:"calle",enlace:"carretera",a8:"autopista",salida:"carretera",subida:"carretera",tunel:"carretera",desvio:"carretera",bosque:"camino",finca:"patio"},d=new Set(["kareaga","arizgoiti","bares","lehendakari","ariz"]),u={},f=(R,H,Y,V,Z,tt=0)=>{let mt=[],yt=[],Nt=[],Wt=V(Ct(R),R).length,jt=Math.max(1,Math.ceil((H-R)/Y));for(let Ye=0;Ye<=jt;Ye++){let He=R+(H-R)*Ye/jt,xe=Ct(He),We=V(xe,He);for(let[L,q=0,j=null]of We)Ct(He,L,u),mt.push(u.x,xe.y+q+tt,u.z),yt.push(...Z(L,He,xe,j));if(Ye)for(let L=1;L<Wt;L++){let q=(Ye-1)*Wt+L-1,j=q+1,et=Ye*Wt+L-1,X=et+1;Nt.push(q,j,et,j,X,et)}}let ye=new Ie;return ye.setAttribute("position",new ue(mt,3)),ye.setAttribute("uv",new ue(yt,2)),ye.setIndex(Nt),ye.computeVertexNormals(),ye},m=(R,H,Y,V)=>{for(let Z=R;Z<H-.01;){let tt=Math.min(H,(Math.floor(Z/Y+1e-6)+1)*Y);V(Z,tt),Z=tt}},p=(R,H,Y)=>{let V=new ae(H,Y);return V.receiveShadow=!0,n(R).add(V),V};for(let R of xn)if(m(R.start,R.end,_n,(H,Y)=>p((H+Y)/2,f(H,Y,3,V=>[[V.half,0,0],[0,.03,.5],[-V.half,0,1]],(V,Z,tt,mt)=>[mt,Z/12]),c[h[R.id]])),d.has(R.id)||R.id==="finca")for(let H of[-1,1])m(R.start,R.end,_n,(Y,V)=>{let Z=R.id==="finca"?1.2:R.id==="ariz"?2.6:5,tt=yt=>[[H*yt.half,0],[H*(yt.half+.02),.15],[H*(yt.half+Z),.17]],mt=H>0?yt=>tt(yt).reverse():tt;p((Y+V)/2,f(Y,V,3,mt,(yt,Nt)=>[yt/2,Nt/2]),l.pavement)});let x=[0,1.5,4,9,18,34,60,100,165];for(let R of[-1,1])m(0,zs,_n,(H,Y)=>{let V=new Map,Z=(mt,yt)=>{let Nt=V.get(yt);if(!Nt){let Wt=mt.half;Nt=[];for(let jt of x){let ye=mt.half+jt;if(Ct(yt,R*ye,u),jt>4&&wr(u.x,u.z,Math.min(ye+6,170)).distance<ye*.93){Nt.push([R*Wt,Nt.at(-1)[1]]);continue}Wt=ye,Nt.push([R*ye,di(yt,R*ye)-(jt===0?.03:0)])}R>0&&Nt.reverse(),V.set(yt,Nt)}return Nt},tt=Y<=vn("ariz").start+30||H>=vn("finca").start&&!1;p((H+Y)/2,f(H,Y,7.5,Z,(mt,yt)=>tt?[mt/3,yt/3]:[mt/11,yt/11]),tt?l.square:l.grass)});let g=new De,_=(R,H,Y,V=0,Z=0,tt=0)=>(Ct(H,Y,u),g.position.set(u.x,u.y+V,u.z),g.rotation.set(0,0,0),g.rotation.order="YXZ",g.rotation.y=u.angle+Z,g.rotation.x=tt,g.updateMatrix(),R.applyMatrix4(g.matrix)),y=(R,H,Y,V=0,Z=V)=>{let tt=new Ue(R,H,Y).toNonIndexed();if(V){let mt=tt.attributes;for(let yt=0;yt<mt.position.count;yt++){let Nt=Math.abs(mt.normal.getX(yt)),Wt=Math.abs(mt.normal.getY(yt));mt.uv.setXY(yt,(Nt>.5?mt.position.getZ(yt)+Y/2:mt.position.getX(yt)+R/2)/V,(Wt>.5?mt.position.getZ(yt):mt.position.getY(yt)+H/2)/Z)}}return tt},M=(R,H)=>{let Y=new kt(H),V=R.attributes.position.count,Z=new Float32Array(V*3);for(let tt=0;tt<V;tt++)Y.toArray(Z,tt*3);return R.setAttribute("color",new ke(Z,3)),R},O=(R,H,Y,V=.6)=>{let Z=R/2+V,tt=H/2+V,mt=Math.max(0,R>H?Z-tt:0),yt=Math.max(0,H>R?tt-Z:0),Nt=[[-Z,0,tt],[Z,0,tt],[Z,0,-tt],[-Z,0,-tt],[-mt,Y,yt],[mt,Y,yt],[mt,Y,-yt],[-mt,Y,-yt]],Wt=[],jt=[],ye=(...He)=>{for(let We of[[0,1,2],[0,2,3]])for(let L of We){let q=Nt[He[L]];Wt.push(...q)}let xe=Math.hypot(Nt[He[1]][0]-Nt[He[0]][0],Nt[He[1]][2]-Nt[He[0]][2])/4;jt.push(0,0,xe,0,xe*.75,1.3,0,0,xe*.75,1.3,xe*.25,1.3)};ye(0,1,5,4),ye(1,2,6,5),ye(2,3,7,6),ye(3,0,4,7);let Ye=new Ie;return Ye.setAttribute("position",new ue(Wt,3)),Ye.setAttribute("uv",new ue(jt,2)),Ye.computeVertexNormals(),Ye},U=(R,H,Y,V=.8,Z=.25)=>{let tt=new mn,mt=R/2+V;tt.moveTo(-mt,-V*Y/(R/2)),tt.lineTo(0,Y),tt.lineTo(mt,-V*Y/(R/2)),tt.lineTo(mt,-V*Y/(R/2)+Z),tt.lineTo(0,Y+Z),tt.lineTo(-mt,-V*Y/(R/2)+Z);let yt=new bn(tt,{depth:H+V*2,bevelEnabled:!1});yt.translate(0,0,-H/2-V);let Nt=yt.attributes.uv,Wt=yt.attributes.position;for(let jt=0;jt<Nt.count;jt++)Nt.setXY(jt,Wt.getZ(jt)/4,Wt.getX(jt)/4);return yt},z=ef.map(([R,H,Y])=>({...Ct(R,H,{}),d:Y})),D=(R,H,Y,V,Z)=>{let tt=R.attributes;for(let mt=0;mt<tt.position.count;mt++){let yt=Math.abs(tt.normal.getX(mt))>.5;tt.uv.setXY(mt,(yt?tt.position.getZ(mt)+V/2:tt.position.getX(mt)+H/2)/(yt?V:H)*Math.max(1,Math.round((yt?V:H)/3.5))/4+Z,(tt.position.getY(mt)+Y/2)/12)}return R},P=(R,H,Y,V,Z)=>{let tt=R.attributes;for(let mt=0;mt<tt.position.count;mt++){let yt=Math.abs(tt.normal.getX(mt))>.5,Nt=yt?V:H,Wt=(yt?-Math.sign(tt.normal.getX(mt))*tt.position.getZ(mt):(Math.sign(tt.normal.getZ(mt))||1)*tt.position.getX(mt))+Nt/2;tt.uv.setXY(mt,Wt/Nt*Math.max(1,Math.round(Nt/5))/8+Z,tt.position.getY(mt)/Y+.5)}return R},w=(R,H,Y,V)=>{let Z=R.x-H,tt=R.z-Y,mt=Z*Math.cos(V)-tt*Math.sin(V),yt=Z*Math.sin(V)+tt*Math.cos(V);return Math.abs(mt)>Math.abs(yt)?{x:Math.sign(mt),z:0,flip:!1}:{x:0,z:Math.sign(yt),flip:!1}};Te.casas.forEach(([R,H,Y,V,Z,tt,mt,yt],Nt)=>{let Wt=R,jt=-H;if(z.some(X=>Math.hypot(X.x-Wt,X.z-jt)<X.d))return;let ye=xn[mt].id,Ye=mt<=4,He=wr(Wt,jt,120),xe=Ct(He.s),We=Math.cos(xe.angle)*(Wt-xe.x)-Math.sin(xe.angle)*(jt-xe.z),L=xe.y+Math.min(0,di(He.s,We))-.3,q=xe.y+Math.max(di(He.s,We),0),j=X=>(g.position.set(Wt,0,jt),g.rotation.set(0,Z,0),g.updateMatrix(),X.applyMatrix4(g.matrix)),et=He.edge>70;if(Ye&&tt>2.5){let X=Math.round(tt)*3,Mt=4,Pt=l.facades[ye==="lehendakari"&&Nt%5===1?3:ye==="lehendakari"&&Nt%7===2?4:[0,1,2,5][Nt%4]];if(o(yt,l.shops,j(P(y(Y,Mt+1,V),Y,Mt+1,V,Nt%8/8).translate(0,L+Mt/2+.2,0))),o(yt,Pt,j(D(y(Y+.5,X,V+.5),Y,X,V,0).translate(0,L+Mt+X/2+.6,0))),o(yt,l.roofFlat,j(y(Y+1.2,.5,V+1.2).translate(0,L+Mt+X+.8,0))),o(yt,l.cream,j(y(Y+.9,.3,V+.9).translate(0,L+Mt+.7,0))),He.edge<34){let Xt=l.facades.indexOf(Pt),qt=Xu[Xt],Yt=w(xe,Wt,jt,Z),ce=Yt.z?Y:V,Gt=Math.max(1,Math.round(ce/3.5)),pe=(Yt.z?V:Y)/2+.25;for(let Se=0;Se<Math.round(tt);Se++){let we=L+Mt+.6+Se*3;for(let Xe=0;Xe<Gt;Xe++){let _e=((Yt.flip?Gt-1-Xe:Xe)+.5)*ce/Gt-ce/2,Ht=(je,Me)=>{Yt.z||je.rotateY(Math.PI/2),je.translate(Yt.z?_e:Yt.x*(pe+.45),0,Yt.z?Yt.z*(pe+.45):_e),o(yt,Me,j(je))};if(qt.includes(Xe%4)){Ht(y(3,.16,1.1).translate(0,we+.14,0),l.cream),Ht(y(3,.07,.07).translate(0,we+1.1,(Yt.z||Yt.x)*.5),l.dark);for(let je=-6;je<=6;je++)Ht(y(.035,.9,.035).translate(je*.24,we+.65,(Yt.z||Yt.x)*.5),l.dark)}else Ht(y(1.9,.12,.4).translate(0,we+.52,-(Yt.z||Yt.x)*.3),l.cream)}}}et||o(yt,l.concrete,j(y(Math.min(5,Y*.4),2.6,Math.min(5,V*.4),4).translate(Y*.15,L+Mt+X+2,0)))}else tt>2.5||Y*V>520?(o(yt,l.shed,j(D(y(Y,7.5+2,V),Y,7.5,V,0).translate(0,q+7.5/2-1,0))),o(yt,l.roofFlat,j(y(Y+.8,.4,V+.8).translate(0,q+7.5,0)))):(o(yt,l.farm,j(D(y(Y,9,V),Y,9,V,0).translate(0,q+6/2-1.5,0))),o(yt,l.tiles,j(O(Y,V,Math.min(Y,V)*.24).translate(0,q+6,0))))});let v=(R,H,Y,V,Z=.75,tt=4)=>m(R,H,_n,(mt,yt)=>{let Nt=Math.sign(Y(Ct(mt)));o((mt+yt)/2,V,f(mt,yt,4,Wt=>Nt>0?[[Y(Wt)+.06,Z+.15],[Y(Wt),Z+.15],[Y(Wt),Z-.15]]:[[Y(Wt),Z-.15],[Y(Wt),Z+.15],[Y(Wt)-.06,Z+.15]],(Wt,jt)=>[Wt,jt]));for(let Wt=mt;Wt<yt;Wt+=tt)o(Wt,V,_(y(.1,Z+.3,.1),Wt,Y(Ct(Wt))+Nt*.1,Z/2-.1))}),T=(R,H,Y,V,Z,tt=.35,mt=3)=>m(R,H,_n,(yt,Nt)=>o((yt+Nt)/2,V,f(yt,Nt,4,Wt=>{let jt=Y(Wt);return[[jt+tt,-.4],[jt+tt*.7,Z],[jt-tt*.7,Z],[jt-tt,-.4]]},(Wt,jt)=>[jt/mt,Math.abs(Wt%1)*Z/mt]))),b=(R,H,Y=l.dark,V=7)=>{let Z=Math.sign(H);o(R,Y,_(new me(.06,.11,V,7),R,H,V/2)),o(R,Y,_(y(1.9,.1,.12),R,H-Z*.85,V)),o(R,l.lamp,_(y(.7,.07,.24),R,H-Z*1.6,V-.09))},A=(R,H)=>{o(R,l.blue,_(y(.8,.7,.8),R,H,.35)),o(R,l.blue,_(new me(.07,.15,4.6,8),R,H,2.9)),o(R,l.blue,_(y(1.5,.07,.07),R,H,4.9));for(let Y of[-.72,.72])o(R,l.lamp,_(new me(.24,.14,.5,6),R,H+Y,5.25)),o(R,l.blue,_(new ui(.32,.3,6),R,H+Y,5.65))},C=(R,H,Y,V,Z,tt,mt,{posts:yt=!0,turn:Nt=Math.PI}={})=>{let Wt=Tr(tt,{w:512,h:Math.round(512*Z/V),...mt}),jt=new ae(new Ae(V,Z),new le({map:Wt,roughness:.6}));if(Ct(R,H,u),jt.position.set(u.x,u.y+Y,u.z),jt.rotation.y=u.angle+Nt,n(R).add(jt),o(R,l.metal,_(y(V+.1,Z+.1,.08),R+.08,H,Y)),yt)for(let ye of[-V*.36,V*.36])o(R,l.metal,_(y(.12,Y+Z/2,.12),R+.14,H+ye,(Y+Z/2)/2))},E=(R,H,Y)=>{let V=Ct(R),Z=V.half+1.2;for(let tt of[-1,1])o(R,l.metal,_(y(.35,7.4,.35),R,tt*Z,3.7));o(R,l.metal,_(y(Z*2,.45,.35),R,0,7.2)),C(R-.25,0,6.9,8.4,2.9,H,Y,{posts:!1})},N=(R,H,Y)=>{o(R,l.metal,_(new me(.42,.42,.05,10),R,H,.9)),o(R,l.metal,_(new me(.04,.04,.75,5),R,H,.52));for(let[V,Z]of[[.75,0],[-.75,0],[0,.7]])o(R,l.dark,_(y(.42,.06,.42),R+V,H+Z,.62)),o(R,l.dark,_(y(.42,.5,.05),R+V+Math.sign(V)*.2,H+Z,.88)),o(R,l.dark,_(y(.34,.46,.34),R+V,H+Z,.38))},S=(R,H,Y=!1)=>{o(R,l.dark,_(new me(.62,.5,.7,12),R,H,.5));for(let V=0;V<9;V++)o(R,l.green,_(new ui(.1,1.15,4).translate(0,.55,0).rotateX(.75).rotateY(V*.7),R,H,.8));if(Y)for(let V=0;V<8;V++)o(R,l.flower,_(new Kt(.13,6,5),R+Math.sin(V*2.4)*.36,H+Math.cos(V*2.4)*.36,.95+V%3*.1))},G=R=>{let H=Ct(R),Y=H.half+5,V=["#a4323c","#f3ead6","#3f6d4b","#e2a94d","#2f5578"];for(let Z=0;Z<=22;Z++){let tt=Z/22*2-1,mt=7.4-(1-tt*tt)*1.5;if(Z<22){let Nt=(Z+1)/22*2-1,Wt=7.4-(1-Nt*Nt)*1.5,jt=Math.hypot((Nt-tt)*Y,Wt-mt);o(R,l.dark,_(y(jt,.025,.025).rotateZ(Math.atan2(Wt-mt,(Nt-tt)*Y)),R,(tt+Nt)/2*Y,(mt+Wt)/2))}let yt=new Ie;yt.setAttribute("position",new ue([-.3,0,0,.3,0,0,0,-.62,0],3)),yt.setAttribute("uv",new ue([0,0,1,0,0,1],2)),yt.computeVertexNormals(),o(R,l.tint,M(_(yt,R,tt*Y,mt),V[Z%5]),!1)}},Q=[];nf({put:o,place:_,box:y,mat:l,std:a,chunkAt:n,strip:f,wall:T,rail:v,table:N,planter:S,spans:m,hip:O,gable:U,chunk:_n});for(let R=92;R<400;R+=26){let H=Ct(R).half+1.3;b(R,H),b(R+13,-H)}let $=vn("bares");for(let R=$.start+6;R<$.end-8;R+=3.4){let H=Ct(R),Y=Math.floor((R-$.start)/34)%2?1:-1;Math.abs(H.curve)>.02||(N(R,Y*(H.half+1.9),0),s()<.7&&N(R+.4,Y*(H.half+4),0))}for(let R=$.start+10;R<$.end-10;R+=17){let H=Ct(R);if(Math.abs(H.curve)>.02)continue;let Y=Math.floor((R-$.start)/34)%2?1:-1,V=y(4.2,.09,12).rotateZ(Y*-.16);o(R,l.awning,_(V,R,Y*(H.half+3),3));for(let Z of[-5.5,5.5])o(R,l.metal,_(y(.07,3,.07),R+Z,Y*(H.half+1.1),1.5));S(R,-Y*(H.half+1)),S(R+7,-Y*(H.half+1),!0)}for(let R=$.start+4;R<$.end;R+=15)G(R);for(let R of["lehendakari"])for(let H=vn(R).start+8;H<vn(R).end;H+=24){let Y=Ct(H).half+.9;b(H,Y),b(H+12,-Y)}let it=vn("ariz");for(let R of[-1,1])for(let H=Ln-58;H<=Ln+58;H+=23.2)A(H,R*(Ct(H).half+2.45));{Ct(Ln,0,u);let R=new ae(new Ae(330,74).rotateX(-Math.PI/2),l.water);R.position.set(u.x,u.y-7.2,u.z),R.rotation.y=u.angle,n(Ln).add(R)}let pt=vn("a8");T(pt.start-30,pt.end,R=>R.half+.6,l.concrete,.95,.32),m(pt.start+20,pt.end-20,_n,(R,H)=>p((R+H)/2,f(R,H,5,Y=>[[Y.half+12.5,.02],[Y.half+1,.02]],(Y,V,Z)=>[(Y-Z.half-1)/11.5*.9+.04,V/12]),c.autopista)),v(pt.start,pt.end,R=>R.half+13,l.metal),v(pt.start,pt.start+130,R=>-R.half-.5,l.metal),T(pt.start+130,pt.start+430,R=>-R.half-1,l.screen,4.2,.16),v(pt.start+430,pt.end,R=>-R.half-.5,l.metal);for(let R=pt.start+20;R<pt.end;R+=48)b(R,Ct(R).half+.6,l.metal,9);E(pt.start+90,["A-8  \u2191","Donostia \xB7 San Sebasti\xE1n"]),E(pt.start+500,["Hospital  \u2192","Galdakao \xB7 Usansolo"]),E(pt.end-330,["AP-8  \u2191   Durango","\u2196  Gernika \xB7 BI-635"]);{let R=pt.start+290,H=ne(1024,160,(Z,tt,mt)=>{Z.clearRect(0,0,tt,mt),Z.font='italic 900 104px "Arial Black", Arial, sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.lineJoin="round",Z.lineWidth=20,Z.strokeStyle="#17222d",Z.strokeText("\xA1VIVAN LOS NOVIOS!",tt/2,mt/2,tt-40),Z.fillStyle="#f2b640",Z.fillText("\xA1VIVAN LOS NOVIOS!",tt/2,mt/2,tt-40)},{repeat:!1}),Y=Ct(R),V=new ae(new Ae(20,3.1),new le({map:H,transparent:!0,side:Re}));Ct(R,-Y.half-.8,u),V.position.set(u.x,u.y+2.2,u.z),V.rotation.y=u.angle+Math.PI/2,n(R).add(V)}let J=vn("subida"),rt=vn("tunel"),St=vn("desvio"),dt=vn("bosque"),Rt=vn("salida"),ct=Te.hitos.repsol[0]+12,Et=(R,H)=>{for(let Y of[-1,1])v(R,H,V=>Y*(V.half+.5),l.metal)};Et(vn("enlace").start+70,pt.start),Et(Rt.start+20,ct-50),Et(ct+50,rt.start-1),Et(rt.end+1,St.end-30);for(let R of[Rt.start+30,Rt.start+48,Rt.start+66,Rt.start+84]){let H=-Ct(R).half-1.4;o(R,l.metal,_(y(.1,2,.1),R,H,1));let Y=Tr(["\u2039\u2039\u2039"],{bg:"#20262c",ink:"#ffffff",w:256,h:200,font:"900 190px Arial, sans-serif",border:!1}),V=new ae(new Ae(2,1.5),a({map:Y}));Ct(R,H,u),V.position.set(u.x,u.y+1.9,u.z),V.rotation.y=u.angle+Math.PI,n(R).add(V)}v(ct+60,rt.start-60,R=>-R.half-2.4,l.redFence,1.3,2);for(let R=J.start+20;R<rt.start-20;R+=42)b(R,Ct(R).half+1,l.metal,9);let $t={bg:"#f7f5ee",ink:"#22262a"};C(Rt.start+6,Ct(Rt.start+6).half+3.4,3.1,4.6,2.3,["\u2190 Gernika","BI-635"],{bg:"#e07b2c"}),C(ct-78,-Ct(ct-78).half-3.4,2.9,2.6,2.4,["\u26FD","100 m"],{bg:"#1f58a5"}),C(rt.start-90,-Ct(rt.start-90).half-4.2,3,4,2,["T\xFAnel","Urdinbide"],{bg:"#e07b2c"}),C(St.start+60,Ct(St.start+60).half+3.2,2.8,3.6,1.7,["\u2190 Agirre auzoa"],$t),C(dt.start+46,Ct(dt.start+46).half+2.6,2,2.6,1.3,["\u2191 Pagaigoikoa"],{bg:"#4d382b",ink:"#fff6e2"});for(let R of[dt.start+330,dt.end-190])C(R,-Ct(R).half-2,1.5,1.9,1.1,[R<dt.end-300?"\xA1Ya casi!":"Boda \u2192"],{bg:"#f4efe2",ink:"#2c3e50",font:"italic 600 84px Georgia, serif"});m(rt.start+1,rt.end-1,_n,(R,H)=>p((R+H)/2,f(R,H,7,(Y,V)=>{let Z=Y.half+4,tt=Math.max(10,di(V,Z)),mt=Math.max(10,di(V,-Z));return[[Z,tt],[Z*.5,Math.max(11.4,tt+.6)],[0,Math.max(11.6,tt+.9)],[-Z*.5,Math.max(11.4,mt+.6)],[-Z,mt]]},(Y,V)=>[Y/11,V/11]),l.grass));let ht=R=>{let H=new fi({map:R,alphaTest:.36,side:Re});return H.onBeforeCompile=Y=>{Y.fragmentShader=Y.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},H},gt=(R,H)=>{let Y=Sn(R.map(([tt,mt,yt,Nt,Wt,jt,ye])=>new Ae(tt,mt).rotateX(ye).rotateY(jt).translate(yt,Nt,Wt))),V=Y.attributes.normal,Z=Y.attributes.position;for(let tt=0;tt<V.count;tt++){let mt=new W(Z.getX(tt),(Z.getY(tt)-H)*.9+.55,Z.getZ(tt)).normalize();V.setXYZ(tt,mt.x,mt.y,mt.z)}return Y},k=gt([[4.6,4.6,.1,11.6,0,.3,-1.15],[4.4,4.4,0,13.3,.1,2.1,-1.1],[3.9,4.2,0,12.8,0,0,0],[3.9,4.2,0,12.8,0,Math.PI/2,0],[2.9,3.6,0,15.4,0,.8,0],[2.9,3.6,0,15.4,0,2.37,0]].map(R=>[R[0]*1.3,R[1]*1.25,...R.slice(2)]),12.4),Vt=gt([[5.6,5,0,5.6,0,0,0],[5.6,5,0,5.6,0,Math.PI/3,0],[5.6,5,0,5.6,0,Math.PI*2/3,0],...[0,1,2,3,4].map(R=>[3.5,3.5,Math.sin(R*1.257)*1.5,5.1+R%2*.8,Math.cos(R*1.257)*1.5,R*1.257,-.45]),[4,4,0,7,.2,.7,-1]],5.3),xt=gt([[2.6,1.9,0,.8,0,0,0],[2.6,1.9,0,.8,0,Math.PI/2,0],[2.6,2.4,0,1,0,.6,-1.3]],.5),Ut=new me(.13,.27,14.5,6,1,!0).translate(0,7,0),wt=new me(.2,.36,4.6,6,1,!0).translate(0,2,0),Ft=new fi({map:ku()}),Lt=ht(Bu()),F=ht(zu()),I={pine:[[Ut,Ft],[k,Lt]],oak:[[wt,Ft],[Vt,F]],bush:[[xt,F]]},K=new Map,at=Te.casas.map(R=>[R[0],-R[1],Math.max(R[2],R[3])*.62+2]),ft=(R,H,Y,V=1)=>{Ct(H,Y,u);let Z=u.x,tt=u.z;if(wr(Z,tt,30).edge<(R==="bush"?1:2.2)||at.some(Nt=>Math.abs(Nt[0]-Z)<Nt[2]&&Math.abs(Nt[1]-tt)<Nt[2])||z.some(Nt=>Math.hypot(Nt.x-Z,Nt.z-tt)<Nt.d*.8))return;let yt=Math.floor(H/_n)+R;(K.get(yt)??K.set(yt,{kind:R,s:H,list:[]}).get(yt)).list.push([Z,u.y+di(H,Y)-.1,tt,V*(.8+s()*.5),s()*7])},lt=(R,H)=>{let Y=[-110,-60,-28,28,60,110],V=Y.reduce((Z,tt,mt)=>Math.abs(tt-H)<Math.abs(Y[Z]-H)?mt:Z,0);return Te.suelo[V][ia(Math.round(R/10),0,Te.suelo[V].length-1)]};for(let R=pt.start-420;R<Ce-10;R+=2.1/t){let H=ks(R),Y=Ct(R),V=H.id==="a8"?15:0;if(!(H.id==="tunel"&&Math.min(R-H.start,H.end-R)<9))for(let Z of[-1,1]){let tt=Z>0&&V?V+Y.half:Y.half+2.6,mt=H.id==="bosque"||H.id==="tunel"||H.id==="desvio",yt=Z*(tt+Math.pow(s(),1.5)*(H.id==="bosque"?42:95)),Nt=lt(R,yt);if(H.id==="bosque"){if(R<dt.start+34)continue;(R<dt.end-70||s()<.3)&&ft("pine",R,yt,1.15),s()<.3&&ft("bush",R+s(),Z*(tt+s()*9),.8)}else Nt==="1"?ft(s()<(mt?.7:.55)?"pine":"oak",R,yt,1):s()<.13&&ft("oak",R,yt,.85);s()<.1&&ft("bush",R,Z*(tt+s()*14),1)}}for(let R=92;R<270;R+=13)ft("oak",R,Ct(R).half+5.2,.62);for(let R=it.start-90;R<it.start+20;R+=9)ft("oak",R,-Ct(R).half-6.5,.75);for(let R=it.start+190;R<pt.start;R+=5)ft("oak",R,(s()<.5?-1:1)*(12+s()*30),.9);for(let R=dt.start+40;R<dt.end-40;R+=7.5)for(let H of[-1,1])ft("pine",R+s()*1.5,H*(Ct(R).half+3.1+s()*.5),1.12);for(let[R,H,Y]of[[Ce+30,26,1.9],[Ce+14,-24,1.4],[Ce+48,-34,1.6],[Ce+80,30,1.5]])ft("oak",R,H,Y);let It=new De;for(let{kind:R,s:H,list:Y}of K.values())for(let[V,Z]of I[R]){let tt=new Pn(V,Z,Y.length);Y.forEach(([mt,yt,Nt,Wt,jt],ye)=>{It.position.set(mt,yt,Nt),It.scale.set(Wt,Wt*(1+jt%1*.25),Wt),It.rotation.y=jt,It.updateMatrix(),tt.setMatrixAt(ye,It.matrix)}),tt.castShadow=!0,tt.receiveShadow=Z===Ft,tt.computeBoundingSphere(),n(H).add(tt)}let Tt=[];for(let R=6;R<80;R+=1.7)Tt.push([R,Ct(R).half+1.2+s()*2.6],[R,-Ct(R).half-1-s()*1.6]);for(let R=$.start+4;R<$.end-4;R+=1.25){let H=s()<.5?-1:1;Tt.push([R,H*(Ct(R).half+.9+s()*4)])}for(let R=110;R<400;R+=5)Tt.push([R,(s()<.6?1:-1)*(Ct(R).half+1.2+s()*3)]);for(let R=vn("lehendakari").start;R<vn("lehendakari").end;R+=7)Tt.push([R,(s()<.5?1:-1)*(Ct(R).half+1.6+s()*2)]);for(let R=Ce-34;R<Ce+22;R+=1.5)for(let H of[-1,1])Tt.push([R,H*(Ct(R).half+.9+s()*2)]);let Bt=tf(Tt.map(([R,H])=>(Ct(R,H,u),{s:R,x:u.x,y:u.y+.16,z:u.z,face:u.angle-Math.sign(H)*Math.PI/2,party:R<$.end,wedding:R>Ce-60})),s,_n,n,t>1),oe=new Map,bt=(R,H,Y,V,Z)=>{let tt=Math.floor(R/_n);(oe.get(tt)??oe.set(tt,[]).get(tt)).push([H,Y,V,Z])};for(let[R,H]of Tt)Ct(R,H,u),bt(R,u.x,u.y+.185,u.z,1.05);for(let{kind:R,s:H,list:Y}of K.values())if(R!=="bush")for(let[V,Z,tt,mt]of Y)wr(V,tt,30).edge<14&&bt(H,V,Z+.2,tt,3.4*mt);let zt=new an({map:Ko(),color:"#05070c",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Jt=new Ae(1,1).rotateX(-Math.PI/2);for(let[R,H]of oe){let Y=new Pn(Jt,zt,H.length);H.forEach(([V,Z,tt,mt],yt)=>{It.position.set(V,Z,tt),It.rotation.set(0,0,0),It.scale.set(mt,1,mt),It.updateMatrix(),Y.setMatrixAt(yt,It.matrix)}),Y.computeBoundingSphere(),Y.renderOrder=1,e[Math.min(R,e.length-1)].add(Y)}for(let{c:R,material:H,shadow:Y,list:V}of r.values()){let Z=new ae(Sn(V),H);Z.castShadow=Y,Z.receiveShadow=!0,R.add(Z),V.forEach(tt=>tt.dispose())}r.clear();for(let R of e)R.traverse(H=>{H.matrixAutoUpdate=!1,H.updateMatrix()});let Zt={top:new kt,low:new kt,sun:new W,glow:new kt,haze:new kt,hill:new kt},Ot=new ae(new Kt(1400,32,20),new pn({side:on,depthWrite:!1,fog:!1,uniforms:{top:{value:Zt.top},low:{value:Zt.low},sun:{value:Zt.sun},glow:{value:Zt.glow},map:{value:Vu()}},vertexShader:"varying vec3 d;varying vec2 u;void main(){d=normalize(position);u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,low,sun,glow;uniform sampler2D map;varying vec3 d;varying vec2 u;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.62,h),.72));float s=max(dot(n,sun),0.);c+=glow*(pow(s,9.)*.34+pow(s,90.)*.5+pow(s,1600.)*7.);float k=texture2D(map,vec2(u.x*2.,u.y*1.5-.42)).a*smoothstep(.02,.2,h);c=mix(c,mix(vec3(1.95),low*1.9+glow*.25,.3)*(.72+.28*texture2D(map,vec2(u.x*2.,u.y*1.5-.42)).r)+glow*pow(s,5.)*.5,min(k*1.1,.94));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Ot.renderOrder=-3,Ot.frustumCulled=!1;let te=Te.montes[0].length,re=2,ot=new Ie,B=new Float32Array((te+1)*2*3*re),ut=new Float32Array((te+1)*2*re),nt=[];for(let R=0;R<re;R++)for(let H=0;H<te;H++){let Y=(R*(te+1)+H)*2;nt.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}for(let R=0;R<ut.length;R++)ut[R]=R%2+(R>=(te+1)*2?2:0);ot.setAttribute("position",new ke(B,3)),ot.setAttribute("tone",new ke(ut,1)),ot.setIndex(nt);let st=new ae(ot,new pn({side:Re,fog:!1,uniforms:{haze:{value:Zt.haze},hill:{value:Zt.hill}},vertexShader:"attribute float tone;varying float t;varying vec3 w;void main(){t=tone;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 haze,hill;varying float t;varying vec3 w;float n(vec2 p){return fract(sin(dot(floor(p),vec2(12.9,78.2)))*43758.5);}void main(){float l=t>1.5?1.:0.,u=t-l*2.;float a=atan(w.z,w.x);vec3 c=mix(haze,mix(hill,haze,l>.5?.1:.5),smoothstep(-.1,.75,u));c*=.94+.1*n(vec2(a*220.,w.y*.12));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));st.renderOrder=-2,st.frustumCulled=!1,st.material.depthWrite=!1;let vt=new ae(new hi(1100,40).rotateX(-Math.PI/2),new fi({color:"#6c8a4a"}));i.add(Ot,st,vt);let _t=[[0,{top:"#1769cf",low:"#b9e0f6",glow:"#ffe2ae",haze:"#bcd8e6",hill:"#3f7d52",light:"#ffebcb",power:4.9,ambient:1.9,sun:[.5,.62,-.42]}],[190,{top:"#1769cf",low:"#b9e0f6",glow:"#ffe2ae",haze:"#bcd8e6",hill:"#3f7d52",light:"#ffebcb",power:5,ambient:1.9,sun:[-.36,.6,-.56]}],[820,{top:"#1a6bcf",low:"#bde1f4",glow:"#ffe0a8",haze:"#bfd9e4",hill:"#3e7b4f",light:"#ffebcb",power:4.9,ambient:1.9,sun:[-.5,.6,-.4]}],[1060,{top:"#1a6bcf",low:"#bde1f4",glow:"#ffe0a8",haze:"#bfd9e4",hill:"#3e7b4f",light:"#ffebcb",power:4.9,ambient:1.9,sun:[-.42,.62,.5]}],[pt.start,{top:"#1b6fcd",low:"#c8e5f0",glow:"#ffdca0",haze:"#c2dae0",hill:"#3a7446",light:"#ffeed4",power:4.9,ambient:1.85,sun:[-.15,.7,.6]}],[J.start,{top:"#2f78c8",low:"#ece4d0",glow:"#ffd28c",haze:"#d2dcd2",hill:"#43774c",light:"#ffead0",power:4.9,ambient:1.85,sun:[-.6,.46,.45]}],[dt.start,{top:"#3a7cc2",low:"#f7d5a6",glow:"#ffb45e",haze:"#e8c698",hill:"#477a47",light:"#ffd7a0",power:5.2,ambient:2,sun:[-.4,.46,.7]}],[Ce,{top:"#3f80c6",low:"#f6dfbf",glow:"#ffbf7a",haze:"#e6d6b8",hill:"#467a49",light:"#ffdcae",power:5,ambient:2.3,sun:[.56,.48,.52]}]],ie=new kt,be=new kt,Qt=(R,H,Y,V)=>R.copy(ie.set(H)).lerp(be.set(Y),V),ee={light:new kt,power:3,ambient:1,mood:Zt};return{chunks:e,crowd:Bt,state:ee,update(R,H,Y){for(let xe of e)xe.visible=Math.hypot(xe.userData.x-H.position.x,xe.userData.z-H.position.z)<Y;let V=_t.length-2;for(;V&&_t[V][0]>R;)V--;let[Z,tt]=_t[V],[mt,yt]=_t[V+1],Nt=ia((R-Z)/(mt-Z),0,1);for(let xe of["top","low","glow","haze","hill"])Qt(Zt[xe],tt[xe],yt[xe],Nt);Qt(ee.light,tt.light,yt.light,Nt),ee.power=Rr(tt.power,yt.power,Nt),ee.ambient=Rr(tt.ambient,yt.ambient,Nt),Zt.sun.set(...tt.sun.map((xe,We)=>Rr(xe,yt.sun[We],Nt))).normalize(),Ot.position.copy(H.position),st.position.copy(H.position),vt.position.set(H.position.x,Ct(R).y-42,H.position.z);let Wt=ia(R/400,0,Te.montes.length-1.001),jt=Math.floor(Wt),ye=Te.montes[jt],Ye=Te.montes[jt+1],He=1150;for(let xe=0;xe<re;xe++)for(let We=0;We<=te;We++){let L=We/te*Math.PI*2,q=Rr(ye[We%te],Ye[We%te],Wt-jt),j=Rr(ye[(We*7+31)%te],Ye[(We*7+31)%te],Wt-jt),et=Math.tan((xe?q*.62+Math.sin(We*1.7)*.35+j*.06:q*1.25+.6)*Math.PI/180)*He,X=(xe*(te+1)+We)*6,Mt=Math.cos(L)*He,Pt=-Math.sin(L)*He;B[X]=Mt,B[X+1]=-120,B[X+2]=Pt,B[X+3]=Mt,B[X+4]=et,B[X+5]=Pt}ot.attributes.position.needsUpdate=!0}}}function Hs(i,t=28,e=5){let n=[];for(let l=0;l<i.length-1;l++)for(let c=0;c<e;c++){let h=c/e,d=i[Math.max(0,l-1)],u=i[l],f=i[l+1],m=i[Math.min(i.length-1,l+2)];n.push(u.map((p,x)=>{let g=(f[x]-d[x])/2,_=(m[x]-u[x])/2,y=h*h,M=y*h;return(2*M-3*y+1)*u[x]+(M-2*y+h)*g*.8+(3*y-2*M)*f[x]+(M-y)*_*.8}))}n.push(i.at(-1));let s=[],r=[],o=n.length;for(let[l,c,h,d,u]of n)for(let f=0;f<t;f++){let m=f/t*Math.PI*2,p=Math.cos(m),x=Math.sin(m),g=2/u;s.push(Math.sign(p)*Math.abs(p)**g*c,(h+d)/2+Math.sign(x)*Math.abs(x)**g*(d-h)/2,l)}for(let l=0;l<o-1;l++)for(let c=0;c<t;c++){let h=l*t+c,d=l*t+(c+1)%t,u=h+t,f=d+t;r.push(h,d,u,d,f,u)}for(let[l,c]of[[0,1],[o-1,0]]){let[h,,d,u]=n[l],f=s.length/3;s.push(0,(d+u)/2,h);for(let m=0;m<t;m++){let p=l*t+m,x=l*t+(m+1)%t;c?r.push(f,x,p):r.push(f,p,x)}}let a=new Ie;return a.setAttribute("position",new ue(s,3)),a.setIndex(r),a.computeVertexNormals(),a}var bg=i=>(i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv"),i),Qe=i=>Sn(i.map(bg)),Ve=(i,t,e,n,s,r)=>new Ue(i,t,e).translate(n,s,r),lf={clasico:{name:"El cl\xE1sico",wheels:[1.02,-.98,.66,.29],body:[[-1.68,.48,.42,.74,2.6],[-1.55,.66,.3,.88,2.8],[-1.1,.74,.25,.98,3],[-.3,.76,.24,.95,3.4],[.6,.76,.24,.92,3.4],[1.15,.72,.25,.84,3],[1.52,.62,.3,.74,2.7],[1.66,.44,.42,.64,2.5]],cabin:[[-1.32,.42,.8,.94,3],[-.85,.6,.82,1.33,3.2],[-.3,.64,.82,1.43,3.4],[.25,.62,.82,1.4,3.4],[.72,.6,.82,1.05,3.2],[.92,.5,.8,.9,3]],roof:[[-.92,.46,1.3,1.35,3],[-.6,.575,1.34,1.42,3.4],[-.1,.6,1.38,1.465,3.6],[.25,.58,1.36,1.43,3.4],[.38,.5,1.33,1.38,3]]},furgoneta:{name:"La furgoneta",wheels:[1.28,-1.22,.78,.33],body:[[-2,.62,.4,1.05,3.4],[-1.92,.8,.3,1.1,4],[-1,.87,.27,1.12,5],[.6,.87,.27,1.12,5],[1.55,.85,.27,1.1,4.4],[1.88,.76,.32,1.04,3.6],[2,.55,.42,.95,3]],cabin:[[-1.94,.68,1.05,1.78,4.5],[-1.6,.79,1.05,1.86,5],[.8,.79,1.05,1.86,5],[1.35,.76,1.05,1.8,4.6],[1.8,.66,1.02,1.25,4]],roof:[[-1.97,.6,1.72,1.8,4],[-1.6,.8,1.74,1.96,4.6],[0,.82,1.76,2.02,5],[1,.8,1.74,1.96,4.6],[1.42,.62,1.72,1.8,4]]},deportivo:{name:"El descapotable",wheels:[1.28,-1.22,.78,.32],body:[[-2,.58,.44,.8,2.8],[-1.85,.78,.3,.9,3],[-1.2,.85,.24,.93,3],[-.3,.82,.23,.86,3.4],[.5,.82,.23,.85,3.4],[1.3,.82,.24,.78,3],[1.85,.7,.28,.66,2.7],[2.05,.48,.36,.56,2.5]],cabin:null,roof:null}},Sg=new le({color:"#17191b",roughness:.92}),Cr=new le({color:"#e6e9ea",metalness:.95,roughness:.16}),cf=new gn({color:"#20323d",roughness:.06,metalness:.2,clearcoat:1}),hf=new le({color:"#fffbe9",emissive:"#fff0c0",emissiveIntensity:1.1}),uf=new le({color:"#c11f22",emissive:"#ff2a18",emissiveIntensity:.9}),rf=new le({color:"#7b4a30",roughness:.8}),of=new le({color:"#101214",roughness:1}),wg=new le({color:"#dca888"}),Tg=new le({color:"#2b1b14"}),Ag=new le({color:"#2c3e50"}),af=new le({color:"#f3ead6",roughness:.7}),Eg=i=>({rubber:Qe([new Ne(i*.78,i*.25,10,26).rotateY(Math.PI/2),new me(i*.8,i*.8,i*.42,20).rotateZ(Math.PI/2)]),metal:Qe([new Kt(i*.5,16,8,0,7,0,1.2).rotateZ(-Math.PI/2).scale(.55,1,1).translate(i*.08,0,0),new Ne(i*.6,i*.035,6,24).rotateY(Math.PI/2).translate(i*.22,0,0)])});function Oc(i,t,{driver:e=!0,plate:n=!0}={}){let s=lf[i],r=new Le,o=new Le,a=new gn({color:t,metalness:.15,roughness:.36,clearcoat:1,clearcoatRoughness:.08}),l=(O,U,z=o)=>{let D=new ae(O,U);return D.castShadow=!0,z.add(D),D};r.add(o);let c=s.body.at(-1),h=s.body[0],[d,u,f,m]=s.wheels,p=Math.max(...s.body.map(O=>O[1]));if(l(Hs(s.body),a),s.cabin){l(Hs(s.cabin),cf);let O=[Hs(s.roof)];l(Qe(O),i==="furgoneta"?af:a);let U=[],z=s.cabin;for(let D of[-1,1])for(let P of i==="furgoneta"?[-1.5,-.6,.3,1.15]:[-.68,.02]){let w=z.reduce((v,T)=>Math.abs(T[0]-P)<Math.abs(v[0]-P)?T:v);U.push(Ve(.05,w[3]-w[2],.085,D*(w[1]+.002),(w[2]+w[3])/2,P))}l(Qe(U),a)}else{l(Ve(1.2,.1,1.3,0,.87,-.35),of),l(Qe([-.36,.36].flatMap(U=>[Ve(.5,.5,.16,U,1.02,-.92).rotateX(0),Ve(.5,.12,.5,U,.9,-.65)])),rf);let O=l(new Ae(1.3,.42).rotateX(-.5).translate(0,1.06,.42),new gn({color:"#bcd3da",transparent:!0,opacity:.3,roughness:.05,side:2}));O.castShadow=!1,l(Qe([Ve(1.36,.035,.035,0,1.25,.32),Ve(.035,.46,.035,-.66,1.06,.42).rotateX(0),Ve(.035,.46,.035,.66,1.06,.42)]),Cr),e&&(l(Qe([new Kt(.13,14,12).scale(.95,1.15,1).translate(.36,1.4,-.62)]),wg),l(new Kt(.145,14,10,0,7,0,1.7).rotateX(-.4).translate(.36,1.43,-.64),Tg),l(new Kt(.24,14,10).scale(1,1,.7).translate(.36,1.05,-.64),Ag))}l(Qe([-1,1].flatMap(O=>[d,u].map(U=>new me(m*1.2,m*1.2,.09,22).rotateZ(Math.PI/2).translate(O*(p-.055),m+.04,U)))),of),l(Qe([...[[c[0]+.03,1],[h[0]-.03,-1]].flatMap(([O])=>[Ve(p*1.55,.075,.07,0,.37,O),...[-1,1].map(U=>Ve(.08,.07,.26,U*p*.79,.37,O-Math.sign(O)*.12))]),...[-1,1].flatMap(O=>[Ve(.02,.03,.2,O*(p+.004),.76,-.1),Ve(.02,.025,d-u-m*2.3,O*(p-.004),.48,(d+u)/2)]),Ve(.5,.03,.03,0,.6,c[0]-.01)]),Cr);let x=i==="furgoneta"?.82:.62,g=p*.68,_=c[0]-.14;if(l(Qe([-1,1].map(O=>new Kt(.115,16,10).scale(1,1,.6).translate(O*g,x,_))),hf),l(Qe([-1,1].map(O=>new Ne(.12,.018,6,20).translate(O*g,x,_+.02))),Cr),l(Qe([-1,1].map(O=>Ve(.12,.17,.05,O*p*.72,.66,h[0]+.06))),uf),n){let O=ne(256,64,U=>{U.fillStyle="#f7f6f0",U.fillRect(0,0,256,64),U.fillStyle="#1b4d9b",U.fillRect(0,0,26,64),U.fillStyle="#1d2226",U.font="700 46px Arial, sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillText("1906 A\u2665B",142,35,210)},{repeat:!1});l(new Ae(.52,.13).rotateY(Math.PI).translate(0,.5,h[0]-.07),new le({map:O}))}i==="clasico"&&(l(Qe([Ve(.9,.03,.8,0,1.53,-.15),Ve(.03,.08,.03,.4,1.49,.2),Ve(.03,.08,.03,-.4,1.49,.2),Ve(.03,.08,.03,.4,1.49,-.5),Ve(.03,.08,.03,-.4,1.49,-.5)]),Cr),l(Ve(.55,.2,.4,-.08,1.65,-.2),rf),l(Qe([Ve(.56,.21,.04,-.08,1.65,-.08),Ve(.56,.21,.04,-.08,1.65,-.32)]),af));let y=Eg(m),M=[];for(let[O,U]of[[1,d],[-1,d],[1,u],[-1,u]]){let z=new Le,D=new Le;z.position.set(O*f,m,U),O<0&&(D.scale.x=-1),l(y.rubber,Sg,D),l(y.metal,Cr,D),z.add(D),r.add(z),M.push({pivot:z,spin:D,front:U===d})}return{car:r,shell:o,wheels:M,radius:m,paint:a,rear:h[0],width:p}}function ff(i,t){let e=lf.clasico,n=[Hs([[-2,.7,.4,.9,3.4],[-1.8,.84,.28,.98,4],[0,.88,.26,.95,5],[1.5,.84,.28,.86,4],[2.05,.66,.36,.7,3]],16,3),Hs([[-1.55,.62,1.38,1.42,4],[-.9,.68,1.4,1.46,4],[.2,.66,1.39,1.44,4],[.45,.6,1.34,1.38,4]],12,2)],s=[Hs([[-1.85,.6,.85,1,3],[-1.3,.7,.9,1.4,4],[.2,.7,.9,1.42,4],[1.05,.66,.84,.92,3]],14,3),...[-1,1].flatMap(f=>[1.25,-1.25].map(m=>new me(.32,.32,.22,14).rotateZ(Math.PI/2).translate(f*.78,.32,m)))],r=[-1,1].map(f=>Ve(.24,.14,.05,f*.6,.74,-2)),o=[-1,1].map(f=>Ve(.26,.13,.06,f*.6,.68,1.97)),a=new gn({metalness:.2,roughness:.4,clearcoat:.8}),l=new Le,c=[[Qe(n),a],[Qe(s),cf],[Qe(r),uf],[Qe(o),hf]].map(([f,m])=>{let p=new Pn(f,m,i);return p.castShadow=!0,p.frustumCulled=!1,l.add(p),p}),h=["#e8e9e6","#25282c","#8d9499","#a8282c","#2d4f78","#ece9df","#5d6a62"],d=new kt;for(let f=0;f<i;f++)c[0].setColorAt(f,d.set(h[Math.floor(t()*h.length)]));let u=new De;return{group:l,set(f,m,p,x,g,_=0,y=!0){u.position.set(m,p,x),u.rotation.set(-_,g,0,"YXZ"),u.scale.setScalar(y?1:0),u.updateMatrix();for(let M of c)M.setMatrixAt(f,u.matrix)},flush(){for(let f of c)f.instanceMatrix.needsUpdate=!0}}}var{lerp:yn,clamp:sa,smoothstep:Ge,damp:D3}=Ri,An=(i,t,e,n)=>Math.exp(-(i*i)/(e*e)-t*t/(n*n));function Rg(i){return(t,e,n)=>{let s=Math.cos(e),r=Math.sin(t)*s,o=Math.sin(e),a=Math.cos(t)*s,l=Math.max(0,-o),c=Math.max(0,a),h=r*.83*(1-i.jaw*Ge(l,.25,.95)),d=o*(o>0?1.02:1.08),u=a*.95+(a>0?-.03:-.06*(1-l)),f=Math.abs(h);return u+=c*(.07*An(h,d+.98,.3,.2)-.055*An(f-.31,d-.06,.17,.12)+.035*An(f-.28,d-.29,.22,.09)+i.cheek*An(f-.42,d+.26,.24,.22)+.035*An(h,d+.46,.24,.14)-.03*An(h,d+.66,.2,.06)),h+=Math.sign(h)*c*i.cheek*.7*An(f-.55,d+.22,.22,.26),u+=c*(i.nose*An(h,d+.15,.1,.085)+i.nose*.62*An(h,d+.01,.07,.16)+.05*An(f-.1,d+.17,.05,.05)),d-=c*.02*An(h,d+.15,.1,.08),n.set(h,d,u)}}var Cg=(i,t)=>[.5+i/2.2,.5+t/2.4];function df(i){return ne(1024,1024,(t,e,n)=>{let s=u=>(.5+u/2.2)*e,r=u=>(.5-u/2.4)*n,o=e/2.2,a=(u,f,m,p,x=1)=>{t.save(),t.translate(s(u),r(f)),t.scale(1,x);let g=t.createRadialGradient(0,0,0,0,0,m*o);g.addColorStop(0,p),g.addColorStop(1,p.slice(0,7)+"00"),t.fillStyle=g,t.fillRect(-m*o,-m*o,m*o*2,m*o*2),t.restore()};t.fillStyle=i.skin,t.fillRect(0,0,e,n);for(let u of[-1,1])a(u*.46,-.24,.3,"#d9624a55"),a(u*.31,.1,.26,"#8a4a3340",.6),a(u*.3,.17,.16,i.lid,.5);if(a(0,-.17,.15,"#cf5f4850"),a(0,-.27,.13,"#7a3a2855",.35),i.beard){let u=ge(5);for(let f=0;f<17e3;f++){let m=(u()-.5)*1.9,p=-.2-u()*.95,x=-.2-.34*Math.max(0,1-Math.abs(m)/.62)*(Math.abs(m)>.2?1:.3);p>x&&!(Math.abs(m)<.36&&p<-.29&&p>-.36)||(t.strokeStyle="#1d131059",t.lineWidth=2,t.beginPath(),t.moveTo(s(m),r(p)),t.lineTo(s(m+(u()-.5)*.02),r(p-.03)),t.stroke())}}let l=ge(8);for(let u of[-1,1])for(let f=0;f<260;f++){let m=l(),p=yn(.12,.52,m),x=i.brow.y+Math.sin(m*2.5)*i.brow.arch-m*.02,g=i.brow.w*(1-m*.55),_=x+(l()-.5)*g;t.strokeStyle=i.hair+"d0",t.lineWidth=3.4,t.beginPath(),t.moveTo(s(u*p),r(_)),t.lineTo(s(u*(p+.045)),r(_+.022-m*.05)),t.stroke()}for(let u of[-1,1]){t.strokeStyle="#1c100c",t.lineCap="round",t.lineWidth=i.lash,t.beginPath();for(let f=0;f<=14;f++){let m=f/14,p=.31+Math.cos(Math.PI*(1-m))*.172,x=.055+Math.sin(Math.PI*m)*.105+(m>.9?.012:0);f?t.lineTo(s(u*p),r(x)):t.moveTo(s(u*p),r(x))}t.stroke()}let c=i.mouth,h=(u,f)=>{t.beginPath(),t.moveTo(s(-c.w),r(c.y+c.up)),t.bezierCurveTo(s(-c.w*.45),r(c.y+u),s(-c.w*.2),r(c.y+u*.9),s(0),r(c.y+u*.62)),t.bezierCurveTo(s(c.w*.2),r(c.y+u*.9),s(c.w*.45),r(c.y+u),s(c.w),r(c.y+c.up)),t.bezierCurveTo(s(c.w*.6),r(c.y+f),s(-c.w*.6),r(c.y+f),s(-c.w),r(c.y+c.up)),t.fill()};t.fillStyle=c.lip,h(.062,-.19),t.fillStyle="#4a1216",t.save(),t.translate(0,0);let d=c.w;c.w=d*.86,h(.012,-.125),t.save(),t.clip(),t.fillStyle="#fbf6ec",t.fillRect(s(-d),r(c.y+.1),d*2*o,.145*o),t.fillStyle="#00000012";for(let u=-5;u<=5;u++)t.fillRect(s(u*.052),r(c.y+.1),2,.15*o);t.restore(),c.w=d,t.restore();for(let u of[-1,1])a(u*(c.w+.03),c.y+c.up,.07,"#6d30206a"),t.strokeStyle="#8a4a3455",t.lineWidth=6,t.beginPath(),t.moveTo(s(u*.2),r(-.2)),t.quadraticCurveTo(s(u*.36),r(-.27),s(u*(c.w+.1)),r(c.y+.03)),t.stroke()},{repeat:!1})}var Ig=i=>ne(256,256,(t,e)=>{t.fillStyle="#fbf8f2",t.fillRect(0,0,e,e);let n=e/2,s=(r,o)=>{t.fillStyle=o,t.beginPath(),t.arc(n,n,r,0,7),t.fill()};s(66,"#24130c"),s(61,i);for(let r=0;r<70;r++){let o=r/70*Math.PI*2;t.strokeStyle=r%2?"#a86a3a90":"#2c160d80",t.lineWidth=2.4,t.beginPath(),t.moveTo(n+Math.cos(o)*28,n+Math.sin(o)*28),t.lineTo(n+Math.cos(o)*58,n+Math.sin(o)*58),t.stroke()}s(29,"#0b0605"),t.fillStyle="#fff",t.beginPath(),t.arc(n-24,n-26,15,0,7),t.fill(),t.globalAlpha=.7,t.beginPath(),t.arc(n+23,n+23,7,0,7),t.fill()},{repeat:!1}),pf=(i,t,e)=>ne(512,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=ge(e);for(let a=0;a<900;a++){n.strokeStyle=t[a%t.length],n.globalAlpha=.25+o()*.4,n.lineWidth=.8+o()*2.4;let l=o()*s;n.beginPath(),n.moveTo(l,0),n.bezierCurveTo(l+o()*10-5,r*.3,l+o()*14-7,r*.6,l+o()*10-5,r),n.stroke()}n.globalAlpha=1});function mf(i,t){let e=i.bones.head[1],n=t.size,s=Rg(t.shape),r=[0,e[1]+n*.86,e[2]+n*.1],o=h=>(h.multiplyScalar(n),h.x+=r[0],h.y+=r[1],h.z+=r[2],h),a=fe(),l=t.fine?[80,64]:[20,14],c=(h,d)=>[(h-.5)*Math.PI*2,(d-.5)*-Math.PI];i.sheet("cara",...l,(h,d,u)=>o(s(...c(h,d),u)),"head","#ffffff",(h,d)=>(s(...c(h,d),a),a.z>-.05?Cg(a.x,a.y):[.02,.98]));for(let h of[-1,1]){let d=new Kt(.2,16,12).scale(.34,1,.62);d.rotateY(h*-.35).rotateZ(h*-.12).translate(h*.82,-.04,-.1).scale(n,n,n).translate(...r),i.add("piel",d,"head",t.skin);let u=new Ne(.105,.03,6,14,4.4).rotateZ(1).scale(.7,1.15,1).rotateY(h*1.25).translate(h*.885,-.02,-.055).scale(n,n,n).translate(...r);i.add("piel",u,"head",t.skin)}return{C:r,R:n,shape:s,place:o,ang:c}}function Bc(i,t,e,n,s,r,o){let a=fe();i.sheet(e,n,s,(l,c,h)=>{let[d,u]=t.ang(l,c);t.shape(d,u,h),a.copy(h).normalize(),h.addScaledVector(a,r(d,Math.sin(u),h,u)),t.place(h)},"head",o,(l,c)=>[l*5,c*2])}function gf(i,t,e){let n=i.map.head,s=new W(...t.C).sub(new W(...e.headAt)),r=[],o=[],a=new gn({map:Ig(e.iris),roughness:.12,clearcoat:1,clearcoatRoughness:.04}),l=new le({color:e.lidTone,roughness:.6}),c=new le({color:"#1a0f0b",roughness:.7}),h=t.R*.172;for(let d of[-1,1]){let u=new Le;u.position.set(s.x+d*.31*t.R,s.y+.055*t.R,s.z+.715*t.R),u.rotation.y=d*.1,n.add(u);let f=new Kt(h,24,18),m=f.attributes.uv,p=f.attributes.position;for(let y=0;y<m.count;y++){let M=p.getZ(y)/h;m.setXY(y,M>0?.5+p.getX(y)/h*.5:0,M>0?.5+p.getY(y)/h*.5:0)}let x=new ae(f,a);u.add(x),r.push(x);let g=new Le;g.add(new ae(new Kt(h*1.06,22,10,0,Math.PI*2,0,Math.PI/2),l));let _=new ae(new Ne(h*1.07,h*e.lashW,6,22,Math.PI).rotateX(Math.PI/2),c);g.add(_),u.add(g),o.push(g)}return(d,u)=>{r.forEach((f,m)=>{f.rotation.set(-d[1],d[0]-(m?.1:-.1),0)});for(let f of o)f.rotation.x=yn(-.62,.42,u)}}var ra=(i,t)=>new gn({map:i,color:"#ffffff",vertexColors:!i,roughness:.56,sheen:.35,sheenRoughness:.5,sheenColor:"#ff9a78",side:Re}),zc=i=>new gn({vertexColors:!0,roughness:.86,sheen:.25,sheenRoughness:.8,sheenColor:"#ffffff",side:Re,...i});function xf(i,t,e){t.legs("ropa","#f6f3ec",.55,1.02,.98,.004),t.shoes("ropa","#1d1a1a");for(let n of["L","R"]){let s=fe(...i.bones["shin"+n][1]),r=fe(...i.bones["foot"+n][1]);for(let o=0;o<4;o++){let a=.55+o*.11,l=s.clone().lerp(r,a),c=.0415-o*.002;for(let h of[-1,1])i.add("ropa",new Ne(c,.0036,5,16).rotateX(Math.PI/2+h*.42).translate(l.x,l.y,l.z),"shin"+n,"#1d1a1a")}}}function _f(i,t,e,n,s=.1){let r=.842*t,o=[["chest",.7],["neck",.3]];i.add("ropa",new Ne(e,.019,9,28).rotateX(Math.PI/2+.22).scale(1,1.1,.95).translate(0,r+.004,.005),()=>o,n),i.add("ropa",new Kt(.021,10,8).scale(1,.9,.8).translate(.012,r-.028,s),()=>o,n);for(let[a,l]of[[-.03,.1],[.035,.085]])i.tube("ropa",[{c:[0,r-.03,s+.004],a:.01,b:.005},{c:[a*.7,r-.03-l*.5,s+.018],a:.021,b:.005},{c:[a*1.35,r-.03-l,s+.014],a:.008,b:.004}].map(c=>({...c,w:o,t:n,dir:Tn})),10);i.tube("ropa",[{c:[0,r+.012,-e-.01],a:.1,b:.012},{c:[0,r-.06,-e-.045],a:.088,b:.01},{c:[0,r-.15,-e-.055],a:.03,b:.008},{c:[0,r-.175,-e-.052],a:.006,b:.005}].map(a=>({...a,w:[["chest",1]],t:n,dir:Tn})),14)}function Pg(){let t="#dfa482",e="#17110f",n=Gs(Ar({h:1.8,shoulder:.213,hip:.104})),s=Er(n,{h:1.8,shoulder:.213,hip:.108,waist:.172,depth:.128,belly:.03,armR:.057,legR:.083,neck:.066,seg:30,handK:1.08,tones:{skin:t,top:"#fbfaf5"}});n.tube("ropa",s.torso().slice(2),32,{cap:[!1,!1],fine:3}),s.arms("ropa","#fbfaf5",-.2,.72,.013),s.arms("piel",t,.58,1),s.handsUp(),s.neck();for(let g of["L","R"]){let _=fe(...n.bones["fore"+g][1]),y=fe(...n.bones["hand"+g][1]),M=y.clone().sub(_).normalize();n.tube("ropa",[.3,.34,.46,.5].map((O,U)=>({c:_.clone().lerp(y,O).toArray(),a:U%3?.066:.058,b:U%3?.066:.058,w:[["fore"+g,1]],t:"#f1efe8",dir:M})),18)}let r=s.torso(.0135).slice(2,11).map((g,_)=>({...g,t:"#17181b",gap:[.3,.26,.22,.22,.25,.31,.4,.5,.66][_]}));n.tube("ropa",r,48,{cap:[!1,!1],fine:3}),n.add("ropa",new me(.043,.043,.008,24).rotateX(Math.PI/2).rotateY(.5).translate(.105,.7*1.8,.158),"chest","#e7d9ae"),n.add("ropa",new me(.028,.028,.01,20).rotateX(Math.PI/2).rotateY(.5).translate(.106,.7*1.8,.159),"chest","#b9854a");let o=s.torso(.016).slice(0,5).map(g=>({...g,t:"#26272c"}));n.tube("ropa",o,28,{cap:[!0,!1],fine:2}),s.legs("ropa","#26272c",-.1,.7,1,.008),xf(n,s,1.8),n.tube("ropa",s.torso(.021).slice(2,5).map((g,_)=>({...g,t:"#b5202c"})),28,{cap:[!1,!1],fine:3});for(let g=0;g<7;g++)n.tube("ropa",[[0,.008],[-.1,.008],[-.23,.006],[-.25,.003]].map(([_,y])=>({c:[-.155-g*.004,.555*1.8+_,.075+g*.011+_*.04],a:y,b:y,w:[["hips",1]],t:"#c4232f",dir:Tn})),6);_f(n,1.8,.083,"#cf2430",.108);let a={fine:!0,size:.137,skin:t,shape:{jaw:.1,cheek:.07,nose:.25}},l=mf(n,a),c=ge(3),h=(g,_)=>Math.sin(g*23+_*17)*Math.sin(g*9-_*31),d=g=>{let _=Math.abs(g);return _<.62?.6+_*.04:_<1.12?yn(.62,.12,Ge(_,.62,1)):_<1.38?yn(.12,.02,Ge(_,1.12,1.3)):_<1.9?yn(.02,.2,Ge(_,1.36,1.5))-Ge(_,1.7,1.9)*.35:yn(-.15,-.52,Ge(_,1.9,2.4))};Bc(n,l,"pelo",110,80,(g,_)=>{let y=Ge(_,d(g)-.02,d(g)+.1),M=Ge(_,.45,.85),O=Math.max(0,Math.cos(g));return y*(.055+M*(.075+O*.07))-.035+y*h(g*2,_*4)*(.008+M*.018)},e),Bc(n,l,"barba",110,90,(g,_,y)=>{let M=Math.abs(g),O=Math.abs(y.x),U=y.y;if(y.z<-.2||M>1.5)return-.05;let z=yn(-.3,-.02,Ge(O,.5,.84))-.05*An(O-.5,0,.16,1),D=M<1.45?1:0,P=Ge(z+.06-U,0,.09)*Ge(1.46-M,0,.14)*D,w=An(O,U+.42,.32,.125),v=An(O,U+.56,.13,.035)*.45;return-.03+.07*P*sa(1-w*1.7,0,1)*(1-v)+P*h(g*3,_*5)*.006-(O<.1&&U>-.27?.05:0)},e);let u=l.R;for(let g of[-1,1])n.add("lente",new Kt(.27,18,12).scale(1.05,.78,.22).rotateX(-.62).rotateY(g*.2).translate(g*.3,.86,.67).scale(u,u,u).translate(...l.C),"head"),n.add("montura",new Ne(.265,.026,7,24).scale(1.06,.8,1).rotateX(-.62).rotateY(g*.2).translate(g*.3,.86,.68).scale(u,u,u).translate(...l.C),"head","#141416"),n.add("montura",new Ue(.035,.05,.95).rotateX(.42).translate(g*.74,.62,.18).scale(u,u,u).translate(...l.C),"head","#141416");let f=ne(128,64,(g,_,y)=>{let M=g.createLinearGradient(0,0,_,y);["#ff5f4e","#ffb13d","#61d8a0","#3aa7ff","#8a4bff"].forEach((O,U)=>M.addColorStop(U/4,O)),g.fillStyle=M,g.fillRect(0,0,_,y)}),m=df({skin:t,hair:e,lid:"#a8654a38",beard:!0,brow:{y:.285,arch:.03,w:.1},lash:7,mouth:{w:.26,y:-.4,up:.06,lip:"#c06c5f"}}),p=n.build({ropa:zc(),piel:ra(null,t),cara:ra(m),pelo:new le({map:pf("#5a5048",["#2a2420","#8a7a6c","#1a1512"],3),vertexColors:!0,roughness:.62}),barba:new le({color:"#221916",roughness:.85}),lente:new gn({map:f,metalness:.75,roughness:.08,clearcoat:1,emissive:"#402010",emissiveIntensity:.25}),montura:new le({color:"#141416",roughness:.3})}),x=gf(p,l,{headAt:n.bones.head[1],iris:"#4a2a18",lidTone:"#cf9272",lashW:.045});return{rig:p,eyes:x,h:1.8}}function Lg(){let t="#e3aa88",e="#2a1a13",n="#8d929b",s=Gs(Ar({h:1.66,shoulder:.168,hip:.094,hair:!0})),r=Er(s,{h:1.66,shoulder:.168,hip:.104,waist:.118,depth:.096,bust:.032,armR:.043,legR:.07,neck:.048,seg:30,handK:.92,tones:{skin:t,top:n}}),o=r.torso(.012).slice(2);s.tube("ropa",o,34,{cap:[!1,!1],fine:3}),s.tube("ropa",[[.62,0,0],[.56,.018,0],[.5,.036,0],[.455,.046,0]].map(([_,y],M)=>({c:[0,_*1.66,.004],a:.128+y*1.25,b:.112+y,k:O=>1+Math.sin(O*13)*.016*M,w:O=>[["hips",.8],[M>1?Math.sin(O)>0?"legL":"legR":"spine",.2]],t:M===3?"#737882":n,dir:Tn})),44,{cap:[!1,!1]}),r.arms("ropa",n,-.2,.86,.014);for(let _ of["L","R"]){let y=fe(...s.bones["fore"+_][1]),M=fe(...s.bones["hand"+_][1]),O=M.clone().sub(y).normalize();s.tube("ropa",[.62,.66,.8,.84].map((U,z)=>({c:y.clone().lerp(M,U).toArray(),a:z%3?.05:.04,b:z%3?.05:.04,w:[["fore"+_,1]],t:"#7d828c",dir:O})),16)}for(let _=0;_<5;_++)s.add("ropa",new Kt(.0075,8,6).translate(0,(.79-_*.048)*1.66,.118+(_===1||_===2?.03:_===0?.008:.018)),(y,M)=>r.W(M),"#3c4048");r.arms("piel",t,.7,1),r.handsUp(),r.neck(),r.skirtAt("ropa","#262c3c",.5,.27,.085,"#a82a34"),r.legs("piel",t,.4,.7),xf(s,r,1.66),_f(s,1.66,.066,"#f7f4ec",.088);for(let[_,y,M]of[[.07,.735,"#d9473d"],[.05,.7,"#f0c53f"],[.085,.7,"#3f8f5a"]])s.add("ropa",new me(.013,.013,.006,16).rotateX(Math.PI/2).rotateY(.3).translate(_,y*1.66,.131),"chest",M);for(let _ of["L","R"]){let y=fe(...s.bones["hand"+_][1])}let a={fine:!0,size:.129,skin:t,shape:{jaw:.26,cheek:.085,nose:.2}},l=mf(s,a);for(let _ of[-1,1])s.add("oro",new Ne(.135,.016,7,24).rotateY(.35*_).translate(_*.86,-.36,-.03).scale(l.R,l.R,l.R).translate(...l.C),"head");let c=_=>{let y=Math.abs(_);return y<.95?yn(.64,.5,Ge(y,.1,.95)):yn(.5,-.75,Ge(y,.95,1.3))};Bc(s,l,"pelo",110,80,(_,y,M)=>{let O=Ge(y,c(_)-.02,c(_)+.09),U=Math.exp(-((M.x/.035)**2))*(M.z>-.35?1:0);return O*(.1+.035*Math.sin(Math.abs(_)*1.3)-U*.055+Math.sin(_*46)*.0035)-.035},e);let h=l.C,d=l.R,u=[[.35,.9,.86],[-.1,1.02,.95],[-.55,1.04,.93],[-1,.98,.84],[-1.45,.93,.78],[-1.95,1.06,.84],[-2.5,1.1,.88],[-3.05,1.06,.88],[-3.6,.94,.84]],f=(_,y)=>{let M=_*(u.length-1),O=Math.min(u.length-2,Math.floor(M)),U=M-O,z=U*U*(3-2*U);return yn(u[O][y],u[O+1][y],z)};s.sheet("melena",96,34,(_,y,M)=>{let O=yn(1.02,Math.PI*2-1.02,_),U=Math.min(_,1-_)*2,z=1-Ge(U,0,.36),D=f(y,0)*(1-y*.09*(Math.sin(_*61)*.35+Math.sin(_*23)*.5)),P=f(y,1)*(1-z*.12*Ge(y,.3,.8))+Math.sin(_*150)*.012+Math.sin(_*37+y*4)*.022*y,w=f(y,2)+Math.sin(_*130)*.012,v=Ge(y,.3,.62)*(1-Ge(U,.34,.5)),T=Math.sin(O)>0?1:-1,b=U/.42,A=-(1-z)*Ge(y,.4,.7)*.12;M.set(Math.sin(O)*P,D,Math.cos(O)*w-.1+A),M.x=yn(M.x,T*(yn(.46,1.2,b)-.1*Ge(y,.7,1))+Math.sin(_*150)*.012,v),M.z=yn(M.z,yn(.9,.35,b*b)+.1*Math.sin(b*3.1)+.1*Ge(y,.62,.85)+Math.sin(_*210)*.012,v),M.multiplyScalar(d),M.x+=h[0],M.y+=h[1],M.z+=h[2]},(_,y)=>{let M=Math.min(_,1-_)*2,O=Ge(y,.15,.55),U=Ge(y,.55,1);return y<.35?[["head",1-O+.001],["hair1",O]]:M<.4?[["hair1",1-U*.5],["chest",U*.6+.15]]:[["hair1",1-U+.001],["hair2",U]]},e,(_,y)=>[_*3,y]);let m=df({skin:t,hair:e,lid:"#9a5c4a50",brow:{y:.275,arch:.05,w:.062},lash:13,mouth:{w:.29,y:-.42,up:.075,lip:"#c4555a"}}),p=pf("#9a8a80",["#5a4a42","#d8c4b2","#6e5a50","#3c2f2a"],7),x=s.build({ropa:zc(),piel:ra(null,t),cara:ra(m),pelo:new gn({map:p,vertexColors:!0,roughness:.42,sheen:.5,sheenColor:"#8a5a3c",sheenRoughness:.35}),melena:new gn({map:p,vertexColors:!0,roughness:.42,sheen:.5,sheenColor:"#8a5a3c",sheenRoughness:.35,side:Re}),oro:new le({color:"#e0b45c",metalness:.95,roughness:.2})}),g=gf(x,l,{headAt:s.bones.head[1],iris:"#3d2213",lidTone:"#c98d72",lashW:.075});return{rig:x,eyes:g,h:1.66}}function Dg(){let i="#b56a30",t="#f3e4cf",e={body:[null,[0,.42,0]],neck:["body",[0,.5,.2]],head:["neck",[0,.66,.31]],tail1:["body",[0,.48,-.27]],tail2:["tail1",[0,.53,-.39]],tail3:["tail2",[0,.61,-.47]]};for(let[l,c,h]of[["FL",.065,.17],["FR",-.065,.17],["BL",.07,-.2],["BR",-.07,-.2]]){let d=l[0]==="F";e["up"+l]=["body",[c,.4,h]],e["lo"+l]=["up"+l,[c,.22,h+(d?-.01:-.05)]],e["paw"+l]=["lo"+l,[c,.035,h+0]]}let n=Gs(e),s=(l,c,h,d,u=i,f)=>({c:l,a:c,b:h,w:typeof d=="string"?[[d,1]]:d,t:u,dir:f}),r=new W(0,0,1);n.tube("pelo",[s([0,.46,-.3],.035,.045,"body",i,r),s([0,.445,-.25],.082,.095,"body",i,r),s([0,.445,-.14],.085,.095,"body",i,r),s([0,.43,0],.09,.105,"body",i,r),s([0,.415,.12],.1,.128,"body",i,r),s([0,.43,.2],.092,.115,"body",i,r),s([0,.47,.25],.06,.07,[["body",.7],["neck",.3]],i,r)],20),n.tube("pelo",[s([0,.43,.17],.078,.09,"body"),s([0,.52,.22],.066,.07,[["body",.5],["neck",.5]]),s([0,.61,.28],.052,.056,"neck"),s([0,.67,.31],.05,.05,[["neck",.5],["head",.5]])],16),n.add("pelo",new Kt(.075,20,16).scale(.94,.88,1.05).translate(0,.7,.33),"head",i),n.tube("pelo",[s([0,.692,.36],.05,.048,"head",i,r),s([0,.68,.42],.034,.032,"head",i,r),s([0,.674,.475],.025,.024,"head","#c98a52",r),s([0,.672,.5],.016,.016,"head","#c98a52",r)],14),n.add("pelo",new Kt(.06,12,10).scale(.75,1.5,.35).rotateX(-.3).translate(0,.41,.285),"body",t);for(let l of[-1,1])n.tube("pelo",[s([l*.045,.745,.3],.03,.009,"head"),s([l*.078,.75,.29],.036,.008,"head"),s([l*.1,.715,.3],.03,.007,"head"),s([l*.104,.675,.315],.012,.005,"head")],10),n.add("negro",new Kt(.0125,12,10).translate(l*.036,.712,.392),"head","#1a0d08"),n.add("negro",new Kt(.0035,6,5).translate(l*.036+.004,.717,.403),"head","#ffffff");n.add("negro",new Kt(.0165,12,10).scale(1.1,.85,.9).translate(0,.684,.503),"head","#1d1412"),n.tube("negro",[s([0,.655,.44],.013,.004,"head","#d96a72",r),s([0,.648,.475],.015,.004,"head","#e07880",r),s([0,.636,.497],.01,.003,"head","#e07880",r)],8);for(let l of["FL","FR","BL","BR"]){let c=e["up"+l][1],h=e["lo"+l][1],d=e["paw"+l][1],u=l[0]==="F";n.tube("pelo",[s([c[0]*.8,c[1]+.05,c[2]],u?.04:.05,u?.05:.07,"body"),s([c[0],c[1]-.05,c[2]],u?.032:.042,u?.038:.055,"up"+l),s([h[0],h[1]+.03,h[2]],.023,.026,[["up"+l,.7],["lo"+l,.3]]),s([h[0],h[1]-.03,h[2]+.01],.02,.022,"lo"+l),s([d[0],.1,d[2]-.005],.0165,.018,"lo"+l,"#d9a878"),s([d[0],.05,d[2]],.0175,.019,[["lo"+l,.5],["paw"+l,.5]],t)],12),n.add("pelo",new Kt(.028,12,8).scale(.9,.7,1.35).translate(d[0],.02,d[2]+.018),"paw"+l,t)}n.tube("pelo",[s([0,.47,-.25],.022,.022,"body"),s([0,.485,-.3],.019,.019,"tail1"),s([0,.53,-.39],.016,.016,[["tail1",.5],["tail2",.5]]),s([0,.6,-.465],.014,.014,[["tail2",.5],["tail3",.5]]),s([0,.67,-.5],.012,.012,"tail3",t),s([0,.71,-.505],.005,.005,"tail3",t)],10);let o=new Ne(.073,.014,8,22).rotateX(Math.PI/2-.55).translate(0,.545,.232);return n.add("tela",o,"neck","#cf2430"),n.tube("tela",[s([0,.55,.297],.07,.01,"neck"),s([0,.48,.318],.05,.012,[["neck",.5],["body",.5]]),s([0,.41,.312],.006,.005,"body")].map(l=>({...l,t:"#cf2430",dir:Tn})),14),{rig:n.build({pelo:new gn({vertexColors:!0,roughness:.75,sheen:.6,sheenRoughness:.5,sheenColor:"#ffc98a",side:Re}),negro:new le({vertexColors:!0,roughness:.18}),tela:zc()})}}function vf(){let i=Lg(),t=Pg(),e=Dg(),n=new Le;i.rig.root.position.set(-.33,0,0),i.rig.root.rotation.y=.12,t.rig.root.position.set(.36,0,-.03),t.rig.root.rotation.y=-.1,e.rig.root.position.set(1.16,0,.28),e.rig.root.rotation.y=-.35,n.add(i.rig.root,t.rig.root,e.rig.root);let s=new Map,r=(c,h,d,u)=>{let f=s.get(c);if(!f||u<=0)return s.set(c,{x:[...h],v:h.map(()=>0)}),s.get(c).x;for(let m=0;m<h.length;m++){let p=Math.max(1,Math.ceil(u*90)),x=u/p;for(let g=0;g<p;g++)f.v[m]+=((h[m]-f.x[m])*d*d-f.v[m]*1.55*d)*x,f.x[m]+=f.v[m]*x}return f.x},o=null,a=1,l=2.4;return{all:n,tick(c,h=-1){let d=o===null?0:sa(c-o,0,.1);o=c;let u=h>=0&&h<3.1,f=h>=3.1,m=Math.sin,p=m(c*1.9),x=(T,b,A,C,E,N)=>{let S=b.h,G=m(c*1.15+E),Q=u?Math.abs(m(c*5.4+E)):0,$=u?Math.max(0,m(c*5.4*2+E))*.11:0,it=C>0?"L":"R",pt=C>0?"R":"L",J=b.reach,rt=[C*(b.w+.25+m(c*6.2+E)*.1),(.41+m(c*6.2+E+1)*.025)*J,.16],St=[-C*(b.w+.06+m(c*1.15+E)*.006),-.3*J+p*.004,.07],dt=[C*(b.w+.15+m(c*5.4+E)*.06),(.63-Q*.12)*J,.1+m(c*5.4)*.05],Rt=[-C*(b.w+.15-m(c*5.4+E)*.06),(.61-Q*.14)*J,.12],ct=r(A+"hip",[G*.024+(f?-C*.035:0),(u?-.035-Q*.03:-.012)+$,0,u?m(c*5.4+E)*.12:G*.05,-G*.035],u?26:9,d),Et=r(A+"chest",[.02+p*.012-(u?.1:0),ct[3]*-.6+(f?-C*.1:0),G*.05+(f?C*.05:0)],10,d),$t=r(A+"head",[u?-.14:-.02+m(c*.9+E)*.03,m(c*.53+E)*.12+(f?-C*(.18+m(c*.7)*.16):0),-G*.07+(f?C*.1:0)+m(c*2.1+E)*.02],7,d),ht=r(A+"free",u?dt:rt,u?20:15,d),gt=r(A+"other",u?Rt:f?b.hug:b.rest??St,u?20:9,d),k=r(A+"lift",[.3,u?.3:f?b.lift:0],9,d),Vt=m(c*6.2+E-.6)*.38,xt=Ut=>{let wt=Ut==="L"?1:-1,Ft=$>.012?.45:0,Lt=.048*S+Math.max(0,ct[1]+0)*.95;return[wt*(b.hip+.025)+(Ut===it?C*.02:0),Lt+(Ft?.015:0),Ut===it?.05:-.02,Ft,wt*.22]};return jo(T.rig,{hips:[ct[0],ct[1],ct[2]],turn:ct[3],tilt:[0,ct[4]],chest:Et,head:$t,[it]:{at:ht,pole:u?[C,-.2,-.4]:[C*.9,-.75,-.25],hand:[0,0,u?0:Vt]},[pt]:{at:gt,pole:f?b.hugPole:[-C*.6,-.1,-1],hand:[0,0,0]},["lift"+it]:k[0],["lift"+pt]:k[1],footL:xt("L"),footR:xt("R")}),{head:$t,hip:ct,chest:Et}},g=x(i,{h:i.h,w:.17,hip:.094,reach:.93,hug:[.34,-.06,-.19],hugPole:[.3,-.8,-.6],lift:.05},"a",-1,0),_=x(t,{h:t.h,w:.215,hip:.104,reach:1,hug:[-.52,.1,-.14],hugPole:[-.2,.2,-1],lift:.18},"b",1,1.7),y=r("hair",[g.head[0]*-.5+g.hip[1]*-1.2,g.head[1]*-.35,-g.head[2]*.7+m(c*1.6)*.03],8,d),M=i.rig.map;M.hair1.rotation.set(y[0],y[1],y[2]),M.hair2.rotation.set(y[0]*.6+m(c*2.1)*.025,y[1]*.5,y[2]*.8),c>a+.16&&(a=c+1.6+Math.random()*2.8),c>l+.16&&(l=c+1.8+Math.random()*3);let O=(T,b)=>c>T?Math.max(b,m(sa((c-T)/.16,0,1)*Math.PI)):b,U=f?.22:m(c*.5)*.1;i.eyes([U-g.head[1]*.5,.02],O(a,u?.3:.12)),t.eyes([(f?-.2:m(c*.47+1)*.1)-_.head[1]*.5,-.02],O(l,u?.36:.2));let z=e.rig,D=z.map,P=(u?1:0)*Math.max(0,m(c*9))*.13,w=r("lea",[P,m(c*.8)*.3+(u?0:.2),m(c*1.3)*.14,u?-.16*m(c*9+.8):0],18,d),v=m(c*(u?21:13));D.body.position.y=z.rest.body.y+w[0]+m(c*4.2)*.004,D.body.rotation.set(w[3],v*.05,0),D.neck.rotation.set(-.05+m(c*4.2)*.012,w[1]*.4,0),D.head.rotation.set(.04,w[1]*.6,w[2]),D.tail1.rotation.set(-.1,v*.5,0),D.tail2.rotation.set(0,m(c*(u?21:13)-.7)*.55,0),D.tail3.rotation.set(0,m(c*(u?21:13)-1.4)*.5,0);for(let T of["FL","FR","BL","BR"]){let b=sa(w[0]*5,0,.7),A=T[0]==="F"?1:-1;D["up"+T].rotation.x=-A*b*.7-w[3],D["lo"+T].rotation.x=A*b*1.1,D["paw"+T].rotation.x=-A*b*.3}}}}function yf(){let i=D=>new le({roughness:.9,...D}),t=i({map:$o()}),e=i({color:"#f3eee2"}),n=i({map:Jo()}),s=i({map:Zo()}),r=i({color:"#31485a",roughness:.2,metalness:.3,emissive:"#ffb45c",emissiveIntensity:.3}),o=i({color:"#2f5f8e"}),a=i({color:"#2a211c",emissive:"#7a4520",emissiveIntensity:.35}),l=[i({color:"#b8407e"}),i({color:"#e0792e"}),i({color:"#f3ead6"})],c=i({color:"#476a3c"}),h=new an({color:"#ffe0a0"}),d=new Le,u=new Map,f=(D,P)=>{D.index&&(D=D.toNonIndexed()),(u.get(P)??u.set(P,[]).get(P)).push(D)},m=(D,P,w,v,T,b,A,C=2.6,E=0)=>{let N=new Ue(D,P,w).toNonIndexed(),S=N.attributes;for(let G=0;G<S.position.count;G++){let Q=Math.abs(S.normal.getX(G))>.5,$=Math.abs(S.normal.getY(G))>.5;S.uv.setXY(G,(Q?S.position.getZ(G):S.position.getX(G))/C,($?S.position.getZ(G):S.position.getY(G))/C)}E&&N.rotateZ(E),f(N.translate(v,T,b),A)},p=22,x=17,g=4.2,_=7.4,y=11.6,M=(D,P,w,v,T=3)=>{let b=new mn;D.forEach(([E,N],S)=>S?b.lineTo(E,N):b.moveTo(E,N));let A=new bn(b,{depth:P,bevelEnabled:!1}),C=A.attributes.uv;for(let E=0;E<C.count;E++)C.setXY(E,C.getX(E)/T,C.getY(E)/T);A.translate(0,0,w),f(A,v)};for(let D of[-1,1])m(7.2,g,x,D*7.4,g/2,-x/2,t);m(8,g,x-5,0,g/2,-x/2-2.5,t),m(6.4,3,.2,0,1.6,-4.85,a),m(.6,g,.6,0,g/2,-.5,t),m(8.4,.5,.6,0,g-.1,-.3,n),M([[-p/2,g],[p/2,g],[p/2,_],[0,y],[-p/2,_]],x,-x,e),m(p+.2,.36,.22,0,g+.2,.06,n),m(p+.1,.28,.2,0,_,.06,n);for(let D of[-10.8,-7.4,-4.2,4.2,7.4,10.8])m(.34,_-g,.2,D,(_+g)/2,.06,n);for(let D of[-4.2,4.2,0])m(.3,D?2.4:1,.2,D,_+(D?1.2:3.2),.06,n);for(let D of[-1,1])m(.26,4,.2,D*9.2,5.8,.05,n,2.6,D*.85),m(.26,3.6,.2,D*5.8,5.8,.05,n,2.6,-D*.85),m(.24,3,.2,D*2.4,8.7,.05,n,2.6,D*.9);let O=(y-_)/(p/2);M([[-p/2-2.3,_-2.3*O],[0,y],[p/2+2.3,_-2.3*O],[p/2+2.3,_-2.3*O+.34],[0,y+.36],[-p/2-2.3,_-2.3*O+.34]],x+3,-x-.9,n),M([[-p/2-2.5,_-2.5*O+.32],[0,y+.36],[p/2+2.5,_-2.5*O+.32],[p/2+2.5,_-2.5*O+.52],[0,y+.58],[-p/2-2.5,_-2.5*O+.52]],x+3.2,-x-1,s,4);for(let D of[-1,1]){m(.24,3,.24,D*(p/2+.9),_-1.9,1,n,2.6,-D*.72);for(let P of[.6])m(.3,.3,1.8,D*p/4,_+1.9,P,n)}m(8.6,.24,1.7,0,g+.5,.9,n),m(8.6,.14,.12,0,g+1.75,1.66,n),m(8.6,.12,.12,0,g+.75,1.66,n);for(let D=0;D<=30;D++)m(.075,1,.075,-4.2+D*.28,g+1.24,1.66,n);for(let D of[-1,1])m(.18,1.35,.18,D*4.25,g+1.2,1.64,n),m(.1,.12,1.6,D*4.25,g+1.75,.9,n);for(let D of[-2.3,0,2.3])m(1.25,2.2,.12,D,g+1.75,.05,n),m(1,2,.14,D,g+1.75,.08,r),m(.09,2,.17,D,g+1.75,.09,o);for(let[D,P,w,v]of[[-7.4,5.9,1.1,1.1],[7.4,5.9,1.1,1.1],[-.9,9.6,.8,.7],[.9,9.6,.8,.7],[-7.6,2.5,1,1.1],[7.6,2.5,1,1.1]])m(w+.3,v+.3,.12,D,P,.06,n),m(w,v,.14,D,P,.09,r);m(5,3,9,-13.4,1.5,-6,t),M([[-16.6,2.8],[-10.9,4.9],[-10.9,5.1],[-16.6,3]],10,-11,s,4),m(4,2.8,8,13,1.4,-7,e),M([[10.9,4.7],[15.8,2.6],[15.8,2.8],[10.9,4.9]],9,-11.5,s,4);for(let D of[-7.4,7.4]){m(3.2,.14,.5,D,.55,.7,n);for(let P of[-1.2,1.2])m(.16,.5,.4,D+P,.27,.7,n)}for(let D=0;D<9;D++){let P=-4+D;for(let w=0;w<3;w++)f(new Kt(.15,7,5).translate(P+Math.sin(w*2+D)*.2,g+.95+w%2*.16,1.85),l[(D+w)%3]);f(new Kt(.2,7,5).translate(P,g+.82,1.8),c)}let U=[];for(let[D,P]of[[[-11,7,2.4],[-7.5,4.2,15]],[[11,7,2.4],[7.5,4.2,15]],[[-11,7,2.4],[0,8.4,2.2]],[[11,7,2.4],[0,8.4,2.2]]])for(let w=0;w<=16;w++){let v=w/16;U.push(new Kt(.085,7,5).translate(D[0]+(P[0]-D[0])*v,D[1]+(P[1]-D[1])*v-Math.sin(v*Math.PI)*.9,D[2]+(P[2]-D[2])*v))}for(let D of U)f(D,h);for(let D of[-7.5,7.5])m(.12,4.3,.12,D,2.1,15,n);for(let[D,P]of u){let w=new ae(Sn(P),D);w.castShadow=D!==h,w.receiveShadow=!0,d.add(w)}let z=new ae(new Ue(5.4,1,.12),i({map:Tr(["PAGAIGOIKOA"],{bg:"#8d7454",ink:"#fffdf6",w:1024,h:190,font:'800 128px "Trebuchet MS", sans-serif',border:!1})}));return z.position.set(0,g-.75,.12),d.add(z),d}var Ug={kareaga:31,arizgoiti:33,bares:29,lehendakari:37,ariz:39,enlace:41,a8:60,salida:43,subida:49,tunel:50,desvio:37,bosque:34,finca:28},Ng=new Set(["kareaga","arizgoiti","bares","lehendakari","ariz","enlace","a8","salida","subida","tunel","desvio"]),Kn=(i,t,e)=>Math.min(e,Math.max(t,i)),Ir={};function Fg(i,t){let e=99;for(let n=0;n<66;n+=6){let s=Math.abs(Ct(i+n,0,Ir).curve);s>.004&&(e=Math.min(e,Math.sqrt(t/s+46*Math.max(0,n-4))))}return e}var Ii=24,Mf=5,Ws=11,Xn=xn.find(i=>i.id==="a8"),Pr=[50,250],Og=[3e3,2e3,1200,700,300,0],Bg=({time:i,place:t,collected:e})=>{let n={pa\u00F1uelos:e[0]*Pr[0],corazones:e[1]*Pr[1],tiempo:Math.max(0,Math.round((240-i)*4)*10),puesto:Og[t-1]};return{...n,total:n.pa\u00F1uelos+n.corazones+n.tiempo+n.puesto}},zg=Te.hitos.hospital[0]-190,kg=[.62,.08,-.48];function bf(i){let t=ge(Math.floor(Math.random()*1e9)),e={s:Ii,l:0,v:0,psi:0,steer:0,turbo:.3,boosting:!1,bump:0,off:!1,slide:0},n=Array.from({length:Mf},(h,d)=>({s:Ii+7+Math.floor(d/2)*7+d%2*3,l:d%2?2.6:-2.6,v:0,psi:0,steer:0,slide:0,skill:[.965,.98,.99,1,1.01][d],goal:d%2?.45:-.45,next:0,done:0,bump:0})),s=Array.from({length:Ws},(h,d)=>({s:Xn.start+130+d*(Xn.end-Xn.start-260)/Ws,lane:kg[Math.floor(t()*3)],l:0,v:27+t()*7,near:!1})),r=[];for(let h=130,d=0;h<Ce-60;h+=74+t()*46,d++){let u=Ct(h),f=(t()*2-1)*.62,m=(p,x,g)=>r.push({s:p,l:Kn(x,-u.half+1.2,u.half-1.2),kind:g,taken:0});for(let p=0;p<3;p++)m(h+p*7,f*u.half,0);d%5===3&&m(h+44,-Math.sign(f||1)*u.half*.7,1)}let o={me:e,rivals:n,traffic:s,items:r,time:0,state:"salida",count:0,zone:null,place:Mf+1,collected:[0,0],points:0,hits:0},a=()=>{o.place=1+n.filter(h=>(h.done?1e6-h.done:h.s)>e.s).length};function l(h,d,u,f,m){let p=Ct(h.s,0,Ir),x=ks(h.s).id,g=p.half-1,_=p.curve,y=Ug[x]*m*(f?1.28:1),M=Math.min(y,Fg(h.s,f?37:31)*(m>1?1:m))*(h.off?.62:1);h.v+=Kn(M-h.v,-30*d,(f?26:15-Math.min(9,h.v*.16))*d),h.steer+=Kn(u-h.steer,-7*d,7*d);let O=Kn(10.5/Math.max(h.v,8),.14,.5);h.psi+=(h.steer*O-h.psi)*Math.min(1,9*d),h.slide+=(Kn(-_*h.v*h.v*.0125,-.34,.34)-h.slide)*Math.min(1,4*d),h.l+=(Math.sin(h.psi)*h.v-Ct(h.s,0,Ir).curve*h.v*h.v*.125)*d,h.s+=h.v*Math.cos(h.psi)/Math.max(.45,1-_*h.l)*d;let U=Ng.has(x)||x==="finca"?g:p.half+1.6;if(h.off=Math.abs(h.l)>p.half-.4&&U>g,h.bump=Math.max(0,h.bump-d),Math.abs(h.l)>U){let z=Math.sign(h.l);h.l=z*U,h.psi=-z*.05;let D=h.v>12&&!h.bump;return D?(h.v*=.8,h.bump=.45):h.v*=1-.35*d,D?"golpe":"roce"}}function c(h,d,u){let f=d.s-h.s,m=d.l-h.l;if(Math.abs(f)>3.9||Math.abs(m)>1.75)return!1;if(Math.abs(f)>2.6){let p=f>0?d:h,x=f>0?h:d;if(x.v>p.v){let g=x.v;x.v=p.v*.93,p.v=Math.min(p.v+(g-p.v)*.6,62)}x.s=p.s-3.95}else{let p=(1.78-Math.abs(m))*.5*(Math.sign(m)||1);h.l-=p,d.l+=p}return!0}return o.step=(h,d)=>{if(o.state==="salida"){let f=Math.ceil(3.2-o.count);o.count+=h;let m=Math.ceil(3.2-o.count);m!==f&&m>0&&m<=3&&i({type:"cuenta",n:m}),o.count>=3.2&&(o.state="carrera",i({type:"cuenta",n:0}));return}o.state==="carrera"&&(o.time+=h);let u=o.state==="llegada";if(u){let f=Ce+13-e.s;e.v=Math.max(0,Math.min(e.v,Math.sqrt(Math.max(0,f)*2*24))),e.s+=e.v*h,e.l+=(-3.4-e.l)*Math.min(1,1.6*h),e.psi*=.9,e.slide*=.9,e.steer*=.9,e.boosting=!1}else{e.boosting=d.turbo&&e.turbo>(e.boosting?0:.08),e.turbo=Kn(e.turbo+(e.boosting?-.34:.022)*h,0,1),l(e,h,Kn(d.steer,-1,1),e.boosting,1.02)==="golpe"&&(o.hits++,i({type:"golpe"}));let m=ks(e.s);m!==o.zone&&(o.zone=m,i({type:"zona",id:m.id})),!o.seen&&e.s>zg&&(o.seen=!0,i({type:"zona",id:"hospital"}))}n.forEach((f,m)=>{f.next-=h,f.next<=0&&(f.next=1.2+t()*2.4,f.goal=(t()*2-1)*.62);let p=f.s-e.s,x=Ct(f.s+14,0,Ir),g=Kn(x.curve*16,-.5,.5),_=Kn(f.goal+g,-.78,.78)*x.half;for(let M of[...s,...n,e]){if(M===f)continue;let O=M.s-f.s;O>0&&O<26&&Math.abs(M.l-f.l)<2.4&&M.v<f.v+2&&(_=M.l+(M.l>0?-3.2:3.2))}f.steer??=0;let y=p>0?1-Math.min(.13,p/900):1+Math.min(.12,-p/700);if(f.done){let M=Ce+20+m*1.5-f.s;f.v=Math.max(0,Math.min(f.v,Math.sqrt(Math.max(0,M)*2*22))),f.s+=f.v*h,f.l+=((m%2?1:-1)*(5.4+m%3)-f.l)*Math.min(1,1.5*h),f.psi*=.9,f.slide*=.9;return}f.off=!1,l(f,h,Kn((_-f.l)*.5+x.curve*f.v*.42,-1,1),!1,f.skill*y),f.s>=Ce&&(f.done=o.time||1,u||i({type:"rival"}))});for(let f of s)f.s+=f.v*h,f.s>Xn.end-30&&(f.s=Xn.start+60),f.l=f.lane*Ct(f.s,0,Ir).half;if(!u){for(let f of[...n.filter(m=>!m.done),...s])c(e,f,h)&&!e.bump&&(e.bump=.7,e.v*=.97,o.hits++,i({type:"golpe",car:!0}));for(let f of s){let m=Math.abs(f.s-e.s)<3&&Math.abs(f.l-e.l)<3;m&&!f.near&&!e.bump&&e.v>f.v+8&&(e.turbo=Math.min(1,e.turbo+.08),i({type:"roce"})),f.near=m}for(let f of r)!f.taken&&Math.abs(f.s-e.s)<1.8&&Math.abs(f.l-e.l)<1.5&&(f.taken=o.time||.01,o.collected[f.kind]++,o.points+=Pr[f.kind],e.turbo=Math.min(1,e.turbo+.055),i({type:"recoge",kind:f.kind,points:Pr[f.kind]}));a(),e.s>=Ce&&(o.state="llegada",o.arrival={time:o.time,place:o.place},i({type:"meta",...o.arrival,collected:o.collected,hits:o.hits}))}for(let f=0;f<n.length;f++)for(let m=f+1;m<n.length;m++)!n[f].done&&!n[m].done&&c(n[f],n[m],h)},o}function Sf(){let i,t,e,n,s,r,o,a,l,c=!1,h=(u,f,m,p="sine",x=.2,g=u)=>{let _=i.createOscillator(),y=i.createGain();_.type=p,_.frequency.setValueAtTime(u,f),_.frequency.exponentialRampToValueAtTime(g,f+m),y.gain.setValueAtTime(x,f),y.gain.exponentialRampToValueAtTime(.001,f+m),_.connect(y).connect(t),_.start(f),_.stop(f+m)},d=(u,f,m,p="lowpass")=>{let x=i.createBufferSource(),g=i.createGain(),_=i.createBiquadFilter(),y=i.currentTime;x.buffer=l,_.type=p,_.frequency.value=m,g.gain.setValueAtTime(f,y),g.gain.exponentialRampToValueAtTime(.001,y+u),x.connect(_).connect(g).connect(t),x.start(y,Math.random()),x.stop(y+u)};return{unlock(){if(!i){let u=window.AudioContext||window.webkitAudioContext;if(!u)return;i=new u,t=i.createGain(),t.gain.value=c?0:.5,t.connect(i.destination),l=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let f=l.getChannelData(0);for(let x=0;x<f.length;x++)f[x]=Math.random()*2-1;s=i.createBiquadFilter(),s.type="lowpass",s.frequency.value=500,r=i.createGain(),r.gain.value=0,e=i.createOscillator(),e.type="sawtooth",n=i.createOscillator(),n.type="square";let m=i.createGain();m.gain.value=.4,e.connect(s),n.connect(m).connect(s),s.connect(r).connect(t),e.start(),n.start(),o=i.createBufferSource(),o.buffer=l,o.loop=!0;let p=i.createBiquadFilter();p.type="bandpass",p.frequency.value=700,p.Q.value=.4,a=i.createGain(),a.gain.value=0,o.connect(p).connect(a).connect(t),o.start()}i.state==="suspended"&&i.resume()},set(u,f,m){if(!i)return;let p=i.currentTime,x=[0,11,19,28,38,50,99],g=0;for(;u>x[g+1];)g++;let _=46+(u-x[g])/(x[g+1]-x[g])*62+g*7+(f?16:0);e.frequency.setTargetAtTime(_,p,.05),n.frequency.setTargetAtTime(_/2,p,.05),s.frequency.setTargetAtTime(320+u*17+(f?700:0),p,.08),r.gain.setTargetAtTime(m?.13:0,p,.1),a.gain.setTargetAtTime(m?Math.min(.2,u*u/16e3+(f?.08:0)):0,p,.15)},play(u){if(!i||c)return;let f=i.currentTime;u==="cuenta"&&h(440,f,.22,"triangle",.3),u==="ya"&&h(880,f,.6,"triangle",.35),u==="corazon"&&[784,988,1319,1568].forEach((m,p)=>h(m,f+p*.06,.3,"sine",.13)),u==="recoge"&&(h(1320,f,.12,"sine",.13),h(1980,f+.05,.22,"sine",.11)),u==="golpe"&&(d(.22,.7,380),h(95,f,.2,"sine",.5,42)),u==="turbo"&&d(.6,.28,1600,"bandpass"),u==="roce"&&h(620,f,.16,"triangle",.14,940),u==="meta"&&([523,659,784,1047,784,1047].forEach((m,p)=>h(m,f+p*.15,.42,"triangle",.24)),d(2.6,.28,1900,"bandpass"))},mute(u){c=u,i&&t.gain.setTargetAtTime(u?0:.5,i.currentTime,.03)},close(){i?.close(),i=null}}}var Pi=[{samples:0,ao:0,bloom:0,shadow:1024,soft:1.2},{samples:4,ao:0,bloom:3,shadow:1024,soft:1.6},{samples:4,ao:7,bloom:4,shadow:1536,soft:1.7},{samples:4,ao:12,bloom:5,shadow:2048,soft:1.9}],Vg="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Xs=(i,t,e={})=>new pn({vertexShader:Vg,fragmentShader:i,uniforms:Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}])),defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function wf(i){let t=new Ls,e=new Cs(-1,1,1,-1,0,1),n=new ae(new Ae(2,2));n.frustumCulled=!1,t.add(n);let s=()=>new At(1,1),r={type:Zi,format:rn,minFilter:fn,magFilter:fn,depthBuffer:!1},o=-1,a=null,l=null,c=null,h=[],d=1,u=1,f=Xs(`uniform sampler2D depth;uniform mat4 inv,proj;uniform vec2 px;uniform float near,far;varying vec2 v;
vec3 pos(vec2 u){vec4 p=inv*vec4(vec3(u,texture2D(depth,u).r)*2.-1.,1.);return p.xyz/p.w;}
void main(){float d0=texture2D(depth,v).r;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec3 p=pos(v);if(-p.z>140.){gl_FragColor=vec4(1.);return;}
vec3 a=pos(v+vec2(px.x,0.))-p,b=p-pos(v-vec2(px.x,0.)),c=pos(v+vec2(0.,px.y))-p,d=p-pos(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float R=clamp(.55+(-p.z)*.035,.55,3.2),scale=R*proj[1][1]*.5/-p.z,turn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;scale=min(scale,.16);float aspect=px.x/px.y;
for(int i=0;i<N;i++){float t=(float(i)+.5)/float(N),g=turn+float(i)*2.39996;vec2 q=v+vec2(cos(g)*aspect,sin(g))*scale*sqrt(t);vec3 e=pos(q)-p;float l=dot(e,e);o+=max(0.,dot(e,n)-.018*-p.z*.12-.012)/(l+.02*R)*smoothstep(R*R*1.6,0.,l)*R;}
float k=1.-clamp(o*1.15/float(N),0.,.82);gl_FragColor=vec4(mix(k,1.,smoothstep(70.,140.,-p.z)),clamp(-p.z/160.,0.,1.),0.,1.);}`,{depth:null,inv:new se,proj:new se,px:s(),near:.3,far:1600},{N:8}),m=Xs("uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec2 c=texture2D(map,v).rg;float s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=texture2D(map,v+(vec2(x,y)+.5)*px).rg;float k=exp(-abs(q.g-c.g)*220.)+1e-4;s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}",{map:null,px:s()}),p=Xs("uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec3 s=vec3(0.);float w=0.;for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 c=min(texture2D(map,v+(vec2(x,y)*2.-1.)*px).rgb,vec3(14.));float m=max(c.r,max(c.g,c.b)),k=1./(1.+m);s+=c*(smoothstep(1.25,2.6,m))*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",{map:null,px:s()}),x=Xs("uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(map,v).rgb*4.;c+=texture2D(map,v+px*vec2(1.,1.)).rgb+texture2D(map,v+px*vec2(-1.,1.)).rgb+texture2D(map,v+px*vec2(1.,-1.)).rgb+texture2D(map,v+px*vec2(-1.,-1.)).rgb;gl_FragColor=vec4(c/8.,1.);}",{map:null,px:s()}),g=Xs("uniform sampler2D map,add;uniform vec2 px;varying vec2 v;void main(){vec3 c=vec3(0.);c+=texture2D(map,v+px*vec2(-2.,0.)).rgb+texture2D(map,v+px*vec2(2.,0.)).rgb+texture2D(map,v+px*vec2(0.,2.)).rgb+texture2D(map,v+px*vec2(0.,-2.)).rgb;c+=2.*(texture2D(map,v+px*vec2(1.,1.)).rgb+texture2D(map,v+px*vec2(-1.,1.)).rgb+texture2D(map,v+px*vec2(1.,-1.)).rgb+texture2D(map,v+px*vec2(-1.,-1.)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(add,v).rgb,1.);}",{map:null,add:null,px:s()}),_=Xs(`uniform sampler2D map,depth,ao,bloom;uniform vec3 sun,warm;uniform mat4 inv,world;uniform vec2 px;uniform float exposure,haze,speed,inside;varying vec2 v;
vec3 aces(vec3 c){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(B*c,0.,1.);}
void main(){vec3 c=texture2D(map,v).rgb;
#ifdef FILO
vec3 n=texture2D(map,v+vec2(px.x,0.)).rgb+texture2D(map,v-vec2(px.x,0.)).rgb+texture2D(map,v+vec2(0.,px.y)).rgb+texture2D(map,v-vec2(0.,px.y)).rgb;c=max(c+clamp((c-n*.25)*.22,-.12,.12),0.);
#endif
float d=texture2D(depth,v).r;vec4 q=inv*vec4(vec3(v,d)*2.-1.,1.);vec3 e=q.xyz/q.w;float far=length(e);vec3 dir=normalize((world*vec4(e,0.)).xyz);
#ifdef AO
float a=texture2D(ao,v).r;c*=mix(vec3(a),vec3(1.),vec3(.16,.10,.06)*(1.-a));c*=mix(1.,a,.18);
#endif
float s=max(dot(dir,sun),0.),air=d>.99999?.55:1.-exp(-far*haze);c+=warm*air*(pow(s,5.)*.2+pow(s,28.)*.28)*(1.-inside);
#ifdef BLOOM
c+=texture2D(bloom,v).rgb*.16;
#endif
c=aces(c*exposure);
float l=dot(c,vec3(.2126,.7152,.0722)),m=max(c.r,max(c.g,c.b)),sat=(m-min(c.r,min(c.g,c.b)))/(m+1e-4);c=mix(vec3(l),c,1.+.42*(1.-sat));
c+=vec3(.02,.008,-.018)*smoothstep(.35,.95,l)+vec3(.002,.001,.008)*(1.-smoothstep(0.,.45,l));c=mix(c,c*c*(3.-2.*c),.16);
vec2 k=v-.5;c*=1.-dot(k,k)*.34;c=clamp(c,0.,1.);c=mix(1.055*pow(c,vec3(.41666))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);}`,{map:null,depth:null,ao:null,bloom:null,sun:new W(0,1,0),warm:new kt("#ffcf90"),inv:new se,world:new se,px:s(),exposure:1,haze:.004,speed:0,inside:0}),y=(U,z)=>{n.material=U,i.setRenderTarget(z),i.render(t,e)},M=()=>{for(let U of[a,l,c,...h.flat()])U?.depthTexture?.dispose(),U?.dispose();a=l=c=null,h=[]};function O(){M();let U=Pi[o],z=new Ps(d,u,li);if(z.minFilter=z.magFilter=tn,a=new dn(d,u,{...r,depthBuffer:!0,samples:U.samples,depthTexture:z}),_.uniforms.map.value=a.texture,_.uniforms.depth.value=z,_.uniforms.px.value.set(1/d,1/u),_.defines={...U.ao?{AO:1,FILO:1}:{},...U.bloom?{BLOOM:1}:{}},_.needsUpdate=!0,U.ao){let D=Math.ceil(d/2),P=Math.ceil(u/2),w={type:Vn,depthBuffer:!1,minFilter:fn,magFilter:fn};l=new dn(D,P,w),c=new dn(D,P,w),f.defines.N=U.ao,f.needsUpdate=!0,f.uniforms.depth.value=z,f.uniforms.px.value.set(1/D,1/P),m.uniforms.map.value=l.texture,m.uniforms.px.value.set(1/D,1/P),_.uniforms.ao.value=c.texture}for(let D=0;D<U.bloom;D++){let P=Math.max(2,d>>D+2),w=Math.max(2,u>>D+2);h.push([new dn(P,w,r),D<U.bloom-1?new dn(P,w,r):null])}}return{get level(){return o},look:_.uniforms,size(U,z,D=o){U=Math.max(2,Math.floor(U)),z=Math.max(2,Math.floor(z)),!(U===d&&z===u&&D===o)&&(d=U,u=z,o=D,O())},render(U,z){let D=Pi[o];if(i.setRenderTarget(a),i.render(U,z),D.ao&&(f.uniforms.inv.value.copy(z.projectionMatrixInverse),f.uniforms.proj.value.copy(z.projectionMatrix),y(f,l),y(m,c)),D.bloom){p.uniforms.map.value=a.texture,p.uniforms.px.value.set(1/d,1/u),y(p,h[0][0]);for(let w=1;w<h.length;w++){let v=h[w-1][0];x.uniforms.map.value=v.texture,x.uniforms.px.value.set(1/v.width,1/v.height),y(x,h[w][0])}let P=h.at(-1)[0];for(let w=h.length-2;w>=0;w--)g.uniforms.map.value=P.texture,g.uniforms.add.value=h[w][0].texture,g.uniforms.px.value.set(.5/P.width,.5/P.height),y(g,h[w][1]),P=h[w][1];_.uniforms.bloom.value=P.texture}_.uniforms.inv.value.copy(z.projectionMatrixInverse),_.uniforms.world.value.copy(z.matrixWorld),y(_,null)},dispose(){M();for(let U of[f,m,p,x,g,_])U.dispose();n.geometry.dispose()}}}var Lr=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=new kt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)e.toArray(s,r*3);return i.setAttribute("color",new ke(s,3)),i};function Tf(){let i="#d81f2c",t="#fff6ea",e=(o,a,l)=>{let c=new Ae(1,1,14,9),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d)*2,f=.5-h.getY(d),m=(1-f)*.62*l;h.setXYZ(d,u*m,.16-f*.78*l,.1+Math.cos(u*1.5)*.1+Math.sin(u*7+f*3)*.025*f+o)}return c.computeVertexNormals(),Lr(c,a)},n=Sn([e(0,t,1.07),e(.014,i,.93),e(-.014,i,.93),Lr(new Ne(.4,.085,9,26).scale(1,.5,.8).rotateX(.25).translate(0,.2,-.12),i),Lr(new Kt(.1,10,8).translate(0,.33,-.42),i),...[-1,1].map(o=>Lr(new Kt(.1,8,6).scale(.6,1.5,.35).rotateZ(o*.9).translate(o*.15,.34,-.45),i)),...[[-.16,0],[.16,0],[0,-.2],[0,.02],[-.3,.06],[.3,.06]].map(([o,a])=>Lr(new Kt(.028,6,4).scale(1,1,.4).translate(o,a,.235-Math.abs(o)*.25),t))]),s=new mn;s.moveTo(0,-.52),s.bezierCurveTo(-.25,-.28,-.62,-.02,-.56,.28),s.bezierCurveTo(-.5,.56,-.14,.58,0,.28),s.bezierCurveTo(.14,.58,.5,.56,.56,.28),s.bezierCurveTo(.62,-.02,.25,-.28,0,-.52);let r=new bn(s,{depth:.1,bevelEnabled:!0,bevelThickness:.13,bevelSize:.09,bevelSegments:5,curveSegments:12}).translate(0,0,-.05);return[{geometry:n,material:new le({vertexColors:!0,roughness:.7,side:Re,emissive:"#c0101c",emissiveIntensity:.28})},{geometry:r,material:new le({color:"#ffc44d",metalness:.9,roughness:.18,emissive:"#ff9a1f",emissiveIntensity:1.1})}]}var{lerp:Qi,clamp:oa,damp:aa}=Ri;function l5(){let i=Te.x.filter((r,o)=>o%12===0),t=Te.y.filter((r,o)=>o%12===0),e=Math.min(...i),n=Math.max(...t),s=Math.max(...i)-e;return{points:i.map((r,o)=>[(r-e)/s,(n-t[o])/s]),height:(n-Math.min(...t))/s,where:r=>{let o=Ct(r);return[(o.x-e)/s,(n+o.z)/s]}}}function Gg(i){i.updateMatrixWorld(!0);let t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.map)return;let s=n.geometry.clone();if(s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.applyMatrix4(n.matrixWorld),n.matrixWorld.determinant()<0){let r=s.attributes.position.array,o=s.attributes.normal.array;for(let a=0;a<r.length;a+=9)for(let l of[r,o])for(let c=0;c<3;c++)[l[a+c],l[a+3+c]]=[l[a+3+c],l[a+c]]}(t.get(n.material)??t.set(n.material,[]).get(n.material)).push(s)});let e=new Le;for(let[n,s]of t){let r=new ae(Sn(s),n);r.castShadow=!0,e.add(r)}return e}async function c5(i,{onEvent:t=()=>{},calm:e=!1,quality:n=1}={}){let s=new wo({canvas:i,antialias:!1,powerPreference:"high-performance"});s.outputColorSpace=sn,s.shadowMap.enabled=!0,s.shadowMap.type=Oo;let r=wf(s),o=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3;Iu(Math.min(8,s.capabilities.getMaxAnisotropy()));let a=new Ls,l=new un(64,1,.3,1600);a.fog=new To("#c3d8e0",.0021);let c=Math.min(screen.width,screen.height)<800,h=c?560:760,d=n<1?Math.round(n*3):c?o?1:2:3,u=()=>new Promise(ot=>setTimeout(ot));await u();let f=sf(a,{density:c?.8:1.15});await u();let m=new Mr("#fff",3),p=new Fo("#cfe2ee","#8d7f55",1),x=new Mr("#a8cdff",.8);m.castShadow=!0,m.shadow.mapSize.setScalar(Pi[d].shadow),Object.assign(m.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:260}),m.shadow.bias=-5e-4,m.shadow.normalBias=.07,m.shadow.radius=Pi[d].soft,a.add(m,m.target,p,x,x.target);let g=new Is(s),_=[0,xn.find(ot=>ot.id==="subida").start,Ce].map(ot=>{let B=Ct(ot);l.position.set(B.x,B.y+30,B.z),f.update(ot,l,0);let ut=g.fromScene(a,.02,1,1500).texture;return[ot,ut]});g.dispose(),await u();let y=null,M="",O="";function U(ot,B){ot===M&&B===O||(y&&a.remove(y.car),M=ot,O=B,y=Oc(ot,B),a.add(y.car))}let z=[["clasico","#d8a24a"],["furgoneta","#a4323c"],["clasico","#e9e2d0"],["deportivo","#34506b"],["furgoneta","#5f8a78"]].map(([ot,B])=>{let ut=new Le;return ut.add(Gg(Oc(ot,B,{plate:!1}).car)),a.add(ut),ut}),D=ff(Ws+12,ge(5));a.add(D.group);let P=Tf().map(({geometry:ot,material:B})=>{let ut=new Pn(ot,B,90);return ut.frustumCulled=!1,ut.castShadow=!0,a.add(ut),ut}),w=new Pn(new Ae(1,1).rotateX(-Math.PI/2),new an({map:Ko(),color:"#05070c",transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!1}),160);w.frustumCulled=!1,w.renderOrder=1,a.add(w);let v=0,T=(ot,B,ut,nt,st,vt,_t)=>{v>=160||($t.position.set(ot,B+.035,ut),$t.rotation.set(-st,nt,0,"YXZ"),$t.scale.set(vt,1,_t),$t.updateMatrix(),w.setMatrixAt(v++,$t.matrix))},b=Ct(Ce),A=(ot,B,ut=0,nt=0)=>{let st=Ct(B,ut);return ot.position.set(st.x,st.y,st.z),ot.rotation.y=st.angle+nt,a.add(ot),ot},C=vf();C.all.scale.setScalar(1.12),A(C.all,Ce+27,0,Math.PI);let E=A(yf(),Ce+52,0,Math.PI);{let ot=new Le,B=new le({color:"#5d4331",roughness:.9}),ut=b.half+.7;for(let Qt of[-1,1]){let ee=new ae(new Ue(.35,6.4,.35),B);ee.position.set(Qt*ut,3.2,0),ot.add(ee)}let nt=new ae(new Ue(ut*2+.8,.35,.4),B);nt.position.y=6.3,ot.add(nt);let st=ge(9),vt=["#f6ead9","#e8a7a0","#d8a24a","#8fb3a2","#c8808f"],_t=vt.map(()=>[]),ie=[];for(let Qt=0;Qt<210;Qt++){let ee=st()*2-1,R=Math.abs(ee)>.72,H=R?Math.sign(ee)*ut:ee/.72*ut,Y=R?6.3-(Math.abs(ee)-.72)*15:6.3;(Qt%3?_t[Qt%5]:ie).push(new Kt(Qt%3?.16+st()*.13:.25,7,5).translate(H+(st()-.5)*.6,Y+(st()-.5)*.6,(st()-.5)*.7))}_t.forEach((Qt,ee)=>ot.add(new ae(Sn(Qt),new le({color:vt[ee],roughness:.8})))),ot.add(new ae(Sn(ie),new le({color:"#4d6c3f",roughness:.9})));let be=new ae(new Ae(7.6,1.5),new le({map:ne(1024,202,(Qt,ee,R)=>{Qt.fillStyle="#f4efe2",Qt.fillRect(0,0,ee,R),Qt.strokeStyle="#c8a05a",Qt.lineWidth=8,Qt.strokeRect(14,14,ee-28,R-28),Qt.fillStyle="#2c3e50",Qt.font="italic 600 104px Georgia, serif",Qt.textAlign="center",Qt.textBaseline="middle",Qt.fillText("Ainhoa y Borja",ee/2,R/2+6)},{repeat:!1}),roughness:.8}));be.position.set(0,5.1,-.1),be.rotation.y=Math.PI,ot.add(be),ot.traverse(Qt=>{Qt.castShadow=!0}),A(ot,Ce)}{let ot=Ct(Ii+14),B=new ae(new Ae(ot.half*1.9,1.6).rotateX(-Math.PI/2),new le({map:ne(512,64,(ut,nt,st)=>{for(let vt=0;vt<16;vt++)for(let _t=0;_t<2;_t++)ut.fillStyle=(vt+_t)%2?"#f5f2ea":"#1d2226",ut.fillRect(vt*32,_t*32,32,32)},{repeat:!1}),polygonOffset:!0,polygonOffsetFactor:-2}));B.receiveShadow=!0,A(B,Ii+14),B.position.y+=.05}let N=new ae(Sn([-.3,.3].map(ot=>new Kt(.12,10,8).scale(1,1,4).translate(ot,.36,-.3))),new an({color:"#ffb347",transparent:!0,opacity:.9,blending:po,depthWrite:!1}));a.add(N);let S=420,G=new Pn(new Ae(.16,.1),new an({side:2}),S),Q=Array.from({length:S},()=>({p:new W,v:new W,a:Math.random()*7,w:Math.random()*9+3}));G.frustumCulled=!1,G.visible=!1,Q.forEach((ot,B)=>G.setColorAt(B,new kt(["#f6ead9","#d8a24a","#8fb3a2","#e08a8a","#5b86ad"][B%5]))),a.add(G);let $=90,it=new Float32Array($*3).fill(-999),pt=new Ie().setAttribute("position",new ke(it,3)),J=new mr({size:.5,color:"#e9dcc0",transparent:!0,opacity:.5,depthWrite:!1,map:ne(64,64,ot=>{let B=ot.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"#fff"),B.addColorStop(1,"#fff0"),ot.fillStyle=B,ot.fillRect(0,0,64,64)},{repeat:!1})}),rt=new Ro(pt,J);rt.frustumCulled=!1,a.add(rt);let St=0,dt=Array.from({length:$},()=>new W),Rt=Sf(),ct={},Et={},$t=new De,ht=new W,gt=new W,k={steer:0,turbo:!1},Vt=ot=>ot*ot*(3-2*ot),xt=new kt("#a3927a"),Ut=new kt("#fff3e4"),wt=new kt("#ffe9c9"),Ft=null,Lt="menu",F=0,I=0,K=0,at=64,ft=1,lt=1,It=1,Tt=0,Bt=0,oe=0,bt=0,zt=null,Jt=!1,Zt=ot=>{ot.type==="cuenta"?Rt.play(ot.n?"cuenta":"ya"):Rt.play(ot.type==="recoge"&&ot.kind?"corazon":ot.type),ot.type==="golpe"&&(K=.32),ot.type==="meta"&&(I=F,G.visible=!0,Q.forEach(B=>{Ct(Ce+4+Math.random()*34,(Math.random()*2-1)*10,Et),B.p.set(Et.x,Et.y+7+Math.random()*9,Et.z),B.v.set(Math.random()-.5,-1-Math.random(),Math.random()-.5)})),t(ot)};function Ot(){lt=i.clientWidth||1,It=i.clientHeight||1;let ot=Math.min(devicePixelRatio||1,2),B=Math.sqrt((c?15e5:26e5)/(lt*It)),ut=Math.min(ot,B)*ft;s.setPixelRatio(ut),s.setSize(lt,It,!1),r.size(lt*ut,It*ut,d),l.aspect=lt/It,l.updateProjectionMatrix()}function te(ot,B,ut,nt,st,vt=0){Ct(B,ut,ct),ot.position.set(ct.x,ct.y+.03+vt,ct.z),ot.rotation.set(-ct.pitch,ct.angle+nt,0,"YXZ"),ot.userData.slide=st;let _t=ot.userData.wide??=2.5;T(ct.x,ct.y+(vt?0:.01),ct.z,ct.angle+nt,ct.pitch,_t,5.2)}function re(ot){v=0;let B=Ft?.me??{s:Ii,l:0,v:0,psi:0,slide:0,steer:0},ut=F;te(y.car,B.s,B.l,B.psi*1.15-B.slide*.55,B.slide),y.shell.rotation.z=aa(y.shell.rotation.z,oa(B.slide*.17+B.steer*.03,-.09,.09),8,ot),y.shell.position.y=Math.sin(ut*31)*.004*Math.min(1,B.v/12)+(B.off?Math.sin(ut*47)*.035:0);for(let V of y.wheels)V.spin.rotation.x+=B.v/y.radius*ot,V.front&&(V.pivot.rotation.y=aa(V.pivot.rotation.y,B.steer*.32,10,ot));z.forEach((V,Z)=>{let tt=Ft?.rivals[Z]??{s:Ii+7+Math.floor(Z/2)*7+Z%2*3,l:Z%2?2.6:-2.6,psi:0,slide:0};V.visible=Math.abs(tt.s-B.s)<420,V.visible&&te(V,tt.s,tt.l,tt.psi*1.1-tt.slide*.5,0)});let nt=B.s>Xn.start-500&&B.s<Xn.end+200;if(D.group.visible=nt,nt){for(let Z=0;Z<Ws;Z++){let tt=Ft.traffic[Z];Ct(tt.s,tt.l,ct),D.set(Z,ct.x,ct.y+.03,ct.z,ct.angle,ct.pitch),Math.abs(tt.s-B.s)<180&&T(ct.x,ct.y+.01,ct.z,ct.angle,ct.pitch,2.6,5.6)}let V=Xn.end-Xn.start-60;for(let Z=0;Z<12;Z++){let tt=Xn.end-30-(Z*V/12+ut*(31+Z%3))%V;Ct(tt,0,ct);let mt=ct.half+1+[2.4,5.8,9][Z%3];Ct(tt,mt,ct),D.set(Ws+Z,ct.x,ct.y+.03,ct.z,ct.angle+Math.PI,-ct.pitch),Math.abs(tt-B.s)<180&&T(ct.x,ct.y+.02,ct.z,ct.angle,ct.pitch,2.6,5.6)}D.flush()}let st=[0,0];if(Ft)for(let V of Ft.items){if(V.taken&&Ft.time-V.taken>.35||V.s<B.s-20||V.s>B.s+330||st[V.kind]>=90)continue;let Z=V.taken?(Ft.time-V.taken)/.35:0;Ct(V.s,V.l,ct),!Z&&V.s<B.s+110&&T(ct.x,ct.y,ct.z,0,ct.pitch,1.1,1.1),$t.position.set(ct.x,ct.y+(V.kind?1.25:1.1)+Math.sin(ut*3+V.s)*.1+Z*2,ct.z),$t.rotation.set(0,V.kind?ut*2.2+V.s:ct.angle+Math.PI+Math.sin(ut*2.4+V.s*.3)*.55,0),$t.scale.setScalar((1-Z)*(V.kind?1.15:1.25)),$t.updateMatrix(),P[V.kind].setMatrixAt(st[V.kind]++,$t.matrix)}if(P.forEach((V,Z)=>{V.count=st[Z],V.instanceMatrix.needsUpdate=!0}),N.visible=!!B.boosting,B.boosting&&(N.position.copy(y.car.position),N.rotation.copy(y.car.rotation),N.translateZ(y.rear),N.scale.set(1,1,.7+Math.random()*.7)),B.boosting&&!Jt&&Rt.play("turbo"),Jt=!!B.boosting,B.v>8&&(B.off||Math.abs(B.slide)>.17)&&!e)for(let V=0;V<2;V++){let Z=St++%$;Ct(B.s-1.2,B.l+(V?.6:-.6),ct),it.set([ct.x,ct.y+.2,ct.z],Z*3),dt[Z].set((Math.random()-.5)*2,.8+Math.random(),(Math.random()-.5)*2)}for(let V=0;V<$;V++)it[V*3]+=dt[V].x*ot,it[V*3+1]+=dt[V].y*ot,it[V*3+2]+=dt[V].z*ot,it[V*3+1]>Ct(B.s,0,ct).y+2.2&&(it[V*3+1]=-999);pt.attributes.position.needsUpdate=!0;let vt=It>lt;if(K=Math.max(0,K-ot),Lt==="menu"){let V=Math.sin(ut*.16)*.14+2.5,Z=y.car.position,tt=vt?8.6:7;Ct(Ii,0,ct),gt.set(Z.x+Math.sin(ct.angle+V)*tt,Z.y+2.1,Z.z+Math.cos(ct.angle+V)*tt),ht.set(Z.x,Z.y+(vt?-.5:1.3),Z.z),vt||(ht.x+=Math.cos(ct.angle+V)*2.2,ht.z-=Math.sin(ct.angle+V)*2.2),l.position.copy(gt),l.lookAt(ht),at=vt?58:46,oe=0}else if(Ft?.state==="llegada"){let V=oa((F-I-.7)/3.4,0,1),Z=V*V*(3-2*V),tt=Math.sin((F-I)*.22)*2;Ct(Qi(B.s-7,Ce+(vt?20.6:20.2),Z),Qi(B.l,.5+tt*.55,Z),Et),gt.set(Et.x,Et.y+Qi(2.7,1.55,Z),Et.z),Ct(Ce+27,vt?-.3:-1.75,Et),ht.set(Et.x,Et.y+Qi(1.3,vt?-.55:1.15,Z),Et.z),l.position.lerp(gt,1-Math.exp(-5*ot)),l.lookAt(ht),at=aa(at,vt?54:42,2,ot)}else Ct(B.s-(vt?7.6:6.6),B.l*.9,Et),gt.set(Et.x,Et.y+(vt?3.1:2.55),Et.z),Ct(B.s+10,B.l*.72,Et),ht.set(Et.x,Et.y+1.1,Et.z),oe||(l.position.copy(gt),oe=1),l.position.lerp(gt,1-Math.exp(-14*ot)),K&&!e&&(l.position.y+=Math.sin(K*90)*K*.35),l.lookAt(ht),e||l.rotateZ(oa(-B.slide*.1,-.035,.035)),at=aa(at,(vt?68:58)+Math.min(13,B.v*.2)*(e?.4:1)+(B.boosting&&!e?7:0),4,ot);l.fov=at,l.updateProjectionMatrix(),f.update(B.s,l,h);let _t=f.state,ie=xn.find(V=>V.id==="tunel"),be=B.s-6,Qt=Vt(oa(Math.min(be-ie.start+6,ie.end-be)/26,0,1)),ee=1-Qt;a.fog.color.copy(_t.mood.low).lerp(_t.mood.haze,.6).lerp(xt,Qt*.85),a.background=null,m.color.copy(_t.light),m.intensity=_t.power,p.intensity=Qi(_t.ambient,3.1,Qt),p.color.copy(_t.mood.low).lerp(Ut,.62).lerp(wt,Qt),p.groundColor.set("#8d7f55").lerp(wt,Qt*.8),Ct(B.s+20,0,Et);let R=104/m.shadow.mapSize.x*4;m.target.position.set(Math.round(Et.x/R)*R,Et.y,Math.round(Et.z/R)*R),m.position.copy(m.target.position).addScaledVector(_t.mood.sun,130),x.target.position.copy(m.target.position),x.position.copy(x.target.position).addScaledVector(_t.mood.sun,-60),x.position.y=Et.y+34,x.intensity=.9*ee,r.look.sun.value.copy(_t.mood.sun),r.look.warm.value.copy(_t.mood.glow),r.look.inside.value=Qt,r.look.exposure.value=Qi(1.5,1.6,Qt);let H=_.reduce((V,Z)=>Math.abs(Z[0]-B.s)<Math.abs(V[0]-B.s)?Z:V)[1];H!==zt&&(a.environment=zt=H),a.environmentIntensity=Qi(.5,.16,Qt),w.count=v,w.instanceMatrix.needsUpdate=!0;let Y=B.s>Ce-700;C.all.visible=E.visible=Y,Y&&C.tick(ut,Ft?.state==="llegada"?F-I:-1),f.crowd.tick(e?0:ut,l.position),G.visible&&(Q.forEach((V,Z)=>{V.p.addScaledVector(V.v,ot),V.p.x+=Math.sin(ut*2+V.a)*ot*.6,V.p.y<b.y+.05&&(V.p.y+=12),$t.position.copy(V.p),$t.rotation.set(ut*V.w,V.a,ut*V.w*.6),$t.scale.setScalar(Math.min(1,V.p.distanceTo(l.position)/9)),$t.updateMatrix(),G.setMatrixAt(Z,$t.matrix)}),G.instanceMatrix.needsUpdate=!0),Rt.set(B.v,B.boosting,Lt==="carrera"&&Ft?.state!=="llegada"),r.render(a,l)}return U("clasico","#8fb3a2"),Ot(),{choose:U,resize:Ot,sound:Rt,start(){Ft=bf(Zt),Lt="carrera",oe=0,G.visible=!1,k.steer=0,k.turbo=!1},menu(){Ft=null,Lt="menu",G.visible=!1},jump(){oe=0},input:k,get rules(){return Ft},renderer:s,camera:l,hud(){let ot=Ft;return ot&&{speed:ot.me.v*3.6,time:ot.time,place:ot.place,turbo:ot.me.turbo,boosting:ot.me.boosting,progress:ot.me.s,rivals:ot.rivals.map(B=>B.s),collected:ot.collected,points:ot.points,level:d}},frame(ot){let B=Math.min(ot,.1);if(F+=B,Ft)for(bt+=B;bt>=1/120;)Ft.step(1/120,k),bt-=1/120;re(B),++Bt>40&&ot<.25&&(Tt=Tt*.96+ot*.04,Tt>.0245&&(ft>.6||d)&&(d&&(ft<.9||Tt>.04)?(d--,m.shadow.radius=Pi[d].soft,m.shadow.mapSize.x!==Pi[d].shadow&&(m.shadow.mapSize.setScalar(Pi[d].shadow),m.shadow.map?.dispose(),m.shadow.map=null)):ft*=.87,Bt=0,Tt=.016,Ot()))},dispose(){Rt.close(),r.dispose(),a.traverse(ot=>{ot.geometry?.dispose();for(let B of[ot.material].flat())B?.map?.dispose(),B?.dispose()}),_.forEach(ot=>ot[1].dispose()),s.dispose()}}}export{Ce as FINISH,Ii as START,Pr as VALUES,c5 as createGame,l5 as outline,Bg as score,xn as zones};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
