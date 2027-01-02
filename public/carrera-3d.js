var yu=0,oc=1,Mu=2;var _h=1,Nl=2,Hn=3,hi=0,Ze=1,De=2,li=0,ts=1,zr=2,lc=3,cc=4,Su=5,Si=100,bu=101,wu=102,Au=103,Tu=104,Eu=200,Ru=201,Cu=202,Iu=203,co=204,ho=205,Pu=206,Lu=207,Du=208,Uu=209,Nu=210,Fu=211,Ou=212,Bu=213,zu=214,uo=0,fo=1,po=2,ss=3,mo=4,go=5,_o=6,xo=7,Fl=0,ku=1,Vu=2,ci=0,Gu=1,Hu=2,Wu=3,Ol=4,Xu=5,qu=6,Yu=7;var xh=300,rs=301,as=302,vo=303,yo=304,da=306,Bs=1e3,Ai=1001,Mo=1002,ln=1003,Zu=1004;var ar=1005;var Ln=1006,Pa=1007;var Xn=1008;var Zn=1009,vh=1010,yh=1011,zs=1012,Bl=1013,Ti=1014,Dn=1015,Ks=1016,zl=1017,kl=1018,os=1020,Mh=35902,Sh=1021,bh=1022,Sn=1023,wh=1024,Ah=1025,es=1026,ls=1027,Vl=1028,Gl=1029,Th=1030,Hl=1031;var Wl=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,So=35840,bo=35841,wo=35842,Ao=35843,To=36196,Eo=37492,Ro=37496,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,Uo=37813,No=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Vo=37820,Go=37821,Br=36492,Ho=36494,Wo=36495,Eh=36283,Xo=36284,qo=36285,Yo=36286;var kr=2300,Zo=2301,La=2302,hc=2400,uc=2401,fc=2402;var $u=3200,Ju=3201;var Xl=0,Ku=1,oi="",Ye="srgb",ds="srgb-linear",pa="linear",fe="srgb";var Fi=7680;var dc=519,Qu=512,ju=513,t0=514,Rh=515,e0=516,n0=517,i0=518,s0=519,pc=35044;var mc="300 es",qn=2e3,Vr=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,Ls=Math.PI/180,ks=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function ql(i,t){return(i%t+t)%t}function r0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function a0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function o0(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function l0(i,t=1){return t-Math.abs(ql(i,t*2)-t)}function c0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function h0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function u0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function f0(i,t){return i+Math.random()*(t-i)}function d0(i){return i*(.5-Math.random())}function p0(i){i!==void 0&&(gc=i);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m0(i){return i*Ls}function g0(i){return i*ks}function _0(i){return(i&i-1)===0&&i!==0}function x0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function v0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function y0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*f,l*d,o*h);break;case"YZY":i.set(l*d,o*c,l*f,o*h);break;case"ZXZ":i.set(l*f,l*d,o*c,o*h);break;case"XZX":i.set(o*c,l*m,l*u,o*h);break;case"YXY":i.set(l*u,o*c,l*m,o*h);break;case"ZYZ":i.set(l*m,l*u,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ma={DEG2RAD:Ls,RAD2DEG:ks,generateUUID:Li,clamp:Oe,euclideanModulo:ql,mapLinear:r0,inverseLerp:a0,lerp:Ds,damp:o0,pingpong:l0,smoothstep:c0,smootherstep:h0,randInt:u0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:_0,ceilPowerOfTwo:x0,floorPowerOfTwo:v0,setQuaternionFromProperEuler:y0,normalize:$e,denormalize:Ki},yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],M=s[4],v=s[7],N=s[2],R=s[5],L=s[8];return r[0]=a*_+o*S+l*N,r[3]=a*g+o*M+l*R,r[6]=a*p+o*v+l*L,r[1]=h*_+c*S+f*N,r[4]=h*g+c*M+f*R,r[7]=h*p+c*v+f*L,r[2]=d*_+u*S+m*N,r[5]=d*g+u*M+m*R,r[8]=d*p+u*v+m*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,d=o*l-c*r,u=h*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*h-c*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new jt;function Ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function M0(){let i=Gr("canvas");return i.style.display="block",i}var _c={};function Is(i){i in _c||(_c[i]=!0,console.warn(i))}function S0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function b0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function w0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xc=[.64,.33,.3,.6,.15,.06],vc=[.2126,.7152,.0722],yc=[.3127,.329],Mc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[ds]:{primaries:xc,whitePoint:yc,transfer:pa,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:vc,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:xc,whitePoint:yc,transfer:fe,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:vc,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Oi,$o=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Gr("canvas")),Oi.width=t.width,Oi.height=t.height;let n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T0=0,nn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Ln,a=Xn,o=Sn,l=Zn,h=i.DEFAULT_ANISOTROPY,c=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Li(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=xh;nn.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,v=(u+1)/2,N=(p+1)/2,R=(c+d)/4,L=(f+_)/4,A=(m+g)/4;return M>v&&M>N?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=L/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=L/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-_)/S,this.z=(d-c)/S,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==d||h!==u||c!==m){let g=1-o,p=l*d+h*u+c*m+f*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let N=Math.sqrt(M),R=Math.atan2(N,p*S);g=Math.sin(g*R)/N,o=Math.sin(o*R)/N}let v=o*S;if(l=l*g+d*v,h=h*g+u*v,c=c*g+m*v,f=f*g+_*v,g===1-o){let N=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=N,h*=N,c*=N,f*=N}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*u-h*d,t[e+1]=l*m+c*d+h*f-o*u,t[e+2]=h*m+c*u+o*d-l*f,t[e+3]=c*m-o*f-l*d-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*c*f+h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f-d*u*m;break;case"YXZ":this._x=d*c*f+h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f+d*u*m;break;case"ZXY":this._x=d*c*f-h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f-d*u*m;break;case"ZYX":this._x=d*c*f-h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f+d*u*m;break;case"YZX":this._x=d*c*f+h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f-d*u*m;break;case"XZY":this._x=d*c*f-h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*c,this.y=n+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new O,bc=new fi,Jn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),lr.subVectors(this.max,ws),Bi.subVectors(t.a,ws),zi.subVectors(t.b,ws),ki.subVectors(t.c,ws),ei.subVectors(zi,Bi),ni.subVectors(ki,zi),mi.subVectors(Bi,ki);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-mi.y,mi.x,0];return!Fa(e,Bi,zi,ki,lr)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,Bi,zi,ki,lr))?!1:(cr.crossVectors(ei,ni),e=[cr.x,cr.y,cr.z],Fa(e,Bi,zi,ki,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new O,new O,new O,new O,new O,new O,new O,new O],vn=new O,or=new Jn,Bi=new O,zi=new O,ki=new O,ei=new O,ni=new O,mi=new O,ws=new O,lr=new O,cr=new O,gi=new O;function Fa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),h=e.dot(gi),c=n.dot(gi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var E0=new Jn,As=new O,Oa=new O,di=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Oa)),this.expandByPoint(As.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new O,Ba=new O,hr=new O,ii=new O,za=new O,ur=new O,ka=new O,Xr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Ba);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hr),o=ii.dot(this.direction),l=-ii.dot(hr),h=ii.lengthSq(),c=Math.abs(1-a*a),f,d,u,m;if(c>0)if(f=a*l-o,d=a*o-l,m=r*c,f>=0)if(d>=-m)if(d<=m){let _=1/c;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+h):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ba).addScaledVector(hr,d),u}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){za.subVectors(e,t),ur.subVectors(n,t),ka.crossVectors(za,ur);let a=this.direction.dot(ka),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);let l=o*this.direction.dot(ur.crossVectors(ii,ur));if(l<0)return null;let h=o*this.direction.dot(za.cross(ii));if(h<0||l+h>a)return null;let c=-o*ii.dot(ka);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,a,o,l,h,c,f,d,u,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,f,d,u,m,_,g)}set(t,e,n,s,r,a,o,l,h,c,f,d,u,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*c,u=a*f,m=o*c,_=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=u+m*h,e[5]=d-_*h,e[9]=-o*l,e[2]=_-d*h,e[6]=m+u*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,u=l*f,m=h*c,_=h*f;e[0]=d+_*o,e[4]=m*o-u,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,u=l*f,m=h*c,_=h*f;e[0]=d-_*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*c,e[9]=_-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,u=a*f,m=o*c,_=o*f;e[0]=l*c,e[4]=m*h-u,e[8]=d*h+_,e[1]=l*f,e[5]=_*h+d,e[9]=u*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*h,m=o*l,_=o*h;e[0]=l*c,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,u=a*h,m=o*l,_=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=d*f+_,e[5]=a*c,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*c,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(n,an),si.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(n,an)),si.normalize(),fr.crossVectors(an,si),s[0]=si.x,s[4]=fr.x,s[8]=an.x,s[1]=si.y,s[5]=fr.y,s[9]=an.y,s[2]=si.z,s[6]=fr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],M=n[7],v=n[11],N=n[15],R=s[0],L=s[4],A=s[8],w=s[12],y=s[1],D=s[5],V=s[9],G=s[13],k=s[2],it=s[6],Y=s[10],ht=s[14],$=s[3],mt=s[7],_t=s[11],Ct=s[15];return r[0]=a*R+o*y+l*k+h*$,r[4]=a*L+o*D+l*it+h*mt,r[8]=a*A+o*V+l*Y+h*_t,r[12]=a*w+o*G+l*ht+h*Ct,r[1]=c*R+f*y+d*k+u*$,r[5]=c*L+f*D+d*it+u*mt,r[9]=c*A+f*V+d*Y+u*_t,r[13]=c*w+f*G+d*ht+u*Ct,r[2]=m*R+_*y+g*k+p*$,r[6]=m*L+_*D+g*it+p*mt,r[10]=m*A+_*V+g*Y+p*_t,r[14]=m*w+_*G+g*ht+p*Ct,r[3]=S*R+M*y+v*k+N*$,r[7]=S*L+M*D+v*it+N*mt,r[11]=S*A+M*V+v*Y+N*_t,r[15]=S*w+M*G+v*ht+N*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*h*f-r*o*d+n*h*d+s*o*u-n*l*u)+_*(+e*l*u-e*h*d+r*a*d-s*a*u+s*h*c-r*l*c)+g*(+e*h*f-e*o*u-r*a*f+n*a*u+r*o*c-n*h*c)+p*(-s*o*c-e*l*f+e*o*d+s*a*f-n*a*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],S=f*g*h-_*d*h+_*l*u-o*g*u-f*l*p+o*d*p,M=m*d*h-c*g*h-m*l*u+a*g*u+c*l*p-a*d*p,v=c*_*h-m*f*h+m*o*u-a*_*u-c*o*p+a*f*p,N=m*f*l-c*_*l-m*o*d+a*_*d+c*o*g-a*f*g,R=e*S+n*M+s*v+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=S*L,t[1]=(_*d*r-f*g*r-_*s*u+n*g*u+f*s*p-n*d*p)*L,t[2]=(o*g*r-_*l*r+_*s*h-n*g*h-o*s*p+n*l*p)*L,t[3]=(f*l*r-o*d*r-f*s*h+n*d*h+o*s*u-n*l*u)*L,t[4]=M*L,t[5]=(c*g*r-m*d*r+m*s*u-e*g*u-c*s*p+e*d*p)*L,t[6]=(m*l*r-a*g*r-m*s*h+e*g*h+a*s*p-e*l*p)*L,t[7]=(a*d*r-c*l*r+c*s*h-e*d*h-a*s*u+e*l*u)*L,t[8]=v*L,t[9]=(m*f*r-c*_*r-m*n*u+e*_*u+c*n*p-e*f*p)*L,t[10]=(a*_*r-m*o*r+m*n*h-e*_*h-a*n*p+e*o*p)*L,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*u-e*o*u)*L,t[12]=N*L,t[13]=(c*_*s-m*f*s+m*n*d-e*_*d-c*n*g+e*f*g)*L,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*g-e*o*g)*L,t[15]=(a*f*s-c*o*s+c*n*l-e*f*l-a*n*d+e*o*d)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,d=r*h,u=r*c,m=r*f,_=a*c,g=a*f,p=o*f,S=l*h,M=l*c,v=l*f,N=n.x,R=n.y,L=n.z;return s[0]=(1-(_+p))*N,s[1]=(u+v)*N,s[2]=(m-M)*N,s[3]=0,s[4]=(u-v)*R,s[5]=(1-(d+p))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+M)*L,s[9]=(g-S)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let h=1/r,c=1/a,f=1/o;return yn.elements[0]*=h,yn.elements[1]*=h,yn.elements[2]*=h,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,m;if(o===qn)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Vr)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn){let l=this.elements,h=1/(e-t),c=1/(n-s),f=1/(a-r),d=(e+t)*h,u=(n+s)*c,m,_;if(o===qn)m=(a+r)*f,_=-2*f;else if(o===Vr)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new O,yn=new _e,R0=new O(0,0,0),C0=new O(1,1,1),si=new O,fr=new O,an=new O,wc=new _e,Ac=new fi,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Tc=new O,Gi=new fi,kn=new _e,dr=new O,Ts=new O,P0=new O,L0=new fi,Ec=new O(1,0,0),Rc=new O(0,1,0),Cc=new O(0,0,1),Ic={type:"added"},D0={type:"removed"},Hi={type:"childadded",child:null},Va={type:"childremoved",child:null},Se=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new bn,n=new fi,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ts,dr,this.up):kn.lookAt(dr,Ts,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(kn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,P0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new O(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new O,Vn=new O,Ga=new O,Gn=new O,Wi=new O,Xi=new O,Pc=new O,Ha=new O,Wa=new O,Xa=new O,qa=new Ue,Ya=new Ue,Za=new Ue,bi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Vn.subVectors(n,e),Ga.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Vn),l=Mn.dot(Ga),h=Vn.dot(Vn),c=Vn.dot(Ga),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(h*l-o*c)*d,m=(a*c-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector(Za,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Vn.subVectors(t,e),Mn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Ha.subVectors(t,n);let l=Wi.dot(Ha),h=Xi.dot(Ha);if(l<=0&&h<=0)return e.copy(n);Wa.subVectors(t,s);let c=Wi.dot(Wa),f=Xi.dot(Wa);if(c>=0&&f<=c)return e.copy(s);let d=l*f-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Wi,a);Xa.subVectors(t,r);let u=Wi.dot(Xa),m=Xi.dot(Xa);if(m>=0&&u<=m)return e.copy(r);let _=u*h-l*m;if(_<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(Xi,o);let g=c*m-u*f;if(g<=0&&f-c>=0&&u-m>=0)return Pc.subVectors(r,s),o=(f-c)/(f-c+(u-m)),e.copy(s).addScaledVector(Pc,o);let p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},pr={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=ql(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$a(a,r,t+1/3),this.g=$a(a,r,t),this.b=$a(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ae.fromWorkingColorSpace(qe.copy(this),t),Math.round(Oe(qe.r*255,0,255))*65536+Math.round(Oe(qe.g*255,0,255))*256+Math.round(Oe(qe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ye){ae.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(pr);let n=Ds(ri.h,pr.h,e),s=Ds(ri.s,pr.s,e),r=Ds(ri.l,pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Gt;Gt.NAMES=Ih;var U0=0,Kn=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Li(),this.name="",this.blending=ts,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new O,mr=new yt,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var Yr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},N0=0,fn=new _e,Ja=new Se,qi=new O,on=new Jn,Es=new Jn,He=new O,xe=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(on.min,Es.min),on.expandByPoint(He),He.addVectors(on.max,Es.max),on.expandByPoint(He)):(on.expandByPoint(Es.min),on.expandByPoint(Es.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)He.fromBufferAttribute(o,h),l&&(qi.fromBufferAttribute(t,h),He.add(qi)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new O,l[A]=new O;let h=new O,c=new O,f=new O,d=new yt,u=new yt,m=new yt,_=new O,g=new O;function p(A,w,y){h.fromBufferAttribute(n,A),c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),c.sub(h),f.sub(h),u.sub(d),m.sub(d);let D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(D),g.copy(f).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(D),o[A].add(_),o[w].add(_),o[y].add(_),l[A].add(g),l[w].add(g),l[y].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){let y=S[A],D=y.start,V=y.count;for(let G=D,k=D+V;G<k;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new O,v=new O,N=new O,R=new O;function L(A){N.fromBufferAttribute(s,A),R.copy(N);let w=o[A];M.copy(w),M.sub(N.multiplyScalar(N.dot(w))).normalize(),v.crossVectors(R,w);let D=v.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,D)}for(let A=0,w=S.length;A<w;++A){let y=S[A],D=y.start,V=y.count;for(let G=D,k=D+V;G<k;G+=3)L(t.getX(G+0)),L(t.getX(G+1)),L(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,c=new O,f=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,f=o.normalized,d=new h.constructor(l.length*c),u=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*c;for(let p=0;p<c;p++)d[m++]=h[u++]}return new Ce(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){let d=h[c],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,d=h.length;f<d;f++){let u=h[f];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new _e,_i=new Xr,gr=new di,Dc=new O,_r=new O,xr=new O,vr=new O,Ka=new O,yr=new O,Uc=new O,Mr=new O,ne=class extends Se{constructor(t=new xe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],f=r[l];c!==0&&(Ka.fromBufferAttribute(f,t),a?yr.addScaledVector(Ka,c):yr.addScaledVector(Ka.sub(e),c))}e.add(yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(gr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(gr,Dc)===null||_i.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=S,N=M;v<N;v+=3){let R=o.getX(v),L=o.getX(v+1),A=o.getX(v+2);s=Sr(this,p,t,n,h,c,f,R,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let S=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Sr(this,a,t,n,h,c,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=S,N=M;v<N;v+=3){let R=v,L=v+1,A=v+2;s=Sr(this,p,t,n,h,c,f,R,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let S=g,M=g+1,v=g+2;s=Sr(this,a,t,n,h,c,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function F0(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Mr);return h<e.near||h>e.far?null:{distance:h,point:Mr.clone(),object:i}}function Sr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,_r),i.getVertexPosition(l,xr),i.getVertexPosition(h,vr);let c=F0(i,t,e,n,_r,xr,vr,Uc);if(c){let f=new O;bi.getBarycoord(Uc,_r,xr,vr,f),s&&(c.uv=bi.getInterpolatedAttribute(s,o,l,h,f,new yt)),r&&(c.uv1=bi.getInterpolatedAttribute(r,o,l,h,f,new yt)),a&&(c.normal=bi.getInterpolatedAttribute(a,o,l,h,f,new O),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new O,materialIndex:0};bi.getNormal(_r,xr,vr,d.normal),c.face=d,c.barycoord=f}return c}var Be=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(f,2));function m(_,g,p,S,M,v,N,R,L,A,w){let y=v/L,D=N/A,V=v/2,G=N/2,k=R/2,it=L+1,Y=A+1,ht=0,$=0,mt=new O;for(let _t=0;_t<Y;_t++){let Ct=_t*D-G;for(let It=0;It<it;It++){let Jt=It*y-V;mt[_]=Jt*S,mt[g]=Ct*M,mt[p]=k,h.push(mt.x,mt.y,mt.z),mt[_]=0,mt[g]=0,mt[p]=R>0?1:-1,c.push(mt.x,mt.y,mt.z),f.push(It/L),f.push(1-_t/A),ht+=1}}for(let _t=0;_t<A;_t++)for(let Ct=0;Ct<L;Ct++){let It=d+Ct+it*_t,Jt=d+Ct+it*(_t+1),q=d+(Ct+1)+it*(_t+1),ot=d+(Ct+1)+it*_t;l.push(It,Jt,ot),l.push(Jt,q,ot),$+=6}o.addGroup(u,$,w),u+=$,d+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var B0={clone:cs,merge:Je},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$r=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new O,Nc=new yt,Fc=new yt,Ke=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Fc),e.subVectors(Fc,Nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yi=-90,Zi=1,Qo=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Yi,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Yi,Zi,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Yi,Zi,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Yi,Zi,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Yi,Zi,t,e);l.layers=this.layers,this.add(l);let h=new Ke(Yi,Zi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jr=class extends nn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jo=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:li});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Ln),new Qo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qa=new O,V0=new O,G0=new jt,Wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qa.subVectors(n,e).cross(V0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G0.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new di,br=new O,Vs=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],f=s[6],d=s[7],u=s[8],m=s[9],_=s[10],g=s[11],p=s[12],S=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,d-h,g-u,v-p).normalize(),n[1].setComponents(l+r,d+h,g+u,v+p).normalize(),n[2].setComponents(l+a,d+c,g+m,v+S).normalize(),n[3].setComponents(l-a,d-c,g-m,v-S).normalize(),n[4].setComponents(l-o,d-f,g-_,v-M).normalize(),e===qn)n[5].setComponents(l+o,d+f,g+_,v+M).normalize();else if(e===Vr)n[5].setComponents(o,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let c=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,c);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var ze=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,f=t/o,d=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<c;p++){let S=p*d-a;for(let M=0;M<h;M++){let v=M*f-r;m.push(v,-S,0),_.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let M=S+h*p,v=S+h*(p+1),N=S+1+h*(p+1),R=S+1+h*p;u.push(M,v,R),u.push(v,N,R)}this.setIndex(u),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Hf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,td=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`#ifdef USE_MORPHTARGETS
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
#endif`,od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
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
#endif`,pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cd=`float getShadowMask() {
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Od=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xd=`uniform sampler2D t2D;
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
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
}`,Kd=`#if DEPTH_PACKING == 3200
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
}`,Qd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:$0,aomap_fragment:J0,aomap_pars_fragment:K0,batching_pars_vertex:Q0,batching_vertex:j0,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:af,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:ff,color_vertex:df,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:xf,emissivemap_fragment:vf,emissivemap_pars_fragment:yf,colorspace_fragment:Mf,colorspace_pars_fragment:Sf,envmap_fragment:bf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Af,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Ef,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:If,fog_pars_fragment:Pf,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Df,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Nf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Jf,map_fragment:Kf,map_pars_fragment:Qf,map_particle_fragment:jf,map_particle_pars_fragment:td,metalnessmap_fragment:ed,metalnessmap_pars_fragment:nd,morphinstance_vertex:id,morphcolor_vertex:sd,morphnormal_vertex:rd,morphtarget_pars_vertex:ad,morphtarget_vertex:od,normal_fragment_begin:ld,normal_fragment_maps:cd,normal_pars_fragment:hd,normal_pars_vertex:ud,normal_vertex:fd,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:pd,clearcoat_normal_fragment_maps:md,clearcoat_pars_fragment:gd,iridescence_pars_fragment:_d,opaque_fragment:xd,packing:vd,premultiplied_alpha_fragment:yd,project_vertex:Md,dithering_fragment:Sd,dithering_pars_fragment:bd,roughnessmap_fragment:wd,roughnessmap_pars_fragment:Ad,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ed,shadowmap_vertex:Rd,shadowmask_pars_fragment:Cd,skinbase_vertex:Id,skinning_pars_vertex:Pd,skinning_vertex:Ld,skinnormal_vertex:Dd,specularmap_fragment:Ud,specularmap_pars_fragment:Nd,tonemapping_fragment:Fd,tonemapping_pars_fragment:Od,transmission_fragment:Bd,transmission_pars_fragment:zd,uv_pars_fragment:kd,uv_pars_vertex:Vd,uv_vertex:Gd,worldpos_vertex:Hd,background_vert:Wd,background_frag:Xd,backgroundCube_vert:qd,backgroundCube_frag:Yd,cube_vert:Zd,cube_frag:$d,depth_vert:Jd,depth_frag:Kd,distanceRGBA_vert:Qd,distanceRGBA_frag:jd,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:M1,sprite_vert:S1,sprite_frag:b1},At={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Pn={basic:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Je([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Je([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Je([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Je([At.points,At.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Je([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Je([At.common,At.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Je([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Je([At.sprite,At.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Je([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Je([At.lights,At.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Pn.physical={uniforms:Je([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var wr={r:0,b:0,g:0},vi=new bn,w1=new _e;function A1(i,t,e,n,s,r,a){let o=new Gt(0),l=r===!0?0:1,h,c,f=null,d=0,u=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1,v=m(S);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===da)?(c===void 0&&(c=new ne(new Be(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:cs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),vi.copy(M.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(vi)),c.material.toneMapped=ae.getTransfer(v.colorSpace)!==fe,(f!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new ne(new ze(2,2),new cn({name:"BackgroundMaterial",uniforms:cs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=ae.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,M){S.getRGB(wr,Ph(i)),n.buffers.color.setClear(wr.r,wr.g,wr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:g}}function T1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,D,V,G,k){let it=!1,Y=f(G,V,D);r!==Y&&(r=Y,h(r.object)),it=u(y,G,V,k),it&&m(y,G,V,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,v(y,D,V,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function f(y,D,V){let G=V.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let it=k[D.id];it===void 0&&(it={},k[D.id]=it);let Y=it[G];return Y===void 0&&(Y=d(l()),it[G]=Y),Y}function d(y){let D=[],V=[],G=[];for(let k=0;k<e;k++)D[k]=0,V[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:G,object:y,attributes:{},index:null}}function u(y,D,V,G){let k=r.attributes,it=D.attributes,Y=0,ht=V.getAttributes();for(let $ in ht)if(ht[$].location>=0){let _t=k[$],Ct=it[$];if(Ct===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),_t===void 0||_t.attribute!==Ct||Ct&&_t.data!==Ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function m(y,D,V,G){let k={},it=D.attributes,Y=0,ht=V.getAttributes();for(let $ in ht)if(ht[$].location>=0){let _t=it[$];_t===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));let Ct={};Ct.attribute=_t,_t&&_t.data&&(Ct.data=_t.data),k[$]=Ct,Y++}r.attributes=k,r.attributesNum=Y,r.index=G}function _(){let y=r.newAttributes;for(let D=0,V=y.length;D<V;D++)y[D]=0}function g(y){p(y,0)}function p(y,D){let V=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;V[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),k[y]!==D&&(i.vertexAttribDivisor(y,D),k[y]=D)}function S(){let y=r.newAttributes,D=r.enabledAttributes;for(let V=0,G=D.length;V<G;V++)D[V]!==y[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function M(y,D,V,G,k,it,Y){Y===!0?i.vertexAttribIPointer(y,D,V,k,it):i.vertexAttribPointer(y,D,V,G,k,it)}function v(y,D,V,G){_();let k=G.attributes,it=V.getAttributes(),Y=D.defaultAttributeValues;for(let ht in it){let $=it[ht];if($.location>=0){let mt=k[ht];if(mt===void 0&&(ht==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),ht==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),mt!==void 0){let _t=mt.normalized,Ct=mt.itemSize,It=t.get(mt);if(It===void 0)continue;let Jt=It.buffer,q=It.type,ot=It.bytesPerElement,wt=q===i.INT||q===i.UNSIGNED_INT||mt.gpuType===Bl;if(mt.isInterleavedBufferAttribute){let dt=mt.data,Ot=dt.stride,qt=mt.offset;if(dt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<$.locationSize;Nt++)p($.location+Nt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)g($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Nt=0;Nt<$.locationSize;Nt++)M($.location+Nt,Ct/$.locationSize,q,_t,Ot*ot,(qt+Ct/$.locationSize*Nt)*ot,wt)}else{if(mt.isInstancedBufferAttribute){for(let dt=0;dt<$.locationSize;dt++)p($.location+dt,mt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let dt=0;dt<$.locationSize;dt++)g($.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let dt=0;dt<$.locationSize;dt++)M($.location+dt,Ct/$.locationSize,q,_t,Ct*ot,Ct/$.locationSize*dt*ot,wt)}}else if(Y!==void 0){let _t=Y[ht];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}S()}function N(){A();for(let y in n){let D=n[y];for(let V in D){let G=D[V];for(let k in G)c(G[k].object),delete G[k];delete D[V]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let V in D){let G=D[V];for(let k in G)c(G[k].object),delete G[k];delete D[V]}delete n[y.id]}function L(y){for(let D in n){let V=n[D];if(V[y.id]===void 0)continue;let G=V[y.id];for(let k in G)c(G[k].object),delete G[k];delete V[y.id]}}function A(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function E1(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function o(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let u=0;for(let m=0;m<f;m++)u+=c[m];e.update(u,n,1)}function l(h,c,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<h.length;m++)a(h[m],c[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=c[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function R1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Sn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let A=L===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Zn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Dn&&!A)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:N,maxSamples:R}}function C1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=c(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let S=r?0:n,M=S*4,v=p.clippingState||null;l.value=v,v=c(m,d,M,u);for(let N=0;N!==M;++N)v[N]=e[N];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,d,u,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=u+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=u;M!==_;++M,v+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function I1(i){let t=new WeakMap;function e(a,o){return o===vo?a.mapping=rs:o===yo&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===vo||o===yo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new jo(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,Oc=[.125,.215,.35,.446,.526,.582],wi=20,ja=new Kr,Bc=new Gt,to=null,eo=0,no=0,io=!1,Mi=(1+Math.sqrt(5))/2,$i=1/Mi,zc=[new O(-Mi,$i,0),new O(Mi,$i,0),new O(-$i,0,Mi),new O($i,0,Mi),new O(0,Mi,-$i),new O(0,Mi,$i),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,no),this._renderer.xr.enabled=io,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ks,format:Sn,colorSpace:ds,depthBuffer:!1},s=kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=L1(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,s){let o=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(Bc),c.toneMapping=ci,c.autoClear=!1;let u=new wn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new ne(new Be,u),_=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(Bc),_=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let M=this._cubeSize;Ar(s,S*M,p>2?M:0,M,M),c.setRenderTarget(s),_&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=d,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new ne(this._lodPlanes[s],h),d=h.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*wi-1),_=r/m,g=isFinite(r)?1+Math.floor(c*_):wi;g>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wi}`);let p=[],S=0;for(let L=0;L<wi;++L){let A=L/_,w=Math.exp(-A*A/2);p.push(w),L===0?S+=w:L<g&&(S+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],N=3*v*(s>M-Qi?s-M+Qi:0),R=4*(this._cubeSize-v);Ar(e,N,R,3*v,2*v),l.setRenderTarget(e),l.render(f,ja)}};function P1(i){let t=[],e=[],n=[],s=i,r=i-Qi+1+Oc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Qi?l=Oc[a-i+Qi-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,f=1+h,d=[c,c,f,c,f,f,c,c,f,f,c,f],u=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*u),M=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let R=0;R<u;R++){let L=R%3*2/3-1,A=R>2?0:-1,w=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];S.set(w,_*m*R),M.set(d,g*m*R);let y=[R,R,R,R,R,R];v.set(y,p*m*R)}let N=new xe;N.setAttribute("position",new Ce(S,_)),N.setAttribute("uv",new Ce(M,g)),N.setAttribute("faceIndex",new Ce(v,p)),t.push(N),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kc(i,t,e){let n=new $n(i,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L1(i,t,e){let n=new Float32Array(wi),s=new O(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Vc(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Gc(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function D1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===vo||l===yo,c=l===rs||l===as;if(h||c){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new hs(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return h&&u&&u.height>0||c&&u&&s(u)?(e===null&&(e=new hs(i)),f=h?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function U1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let _=u[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function h(f){let d=[],u=f.index,m=f.attributes.position,_=0;if(u!==null){let S=u.array;_=u.version;for(let M=0,v=S.length;M<v;M+=3){let N=S[M+0],R=S[M+1],L=S[M+2];d.push(N,R,R,L,L,N)}}else if(m!==void 0){let S=m.array;_=m.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let N=M+0,R=M+1,L=M+2;d.push(N,R,R,L,L,N)}}else return;let g=new(Ch(d)?Zr:Yr)(d,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function c(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function F1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function h(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function c(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)h(d[p]/a,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function O1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B1(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==f){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;u===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*N*4*f),L=new Wr(R,v,N,f);L.type=Dn,L.needsUpdate=!0;let A=M*4;for(let y=0;y<f;y++){let D=g[y],V=p[y],G=S[y],k=v*N*4*y;for(let it=0;it<D.count;it++){let Y=it*A;u===!0&&(s.fromBufferAttribute(D,it),R[k+Y+0]=s.x,R[k+Y+1]=s.y,R[k+Y+2]=s.z,R[k+Y+3]=0),m===!0&&(s.fromBufferAttribute(V,it),R[k+Y+4]=s.x,R[k+Y+5]=s.y,R[k+Y+6]=s.z,R[k+Y+7]=0),_===!0&&(s.fromBufferAttribute(G,it),R[k+Y+8]=s.x,R[k+Y+9]=s.y,R[k+Y+10]=s.z,R[k+Y+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new yt(v,N)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<h.length;_++)u+=h[_];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Qr=class extends nn{constructor(t,e,n,s,r,a,o,l,h,c=es){if(c!==es&&c!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===es&&(n=Ti),n===void 0&&c===ls&&(n=os),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dh=new nn,Hc=new Qr(1,1),Uh=new Wr,Nh=new Ko,Fh=new Jr,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),Zc=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),Ve(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),Ve(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),Ve(e,n)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hc.compareFunction=Rh,r=Hc):r=Dh,e.setTexture2D(t||r,s)}function np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fh,s)}function sp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function rp(i){switch(i){case 5126:return k1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}function ap(i,t){i.uniform1fv(this.addr,t)}function op(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function lp(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function cp(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function hp(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function up(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fp(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dp(i,t){i.uniform1iv(this.addr,t)}function pp(i,t){i.uniform2iv(this.addr,t)}function mp(i,t){i.uniform3iv(this.addr,t)}function gp(i,t){i.uniform4iv(this.addr,t)}function _p(i,t){i.uniform1uiv(this.addr,t)}function xp(i,t){i.uniform2uiv(this.addr,t)}function vp(i,t){i.uniform3uiv(this.addr,t)}function yp(i,t){i.uniform4uiv(this.addr,t)}function Mp(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dh,r[a])}function Sp(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nh,r[a])}function bp(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fh,r[a])}function wp(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uh,r[a])}function Ap(i){switch(i){case 5126:return ap;case 35664:return op;case 35665:return lp;case 35666:return cp;case 35674:return hp;case 35675:return up;case 35676:return fp;case 5124:case 35670:return dp;case 35667:case 35671:return pp;case 35668:case 35672:return mp;case 35669:case 35673:return gp;case 5125:return _p;case 36294:return xp;case 36295:return vp;case 36296:return yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Mp;case 35679:case 36299:case 36307:return Sp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return wp}}var tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rp(e.type)}},el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ap(e.type)}},nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},so=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function Tp(i,t,e){let n=i.name,s=n.length;for(so.lastIndex=0;;){let r=so.exec(n),a=so.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){$c(e,h===void 0?new tl(o,i,t):new el(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new nl(o),$c(e,f)),e=f}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Tp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ep=37297,Rp=0;function Cp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kc=new jt;function Ip(i){ae._getMatrix(Kc,ae.workingColorSpace,i);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cp(i.getShaderSource(t),a)}else return s}function Pp(i,t){let e=Ip(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lp(i,t){let e;switch(t){case Gu:e="Linear";break;case Hu:e="Reinhard";break;case Wu:e="Cineon";break;case Ol:e="ACESFilmic";break;case qu:e="AgX";break;case Yu:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tr=new O;function Dp(){ae.getLuminanceCoefficients(Tr);let i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Up(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Np(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ps(i){return i!==""}function jc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Op=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(Op,zp)}var Bp=new Map;function zp(i,t){let e=ee[t];if(e===void 0){let n=Bp.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}var kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(kp,Vp)}function Vp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function Xp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function qp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gp(e),h=Hp(e),c=Wp(e),f=Xp(e),d=qp(e),u=Up(e),m=Np(r),_=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ps).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ee.tonemapping_pars_fragment:"",e.toneMapping!==ci?Lp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Pp("linearToOutputTexel",e.outputColorSpace),Dp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=il(a),a=jc(a,e),a=th(a,e),o=il(o),o=jc(o,e),o=th(o,e),a=eh(a),o=eh(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+a,v=S+p+o,N=Jc(s,s.VERTEX_SHADER,M),R=Jc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,N),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(N).trim(),k=s.getShaderInfoLog(R).trim(),it=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,R);else{let ht=Qc(s,N,"vertex"),$=Qc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+ht+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||k==="")&&(Y=!1);Y&&(D.diagnostics={runnable:it,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(N),s.deleteShader(R),A=new is(s,_),w=Fp(s,_)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Ep)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=R,this}var Zp=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rl(t),e.set(t,n)),n}},rl=class{constructor(t){this.id=Zp++,this.code=t,this.usedTimes=0}};function $p(i,t,e,n,s,r,a){let o=new qr,l=new sl,h=new Set,c=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,y,D,V,G){let k=V.fog,it=G.geometry,Y=w.isMeshStandardMaterial?V.environment:null,ht=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),$=ht&&ht.mapping===da?ht.image.height:null,mt=m[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let _t=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ct=_t!==void 0?_t.length:0,It=0;it.morphAttributes.position!==void 0&&(It=1),it.morphAttributes.normal!==void 0&&(It=2),it.morphAttributes.color!==void 0&&(It=3);let Jt,q,ot,wt;if(mt){let at=Pn[mt];Jt=at.vertexShader,q=at.fragmentShader}else Jt=w.vertexShader,q=w.fragmentShader,l.update(w),ot=l.getVertexShaderID(w),wt=l.getFragmentShaderID(w);let dt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),qt=G.isInstancedMesh===!0,Nt=G.isBatchedMesh===!0,te=!!w.map,lt=!!w.matcap,pt=!!ht,P=!!w.aoMap,Ft=!!w.lightMap,ft=!!w.bumpMap,Tt=!!w.normalMap,gt=!!w.displacementMap,Wt=!!w.emissiveMap,Et=!!w.metalnessMap,E=!!w.roughnessMap,b=w.anisotropy>0,X=w.clearcoat>0,tt=w.dispersion>0,ct=w.iridescence>0,rt=w.sheen>0,Rt=w.transmission>0,bt=b&&!!w.anisotropyMap,H=X&&!!w.clearcoatMap,j=X&&!!w.clearcoatNormalMap,et=X&&!!w.clearcoatRoughnessMap,Mt=ct&&!!w.iridescenceMap,Dt=ct&&!!w.iridescenceThicknessMap,Ut=rt&&!!w.sheenColorMap,xt=rt&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Yt=!!w.specularColorMap,Xt=!!w.specularIntensityMap,C=Rt&&!!w.transmissionMap,st=Rt&&!!w.thicknessMap,Z=!!w.gradientMap,x=!!w.alphaMap,I=w.alphaTest>0,U=!!w.alphaHash,F=!!w.extensions,W=ci;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(W=i.toneMapping);let Q={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:Jt,fragmentShader:q,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Nt,batchingColor:Nt&&G._colorsTexture!==null,instancing:qt,instancingColor:qt&&G.instanceColor!==null,instancingMorph:qt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:lt,envMap:pt,envMapMode:pt&&ht.mapping,envMapCubeUVHeight:$,aoMap:P,lightMap:Ft,bumpMap:ft,normalMap:Tt,displacementMap:d&&gt,emissiveMap:Wt,normalMapObjectSpace:Tt&&w.normalMapType===Ku,normalMapTangentSpace:Tt&&w.normalMapType===Xl,metalnessMap:Et,roughnessMap:E,anisotropy:b,anisotropyMap:bt,clearcoat:X,clearcoatMap:H,clearcoatNormalMap:j,clearcoatRoughnessMap:et,dispersion:tt,iridescence:ct,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:rt,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:$t,specularColorMap:Yt,specularIntensityMap:Xt,transmission:Rt,transmissionMap:C,thicknessMap:st,gradientMap:Z,opaque:w.transparent===!1&&w.blending===ts&&w.alphaToCoverage===!1,alphaMap:x,alphaTest:I,alphaHash:U,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:Ft&&_(w.lightMap.channel),bumpMapUv:ft&&_(w.bumpMap.channel),normalMapUv:Tt&&_(w.normalMap.channel),displacementMapUv:gt&&_(w.displacementMap.channel),emissiveMapUv:Wt&&_(w.emissiveMap.channel),metalnessMapUv:Et&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:bt&&_(w.anisotropyMap.channel),clearcoatMapUv:H&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:j&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(w.sheenRoughnessMap.channel),specularMapUv:$t&&_(w.specularMap.channel),specularColorMapUv:Yt&&_(w.specularColorMap.channel),specularIntensityMapUv:Xt&&_(w.specularIntensityMap.channel),transmissionMapUv:C&&_(w.transmissionMap.channel),thicknessMapUv:st&&_(w.thicknessMap.channel),alphaMapUv:x&&_(w.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Tt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!it.attributes.uv&&(te||x),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ot,skinning:G.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:F&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F&&w.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Q.vertexUv1s=h.has(1),Q.vertexUv2s=h.has(2),Q.vertexUv3s=h.has(3),h.clear(),Q}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let y=m[w.type],D;if(y){let V=Pn[y];D=B0.clone(V.uniforms)}else D=w.uniforms;return D}function N(w,y){let D;for(let V=0,G=c.length;V<G;V++){let k=c[V];if(k.cacheKey===y){D=k,++D.usedTimes;break}}return D===void 0&&(D=new Yp(i,y,w,r),c.push(D)),D}function R(w){if(--w.usedTimes===0){let y=c.indexOf(w);c[y]=c[c.length-1],c.pop(),w.destroy()}}function L(w){l.remove(w)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:N,releaseProgram:R,releaseShaderCache:L,programs:c,dispose:A}}function Jp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function o(f,d,u,m,_,g){let p=a(f,d,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,_,g){let p=a(f,d,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,d){e.length>1&&e.sort(f||Kp),n.length>1&&n.sort(d||ih),s.length>1&&s.sort(d||ih)}function c(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Qp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function tm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var em=0;function nm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function im(i){let t=new jp,e=tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new O);let s=new O,r=new _e,a=new _e;function o(h){let c=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,S=0,M=0,v=0,N=0,R=0,L=0;h.sort(nm);for(let w=0,y=h.length;w<y;w++){let D=h[w],V=D.color,G=D.intensity,k=D.distance,it=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=V.r*G,f+=V.g*G,d+=V.b*G;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],G);L++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ht=D.shadow,$=e.get(D);$.shadowIntensity=ht.intensity,$.shadowBias=ht.bias,$.shadowNormalBias=ht.normalBias,$.shadowRadius=ht.radius,$.shadowMapSize=ht.mapSize,n.directionalShadow[u]=$,n.directionalShadowMap[u]=it,n.directionalShadowMatrix[u]=D.shadow.matrix,S++}n.directional[u]=Y,u++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(V).multiplyScalar(G),Y.distance=k,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[_]=Y;let ht=D.shadow;if(D.map&&(n.spotLightMap[N]=D.map,N++,ht.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=ht.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=ht.intensity,$.shadowBias=ht.bias,$.shadowNormalBias=ht.normalBias,$.shadowRadius=ht.radius,$.shadowMapSize=ht.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=it,v++}_++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(V).multiplyScalar(G),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=Y,g++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ht=D.shadow,$=e.get(D);$.shadowIntensity=ht.intensity,$.shadowBias=ht.bias,$.shadowNormalBias=ht.normalBias,$.shadowRadius=ht.radius,$.shadowMapSize=ht.mapSize,$.shadowCameraNear=ht.camera.near,$.shadowCameraFar=ht.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(G),Y.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==u||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==N||A.numLightProbes!==L)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+N-R,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,A.directionalLength=u,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=N,A.numLightProbes=L,n.version=em++)}function l(h,c){let f=0,d=0,u=0,m=0,_=0,g=c.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let M=h[p];if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function rh(i){let t=new im(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rh(i),t.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var al=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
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
}`;function om(i,t,e){let n=new Vs,s=new yt,r=new yt,a=new Ue,o=new al({depthPacking:Ju}),l=new ol,h={},c=e.maxTextureSize,f={[hi]:Ze,[Ze]:hi,[De]:De},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:rm,fragmentShader:am}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new xe;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(R,L,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=p!==Hn&&this.type===Hn,k=p===Hn&&this.type!==Hn;for(let it=0,Y=R.length;it<Y;it++){let ht=R[it],$=ht.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let mt=$.getFrameExtents();if(s.multiply(mt),r.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/mt.x),s.x=r.x*mt.x,$.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/mt.y),s.y=r.y*mt.y,$.mapSize.y=r.y)),$.map===null||G===!0||k===!0){let Ct=this.type!==Hn?{minFilter:ln,magFilter:ln}:{};$.map!==null&&$.map.dispose(),$.map=new $n(s.x,s.y,Ct),$.map.texture.name=ht.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let _t=$.getViewportCount();for(let Ct=0;Ct<_t;Ct++){let It=$.getViewport(Ct);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),V.viewport(a),$.updateMatrices(ht,Ct),n=$.getFrustum(),v(L,A,$.camera,ht,this.type)}$.isPointLightShadow!==!0&&this.type===Hn&&S($,A),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,D)};function S(R,L){let A=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,A,d,_,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,A,u,_,null)}function M(R,L,A,w){let y=null,D=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=A.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let V=y.uuid,G=L.uuid,k=h[V];k===void 0&&(k={},h[V]=k);let it=k[G];it===void 0&&(it=y.clone(),k[G]=it,L.addEventListener("dispose",N)),y=it}if(y.visible=L.visible,y.wireframe=L.wireframe,w===Hn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:f[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=A}return y}function v(R,L,A,w,y){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let G=t.update(R),k=R.material;if(Array.isArray(k)){let it=G.groups;for(let Y=0,ht=it.length;Y<ht;Y++){let $=it[Y],mt=k[$.materialIndex];if(mt&&mt.visible){let _t=M(R,mt,w,y);R.onBeforeShadow(i,R,L,A,G,_t,$),i.renderBufferDirect(A,null,G,_t,R,$),R.onAfterShadow(i,R,L,A,G,_t,$)}}}else if(k.visible){let it=M(R,k,w,y);R.onBeforeShadow(i,R,L,A,G,it,null),i.renderBufferDirect(A,null,G,it,R,null),R.onAfterShadow(i,R,L,A,G,it,null)}}let V=R.children;for(let G=0,k=V.length;G<k;G++)v(V[G],L,A,w,y)}function N(R){R.target.removeEventListener("dispose",N);for(let A in h){let w=h[A],y=R.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var lm={[uo]:fo,[po]:_o,[mo]:xo,[ss]:go,[fo]:uo,[_o]:po,[xo]:mo,[go]:ss};function cm(i,t){function e(){let C=!1,st=new Ue,Z=null,x=new Ue(0,0,0,0);return{setMask:function(I){Z!==I&&!C&&(i.colorMask(I,I,I,I),Z=I)},setLocked:function(I){C=I},setClear:function(I,U,F,W,Q){Q===!0&&(I*=W,U*=W,F*=W),st.set(I,U,F,W),x.equals(st)===!1&&(i.clearColor(I,U,F,W),x.copy(st))},reset:function(){C=!1,Z=null,x.set(-1,0,0,0)}}}function n(){let C=!1,st=!1,Z=null,x=null,I=null;return{setReversed:function(U){if(st!==U){let F=t.get("EXT_clip_control");st?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT);let W=I;I=null,this.setClear(W)}st=U},getReversed:function(){return st},setTest:function(U){U?dt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(U){Z!==U&&!C&&(i.depthMask(U),Z=U)},setFunc:function(U){if(st&&(U=lm[U]),x!==U){switch(U){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}x=U}},setLocked:function(U){C=U},setClear:function(U){I!==U&&(st&&(U=1-U),i.clearDepth(U),I=U)},reset:function(){C=!1,Z=null,x=null,I=null,st=!1}}}function s(){let C=!1,st=null,Z=null,x=null,I=null,U=null,F=null,W=null,Q=null;return{setTest:function(at){C||(at?dt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(at){st!==at&&!C&&(i.stencilMask(at),st=at)},setFunc:function(at,ut,nt){(Z!==at||x!==ut||I!==nt)&&(i.stencilFunc(at,ut,nt),Z=at,x=ut,I=nt)},setOp:function(at,ut,nt){(U!==at||F!==ut||W!==nt)&&(i.stencilOp(at,ut,nt),U=at,F=ut,W=nt)},setLocked:function(at){C=at},setClear:function(at){Q!==at&&(i.clearStencil(at),Q=at)},reset:function(){C=!1,st=null,Z=null,x=null,I=null,U=null,F=null,W=null,Q=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,M=null,v=null,N=null,R=null,L=new Gt(0,0,0),A=0,w=!1,y=null,D=null,V=null,G=null,k=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ht=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ht>=1):$.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ht>=2);let mt=null,_t={},Ct=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Jt=new Ue().fromArray(Ct),q=new Ue().fromArray(It);function ot(C,st,Z,x){let I=new Uint8Array(4),U=i.createTexture();i.bindTexture(C,U),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<Z;F++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,x,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(st+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return U}let wt={};wt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(ss),ft(!1),Tt(oc),dt(i.CULL_FACE),P(li);function dt(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function Ot(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function qt(C,st){return f[C]!==st?(i.bindFramebuffer(C,st),f[C]=st,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Nt(C,st){let Z=u,x=!1;if(C){Z=d.get(st),Z===void 0&&(Z=[],d.set(st,Z));let I=C.textures;if(Z.length!==I.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let U=0,F=I.length;U<F;U++)Z[U]=i.COLOR_ATTACHMENT0+U;Z.length=I.length,x=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,x=!0);x&&i.drawBuffers(Z)}function te(C){return m!==C?(i.useProgram(C),m=C,!0):!1}let lt={[Si]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};lt[Au]=i.MIN,lt[Tu]=i.MAX;let pt={[Eu]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(C,st,Z,x,I,U,F,W,Q,at){if(C===li){_===!0&&(Ot(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),C!==Su){if(C!==g||at!==w){if((p!==Si||v!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,v=Si),at)switch(C){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}S=null,M=null,N=null,R=null,L.set(0,0,0),A=0,g=C,w=at}return}I=I||st,U=U||Z,F=F||x,(st!==p||I!==v)&&(i.blendEquationSeparate(lt[st],lt[I]),p=st,v=I),(Z!==S||x!==M||U!==N||F!==R)&&(i.blendFuncSeparate(pt[Z],pt[x],pt[U],pt[F]),S=Z,M=x,N=U,R=F),(W.equals(L)===!1||Q!==A)&&(i.blendColor(W.r,W.g,W.b,Q),L.copy(W),A=Q),g=C,w=!1}function Ft(C,st){C.side===De?Ot(i.CULL_FACE):dt(i.CULL_FACE);let Z=C.side===Ze;st&&(Z=!Z),ft(Z),C.blending===ts&&C.transparent===!1?P(li):P(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let x=C.stencilWrite;o.setTest(x),x&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Wt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function Tt(C){C!==yu?(dt(i.CULL_FACE),C!==D&&(C===oc?i.cullFace(i.BACK):C===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),D=C}function gt(C){C!==V&&(Y&&i.lineWidth(C),V=C)}function Wt(C,st,Z){C?(dt(i.POLYGON_OFFSET_FILL),(G!==st||k!==Z)&&(i.polygonOffset(st,Z),G=st,k=Z)):Ot(i.POLYGON_OFFSET_FILL)}function Et(C){C?dt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function E(C){C===void 0&&(C=i.TEXTURE0+it-1),mt!==C&&(i.activeTexture(C),mt=C)}function b(C,st,Z){Z===void 0&&(mt===null?Z=i.TEXTURE0+it-1:Z=mt);let x=_t[Z];x===void 0&&(x={type:void 0,texture:void 0},_t[Z]=x),(x.type!==C||x.texture!==st)&&(mt!==Z&&(i.activeTexture(Z),mt=Z),i.bindTexture(C,st||wt[C]),x.type=C,x.texture=st)}function X(){let C=_t[mt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function H(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ut(C){Jt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Jt.copy(C))}function xt(C){q.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function $t(C,st){let Z=h.get(st);Z===void 0&&(Z=new WeakMap,h.set(st,Z));let x=Z.get(C);x===void 0&&(x=i.getUniformBlockIndex(st,C.name),Z.set(C,x))}function Yt(C,st){let x=h.get(st).get(C);l.get(st)!==x&&(i.uniformBlockBinding(st,x,C.__bindingPointIndex),l.set(st,x))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},mt=null,_t={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,M=null,v=null,N=null,R=null,L=new Gt(0,0,0),A=0,w=!1,y=null,D=null,V=null,G=null,k=null,Jt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ot,bindFramebuffer:qt,drawBuffers:Nt,useProgram:te,setBlending:P,setMaterial:Ft,setFlipSided:ft,setCullFace:Tt,setLineWidth:gt,setPolygonOffset:Wt,setScissorTest:Et,activeTexture:E,bindTexture:b,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:ct,texImage2D:Mt,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:Yt,texStorage2D:j,texStorage3D:et,texSubImage2D:rt,texSubImage3D:Rt,compressedTexSubImage2D:bt,compressedTexSubImage3D:H,scissor:Ut,viewport:xt,reset:Xt}}function ah(i,t,e,n){let s=hm(n);switch(e){case Sh:return i*t;case wh:return i*t;case Ah:return i*t*2;case Vl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:case Ao:return Math.max(i,16)*Math.max(t,8)/4;case So:case wo:return Math.max(i,8)*Math.max(t,8)/2;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eh:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(i){switch(i){case Zn:case vh:return{byteLength:1,components:1};case zs:case yh:case Ks:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case Ti:case Bl:case Dn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function um(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,c=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return u?new OffscreenCanvas(E,b):Gr("canvas")}function _(E,b,X){let tt=1,ct=Et(E);if((ct.width>X||ct.height>X)&&(tt=X/Math.max(ct.width,ct.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(tt*ct.width),Rt=Math.floor(tt*ct.height);f===void 0&&(f=m(rt,Rt));let bt=b?m(rt,Rt):f;return bt.width=rt,bt.height=Rt,bt.getContext("2d").drawImage(E,0,0,rt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+Rt+")."),bt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,X,tt,ct=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let rt=b;if(b===i.RED&&(X===i.FLOAT&&(rt=i.R32F),X===i.HALF_FLOAT&&(rt=i.R16F),X===i.UNSIGNED_BYTE&&(rt=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.R8UI),X===i.UNSIGNED_SHORT&&(rt=i.R16UI),X===i.UNSIGNED_INT&&(rt=i.R32UI),X===i.BYTE&&(rt=i.R8I),X===i.SHORT&&(rt=i.R16I),X===i.INT&&(rt=i.R32I)),b===i.RG&&(X===i.FLOAT&&(rt=i.RG32F),X===i.HALF_FLOAT&&(rt=i.RG16F),X===i.UNSIGNED_BYTE&&(rt=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RG8UI),X===i.UNSIGNED_SHORT&&(rt=i.RG16UI),X===i.UNSIGNED_INT&&(rt=i.RG32UI),X===i.BYTE&&(rt=i.RG8I),X===i.SHORT&&(rt=i.RG16I),X===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),X===i.UNSIGNED_INT&&(rt=i.RGB32UI),X===i.BYTE&&(rt=i.RGB8I),X===i.SHORT&&(rt=i.RGB16I),X===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),X===i.UNSIGNED_INT&&(rt=i.RGBA32UI),X===i.BYTE&&(rt=i.RGBA8I),X===i.SHORT&&(rt=i.RGBA16I),X===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),b===i.RGBA){let Rt=ct?pa:ae.getTransfer(tt);X===i.FLOAT&&(rt=i.RGBA32F),X===i.HALF_FLOAT&&(rt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(rt=Rt===fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(E,b){let X;return E?b===null||b===Ti||b===os?X=i.DEPTH24_STENCIL8:b===Dn?X=i.DEPTH32F_STENCIL8:b===zs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===os?X=i.DEPTH_COMPONENT24:b===Dn?X=i.DEPTH_COMPONENT32F:b===zs&&(X=i.DEPTH_COMPONENT16),X}function N(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function R(E){let b=E.target;b.removeEventListener("dispose",R),A(b),b.isVideoTexture&&c.delete(b)}function L(E){let b=E.target;b.removeEventListener("dispose",L),y(b)}function A(E){let b=n.get(E);if(b.__webglInit===void 0)return;let X=E.source,tt=d.get(X);if(tt){let ct=tt[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(E),Object.keys(tt).length===0&&d.delete(X)}n.remove(E)}function w(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let X=E.source,tt=d.get(X);delete tt[b.__cacheKey],a.memory.textures--}function y(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ct=0;ct<b.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=E.textures;for(let tt=0,ct=X.length;tt<ct;tt++){let rt=n.get(X[tt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(X[tt])}n.remove(E)}let D=0;function V(){D=0}function G(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function k(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function it(E,b){let X=n.get(E);if(E.isVideoTexture&&gt(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){let tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,E,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function Y(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){q(X,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function ht(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){q(X,E,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function $(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){ot(X,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let mt={[Bs]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},_t={[ln]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Ct={[Qu]:i.NEVER,[s0]:i.ALWAYS,[ju]:i.LESS,[Rh]:i.LEQUAL,[t0]:i.EQUAL,[i0]:i.GEQUAL,[e0]:i.GREATER,[n0]:i.NOTEQUAL};function It(E,b){if(b.type===Dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ln||b.magFilter===Pa||b.magFilter===ar||b.magFilter===Xn||b.minFilter===Ln||b.minFilter===Pa||b.minFilter===ar||b.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,mt[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,mt[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,mt[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==ar&&b.minFilter!==Xn||b.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(E,b){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R));let tt=b.source,ct=d.get(tt);ct===void 0&&(ct={},d.set(tt,ct));let rt=k(b);if(rt!==E.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ct[rt].usedTimes++;let Rt=ct[E.__cacheKey];Rt!==void 0&&(ct[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(b)),E.__cacheKey=rt,E.__webglTexture=ct[rt].texture}return X}function q(E,b,X){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let ct=Jt(E,b),rt=b.source;e.bindTexture(tt,E.__webglTexture,i.TEXTURE0+X);let Rt=n.get(rt);if(rt.version!==Rt.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let bt=ae.getPrimaries(ae.workingColorSpace),H=b.colorSpace===oi?null:ae.getPrimaries(b.colorSpace),j=b.colorSpace===oi||bt===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let et=_(b.image,!1,s.maxTextureSize);et=Wt(b,et);let Mt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),Ut=M(b.internalFormat,Mt,Dt,b.colorSpace,b.isVideoTexture);It(tt,b);let xt,$t=b.mipmaps,Yt=b.isVideoTexture!==!0,Xt=Rt.__version===void 0||ct===!0,C=rt.dataReady,st=N(b,et);if(b.isDepthTexture)Ut=v(b.format===ls,b.type),Xt&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Ut,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Ut,et.width,et.height,0,Mt,Dt,null));else if(b.isDataTexture)if($t.length>0){Yt&&Xt&&e.texStorage2D(i.TEXTURE_2D,st,Ut,$t[0].width,$t[0].height);for(let Z=0,x=$t.length;Z<x;Z++)xt=$t[Z],Yt?C&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,Mt,Dt,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Ut,xt.width,xt.height,0,Mt,Dt,xt.data);b.generateMipmaps=!1}else Yt?(Xt&&e.texStorage2D(i.TEXTURE_2D,st,Ut,et.width,et.height),C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,Mt,Dt,et.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,et.width,et.height,0,Mt,Dt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Ut,$t[0].width,$t[0].height,et.depth);for(let Z=0,x=$t.length;Z<x;Z++)if(xt=$t[Z],b.format!==Sn)if(Mt!==null)if(Yt){if(C)if(b.layerUpdates.size>0){let I=ah(xt.width,xt.height,b.format,b.type);for(let U of b.layerUpdates){let F=xt.data.subarray(U*I/xt.data.BYTES_PER_ELEMENT,(U+1)*I/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,U,xt.width,xt.height,1,Mt,F)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,et.depth,Mt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ut,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,et.depth,Mt,Dt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ut,xt.width,xt.height,et.depth,0,Mt,Dt,xt.data)}else{Yt&&Xt&&e.texStorage2D(i.TEXTURE_2D,st,Ut,$t[0].width,$t[0].height);for(let Z=0,x=$t.length;Z<x;Z++)xt=$t[Z],b.format!==Sn?Mt!==null?Yt?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?C&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,Mt,Dt,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Ut,xt.width,xt.height,0,Mt,Dt,xt.data)}else if(b.isDataArrayTexture)if(Yt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Ut,et.width,et.height,et.depth),C)if(b.layerUpdates.size>0){let Z=ah(et.width,et.height,b.format,b.type);for(let x of b.layerUpdates){let I=et.data.subarray(x*Z/et.data.BYTES_PER_ELEMENT,(x+1)*Z/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,x,et.width,et.height,1,Mt,Dt,I)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,Dt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,et.width,et.height,et.depth,0,Mt,Dt,et.data);else if(b.isData3DTexture)Yt?(Xt&&e.texStorage3D(i.TEXTURE_3D,st,Ut,et.width,et.height,et.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,Dt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,et.width,et.height,et.depth,0,Mt,Dt,et.data);else if(b.isFramebufferTexture){if(Xt)if(Yt)e.texStorage2D(i.TEXTURE_2D,st,Ut,et.width,et.height);else{let Z=et.width,x=et.height;for(let I=0;I<st;I++)e.texImage2D(i.TEXTURE_2D,I,Ut,Z,x,0,Mt,Dt,null),Z>>=1,x>>=1}}else if($t.length>0){if(Yt&&Xt){let Z=Et($t[0]);e.texStorage2D(i.TEXTURE_2D,st,Ut,Z.width,Z.height)}for(let Z=0,x=$t.length;Z<x;Z++)xt=$t[Z],Yt?C&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt,Dt,xt):e.texImage2D(i.TEXTURE_2D,Z,Ut,Mt,Dt,xt);b.generateMipmaps=!1}else if(Yt){if(Xt){let Z=Et(et);e.texStorage2D(i.TEXTURE_2D,st,Ut,Z.width,Z.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Dt,et)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Mt,Dt,et);g(b)&&p(tt),Rt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ot(E,b,X){if(b.image.length!==6)return;let tt=Jt(E,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+X);let rt=n.get(ct);if(ct.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+X);let Rt=ae.getPrimaries(ae.workingColorSpace),bt=b.colorSpace===oi?null:ae.getPrimaries(b.colorSpace),H=b.colorSpace===oi||Rt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let j=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let x=0;x<6;x++)!j&&!et?Mt[x]=_(b.image[x],!0,s.maxCubemapSize):Mt[x]=et?b.image[x].image:b.image[x],Mt[x]=Wt(b,Mt[x]);let Dt=Mt[0],Ut=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),$t=M(b.internalFormat,Ut,xt,b.colorSpace),Yt=b.isVideoTexture!==!0,Xt=rt.__version===void 0||tt===!0,C=ct.dataReady,st=N(b,Dt);It(i.TEXTURE_CUBE_MAP,b);let Z;if(j){Yt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,$t,Dt.width,Dt.height);for(let x=0;x<6;x++){Z=Mt[x].mipmaps;for(let I=0;I<Z.length;I++){let U=Z[I];b.format!==Sn?Ut!==null?Yt?C&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I,0,0,U.width,U.height,Ut,U.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I,$t,U.width,U.height,0,U.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I,0,0,U.width,U.height,Ut,xt,U.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I,$t,U.width,U.height,0,Ut,xt,U.data)}}}else{if(Z=b.mipmaps,Yt&&Xt){Z.length>0&&st++;let x=Et(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,$t,x.width,x.height)}for(let x=0;x<6;x++)if(et){Yt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,0,0,0,Mt[x].width,Mt[x].height,Ut,xt,Mt[x].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,0,$t,Mt[x].width,Mt[x].height,0,Ut,xt,Mt[x].data);for(let I=0;I<Z.length;I++){let F=Z[I].image[x].image;Yt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I+1,0,0,F.width,F.height,Ut,xt,F.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I+1,$t,F.width,F.height,0,Ut,xt,F.data)}}else{Yt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,0,0,0,Ut,xt,Mt[x]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,0,$t,Ut,xt,Mt[x]);for(let I=0;I<Z.length;I++){let U=Z[I];Yt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I+1,0,0,Ut,xt,U.image[x]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+x,I+1,$t,Ut,xt,U.image[x])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),rt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function wt(E,b,X,tt,ct,rt){let Rt=r.convert(X.format,X.colorSpace),bt=r.convert(X.type),H=M(X.internalFormat,Rt,bt,X.colorSpace),j=n.get(b),et=n.get(X);if(et.__renderTarget=b,!j.__hasExternalTextures){let Mt=Math.max(1,b.width>>rt),Dt=Math.max(1,b.height>>rt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,H,Mt,Dt,b.depth,0,Rt,bt,null):e.texImage2D(ct,rt,H,Mt,Dt,0,Rt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ct,et.__webglTexture,0,ft(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ct,et.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(E,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let tt=b.depthTexture,ct=tt&&tt.isDepthTexture?tt.type:null,rt=v(b.stencilBuffer,ct),Rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ft(b);Tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,rt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,E)}else{let tt=b.textures;for(let ct=0;ct<tt.length;ct++){let rt=tt[ct],Rt=r.convert(rt.format,rt.colorSpace),bt=r.convert(rt.type),H=M(rt.internalFormat,Rt,bt,rt.colorSpace),j=ft(b);X&&Tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,H,b.width,b.height):Tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,H,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,H,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),it(b.depthTexture,0);let ct=tt.__webglTexture,rt=ft(b);if(b.depthTexture.format===es)Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(b.depthTexture.format===ls)Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function qt(E){let b=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",ct)};tt.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=tt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ot(b.__webglFramebuffer,E)}else if(X){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),dt(b.__webglDepthbuffer[tt],E,!1);else{let ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),dt(b.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(E,b,X){let tt=n.get(E);b!==void 0&&wt(tt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&qt(E)}function te(E){let b=E.texture,X=n.get(E),tt=n.get(b);E.addEventListener("dispose",L);let ct=E.textures,rt=E.isWebGLCubeRenderTarget===!0,Rt=ct.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,a.memory.textures++),rt){X.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[bt]=[];for(let H=0;H<b.mipmaps.length;H++)X.__webglFramebuffer[bt][H]=i.createFramebuffer()}else X.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)X.__webglFramebuffer[bt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let bt=0,H=ct.length;bt<H;bt++){let j=n.get(ct[bt]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Tt(E)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let bt=0;bt<ct.length;bt++){let H=ct[bt];X.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[bt]);let j=r.convert(H.format,H.colorSpace),et=r.convert(H.type),Mt=M(H.internalFormat,j,et,H.colorSpace,E.isXRRenderTarget===!0),Dt=ft(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,X.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),It(i.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)wt(X.__webglFramebuffer[bt][H],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,H);else wt(X.__webglFramebuffer[bt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let bt=0,H=ct.length;bt<H;bt++){let j=ct[bt],et=n.get(j);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),It(i.TEXTURE_2D,j),wt(X.__webglFramebuffer,E,j,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(j)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(bt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,tt.__webglTexture),It(bt,b),b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)wt(X.__webglFramebuffer[H],E,b,i.COLOR_ATTACHMENT0,bt,H);else wt(X.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,bt,0);g(b)&&p(bt),e.unbindTexture()}E.depthBuffer&&qt(E)}function lt(E){let b=E.textures;for(let X=0,tt=b.length;X<tt;X++){let ct=b[X];if(g(ct)){let rt=S(E),Rt=n.get(ct).__webglTexture;e.bindTexture(rt,Rt),p(rt),e.unbindTexture()}}}let pt=[],P=[];function Ft(E){if(E.samples>0){if(Tt(E)===!1){let b=E.textures,X=E.width,tt=E.height,ct=i.COLOR_BUFFER_BIT,rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(E),bt=b.length>1;if(bt)for(let H=0;H<b.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let H=0;H<b.length;H++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[H]);let j=n.get(b[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,X,tt,0,0,X,tt,ct,i.NEAREST),l===!0&&(pt.length=0,P.length=0,pt.push(i.COLOR_ATTACHMENT0+H),E.depthBuffer&&E.resolveDepthBuffer===!1&&(pt.push(rt),P.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let H=0;H<b.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[H]);let j=n.get(b[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,j,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ft(E){return Math.min(s.maxSamples,E.samples)}function Tt(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(E){let b=a.render.frame;c.get(E)!==b&&(c.set(E,b),E.update())}function Wt(E,b){let X=E.colorSpace,tt=E.format,ct=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==ds&&X!==oi&&(ae.getTransfer(X)===fe?(tt!==Sn||ct!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Et(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=it,this.setTexture2DArray=Y,this.setTexture3D=ht,this.setTextureCube=$,this.rebindTextures=Nt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Tt}function fm(i,t){function e(n,s=oi){let r,a=ae.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.BYTE;if(n===yh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Sn)return i.RGBA;if(n===wh)return i.LUMINANCE;if(n===Ah)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===bo||n===wo||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Eo||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Eo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Ho||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Xo||n===qo||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ll=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=.02,m=.005;h.inputState.pinching&&d>u+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=u-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,d=null,u=null,m=null,_=new cl,g=e.getContextAttributes(),p=null,S=null,M=[],v=[],N=new yt,R=null,L=new Ke;L.viewport=new Ue;let A=new Ke;A.viewport=new Ue;let w=[L,A],y=new ll,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ot=M[q];return ot===void 0&&(ot=new Us,M[q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(q){let ot=M[q];return ot===void 0&&(ot=new Us,M[q]=ot),ot.getGripSpace()},this.getHand=function(q){let ot=M[q];return ot===void 0&&(ot=new Us,M[q]=ot),ot.getHandSpace()};function G(q){let ot=v.indexOf(q.inputSource);if(ot===-1)return;let wt=M[ot];wt!==void 0&&(wt.update(q.inputSource,q.frame,h||a),wt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",it);for(let q=0;q<M.length;q++){let ot=v[q];ot!==null&&(v[q]=null,M[q].disconnect(ot))}D=null,V=null,_.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",it),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new $n(u.framebufferWidth,u.framebufferHeight,{format:Sn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,wt=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?ls:es,wt=g.stencil?os:Ti);let Ot={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new $n(d.textureWidth,d.textureHeight,{format:Sn,type:Zn,depthTexture:new Qr(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function it(q){for(let ot=0;ot<q.removed.length;ot++){let wt=q.removed[ot],dt=v.indexOf(wt);dt>=0&&(v[dt]=null,M[dt].disconnect(wt))}for(let ot=0;ot<q.added.length;ot++){let wt=q.added[ot],dt=v.indexOf(wt);if(dt===-1){for(let qt=0;qt<M.length;qt++)if(qt>=v.length){v.push(wt),dt=qt;break}else if(v[qt]===null){v[qt]=wt,dt=qt;break}if(dt===-1)break}let Ot=M[dt];Ot&&Ot.connect(wt)}}let Y=new O,ht=new O;function $(q,ot,wt){Y.setFromMatrixPosition(ot.matrixWorld),ht.setFromMatrixPosition(wt.matrixWorld);let dt=Y.distanceTo(ht),Ot=ot.projectionMatrix.elements,qt=wt.projectionMatrix.elements,Nt=Ot[14]/(Ot[10]-1),te=Ot[14]/(Ot[10]+1),lt=(Ot[9]+1)/Ot[5],pt=(Ot[9]-1)/Ot[5],P=(Ot[8]-1)/Ot[0],Ft=(qt[8]+1)/qt[0],ft=Nt*P,Tt=Nt*Ft,gt=dt/(-P+Ft),Wt=gt*-P;if(ot.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Wt),q.translateZ(gt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ot[10]===-1)q.projectionMatrix.copy(ot.projectionMatrix),q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Et=Nt+gt,E=te+gt,b=ft-Wt,X=Tt+(dt-Wt),tt=lt*te/E*Et,ct=pt*te/E*Et;q.projectionMatrix.makePerspective(b,X,tt,ct,Et,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function mt(q,ot){ot===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ot.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ot=q.near,wt=q.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),y.near=A.near=L.near=ot,y.far=A.far=L.far=wt,(D!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,V=y.far),L.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,y.layers.mask=L.layers.mask|A.layers.mask;let dt=q.parent,Ot=y.cameras;mt(y,dt);for(let qt=0;qt<Ot.length;qt++)mt(Ot[qt],dt);Ot.length===2?$(y,L,A):y.projectionMatrix.copy(L.projectionMatrix),_t(q,y,dt)};function _t(q,ot,wt){wt===null?q.matrix.copy(ot.matrixWorld):(q.matrix.copy(wt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ot.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ot.projectionMatrix),q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Ct=null;function It(q,ot){if(c=ot.getViewerPose(h||a),m=ot,c!==null){let wt=c.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let dt=!1;wt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let qt=0;qt<wt.length;qt++){let Nt=wt[qt],te=null;if(u!==null)te=u.getViewport(Nt);else{let pt=f.getViewSubImage(d,Nt);te=pt.viewport,qt===0&&(t.setRenderTargetTextures(S,pt.colorTexture,d.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(S))}let lt=w[qt];lt===void 0&&(lt=new Ke,lt.layers.enable(qt),lt.viewport=new Ue,w[qt]=lt),lt.matrix.fromArray(Nt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Nt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(te.x,te.y,te.width,te.height),qt===0&&(y.matrix.copy(lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(lt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let qt=f.getDepthInformation(wt[0]);qt&&qt.isValid&&qt.texture&&_.init(t,qt,s.renderState)}}for(let wt=0;wt<M.length;wt++){let dt=v[wt],Ot=M[wt];dt!==null&&Ot!==void 0&&Ot.update(dt,ot,h||a)}Ct&&Ct(q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Jt=new Lh;Jt.setAnimationLoop(It),this.setAnimationLoop=function(q){Ct=q},this.dispose=function(){}}},yi=new bn,gm=new _e;function _m(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ph(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,M):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(g.envMap.value=M,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(yi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let v=M.program;n.uniformBlockBinding(S,v)}function h(S,M){let v=s[S.id];v===void 0&&(m(S),v=c(S),s[S.id]=v,S.addEventListener("dispose",g));let N=M.program;n.updateUBOMapping(S,N);let R=t.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function c(S){let M=f();S.__bindingPointIndex=M;let v=i.createBuffer(),N=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],v=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,L=v.length;R<L;R++){let A=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,y=A.length;w<y;w++){let D=A[w];if(u(D,R,w,N)===!0){let V=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],k=0;for(let it=0;it<G.length;it++){let Y=G[it],ht=_(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,V+k,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,k),k+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,M,v,N){let R=S.value,L=M+"_"+v;if(N[L]===void 0)return typeof R=="number"||typeof R=="boolean"?N[L]=R:N[L]=R.clone(),!0;{let A=N[L];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return N[L]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function m(S){let M=S.uniforms,v=0,N=16;for(let L=0,A=M.length;L<A;L++){let w=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,D=w.length;y<D;y++){let V=w[y],G=Array.isArray(V.value)?V.value:[V.value];for(let k=0,it=G.length;k<it;k++){let Y=G[k],ht=_(Y),$=v%N,mt=$%ht.boundary,_t=$+mt;v+=mt,_t!==0&&N-_t<ht.storage&&(v+=N-_t),V.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=ht.storage}}}let R=v%N;return R>0&&(v+=N-R),S.__size=v,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var jr=class{constructor(t={}){let{canvas:e=M0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ci,this.toneMappingExposure=1;let v=this,N=!1,R=0,L=0,A=null,w=-1,y=null,D=new Ue,V=new Ue,G=null,k=new Gt(0),it=0,Y=e.width,ht=e.height,$=1,mt=null,_t=null,Ct=new Ue(0,0,Y,ht),It=new Ue(0,0,Y,ht),Jt=!1,q=new Vs,ot=!1,wt=!1,dt=new _e,Ot=new _e,qt=new O,Nt=new Ue,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function pt(){return A===null?$:1}let P=n;function Ft(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",x,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",U,!1),P===null){let B="webgl2";if(P=Ft(B,T),P===null)throw Ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ft,Tt,gt,Wt,Et,E,b,X,tt,ct,rt,Rt,bt,H,j,et,Mt,Dt,Ut,xt,$t,Yt,Xt,C;function st(){ft=new U1(P),ft.init(),Yt=new fm(P,ft),Tt=new R1(P,ft,t,Yt),gt=new cm(P,ft),Tt.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Wt=new O1(P),Et=new Jp,E=new um(P,ft,gt,Et,Tt,Yt,Wt),b=new I1(v),X=new D1(v),tt=new H0(P),Xt=new T1(P,tt),ct=new N1(P,tt,Wt,Xt),rt=new z1(P,ct,tt,Wt),Ut=new B1(P,Tt,E),et=new C1(Et),Rt=new $p(v,b,X,ft,Tt,Xt,et),bt=new _m(v,Et),H=new Qp,j=new sm(ft),Dt=new A1(v,b,X,gt,rt,u,l),Mt=new om(v,rt,Tt),C=new xm(P,Wt,Tt,gt),xt=new E1(P,ft,Wt),$t=new F1(P,ft,Wt),Wt.programs=Rt.programs,v.capabilities=Tt,v.extensions=ft,v.properties=Et,v.renderLists=H,v.shadowMap=Mt,v.state=gt,v.info=Wt}st();let Z=new hl(v,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(Y,ht,!1))},this.getSize=function(T){return T.set(Y,ht)},this.setSize=function(T,B,J=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,ht=B,e.width=Math.floor(T*$),e.height=Math.floor(B*$),J===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Y*$,ht*$).floor()},this.setDrawingBufferSize=function(T,B,J){Y=T,ht=B,$=J,e.width=Math.floor(T*J),e.height=Math.floor(B*J),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,B,J,K){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,B,J,K),gt.viewport(D.copy(Ct).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,B,J,K){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,B,J,K),gt.scissor(V.copy(It).multiplyScalar($).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){gt.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){mt=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,B=!0,J=!0){let K=0;if(T){let z=!1;if(A!==null){let vt=A.texture.format;z=vt===Wl||vt===Hl||vt===Gl}if(z){let vt=A.texture.type,Pt=vt===Zn||vt===Ti||vt===zs||vt===os||vt===zl||vt===kl,zt=Dt.getClearColor(),kt=Dt.getClearAlpha(),Kt=zt.r,Qt=zt.g,Vt=zt.b;Pt?(m[0]=Kt,m[1]=Qt,m[2]=Vt,m[3]=kt,P.clearBufferuiv(P.COLOR,0,m)):(_[0]=Kt,_[1]=Qt,_[2]=Vt,_[3]=kt,P.clearBufferiv(P.COLOR,0,_))}else K|=P.COLOR_BUFFER_BIT}B&&(K|=P.DEPTH_BUFFER_BIT),J&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",x,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",U,!1),H.dispose(),j.dispose(),Et.dispose(),b.dispose(),X.dispose(),rt.dispose(),Xt.dispose(),C.dispose(),Rt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",St),Z.removeEventListener("sessionend",Bt),Zt.stop()};function x(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let T=Wt.autoReset,B=Mt.enabled,J=Mt.autoUpdate,K=Mt.needsUpdate,z=Mt.type;st(),Wt.autoReset=T,Mt.enabled=B,Mt.autoUpdate=J,Mt.needsUpdate=K,Mt.type=z}function U(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function F(T){let B=T.target;B.removeEventListener("dispose",F),W(B)}function W(T){Q(T),Et.remove(T)}function Q(T){let B=Et.get(T).programs;B!==void 0&&(B.forEach(function(J){Rt.releaseProgram(J)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,J,K,z,vt){B===null&&(B=te);let Pt=z.isMesh&&z.matrixWorld.determinant()<0,zt=we(T,B,J,K,z);gt.setMaterial(K,Pt);let kt=J.index,Kt=1;if(K.wireframe===!0){if(kt=ct.getWireframeAttribute(J),kt===void 0)return;Kt=2}let Qt=J.drawRange,Vt=J.attributes.position,oe=Qt.start*Kt,ge=(Qt.start+Qt.count)*Kt;vt!==null&&(oe=Math.max(oe,vt.start*Kt),ge=Math.min(ge,(vt.start+vt.count)*Kt)),kt!==null?(oe=Math.max(oe,0),ge=Math.min(ge,kt.count)):Vt!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,Vt.count));let ye=ge-oe;if(ye<0||ye===1/0)return;Xt.setup(z,K,zt,J,kt);let en,he=xt;if(kt!==null&&(en=tt.get(kt),he=$t,he.setIndex(en)),z.isMesh)K.wireframe===!0?(gt.setLineWidth(K.wireframeLinewidth*pt()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(z.isLine){let Ht=K.linewidth;Ht===void 0&&(Ht=1),gt.setLineWidth(Ht*pt()),z.isLineSegments?he.setMode(P.LINES):z.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else z.isPoints?he.setMode(P.POINTS):z.isSprite&&he.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)he.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))he.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ht=z._multiDrawStarts,On=z._multiDrawCounts,ue=z._multiDrawCount,xn=kt?tt.get(kt).bytesPerElement:1,Ni=Et.get(K).currentProgram.getUniforms();for(let rn=0;rn<ue;rn++)Ni.setValue(P,"_gl_DrawID",rn),he.render(Ht[rn]/xn,On[rn])}else if(z.isInstancedMesh)he.renderInstances(oe,ye,z.count);else if(J.isInstancedBufferGeometry){let Ht=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,On=Math.min(J.instanceCount,Ht);he.renderInstances(oe,ye,On)}else he.render(oe,ye)};function at(T,B,J){T.transparent===!0&&T.side===De&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Fe(T,B,J),T.side=hi,T.needsUpdate=!0,Fe(T,B,J),T.side=De):Fe(T,B,J)}this.compile=function(T,B,J=null){J===null&&(J=T),p=j.get(J),p.init(B),M.push(p),J.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==J&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let K=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let vt=z.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let zt=vt[Pt];at(zt,J,z),K.add(zt)}else at(vt,J,z),K.add(vt)}),M.pop(),p=null,K},this.compileAsync=function(T,B,J=null){let K=this.compile(T,B,J);return new Promise(z=>{function vt(){if(K.forEach(function(Pt){Et.get(Pt).currentProgram.isReady()&&K.delete(Pt)}),K.size===0){z(T);return}setTimeout(vt,10)}ft.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ut=null;function nt(T){ut&&ut(T)}function St(){Zt.stop()}function Bt(){Zt.start()}let Zt=new Lh;Zt.setAnimationLoop(nt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){ut=T,Z.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},Z.addEventListener("sessionstart",St),Z.addEventListener("sessionend",Bt),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,A),p=j.get(T,M.length),p.init(B),M.push(p),Ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(Ot),wt=this.localClippingEnabled,ot=et.init(this.clippingPlanes,wt),g=H.get(T,S.length),g.init(),S.push(g),Z.enabled===!0&&Z.isPresenting===!0){let vt=v.xr.getDepthSensingMesh();vt!==null&&Pe(vt,B,-1/0,v.sortObjects)}Pe(T,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,_t),lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,lt&&Dt.addToRenderList(g,T),this.info.render.frame++,ot===!0&&et.beginShadows();let J=p.state.shadowsArray;Mt.render(J,T,B),ot===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){let vt=B.cameras;if(z.length>0)for(let Pt=0,zt=vt.length;Pt<zt;Pt++){let kt=vt[Pt];re(K,z,T,kt)}lt&&Dt.render(T);for(let Pt=0,zt=vt.length;Pt<zt;Pt++){let kt=vt[Pt];be(g,T,kt,kt.viewport)}}else z.length>0&&re(K,z,T,B),lt&&Dt.render(T),be(g,T,B);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,B),Xt.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Pe(T,B,J,K){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){K&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ot);let Pt=rt.update(T),zt=T.material;zt.visible&&g.push(T,Pt,zt,J,Nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let Pt=rt.update(T),zt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Nt.copy(Pt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(Ot)),Array.isArray(zt)){let kt=Pt.groups;for(let Kt=0,Qt=kt.length;Kt<Qt;Kt++){let Vt=kt[Kt],oe=zt[Vt.materialIndex];oe&&oe.visible&&g.push(T,Pt,oe,J,Nt.z,Vt)}}else zt.visible&&g.push(T,Pt,zt,J,Nt.z,null)}}let vt=T.children;for(let Pt=0,zt=vt.length;Pt<zt;Pt++)Pe(vt[Pt],B,J,K)}function be(T,B,J,K){let z=T.opaque,vt=T.transmissive,Pt=T.transparent;p.setupLightsView(J),ot===!0&&et.setGlobalState(v.clippingPlanes,J),K&&gt.viewport(D.copy(K)),z.length>0&&me(z,B,J),vt.length>0&&me(vt,B,J),Pt.length>0&&me(Pt,B,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function re(T,B,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new $n(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ks:Zn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let vt=p.state.transmissionRenderTarget[K.id],Pt=K.viewport||D;vt.setSize(Pt.z,Pt.w);let zt=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(k),it=v.getClearAlpha(),it<1&&v.setClearColor(16777215,.5),v.clear(),lt&&Dt.render(J);let kt=v.toneMapping;v.toneMapping=ci;let Kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ot===!0&&et.setGlobalState(v.clippingPlanes,K),me(T,J,K),E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Vt=0,oe=B.length;Vt<oe;Vt++){let ge=B[Vt],ye=ge.object,en=ge.geometry,he=ge.material,Ht=ge.group;if(he.side===De&&ye.layers.test(K.layers)){let On=he.side;he.side=Ze,he.needsUpdate=!0,Le(ye,J,K,en,he,Ht),he.side=On,he.needsUpdate=!0,Qt=!0}}Qt===!0&&(E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt))}v.setRenderTarget(zt),v.setClearColor(k,it),Kt!==void 0&&(K.viewport=Kt),v.toneMapping=kt}function me(T,B,J){let K=B.isScene===!0?B.overrideMaterial:null;for(let z=0,vt=T.length;z<vt;z++){let Pt=T[z],zt=Pt.object,kt=Pt.geometry,Kt=K===null?Pt.material:K,Qt=Pt.group;zt.layers.test(J.layers)&&Le(zt,B,J,kt,Kt,Qt)}}function Le(T,B,J,K,z,vt){T.onBeforeRender(v,B,J,K,z,vt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,B,J,K,T,vt),z.transparent===!0&&z.side===De&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,v.renderBufferDirect(J,B,K,z,T,vt),z.side=hi,z.needsUpdate=!0,v.renderBufferDirect(J,B,K,z,T,vt),z.side=De):v.renderBufferDirect(J,B,K,z,T,vt),T.onAfterRender(v,B,J,K,z,vt)}function Fe(T,B,J){B.isScene!==!0&&(B=te);let K=Et.get(T),z=p.state.lights,vt=p.state.shadowsArray,Pt=z.state.version,zt=Rt.getParameters(T,z.state,vt,B,J),kt=Rt.getProgramCacheKey(zt),Kt=K.programs;K.environment=T.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(T.isMeshStandardMaterial?X:b).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",F),Kt=new Map,K.programs=Kt);let Qt=Kt.get(kt);if(Qt!==void 0){if(K.currentProgram===Qt&&K.lightsStateVersion===Pt)return Cn(T,zt),Qt}else zt.uniforms=Rt.getUniforms(T),T.onBeforeCompile(zt,v),Qt=Rt.acquireProgram(zt,kt),Kt.set(kt,Qt),K.uniforms=zt.uniforms;let Vt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=et.uniform),Cn(T,zt),K.needsLights=Ui(T),K.lightsStateVersion=Pt,K.needsLights&&(Vt.ambientLightColor.value=z.state.ambient,Vt.lightProbe.value=z.state.probe,Vt.directionalLights.value=z.state.directional,Vt.directionalLightShadows.value=z.state.directionalShadow,Vt.spotLights.value=z.state.spot,Vt.spotLightShadows.value=z.state.spotShadow,Vt.rectAreaLights.value=z.state.rectArea,Vt.ltc_1.value=z.state.rectAreaLTC1,Vt.ltc_2.value=z.state.rectAreaLTC2,Vt.pointLights.value=z.state.point,Vt.pointLightShadows.value=z.state.pointShadow,Vt.hemisphereLights.value=z.state.hemi,Vt.directionalShadowMap.value=z.state.directionalShadowMap,Vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Vt.spotShadowMap.value=z.state.spotShadowMap,Vt.spotLightMatrix.value=z.state.spotLightMatrix,Vt.spotLightMap.value=z.state.spotLightMap,Vt.pointShadowMap.value=z.state.pointShadowMap,Vt.pointShadowMatrix.value=z.state.pointShadowMatrix),K.currentProgram=Qt,K.uniformsList=null,Qt}function Ge(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=is.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Cn(T,B){let J=Et.get(T);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function we(T,B,J,K,z){B.isScene!==!0&&(B=te),E.resetTextureUnits();let vt=B.fog,Pt=K.isMeshStandardMaterial?B.environment:null,zt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ds,kt=(K.isMeshStandardMaterial?X:b).get(K.envMap||Pt),Kt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,ge=!!J.morphAttributes.color,ye=ci;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=v.toneMapping);let en=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=en!==void 0?en.length:0,Ht=Et.get(K),On=p.state.lights;if(ot===!0&&(wt===!0||T!==y)){let un=T===y&&K.id===w;et.setState(K,T,un)}let ue=!1;K.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==On.state.version||Ht.outputColorSpace!==zt||z.isBatchedMesh&&Ht.batching===!1||!z.isBatchedMesh&&Ht.batching===!0||z.isBatchedMesh&&Ht.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ht.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ht.instancing===!1||!z.isInstancedMesh&&Ht.instancing===!0||z.isSkinnedMesh&&Ht.skinning===!1||!z.isSkinnedMesh&&Ht.skinning===!0||z.isInstancedMesh&&Ht.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ht.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ht.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ht.instancingMorph===!1&&z.morphTexture!==null||Ht.envMap!==kt||K.fog===!0&&Ht.fog!==vt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==et.numPlanes||Ht.numIntersection!==et.numIntersection)||Ht.vertexAlphas!==Kt||Ht.vertexTangents!==Qt||Ht.morphTargets!==Vt||Ht.morphNormals!==oe||Ht.morphColors!==ge||Ht.toneMapping!==ye||Ht.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Ht.__version=K.version);let xn=Ht.currentProgram;ue===!0&&(xn=Fe(K,B,z));let Ni=!1,rn=!1,Ss=!1,Me=xn.getUniforms(),In=Ht.uniforms;if(gt.useProgram(xn.program)&&(Ni=!0,rn=!0,Ss=!0),K.id!==w&&(w=K.id,rn=!0),Ni||y!==T){gt.buffers.depth.getReversed()?(dt.copy(T.projectionMatrix),b0(dt),w0(dt),Me.setValue(P,"projectionMatrix",dt)):Me.setValue(P,"projectionMatrix",T.projectionMatrix),Me.setValue(P,"viewMatrix",T.matrixWorldInverse);let jn=Me.map.cameraPosition;jn!==void 0&&jn.setValue(P,qt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&Me.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Me.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,rn=!0,Ss=!0)}if(z.isSkinnedMesh){Me.setOptional(P,z,"bindMatrix"),Me.setOptional(P,z,"bindMatrixInverse");let un=z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Me.setValue(P,"boneTexture",un.boneTexture,E))}z.isBatchedMesh&&(Me.setOptional(P,z,"batchingTexture"),Me.setValue(P,"batchingTexture",z._matricesTexture,E),Me.setOptional(P,z,"batchingIdTexture"),Me.setValue(P,"batchingIdTexture",z._indirectTexture,E),Me.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(P,"batchingColorTexture",z._colorsTexture,E));let bs=J.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Ut.update(z,J,xn),(rn||Ht.receiveShadow!==z.receiveShadow)&&(Ht.receiveShadow=z.receiveShadow,Me.setValue(P,"receiveShadow",z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(In.envMap.value=kt,In.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(In.envMapIntensity.value=B.environmentIntensity),rn&&(Me.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&_n(In,Ss),vt&&K.fog===!0&&bt.refreshFogUniforms(In,vt),bt.refreshMaterialUniforms(In,K,$,ht,p.state.transmissionRenderTarget[T.id]),is.upload(P,Ge(Ht),In,E)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(is.upload(P,Ge(Ht),In,E),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Me.setValue(P,"center",z.center),Me.setValue(P,"modelViewMatrix",z.modelViewMatrix),Me.setValue(P,"normalMatrix",z.normalMatrix),Me.setValue(P,"modelMatrix",z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let un=K.uniformsGroups;for(let jn=0,ti=un.length;jn<ti;jn++){let ac=un[jn];C.update(ac,xn),C.bind(ac,xn)}}return xn}function _n(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Ui(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,B,J){Et.get(T.texture).__webglTexture=B,Et.get(T.depthTexture).__webglTexture=J;let K=Et.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let J=Et.get(T);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,J=0){A=T,R=B,L=J;let K=!0,z=null,vt=!1,Pt=!1;if(T){let kt=Et.get(T);if(kt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(kt.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(kt.__hasExternalTextures)E.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Vt=T.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&Et.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}let Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Pt=!0);let Qt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[B])?z=Qt[B][J]:z=Qt[B],vt=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?z=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?z=Qt[J]:z=Qt,D.copy(T.viewport),V.copy(T.scissor),G=T.scissorTest}else D.copy(Ct).multiplyScalar($).floor(),V.copy(It).multiplyScalar($).floor(),G=Jt;if(gt.bindFramebuffer(P.FRAMEBUFFER,z)&&K&&gt.drawBuffers(T,z),gt.viewport(D),gt.scissor(V),gt.setScissorTest(G),vt){let kt=Et.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,kt.__webglTexture,J)}else if(Pt){let kt=Et.get(T.texture),Kt=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,J||0,Kt)}w=-1},this.readRenderTargetPixels=function(T,B,J,K,z,vt,Pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){gt.bindFramebuffer(P.FRAMEBUFFER,zt);try{let kt=T.texture,Kt=kt.format,Qt=kt.type;if(!Tt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-K&&J>=0&&J<=T.height-z&&P.readPixels(B,J,K,z,Yt.convert(Kt),Yt.convert(Qt),vt)}finally{let kt=A!==null?Et.get(A).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,B,J,K,z,vt,Pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){let kt=T.texture,Kt=kt.format,Qt=kt.type;if(!Tt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-K&&J>=0&&J<=T.height-z){gt.bindFramebuffer(P.FRAMEBUFFER,zt);let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(B,J,K,z,Yt.convert(Kt),Yt.convert(Qt),0);let oe=A!==null?Et.get(A).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,oe);let ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await S0(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.deleteBuffer(Vt),P.deleteSync(ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,J=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let K=Math.pow(2,-J),z=Math.floor(T.image.width*K),vt=Math.floor(T.image.height*K),Pt=B!==null?B.x:0,zt=B!==null?B.y:0;E.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Pt,zt,z,vt),gt.unbindTexture()},this.copyTextureToTexture=function(T,B,J=null,K=null,z=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],B=arguments[2],z=arguments[3]||0,J=null);let vt,Pt,zt,kt,Kt,Qt,Vt,oe,ge,ye=T.isCompressedTexture?T.mipmaps[z]:T.image;J!==null?(vt=J.max.x-J.min.x,Pt=J.max.y-J.min.y,zt=J.isBox3?J.max.z-J.min.z:1,kt=J.min.x,Kt=J.min.y,Qt=J.isBox3?J.min.z:0):(vt=ye.width,Pt=ye.height,zt=ye.depth||1,kt=0,Kt=0,Qt=0),K!==null?(Vt=K.x,oe=K.y,ge=K.z):(Vt=0,oe=0,ge=0);let en=Yt.convert(B.format),he=Yt.convert(B.type),Ht;B.isData3DTexture?(E.setTexture3D(B,0),Ht=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(E.setTexture2DArray(B,0),Ht=P.TEXTURE_2D_ARRAY):(E.setTexture2D(B,0),Ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let On=P.getParameter(P.UNPACK_ROW_LENGTH),ue=P.getParameter(P.UNPACK_IMAGE_HEIGHT),xn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ni=P.getParameter(P.UNPACK_SKIP_ROWS),rn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qt);let Ss=T.isDataArrayTexture||T.isData3DTexture,Me=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let In=Et.get(T),bs=Et.get(B),un=Et.get(In.__renderTarget),jn=Et.get(bs.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let ti=0;ti<zt;ti++)Ss&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,z,Qt+ti),T.isDepthTexture?(Me&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,z,ge+ti),P.blitFramebuffer(kt,Kt,vt,Pt,Vt,oe,vt,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):Me?P.copyTexSubImage3D(Ht,z,Vt,oe,ge+ti,kt,Kt,vt,Pt):P.copyTexSubImage2D(Ht,z,Vt,oe,ge+ti,kt,Kt,vt,Pt);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Me?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ht,z,Vt,oe,ge,vt,Pt,zt,en,he,ye.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,z,Vt,oe,ge,vt,Pt,zt,en,ye.data):P.texSubImage3D(Ht,z,Vt,oe,ge,vt,Pt,zt,en,he,ye):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Vt,oe,vt,Pt,en,he,ye.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Vt,oe,ye.width,ye.height,en,ye.data):P.texSubImage2D(P.TEXTURE_2D,z,Vt,oe,vt,Pt,en,he,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,On),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ni),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rn),z===0&&B.generateMipmaps&&P.generateMipmap(Ht),gt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,J=null,K=null,z=0){return T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,T=arguments[2],B=arguments[3],z=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,J,K,z)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){R=0,L=0,A=null,gt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},ta=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ea=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ul=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=ln,c=ln,f,d){super(null,a,o,l,h,c,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new _e,oh=new _e,Er=[],lh=new Jn,vm=new _e,Rs=new ne,Cs=new di,An=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),lh.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Cs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),oh.multiplyMatrices(n,Ji),Rs.matrixWorld=oh,Rs.raycast(t,Er);for(let a=0,o=Er.length;a<o;a++){let l=Er[a];l.instanceId=r,l.object=this,e.push(l)}Er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,Vl,Dn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hs=class extends Kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ch=new _e,fl=new Xr,Rr=new di,Cr=new O,na=class extends Se{constructor(t=new xe,e=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;ch.copy(s).invert(),fl.copy(t.ray).applyMatrix4(ch);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let m=d,_=u;m<_;m++){let g=h.getX(m);Cr.fromBufferAttribute(f,g),hh(Cr,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,_=u;m<_;m++)Cr.fromBufferAttribute(f,m),hh(Cr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(i,t,e,n,s,r,a){let o=fl.distanceSqToPoint(i);if(o<e){let l=new O;fl.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ia=class extends nn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,u=(a-c)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],a=[],o=new O,l=new _e;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Oe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Oe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ws=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=h-this.aY;l=d*c-u*f+this.aX,h=d*f+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Ws{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+f)+(l-o)/f;d*=c,u*=c,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ir=new O,ro=new Zl,ao=new Zl,oo=new Zl,pl=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),h=Ir);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(c),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ro.initNonuniformCatmullRom(h.x,f.x,d.x,c.x,m,_,g),ao.initNonuniformCatmullRom(h.y,f.y,d.y,c.y,m,_,g),oo.initNonuniformCatmullRom(h.z,f.z,d.z,c.z,m,_,g)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(h.x,f.x,d.x,c.x,this.tension),ao.initCatmullRom(h.y,f.y,d.y,c.y,this.tension),oo.initCatmullRom(h.z,f.z,d.z,c.z,this.tension));return n.set(ro.calc(l),ao.calc(l),oo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ym(i,t){let e=1-i;return e*e*t}function Mm(i,t){return 2*(1-i)*i*t}function Sm(i,t){return i*i*t}function Ns(i,t,e,n){return ym(i,t)+Mm(i,e)+Sm(i,n)}function bm(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Am(i,t){return 3*(1-i)*i*i*t}function Tm(i,t){return i*i*i*t}function Fs(i,t,e,n,s){return bm(i,t)+wm(i,e)+Am(i,n)+Tm(i,s)}var sa=class extends dn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,s.x,r.x,a.x,o.x),Fs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends dn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,s.x,r.x,a.x,o.x),Fs(t,s.y,r.y,a.y,o.y),Fs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends dn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends dn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends dn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends dn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(uh(o,l.x,h.x,c.x,f.x),uh(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:pl,CubicBezierCurve:sa,CubicBezierCurve3:ml,EllipseCurve:Ws,LineCurve:ra,LineCurve3:gl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:_l,SplineCurve:oa}),vl=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xl[s.type]().fromJSON(s))}return this}},Xs=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new aa(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new sa(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Ws(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qs=class i extends xe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,f=new O,d=new yt,u=new O,m=new O,_=new O,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let S=0;S<=e;S++){let M=n+S*c*s,v=Math.sin(M),N=Math.cos(M);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*v,f.y=t[R].y,f.z=t[R].x*N,a.push(f.x,f.y,f.z),d.x=S/e,d.y=R/(t.length-1),o.push(d.x,d.y);let L=l[3*R+0]*v,A=l[3*R+1],w=l[3*R+0]*N;h.push(L,A,w)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){let v=M+S*t.length,N=v,R=v+t.length,L=v+t.length+1,A=v+1;r.push(N,R,A),r.push(L,A,R)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Un=class i extends qs{constructor(t=1,e=1,n=4,s=8){let r=new Xs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ys=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new O,c=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;h.x=t*Math.cos(u),h.y=t*Math.sin(u),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],d=[],u=[],m=0,_=[],g=n/2,p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(u,2));function S(){let v=new O,N=new O,R=0,L=(e-t)/n;for(let A=0;A<=r;A++){let w=[],y=A/r,D=y*(e-t)+t;for(let V=0;V<=s;V++){let G=V/s,k=G*l+o,it=Math.sin(k),Y=Math.cos(k);N.x=D*it,N.y=-y*n+g,N.z=D*Y,f.push(N.x,N.y,N.z),v.set(it,L,Y).normalize(),d.push(v.x,v.y,v.z),u.push(G,1-y),w.push(m++)}_.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let y=_[w][A],D=_[w+1][A],V=_[w+1][A+1],G=_[w][A+1];(t>0||w!==0)&&(c.push(y,D,G),R+=3),(e>0||w!==r-1)&&(c.push(D,V,G),R+=3)}h.addGroup(p,R,0),p+=R}function M(v){let N=m,R=new yt,L=new O,A=0,w=v===!0?t:e,y=v===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*y,0),d.push(0,y,0),u.push(.5,.5),m++;let D=m;for(let V=0;V<=s;V++){let k=V/s*l+o,it=Math.cos(k),Y=Math.sin(k);L.x=w*Y,L.y=g*y,L.z=w*it,f.push(L.x,L.y,L.z),d.push(0,y,0),R.x=it*.5+.5,R.y=Y*.5*y+.5,u.push(R.x,R.y),m++}for(let V=0;V<s;V++){let G=N+V,k=D+V;v===!0?c.push(k,k+1,G):c.push(k+1,k,G),A+=3}h.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tn=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new O,v=new O,N=new O;for(let R=0;R<e.length;R+=3)u(e[R+0],M),u(e[R+1],v),u(e[R+2],N),l(M,v,N,S)}function l(S,M,v,N){let R=N+1,L=[];for(let A=0;A<=R;A++){L[A]=[];let w=S.clone().lerp(v,A/R),y=M.clone().lerp(v,A/R),D=R-A;for(let V=0;V<=D;V++)V===0&&A===R?L[A][V]=w:L[A][V]=w.clone().lerp(y,V/D)}for(let A=0;A<R;A++)for(let w=0;w<2*(R-A)-1;w++){let y=Math.floor(w/2);w%2===0?(d(L[A][y+1]),d(L[A+1][y]),d(L[A][y])):(d(L[A][y+1]),d(L[A+1][y+1]),d(L[A+1][y]))}}function h(S){let M=new O;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function c(){let S=new O;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let v=g(S)/2/Math.PI+.5,N=p(S)/Math.PI+.5;a.push(v,1-N)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){let M=a[S+0],v=a[S+2],N=a[S+4],R=Math.max(M,v,N),L=Math.min(M,v,N);R>.9&&L<.1&&(M<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),N<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function u(S,M){let v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let S=new O,M=new O,v=new O,N=new O,R=new yt,L=new yt,A=new yt;for(let w=0,y=0;w<r.length;w+=9,y+=6){S.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),R.set(a[y+0],a[y+1]),L.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),N.copy(S).add(M).add(v).divideScalar(3);let D=g(N);_(R,y+0,S,D),_(L,y+2,M,D),_(A,y+4,v,D)}}function _(S,M,v,N){N<0&&S.x===1&&(a[M]=S.x-1),v.x===0&&v.z===0&&(a[M]=N/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ei=class extends Xs{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xs().fromJSON(s))}return this}},Em={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Oh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,d,u;if(n&&(r=Lm(i,t,r,e)),i.length>80*e){o=h=i[0],l=c=i[1];for(let m=e;m<s;m+=e)f=i[m],d=i[m+1],f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>c&&(c=d);u=Math.max(h-o,c-l),u=u!==0?32767/u:0}return Zs(r,a,e,o,l,u,0),a}};function Oh(i,t,e,n,s){let r,a;if(s===Hm(i,t,e,n)>0)for(r=t;r<e;r+=n)a=fh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=fh(r,i[r],i[r+1],a);return a&&_a(a,a.next)&&(Js(a),a=a.next),a}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||Re(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Om(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Cm(i,n,s,r):Rm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Js(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Im(Ri(i),t,e),Zs(i,t,e,n,s,r,2)):a===2&&Pm(i,t,e,n,s,r):Zs(Ri(i),t,e,n,s,r,1);break}}}function Rm(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,d=s>r?s>a?s:a:r>a?r:a,u=o>l?o>h?o:h:l>h?l:h,m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=f&&m.y<=u&&ji(s,o,r,l,a,h,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,f=r.y,d=a.y,u=o<l?o<h?o:h:l<h?l:h,m=c<f?c<d?c:d:f<d?f:d,_=o>l?o>h?o:h:l>h?l:h,g=c>f?c>d?c:d:f>d?f:d,p=Ml(u,m,t,e,n),S=Ml(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=S;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ji(o,c,l,f,h,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ji(o,c,l,f,h,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ji(o,c,l,f,h,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ji(o,c,l,f,h,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Im(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!_a(s,r)&&Bh(s,n,n.next,r)&&$s(s,r)&&$s(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Js(n),Js(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function Pm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=zh(a,o);a=Ri(a,a.next),l=Ri(l,l.next),Zs(a,t,e,n,s,r,0),Zs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lm(i,t,e,n){let s=[],r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Oh(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(zm(h));for(s.sort(Dm),r=0;r<s.length;r++)e=Um(s[r],e);return e}function Dm(i,t){return i.x-t.x}function Um(i,t){let e=Nm(i,t);if(!e)return t;let n=zh(e,i);return Ri(n,n.next),Ri(e,e.next)}function Nm(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ji(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),$s(e,i)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&Fm(s,e)))&&(s=e,c=f)),e=e.next;while(e!==o);return s}function Fm(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Om(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bm(s)}function Bm(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ji(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function km(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vm(i,t)&&($s(i,t)&&$s(t,i)&&Gm(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||_a(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _a(i,t){return i.x===t.x&&i.y===t.y}function Bh(i,t,e,n){let s=Lr(Re(i,t,e)),r=Lr(Re(i,t,n)),a=Lr(Re(e,n,i)),o=Lr(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Pr(i,e,t)||r===0&&Pr(i,n,t)||a===0&&Pr(e,i,n)||o===0&&Pr(e,t,n))}function Pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function Vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Gm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zh(i,t){let e=new Sl(i.i,i.x,i.y),n=new Sl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fh(i,t,e,n){let s=new Sl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dh(t),ph(n,t);let a=t.length;e.forEach(dh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ph(n,e[l]);let o=Em.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends xe{constructor(t=new Ei([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Wm,M,v=!1,N,R,L,A;p&&(M=p.getSpacedPoints(c),v=!0,d=!1,N=p.computeFrenetFrames(c,!1),R=new O,L=new O,A=new O),d||(g=0,u=0,m=0,_=0);let w=o.extractPoints(h),y=w.shape,D=w.holes;if(!Os.isClockWise(y)){y=y.reverse();for(let lt=0,pt=D.length;lt<pt;lt++){let P=D[lt];Os.isClockWise(P)&&(D[lt]=P.reverse())}}let G=Os.triangulateShape(y,D),k=y;for(let lt=0,pt=D.length;lt<pt;lt++){let P=D[lt];y=y.concat(P)}function it(lt,pt,P){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(pt,P)}let Y=y.length,ht=G.length;function $(lt,pt,P){let Ft,ft,Tt,gt=lt.x-pt.x,Wt=lt.y-pt.y,Et=P.x-lt.x,E=P.y-lt.y,b=gt*gt+Wt*Wt,X=gt*E-Wt*Et;if(Math.abs(X)>Number.EPSILON){let tt=Math.sqrt(b),ct=Math.sqrt(Et*Et+E*E),rt=pt.x-Wt/tt,Rt=pt.y+gt/tt,bt=P.x-E/ct,H=P.y+Et/ct,j=((bt-rt)*E-(H-Rt)*Et)/(gt*E-Wt*Et);Ft=rt+gt*j-lt.x,ft=Rt+Wt*j-lt.y;let et=Ft*Ft+ft*ft;if(et<=2)return new yt(Ft,ft);Tt=Math.sqrt(et/2)}else{let tt=!1;gt>Number.EPSILON?Et>Number.EPSILON&&(tt=!0):gt<-Number.EPSILON?Et<-Number.EPSILON&&(tt=!0):Math.sign(Wt)===Math.sign(E)&&(tt=!0),tt?(Ft=-Wt,ft=gt,Tt=Math.sqrt(b)):(Ft=gt,ft=Wt,Tt=Math.sqrt(b/2))}return new yt(Ft/Tt,ft/Tt)}let mt=[];for(let lt=0,pt=k.length,P=pt-1,Ft=lt+1;lt<pt;lt++,P++,Ft++)P===pt&&(P=0),Ft===pt&&(Ft=0),mt[lt]=$(k[lt],k[P],k[Ft]);let _t=[],Ct,It=mt.concat();for(let lt=0,pt=D.length;lt<pt;lt++){let P=D[lt];Ct=[];for(let Ft=0,ft=P.length,Tt=ft-1,gt=Ft+1;Ft<ft;Ft++,Tt++,gt++)Tt===ft&&(Tt=0),gt===ft&&(gt=0),Ct[Ft]=$(P[Ft],P[Tt],P[gt]);_t.push(Ct),It=It.concat(Ct)}for(let lt=0;lt<g;lt++){let pt=lt/g,P=u*Math.cos(pt*Math.PI/2),Ft=m*Math.sin(pt*Math.PI/2)+_;for(let ft=0,Tt=k.length;ft<Tt;ft++){let gt=it(k[ft],mt[ft],Ft);dt(gt.x,gt.y,-P)}for(let ft=0,Tt=D.length;ft<Tt;ft++){let gt=D[ft];Ct=_t[ft];for(let Wt=0,Et=gt.length;Wt<Et;Wt++){let E=it(gt[Wt],Ct[Wt],Ft);dt(E.x,E.y,-P)}}}let Jt=m+_;for(let lt=0;lt<Y;lt++){let pt=d?it(y[lt],It[lt],Jt):y[lt];v?(L.copy(N.normals[0]).multiplyScalar(pt.x),R.copy(N.binormals[0]).multiplyScalar(pt.y),A.copy(M[0]).add(L).add(R),dt(A.x,A.y,A.z)):dt(pt.x,pt.y,0)}for(let lt=1;lt<=c;lt++)for(let pt=0;pt<Y;pt++){let P=d?it(y[pt],It[pt],Jt):y[pt];v?(L.copy(N.normals[lt]).multiplyScalar(P.x),R.copy(N.binormals[lt]).multiplyScalar(P.y),A.copy(M[lt]).add(L).add(R),dt(A.x,A.y,A.z)):dt(P.x,P.y,f/c*lt)}for(let lt=g-1;lt>=0;lt--){let pt=lt/g,P=u*Math.cos(pt*Math.PI/2),Ft=m*Math.sin(pt*Math.PI/2)+_;for(let ft=0,Tt=k.length;ft<Tt;ft++){let gt=it(k[ft],mt[ft],Ft);dt(gt.x,gt.y,f+P)}for(let ft=0,Tt=D.length;ft<Tt;ft++){let gt=D[ft];Ct=_t[ft];for(let Wt=0,Et=gt.length;Wt<Et;Wt++){let E=it(gt[Wt],Ct[Wt],Ft);v?dt(E.x,E.y+M[c-1].y,M[c-1].x+P):dt(E.x,E.y,f+P)}}}q(),ot();function q(){let lt=s.length/3;if(d){let pt=0,P=Y*pt;for(let Ft=0;Ft<ht;Ft++){let ft=G[Ft];Ot(ft[2]+P,ft[1]+P,ft[0]+P)}pt=c+g*2,P=Y*pt;for(let Ft=0;Ft<ht;Ft++){let ft=G[Ft];Ot(ft[0]+P,ft[1]+P,ft[2]+P)}}else{for(let pt=0;pt<ht;pt++){let P=G[pt];Ot(P[2],P[1],P[0])}for(let pt=0;pt<ht;pt++){let P=G[pt];Ot(P[0]+Y*c,P[1]+Y*c,P[2]+Y*c)}}n.addGroup(lt,s.length/3-lt,0)}function ot(){let lt=s.length/3,pt=0;wt(k,pt),pt+=k.length;for(let P=0,Ft=D.length;P<Ft;P++){let ft=D[P];wt(ft,pt),pt+=ft.length}n.addGroup(lt,s.length/3-lt,1)}function wt(lt,pt){let P=lt.length;for(;--P>=0;){let Ft=P,ft=P-1;ft<0&&(ft=lt.length-1);for(let Tt=0,gt=c+g*2;Tt<gt;Tt++){let Wt=Y*Tt,Et=Y*(Tt+1),E=pt+Ft+Wt,b=pt+ft+Wt,X=pt+ft+Et,tt=pt+Ft+Et;qt(E,b,X,tt)}}}function dt(lt,pt,P){l.push(lt),l.push(pt),l.push(P)}function Ot(lt,pt,P){Nt(lt),Nt(pt),Nt(P);let Ft=s.length/3,ft=S.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);te(ft[0]),te(ft[1]),te(ft[2])}function qt(lt,pt,P,Ft){Nt(lt),Nt(pt),Nt(Ft),Nt(pt),Nt(P),Nt(Ft);let ft=s.length/3,Tt=S.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);te(Tt[0]),te(Tt[1]),te(Tt[3]),te(Tt[1]),te(Tt[2]),te(Tt[3])}function Nt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function te(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xl[s.type]().fromJSON(s)),new i(n,t.options)}},Wm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new yt(a,1-l),new yt(h,1-f),new yt(d,1-m),new yt(_,1-p)]:[new yt(o,1-l),new yt(c,1-f),new yt(u,1-m),new yt(g,1-p)]}};function Xm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var la=class i extends yl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var se=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],f=new O,d=new O,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let R=N/e;f.x=-t*Math.cos(s+R*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+R*r)*Math.sin(a+M*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(R+v,1-M),S.push(h++)}c.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let M=c[p][S+1],v=c[p][S],N=c[p+1][S],R=c[p+1][S+1];(p!==0||a>0)&&u.push(M,v,R),(p!==n-1||l<Math.PI)&&u.push(v,N,R)}this.setIndex(u),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new O,f=new O,d=new O;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let _=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(f,c).normalize(),l.push(d.x,d.y,d.z),h.push(m/s),h.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,S=(s+1)*u+m;a.push(_,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var le=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ci=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Qn=class extends Kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case fc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-u)*g+(1.5+u)*_+.5*m,v=u*g-u*_;for(let N=0;N!==o;++N)r[N]=p*a[c+N]+S*a[h+N]+M*a[l+N]+v*a[f+N];return r}},wl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),f=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*c;return r}},Al=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Zo;var Ii=class extends En{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=kr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends En{};Tl.prototype.ValueTypeName="color";var El=class extends En{};El.prototype.ValueTypeName="number";var Rl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)fi.slerpFlat(r,0,a,h-o,a,h,l);return r}},ca=class extends En{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends En{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=kr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends En{};Cl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,d=h.length;f<d;f+=2){let u=h[f],m=h[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null}}},Ym=new Il,Pl=class{constructor(t){this.manager=t!==void 0?t:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lo=new _e,mh=new O,gh=new O,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dl=class extends Ll{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $l="\\[\\]\\.:\\/",Zm=new RegExp("["+$l+"]","g"),Jl="[^"+$l+"]",$m="[^"+$l.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Jl),Km=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),t2=new RegExp("^"+Jm+Km+Qm+jm+"$"),e2=["material","materials","bones","map"],Ul=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=t2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Ul;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Qe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new xe,h=0;for(let c=0;c<i.length;++c){let f=i[c],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,u,c),h+=u}}if(e){let c=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+c);c+=i[d].attributes.position.count}l.setIndex(f)}for(let c in r){let f=kh(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<a[c].length;++_)u.push(a[c][_][d]);let m=kh(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function kh(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=c.count;d<u;d++)for(let m=0;m<e;m++){let _=c.getComponent(d,m);o.setComponent(d+f,m,_)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Ee={paso:2,zonas:[["kareaga",0],["arizgoiti",78],["bares",406],["lehendakari",706],["ariz",960],["enlace",1166],["a8",1658],["salida",3132],["subida",3936],["autzagane",4544],["bi635",5788],["bosque",6266],["finca",7124]],x:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.3,1,2.5,4.7,7.7,11.1,14.8,18.8,22.8,26.8,30.8,34.8,38.8,42.8,46.8,50.8,54.8,58.8,62.8,66.8,70.7,74.7,78.7,82.7,86.7,90.7,94.7,98.7,102.7,106.7,110.7,114.7,118.7,122.7,126.7,130.7,134.7,138.7,142.6,146.6,150.6,154.6,158.6,162.6,166.6,170.6,174.6,178.6,182.6,186.5,190.5,194.5,198.4,202.4,206.3,210.1,213.9,217.7,221.5,225.4,229.2,233,236.8,240.6,244.4,248.2,252.1,255.9,259.8,263.7,267.6,271.5,275.4,279.3,283.1,286.9,290.8,294.6,298.4,302.2,306,309.8,313.6,317.2,320.5,323.3,325.5,327,328,328.6,329,329.5,329.9,330.3,330.7,331.1,331.5,331.8,332.1,332.5,332.8,333.1,333.5,333.9,334.5,335.7,337.5,340,343.1,346.6,350.5,354.5,358.5,362.5,366.5,370.5,374.4,378.4,382.4,386.4,390.4,394.4,398.4,402.4,406.4,410.4,414.4,418.4,422.4,426.4,430.4,434.4,438.4,442.4,446.4,450.4,454.4,458.4,462.4,466.3,470.1,473.6,477,480.3,483.5,486.8,490,493.3,496.6,499.8,503.1,506.3,509.6,512.8,516.1,519.4,522.7,526.1,529.5,533.1,537,541,545,548.9,552.8,556.6,560.4,564.2,568,571.8,575.7,579.5,583.3,587.1,590.9,594.7,598.5,602.2,606,609.8,613.6,617.4,621.2,625,628.7,632.5,636.3,640.1,643.9,647.7,651.5,655.3,659.1,662.9,666.7,670.6,674.4,678.2,682,685.8,689.6,693.4,697.2,701,704.8,708.6,712.4,716.2,720,723.8,727.6,731.4,735.1,738.9,742.7,746.5,750.3,754.1,757.9,761.7,765.5,769.3,773.1,776.9,780.7,784.5,788.3,792.1,795.9,799.7,803.5,807.3,811.1,814.9,818.7,822.5,826.3,830,833.8,837.6,841.4,845.1,848.9,852.6,856.4,860.2,863.9,867.7,871.5,875.2,879,882.8,886.6,890.4,894.1,897.9,901.7,905.5,909.3,913.1,916.8,920.6,924.4,928.2,932,935.8,939.6,943.4,947.2,951,954.8,958.5,962.2,965.6,968.7,971.6,974.3,976.6,978.7,980.5,982,983.2,984,984.5,984.7,984.8,984.9,985,985.1,985.1,985,984.9,984.7,984.6,984.4,984.3,984.1,983.9,983.6,983.3,983,982.7,982.3,981.9,981.4,981.1,980.7,980.4,980.1,979.7,979.4,979.1,979,979,979,979.2,979.6,980.1,980.7,981.4,982.2,983.2,984.3,985.5,986.8,988.3,990,991.8,993.7,995.7,997.9,1000.1,1002.6,1005.2,1007.9,1010.9,1014.1,1017.5,1020.9,1024.4,1028,1031.7,1035.4,1039.3,1043.3,1047.2,1051.2,1055.2,1059.2,1063.2,1067.2,1071.1,1075,1078.8,1082.5,1086.2,1089.7,1093.2,1096.6,1099.9,1103.1,1106.3,1109.6,1112.8,1116.1,1119.5,1122.9,1126.4,1130.1,1133.8,1137.6,1141.5,1145.5,1149.4,1153.4,1157.4,1161.4,1165.4,1169.4,1173.4,1177.4,1181.4,1185.4,1189.3,1193.3,1197.3,1201.3,1205.3,1209.3,1213.3,1217.2,1221.2,1225.2,1229.2,1233.2,1237.2,1241.2,1245.2,1249.2,1253.2,1257.1,1261.1,1265,1268.9,1272.8,1276.7,1280.5,1284.3,1288.1,1291.9,1295.6,1299.3,1303,1306.6,1310.2,1313.7,1317.2,1320.7,1324.1,1327.6,1331.1,1334.7,1338.3,1342,1345.7,1349.4,1353.1,1356.9,1360.7,1364.5,1368.3,1372.1,1375.9,1379.7,1383.5,1387.3,1391.1,1394.9,1398.7,1402.5,1406.3,1410.2,1414.1,1418,1422,1425.9,1429.9,1433.8,1437.8,1441.8,1445.7,1449.7,1453.6,1457.5,1461.4,1465.3,1469.2,1473,1476.9,1480.8,1484.7,1488.6,1492.5,1496.5,1500.4,1504.4,1508.4,1512.4,1516.4,1520.4,1524.4,1528.4,1532.4,1536.3,1540.3,1544.3,1548.3,1552.2,1556.1,1560.1,1564,1567.8,1571.7,1575.5,1579.4,1583.2,1587.1,1590.9,1594.7,1598.4,1602.2,1605.9,1609.5,1613.1,1616.7,1620.2,1623.7,1627.2,1630.6,1633.9,1637.2,1640.5,1643.7,1646.8,1649.9,1652.9,1655.9,1658.8,1661.6,1664.4,1667.2,1670.1,1673,1675.9,1679,1682.1,1685.2,1688.4,1691.7,1695,1698.3,1701.7,1705.2,1708.7,1712.2,1715.8,1719.5,1723.1,1726.8,1730.6,1734.3,1738.1,1742,1745.8,1749.7,1753.6,1757.5,1761.4,1765.4,1769.4,1773.3,1777.3,1781.3,1785.3,1789.3,1793.3,1797.3,1801.3,1805.3,1809.3,1813.2,1817.2,1821.2,1825.1,1829.1,1833.1,1837.1,1841.1,1845,1849,1853,1857,1861,1865,1869,1873,1877,1881,1885,1889,1892.9,1896.9,1900.8,1904.7,1908.6,1912.5,1916.3,1920.1,1923.9,1927.6,1931.4,1935,1938.7,1942.3,1945.9,1949.4,1952.9,1956.3,1959.7,1963.1,1966.3,1969.6,1972.8,1975.9,1979.1,1982.2,1985.4,1988.7,1992,1995.4,1998.8,2002.3,2005.7,2009.3,2012.8,2016.3,2019.9,2023.4,2027,2030.5,2034,2037.5,2041,2044.5,2048,2051.6,2055.2,2058.8,2062.5,2066.2,2070,2073.8,2077.6,2081.4,2085.3,2089.1,2093,2097,2100.9,2104.9,2108.8,2112.8,2116.8,2120.8,2124.8,2128.8,2132.8,2136.8,2140.8,2144.8,2148.7,2152.7,2156.7,2160.6,2164.5,2168.4,2172.3,2176.2,2180,2183.8,2187.6,2191.3,2195.1,2198.7,2202.4,2206,2209.6,2213.1,2216.6,2220,2223.4,2226.7,2230.1,2233.4,2236.9,2240.3,2243.8,2247.2,2250.7,2254.2,2257.7,2261.2,2264.8,2268.3,2271.9,2275.6,2279.3,2283,2286.8,2290.5,2294.4,2298.2,2302.1,2306,2309.9,2313.8,2317.7,2321.7,2325.7,2329.6,2333.6,2337.6,2341.6,2345.6,2349.6,2353.6,2357.6,2361.6,2365.6,2369.6,2373.6,2377.6,2381.6,2385.6,2389.6,2393.6,2397.6,2401.5,2405.5,2409.5,2413.5,2417.4,2421.4,2425.4,2429.3,2433.3,2437.3,2441.3,2445.3,2449.3,2453.3,2457.3,2461.3,2465.3,2469.2,2473.2,2477.1,2481.1,2485,2488.9,2492.8,2496.7,2500.6,2504.5,2508.5,2512.4,2516.4,2520.4,2524.3,2528.3,2532.3,2536.3,2540.3,2544.3,2548.3,2552.3,2556.3,2560.3,2564.3,2568.3,2572.2,2576.2,2580.2,2584.2,2588.2,2592.2,2596.2,2600.2,2604.1,2608.1,2612.1,2616,2620,2623.9,2627.9,2631.8,2635.8,2639.7,2643.7,2647.6,2651.6,2655.6,2659.5,2663.5,2667.5,2671.5,2675.5,2679.5,2683.5,2687.5,2691.5,2695.5,2699.5,2703.5,2707.5,2711.5,2715.5,2719.5,2723.5,2727.4,2731.4,2735.3,2739.2,2743.2,2747.2,2751.2,2755.1,2759,2762.7,2766.3,2769.7,2772.9,2775.8,2778.5,2781.1,2783.8,2786.7,2789.8,2793.1,2796.7,2800.3,2804.1,2808,2812,2816,2820,2824,2827.8,2831.6,2835.4,2839.1,2842.8,2846.5,2850.1,2853.7,2857.2,2860.6,2864.2,2867.9,2871.7,2875.5,2879.4,2883.3,2887.2,2891.1,2895,2898.9,2902.6,2906.3,2909.8,2913.2,2916.4,2919.5,2922.5,2925.6,2928.7,2931.8,2934.8,2937.8,2940.9,2943.9,2946.9,2950,2953.1,2956.2,2959.3,2962.4,2965.5,2968.7,2971.9,2975.2,2978.6,2982,2985.6,2989.1,2992.8,2996.4,3000.1,3003.8,3007.6,3011.3,3015,3018.7,3022.4,3026.1,3029.8,3033.5,3037.2,3041,3044.7,3048.4,3052.2,3056,3059.8,3063.7,3067.6,3071.5,3075.4,3079.3,3083.3,3087.2,3091.1,3095,3098.9,3102.7,3106.5,3110.3,3114,3117.7,3121.4,3125,3128.6,3132.2,3135.7,3139.2,3142.6,3146.1,3149.5,3152.9,3156.4,3159.9,3163.4,3167,3170.7,3174.3,3178.1,3181.9,3185.7,3189.5,3193.4,3197.2,3201.1,3205,3208.8,3212.7,3216.5,3220.3,3224.1,3227.9,3231.6,3235.2,3238.9,3242.7,3246.5,3250.4,3254.4,3258.4,3262.4,3266.3,3270.2,3273.9,3277.5,3280.8,3284,3287,3289.6,3292,3294.1,3295.9,3297.3,3298.4,3299.1,3299.4,3299.4,3299,3298.3,3297.2,3295.7,3293.9,3291.8,3289.4,3286.9,3284.6,3282.5,3280.8,3279.3,3278.1,3277,3276,3275.2,3274.6,3274.1,3273.9,3273.7,3273.8,3274,3274.4,3275,3275.7,3276.7,3277.7,3278.9,3280.1,3281.3,3282.5,3283.7,3284.9,3286.1,3287.4,3288.6,3289.8,3291,3292.2,3293.4,3294.6,3295.9,3297.1,3298.3,3299.5,3300.7,3301.9,3303.2,3304.4,3305.6,3306.8,3308.1,3309.3,3310.5,3311.7,3312.9,3314.2,3315.4,3316.6,3317.9,3319.1,3320.4,3321.6,3322.9,3324.2,3325.5,3326.8,3328.1,3329.4,3330.7,3332.1,3333.5,3334.9,3336.3,3337.7,3339.1,3340.5,3341.9,3343.3,3344.6,3345.8,3346.9,3348.1,3349.1,3350.2,3351.2,3352.1,3353,3353.9,3354.7,3355.5,3356.3,3357,3357.8,3358.5,3359.3,3360,3360.8,3361.6,3362.4,3363.2,3364.1,3365.1,3366.1,3367.1,3368.2,3369.2,3370.4,3371.6,3372.8,3374.1,3375.5,3376.9,3378.4,3379.9,3381.4,3383,3384.6,3386.3,3388.1,3389.9,3391.7,3393.6,3395.5,3397.5,3399.5,3401.5,3403.6,3405.7,3407.9,3410.1,3412.4,3414.7,3417.1,3419.4,3421.9,3424.3,3426.8,3429.4,3432,3434.7,3437.4,3440.3,3443.2,3446.3,3449.4,3452.6,3455.8,3459,3462.2,3465.5,3468.7,3472,3475.3,3478.6,3482,3485.2,3488.4,3491.5,3494.4,3497.3,3500,3502.5,3505,3507.3,3509.5,3511.5,3513.3,3515,3516.5,3517.6,3518.3,3518.4,3518.2,3517.7,3517.4,3517.1,3517.1,3517.3,3517.7,3518.4,3519.3,3520.5,3521.9,3523.5,3525.4,3527.4,3529.6,3532.1,3534.7,3537.6,3540.5,3543.5,3546.5,3549.6,3553,3556.6,3560.3,3564.2,3568.1,3572,3575.9,3579.9,3583.8,3587.8,3591.8,3595.8,3599.8,3603.8,3607.8,3611.8,3615.8,3619.8,3623.8,3627.8,3631.8,3635.8,3639.8,3643.8,3647.8,3651.8,3655.8,3659.7,3663.7,3667.7,3671.6,3675.4,3679.3,3683,3686.7,3690.3,3693.8,3697.2,3700.5,3703.7,3706.8,3709.8,3712.7,3715.4,3718,3720.4,3722.7,3724.9,3726.9,3728.7,3730.4,3731.9,3733.2,3734.3,3735.2,3736,3736.6,3737.1,3737.5,3737.8,3738.1,3738.3,3738.4,3738.6,3738.8,3738.9,3739,3739.2,3739.3,3739.4,3739.5,3739.6,3739.8,3739.9,3740.1,3740.2,3740.4,3740.5,3740.6,3740.8,3740.9,3741,3741.2,3741.3,3741.5,3741.6,3741.8,3741.9,3742.1,3742.3,3742.4,3742.5,3742.7,3742.8,3743,3743.2,3743.5,3744,3744.6,3745.5,3746.6,3748,3749.7,3751.6,3753.8,3756.4,3759.1,3762,3765,3768.1,3771.2,3774.4,3777.6,3780.8,3784,3787.2,3790.3,3793.3,3796.1,3798.7,3801,3802.9,3804.4,3805.6,3806.4,3806.9,3807,3806.9,3806.7,3806.2,3805.8,3805.3,3804.8,3804.2,3803.7,3803.2,3802.8,3802.6,3802.5,3802.6,3802.8,3803.3,3804,3804.9,3806,3807.4,3808.9,3810.6,3812.4,3814.3,3816.4,3818.7,3821.1,3823.8,3826.6,3829.6,3832.8,3836.2,3839.6,3843.1,3846.7,3850.4,3854.1,3857.9,3861.8,3865.7,3869.6,3873.6,3877.6,3881.6,3885.5,3889.5,3893.5,3897.4,3901.3,3905.2,3909,3912.8,3916.5,3920.2,3923.9,3927.6,3931.3,3935,3938.8,3942.6,3946.4,3950.3,3954.2,3958.2,3962.2,3966.2,3970.1,3974.1,3978,3981.9,3985.8,3989.7,3993.6,3997.5,4001.4,4005.3,4009.3,4013.3,4017.3,4021.3,4025.3,4029.2,4033,4036.7,4040.3,4043.7,4047,4050.1,4053.1,4056,4058.8,4061.6,4064.3,4067,4069.8,4072.5,4075.4,4078.4,4081.6,4085,4088.6,4092.3,4096.1,4100,4104,4108,4112,4115.9,4119.6,4123.3,4126.7,4129.9,4132.9,4135.7,4138.3,4140.7,4142.9,4144.9,4146.8,4148.6,4150.4,4152.2,4154,4155.7,4157.5,4159.3,4161.1,4162.9,4164.7,4166.5,4168.4,4170.2,4172.3,4174.4,4176.7,4179.2,4181.8,4184.5,4187.4,4190.5,4193.7,4197.1,4200.6,4204.3,4208,4211.9,4215.8,4219.7,4223.7,4227.7,4231.7,4235.7,4239.6,4243.5,4247.3,4251.1,4254.7,4258.3,4261.8,4265.3,4268.9,4272.5,4276.3,4280.1,4284,4287.9,4291.9,4295.9,4299.9,4303.9,4307.9,4311.8,4315.7,4319.6,4323.4,4327.1,4330.8,4334.3,4337.8,4341.1,4344.3,4347.4,4350.4,4353.3,4356.3,4359.4,4362.5,4365.7,4369,4372.3,4375.6,4378.9,4382.2,4385.5,4388.9,4392.2,4395.5,4398.8,4402,4405.2,4408.3,4411.3,4414.2,4417.1,4420,4422.8,4425.5,4428.1,4430.7,4433.1,4435.6,4438.2,4440.9,4443.8,4446.8,4450,4453.3,4456.7,4460.3,4463.9,4467.6,4471.4,4475.3,4479.2,4483.1,4487.1,4491.1,4495.1,4499.1,4503,4506.9,4510.8,4514.6,4518.4,4522,4525.6,4529,4532.3,4535.6,4538.7,4541.7,4544.6,4547.4,4550,4552.6,4554.9,4557.1,4559.1,4560.9,4562.7,4564.4,4566.1,4567.9,4569.6,4571.4,4573.4,4575.3,4577.2,4578.8,4580.2,4581.4,4582.4,4583.2,4583.8,4584.1,4584.2,4584.1,4583.7,4583.1,4582.3,4581.2,4579.9,4578.4,4576.6,4574.7,4572.5,4570.2,4567.6,4564.8,4561.8,4558.5,4555,4551.2,4547.3,4543.4,4539.4,4535.4,4531.5,4527.5,4523.6,4519.7,4515.8,4511.9,4508,4504.1,4500.3,4496.5,4492.7,4489,4485.4,4481.7,4478.2,4474.9,4471.7,4468.6,4465.4,4462.3,4459.2,4456.1,4453,4449.9,4446.8,4443.7,4440.6,4437.6,4434.6,4431.6,4428.6,4425.6,4422.6,4419.5,4416.4,4413.1,4409.8,4406.5,4403.1,4399.7,4396.2,4392.6,4388.9,4385.1,4381.3,4377.4,4373.4,4369.4,4365.4,4361.4,4357.4,4353.4,4349.4,4345.4,4341.4,4337.5,4333.5,4329.7,4326.1,4322.6,4319.2,4315.8,4312.4,4309,4305.6,4302.3,4298.8,4295.4,4291.8,4288.2,4284.4,4280.6,4276.6,4272.6,4268.6,4264.7,4260.8,4256.9,4253,4249.1,4245.2,4241.3,4237.4,4233.5,4229.6,4225.7,4221.8,4217.9,4214.1,4210.2,4206.3,4202.4,4198.5,4194.6,4190.8,4186.9,4183,4179.1,4175.2,4171.3,4167.4,4163.5,4159.6,4155.7,4151.8,4147.9,4144,4140.1,4136.2,4132.2,4128.3,4124.3,4120.4,4116.4,4112.5,4108.5,4104.6,4100.6,4096.7,4092.7,4088.7,4084.8,4080.8,4076.9,4072.9,4069,4065.1,4061.1,4057.2,4053.3,4049.4,4045.5,4041.6,4037.7,4033.8,4029.9,4026,4022.1,4018.2,4014.3,4010.4,4006.5,4002.6,3998.8,3994.9,3991,3987.1,3983.2,3979.3,3975.4,3971.6,3967.7,3963.8,3959.9,3956,3952.1,3948.2,3944.4,3940.5,3936.6,3932.7,3928.8,3924.9,3921.1,3917.2,3913.3,3909.4,3905.5,3901.7,3897.8,3894,3890.1,3886.3,3882.4,3878.5,3874.7,3870.8,3866.9,3863,3859,3855.1,3851.1,3847.1,3843.1,3839.1,3835.1,3831.1,3827.1,3823.2,3819.2,3815.2,3811.3,3807.3,3803.4,3799.4,3795.4,3791.4,3787.4,3783.5,3779.5,3775.5,3771.5,3767.5,3763.5,3759.5,3755.5,3751.5,3747.5,3743.5,3739.5,3735.5,3731.5,3727.5,3723.5,3719.5,3715.5,3711.5,3707.5,3703.5,3699.5,3695.5,3691.5,3687.5,3683.5,3679.5,3675.5,3671.5,3667.5,3663.5,3659.5,3655.5,3651.5,3647.5,3643.5,3639.5,3635.5,3631.5,3627.5,3623.5,3619.5,3615.5,3611.5,3607.5,3603.5],y:[0,-4,-8,-12,-16,-20,-24,-28,-32,-36,-40,-44,-48,-52,-56,-60,-64,-67.9,-71.6,-74.9,-77.7,-79.7,-81.1,-81.7,-81.7,-81.4,-81.2,-81,-80.8,-80.7,-80.5,-80.4,-80.2,-80.1,-80,-79.8,-79.7,-79.5,-79.3,-79.2,-79,-78.8,-78.6,-78.4,-78.2,-78,-77.8,-77.5,-77.3,-77,-76.8,-76.5,-76.3,-76.1,-75.9,-75.7,-75.4,-75.2,-75,-74.7,-74.4,-74.1,-73.8,-73.5,-73.1,-72.8,-72.4,-71.8,-71.2,-70.4,-69.5,-68.5,-67.3,-66.1,-64.8,-63.6,-62.4,-61.2,-59.9,-58.7,-57.5,-56.3,-55.2,-54.2,-53.3,-52.4,-51.5,-50.6,-49.6,-48.6,-47.5,-46.4,-45.2,-44,-42.8,-41.6,-40.4,-39.2,-37.8,-36,-33.8,-30.9,-27.6,-23.9,-20,-16.1,-12.1,-8.1,-4.2,-.2,3.8,7.8,11.8,15.8,19.7,23.7,27.7,31.7,35.7,39.7,43.6,47.4,51,54.1,56.6,58.4,59.6,60,60.1,60,59.9,59.8,59.7,59.7,59.6,59.5,59.4,59.3,59.2,59.1,59,58.9,58.9,58.7,58.6,58.4,58.2,58,57.8,57.6,57.4,57.2,57,56.9,57,57.6,59,60.8,63,65.3,67.6,69.9,72.3,74.6,76.9,79.2,81.6,83.9,86.2,88.5,90.8,93.1,95.4,97.5,99.5,101.2,102.3,102.8,102.7,102,101.1,99.9,98.7,97.5,96.2,95,93.8,92.6,91.4,90.1,88.9,87.6,86.3,85,83.7,82.5,81.2,79.9,78.6,77.3,76,74.7,73.4,72.2,70.9,69.7,68.5,67.2,66,64.7,63.5,62.3,61,59.8,58.6,57.3,56.1,54.8,53.6,52.4,51.1,49.9,48.6,47.4,46.1,44.8,43.6,42.3,41,39.7,38.5,37.2,35.9,34.7,33.4,32.1,30.9,29.6,28.4,27.2,26,24.8,23.5,22.3,21,19.8,18.5,17.2,16,14.7,13.4,12.1,10.8,9.5,8.2,6.9,5.5,4.1,2.8,1.4,0,-1.3,-2.7,-4,-5.4,-6.7,-8,-9.3,-10.6,-11.9,-13.2,-14.5,-15.8,-17.1,-18.4,-19.7,-21,-22.3,-23.5,-24.8,-26.1,-27.4,-28.7,-30,-31.2,-32.5,-33.7,-35.1,-36.7,-38.8,-41.3,-44,-47,-50.3,-53.7,-57.2,-61,-64.8,-68.7,-72.7,-76.7,-80.7,-84.7,-88.7,-92.7,-96.7,-100.7,-104.7,-108.6,-112.6,-116.6,-120.6,-124.6,-128.6,-132.6,-136.6,-140.6,-144.6,-148.6,-152.5,-156.5,-160.5,-164.5,-168.5,-172.5,-176.4,-180.4,-184.4,-188.4,-192.4,-196.4,-200.4,-204.4,-208.4,-212.3,-216.3,-220.2,-224,-227.9,-231.7,-235.5,-239.2,-242.8,-246.4,-249.9,-253.4,-256.7,-260,-263.2,-266.3,-269.1,-271.8,-274.2,-276.4,-278.4,-280.4,-282.1,-283.7,-285,-286,-286.8,-287.2,-287.6,-287.7,-287.8,-287.6,-287.2,-286.6,-285.6,-284.3,-282.9,-281.2,-279.3,-277.4,-275.2,-273,-270.6,-268.3,-265.9,-263.6,-261.3,-259.2,-257.1,-255.2,-253.5,-252.1,-250.9,-250,-249.4,-249,-248.7,-248.6,-248.6,-248.6,-248.6,-248.8,-249,-249.4,-249.9,-250.4,-250.8,-251.2,-251.5,-251.9,-252.2,-252.5,-252.8,-253,-253.1,-253,-252.8,-252.6,-252.3,-252,-251.6,-251.1,-250.6,-249.9,-249.2,-248.4,-247.4,-246.4,-245.3,-244.1,-242.9,-241.5,-240.1,-238.5,-236.9,-235.2,-233.4,-231.6,-229.6,-227.6,-225.6,-223.6,-221.8,-220,-218.2,-216.6,-215,-213.6,-212.2,-210.9,-209.6,-208.4,-207.2,-206,-204.7,-203.4,-202.1,-200.8,-199.5,-198.3,-197,-195.9,-194.8,-193.8,-192.9,-192,-191.3,-190.6,-190,-189.5,-189,-188.5,-187.9,-187.3,-186.6,-185.8,-184.9,-184,-182.9,-181.9,-180.8,-179.8,-178.9,-178.1,-177.4,-176.7,-176.2,-175.7,-175.4,-175.1,-174.9,-174.8,-174.8,-174.9,-175.1,-175.4,-175.7,-176.2,-176.7,-177.4,-178.1,-178.9,-179.8,-180.8,-181.9,-182.9,-184,-185.1,-186.3,-187.5,-188.8,-190.1,-191.6,-193.1,-194.8,-196.5,-198.2,-200.1,-202.1,-204.1,-206.2,-208.4,-210.6,-213,-215.4,-217.9,-220.4,-223,-225.7,-228.5,-231.3,-234.2,-237,-239.8,-242.6,-245.3,-247.9,-250.4,-252.9,-255.3,-257.6,-259.9,-262,-264.1,-266.1,-268.1,-269.9,-271.7,-273.4,-275,-276.5,-277.9,-279.2,-280.5,-281.6,-282.7,-283.7,-284.6,-285.4,-286.1,-286.7,-287.2,-287.6,-288,-288.2,-288.4,-288.4,-288.4,-288.3,-288.1,-287.8,-287.4,-286.9,-286.3,-285.7,-285.1,-284.6,-284.2,-283.9,-283.7,-283.6,-283.5,-283.6,-283.7,-283.8,-283.8,-283.8,-283.6,-283.4,-283.1,-282.7,-282.2,-281.6,-280.9,-280.1,-279.3,-278.3,-277.3,-276.2,-275,-273.7,-272.3,-270.8,-269.3,-267.6,-265.9,-264.1,-262.2,-260.2,-258.2,-256.1,-253.9,-251.6,-249.3,-246.8,-244.4,-241.9,-239.4,-237.1,-234.8,-232.5,-230.4,-228.3,-226.3,-224.3,-222.4,-220.5,-218.7,-216.8,-215,-213.1,-211.2,-209.3,-207.4,-205.4,-203.5,-201.6,-199.8,-198,-196.4,-194.8,-193.3,-191.9,-190.6,-189.4,-188.2,-187.2,-186.2,-185.3,-184.6,-183.9,-183.3,-182.7,-182.3,-182,-181.8,-181.6,-181.6,-181.6,-181.7,-182,-182.3,-182.7,-183.2,-183.8,-184.5,-185.2,-186.1,-187,-188.1,-189.2,-190.4,-191.8,-193.1,-194.6,-196.2,-197.8,-199.6,-201.4,-203.3,-205.2,-207.3,-209.4,-211.6,-213.8,-216,-218.1,-220.1,-222.1,-224.1,-226.1,-228.1,-230,-231.9,-233.7,-235.5,-237.2,-238.9,-240.4,-241.9,-243.3,-244.5,-245.7,-246.9,-247.9,-248.8,-249.7,-250.5,-251.1,-251.7,-252.2,-252.6,-252.9,-253.2,-253.4,-253.6,-253.7,-253.8,-253.8,-253.9,-253.9,-253.8,-253.7,-253.5,-253.3,-253.1,-252.8,-252.5,-252.2,-251.9,-251.5,-251,-250.5,-250,-249.4,-248.9,-248.5,-248.1,-247.8,-247.6,-247.5,-247.5,-247.6,-247.8,-248.1,-248.5,-248.9,-249.5,-250.1,-250.8,-251.6,-252.5,-253.5,-254.4,-255.2,-256,-256.7,-257.3,-257.8,-258.2,-258.5,-258.7,-258.8,-258.9,-258.8,-258.7,-258.5,-258.1,-257.7,-257.3,-257,-256.7,-256.6,-256.5,-256.5,-256.6,-256.8,-257.1,-257.5,-257.9,-258.5,-259.1,-259.7,-260.3,-260.9,-261.5,-262,-262.6,-263.2,-263.9,-264.6,-265.2,-265.8,-266.2,-266.6,-266.9,-267.1,-267.4,-267.6,-267.8,-268,-268.2,-268.4,-268.6,-268.8,-268.9,-268.9,-269,-269.1,-269.2,-269.5,-269.9,-270.6,-271.5,-272.1,-272.5,-272.5,-272.1,-271.4,-270.3,-268.8,-267.1,-264.9,-262.5,-259.8,-256.9,-253.9,-250.9,-248.1,-245.6,-243.4,-241.5,-239.9,-238.7,-237.8,-237.3,-237.2,-237.5,-238.1,-239,-240.3,-241.7,-243.2,-244.7,-246.3,-247.9,-249.7,-251.7,-253.7,-255.5,-257.1,-258.4,-259.4,-260.2,-261.1,-262,-262.9,-263.9,-265,-266.2,-267.8,-269.7,-271.9,-274.3,-276.9,-279.5,-282,-284.6,-287.1,-289.7,-292.3,-294.9,-297.5,-300.1,-302.7,-305.2,-307.8,-310.3,-312.9,-315.3,-317.8,-320.2,-322.5,-324.6,-326.5,-328.4,-330.2,-331.9,-333.5,-335,-336.5,-338,-339.5,-340.9,-342.4,-344,-345.5,-347,-348.5,-350,-351.4,-352.9,-354.4,-355.7,-356.9,-358.1,-359.1,-360,-360.8,-361.6,-362.3,-363,-363.6,-364.5,-365.4,-366.5,-367.7,-368.9,-370.3,-371.7,-373.2,-374.8,-376.5,-378.2,-380.1,-382,-384,-386,-388,-390.1,-392.1,-394.1,-396.1,-397.9,-399.7,-401.3,-402.9,-404.3,-405.6,-406.8,-407.9,-409,-410,-411,-412.1,-413.1,-414.2,-415.4,-416.6,-417.9,-419.2,-420.7,-422.3,-423.9,-425.3,-426.4,-427.1,-427.5,-427.4,-427.1,-426.3,-425.2,-423.7,-421.9,-419.8,-417.4,-414.7,-411.7,-408.5,-405.1,-401.5,-397.7,-393.9,-390,-386,-382,-378,-374.1,-370.2,-366.5,-362.9,-359.5,-356.3,-353.2,-349.9,-346.5,-342.9,-339.2,-335.4,-331.5,-327.7,-323.7,-319.8,-315.8,-311.8,-307.8,-303.8,-299.8,-295.9,-291.9,-288,-284.1,-280.2,-276.4,-272.6,-268.8,-264.9,-261.1,-257.3,-253.5,-249.7,-245.9,-242.1,-238.3,-234.5,-230.6,-226.8,-223,-219.2,-215.4,-211.6,-207.8,-204,-200.2,-196.4,-192.5,-188.7,-184.9,-181.1,-177.3,-173.5,-169.7,-165.9,-162.1,-158.3,-154.5,-150.7,-146.9,-143.1,-139.3,-135.5,-131.7,-127.9,-124.1,-120.4,-116.6,-112.8,-109.1,-105.4,-101.6,-97.9,-94.1,-90.4,-86.6,-82.8,-79.1,-75.2,-71.4,-67.6,-63.7,-59.9,-56,-52.1,-48.2,-44.3,-40.4,-36.5,-32.5,-28.6,-24.7,-20.8,-16.8,-12.9,-9,-5.1,-1.1,2.8,6.7,10.6,14.4,18.3,22.2,26,29.8,33.7,37.5,41.3,45,48.7,52.5,56.2,59.9,63.5,67.2,70.8,74.4,78,81.5,85,88.6,92.1,95.5,99,102.4,105.8,109.1,112.4,115.7,119,122.2,125.4,128.6,131.8,134.9,138,141,144,146.9,149.7,152.4,155,157.5,159.9,162.3,164.6,167,169.4,171.7,174.1,176.3,178.5,180.7,183,185.4,188,190.7,193.5,196.5,199.5,202.7,206,209.3,212.8,216.3,219.9,223.7,227.5,231.4,235.4,239.4,243.4,247.4,251.4,255.4,259.4,263.3,267.3,271.2,275,278.7,282.4,285.9,289.4,292.7,295.9,298.9,301.7,304.4,307.1,309.7,312.2,314.4,316.1,317.5,318.5,319.3,320.1,320.9,321.7,322.3,322.7,322.8,322.9,322.8,322.7,322.6,322.5,322.3,322.1,321.9,321.7,321.6,321.4,321.3,321.2,321.3,321.4,321.6,321.9,322.3,323,323.8,324.8,326,327.4,329,330.8,332.7,334.8,337,339.4,341.9,344.6,347.3,350.3,353.3,356.5,359.8,363.2,366.6,370.2,373.8,377.5,381.3,385.2,389,393,396.9,400.9,404.9,408.9,412.9,416.8,420.8,424.8,428.8,432.8,436.8,440.8,444.8,448.8,452.8,456.8,460.8,464.8,468.8,472.8,476.8,480.8,484.8,488.8,492.8,496.8,500.8,504.8,508.8,512.8,516.8,520.8,524.8,528.8,532.8,536.8,540.8,544.8,548.8,552.8,556.7,560.7,564.7,568.6,572.4,576.2,579.8,583.3,586.6,589.7,592.6,595.4,598.1,600.6,603.1,605.5,607.9,610.3,612.7,615.1,617.6,620.2,623.1,626.1,629.4,632.9,636.6,640.4,644.4,648.3,652.3,656.3,660.3,664.3,668.3,672.2,676.2,680.2,684.1,688.1,692.1,696.1,700.1,704.1,708.1,712,716,719.9,723.7,727.5,731.2,734.8,738.4,741.9,745.3,748.6,751.8,754.7,757.5,760.1,762.6,764.8,766.8,768.7,770.4,772,773.5,774.7,775.8,776.7,777.5,778,778.3,778.4,778.2,777.9,777.4,776.7,775.8,774.7,773.5,772.2,770.8,769.3,767.7,766.2,764.7,763.2,761.8,760.5,759.3,758.4,757.6,757.2,757,757.2,757.6,758.2,759,759.9,760.9,761.8,762.7,763.6,764.4,765.1,765.6,765.8,765.8,765.6,765,764.1,762.9,761.4,759.7,757.7,755.3,752.8,750.2,747.4,744.6,741.7,738.7,735.8,732.9,730,727.2,724.6,722.2,720.1,718.3,716.8,715.6,714.8,714.4,714.4,714.9,715.8,717.1,718.8,720.8,723.2,725.8,728.7,731.7,735,738.3,741.8,745.3,748.8,752.4,756,759.6,763.2,766.7,770.3,773.9,777.5,781,784.6,788.2,791.7,795.1,798.5,801.8,804.9,808,810.9,813.6,816.2,818.6,820.7,822.6,824.2,825.5,826.7,827.6,828.2,828.5,828.6,828.4,827.9,827.2,826.2,825,823.6,822,820.2,818.3,816.3,814.5,813,811.6,810.4,809.4,808.7,808.2,807.9,807.8,807.9,808.3,808.9,809.7,810.7,811.9,813.3,815,816.8,818.8,821.1,823.5,826,828.7,831.4,834,836.6,839.1,841.5,843.8,846.1,848.3,850.6,852.8,855,857.2,859.5,861.7,864,866.3,868.8,871.3,873.9,876.7,879.4,882.2,885.1,888,891,894.1,897.3,900.4,903.5,906.4,909.2,911.8,914.2,916.5,918.5,920.4,922.1,923.6,924.8,925.9,926.7,927.3,927.8,928,928.3,928.7,929.2,930,931,932.3,933.7,935.3,937.2,939.2,941.4,943.8,946.3,948.9,951.7,954.6,957.5,960.6,963.9,967.2,970.7,974.2,977.8,981.4,985,988.7,992.3,995.8,999.3,1002.8,1006.4,1010,1013.8,1017.6,1021.4,1025.4,1029.3,1033.3,1037.3,1041.3,1045.3,1049.2,1053.1,1057,1060.8,1064.5,1068.1,1071.6,1074.9,1078.2,1081.2,1084.1,1086.8,1089,1090.9,1092.3,1093.1,1093.5,1093.4,1092.9,1092.2,1091.4,1090.6,1089.7,1088.8,1087.9,1087,1086.1,1085.1,1083.8,1082.4,1080.9,1079.3,1077.6,1075.7,1073.5,1071.1,1068.6,1066.1,1063.6,1061,1058.5,1056,1053.5,1051,1048.5,1045.9,1043.3,1040.6,1038,1035.3,1032.7,1030.1,1027.5,1025,1022.7,1020.4,1018.2,1016.1,1014,1012,1010.2,1008.7,1007.5,1006.4,1005.5,1005,1004.6,1004.4,1004.2,1004.1,1004.1,1004.2,1004.3,1004.2,1003.8,1003,1001.8,1000.1,998.2,996.1,994,991.8,989.7,987.6,985.5,983.4,981.4,979.5,977.9,976.5,975.5,974.9,974.8,975.1,975.7,976.6,977.4,978.3,979.2,980.1,980.9,981.8,982.8,983.7,984.7,985.6,986.6,987.6,988.5,989.5,990.5,991.5,992.4,993.4,994.3,995.3,996.2,997.1,998,998.9,999.8,1000.7,1001.6,1002.4,1003.3,1004.2,1005.1,1005.9,1006.6,1007.2,1007.8,1008.4,1009,1009.6,1010.2,1010.8,1011.4,1012,1012.6,1013.2,1013.8,1014.4,1015,1015.6,1016.3,1017,1017.9,1018.7,1019.6,1020.4,1021.3,1022.1,1023,1023.8,1024.7,1025.5,1026.4,1027.4,1028.3,1029.3,1030.2,1031.2,1032.1,1033.1,1034,1035,1035.9,1036.9,1037.8,1038.8,1039.7,1040.7,1041.7,1042.6,1043.6,1044.5,1045.5,1046.4,1047.4,1048.3,1049.3,1050.2,1051.2,1052.1,1053.1,1054.1,1055.1,1056.2,1057.2,1058.3,1059.3,1060.4,1061.5,1062.5,1063.6,1064.6,1065.5,1066.3,1066.9,1067.4,1067.8,1067.9,1067.9,1067.8,1067.7,1067.5,1067.2,1066.7,1066.1,1065.5,1065,1064.4,1063.8,1063.2,1062.8,1062.4,1062.2,1062.1,1062.1,1062.2,1062.5,1062.8,1062.9,1063,1062.9,1062.8,1062.8,1062.7,1062.6,1062.6,1062.5,1062.4,1062.3,1062.2,1062.1,1062,1061.9,1061.8,1061.7,1061.6,1061.5,1061.4,1061.3,1061.2,1061.1,1061,1060.9,1060.8,1060.7,1060.6,1060.5,1060.4,1060.3,1060.2,1060.1,1060,1059.9,1059.8,1059.7,1059.6,1059.5,1059.4,1059.3],h:[84.6,84.7,84.7,84.7,84.8,84.8,84.8,84.8,84.8,84.8,84.8,84.7,84.7,84.6,84.5,84.4,84.3,84.2,84.1,83.9,83.7,83.6,83.4,83.2,83,82.7,82.5,82.3,82,81.8,81.6,81.3,81.1,80.8,80.6,80.4,80.2,80,79.7,79.5,79.3,79.1,79,78.8,78.6,78.4,78.2,78,77.8,77.7,77.5,77.3,77.1,76.9,76.6,76.4,76.2,75.9,75.7,75.4,75.1,74.9,74.6,74.3,74,73.7,73.3,73,72.7,72.4,72,71.7,71.4,71.1,70.7,70.4,70.1,69.8,69.5,69.2,68.9,68.6,68.3,68.1,67.8,67.6,67.4,67.2,67,66.8,66.6,66.5,66.4,66.3,66.2,66.2,66.2,66.2,66.3,66.4,66.5,66.6,66.8,67,67.2,67.5,67.8,68,68.3,68.7,69,69.3,69.6,69.9,70.2,70.5,70.7,71,71.2,71.4,71.6,71.8,71.9,72,72.1,72.2,72.3,72.3,72.4,72.4,72.5,72.5,72.5,72.6,72.6,72.7,72.8,72.9,72.9,73,73.1,73.3,73.4,73.5,73.6,73.8,73.9,74,74.1,74.2,74.4,74.5,74.5,74.6,74.7,74.8,74.8,74.9,74.9,74.9,75,75,75,75,74.9,74.9,74.9,74.9,74.8,74.8,74.7,74.6,74.6,74.5,74.4,74.3,74.2,74.1,74,73.9,73.8,73.7,73.5,73.4,73.2,73.1,72.9,72.8,72.6,72.4,72.2,72,71.8,71.6,71.4,71.1,70.9,70.6,70.4,70.1,69.9,69.6,69.3,69,68.7,68.4,68.1,67.8,67.5,67.2,66.9,66.6,66.3,66,65.7,65.4,65.1,64.9,64.6,64.3,64.1,63.9,63.6,63.4,63.2,63,62.8,62.6,62.4,62.3,62.1,61.9,61.7,61.6,61.4,61.2,61,60.9,60.7,60.5,60.2,60,59.8,59.5,59.3,59,58.7,58.5,58.2,57.9,57.6,57.3,57,56.7,56.4,56,55.7,55.4,55.1,54.8,54.5,54.2,53.9,53.6,53.3,53.1,52.8,52.6,52.3,52.1,51.9,51.8,51.6,51.5,51.5,51.4,51.4,51.4,51.4,51.5,51.6,51.7,51.8,51.9,52,52.2,52.3,52.4,52.6,52.7,52.8,52.9,53,53.2,53.3,53.4,53.5,53.6,53.8,53.9,54.1,54.2,54.4,54.6,54.7,54.9,55.1,55.3,55.5,55.7,55.9,56.1,56.3,56.5,56.7,56.9,57.1,57.3,57.5,57.7,57.9,58.1,58.3,58.5,58.7,58.9,59.1,59.3,59.5,59.7,59.9,60.1,60.3,60.5,60.7,60.9,61.1,61.3,61.5,61.7,61.9,62.1,62.3,62.5,62.7,62.9,63.1,63.3,63.4,63.6,63.8,63.9,64.1,64.2,64.3,64.4,64.5,64.6,64.7,64.8,64.8,64.9,64.9,65,65,65,65,65,65,65,64.9,64.9,64.8,64.7,64.6,64.5,64.3,64.2,64,63.9,63.7,63.5,63.4,63.2,63,62.8,62.7,62.5,62.3,62.2,62.1,61.9,61.8,61.7,61.6,61.5,61.4,61.3,61.2,61.1,61,60.9,60.8,60.7,60.6,60.5,60.4,60.2,60.1,59.9,59.7,59.6,59.4,59.2,59.1,58.9,58.8,58.6,58.4,58.3,58.1,58,57.9,57.7,57.6,57.5,57.4,57.4,57.3,57.3,57.3,57.3,57.4,57.4,57.5,57.6,57.7,57.8,57.9,58.1,58.2,58.4,58.5,58.6,58.8,58.9,59.1,59.2,59.3,59.5,59.6,59.8,59.9,60,60.2,60.3,60.5,60.6,60.7,60.9,61,61.2,61.3,61.4,61.5,61.7,61.8,61.8,61.9,62,62,62,62,62,61.9,61.9,61.8,61.7,61.6,61.4,61.3,61.2,61,60.9,60.8,60.6,60.5,60.3,60.2,60.1,59.9,59.8,59.6,59.5,59.4,59.2,59.1,58.9,58.8,58.7,58.5,58.4,58.3,58.2,58.1,58.1,58,58,58,58,58.1,58.1,58.2,58.3,58.4,58.5,58.6,58.8,58.9,59,59.2,59.3,59.4,59.6,59.7,59.8,60,60.1,60.2,60.2,60.3,60.3,60.4,60.4,60.3,60.3,60.2,60.1,60,59.9,59.8,59.7,59.6,59.4,59.3,59.1,59,58.9,58.7,58.6,58.5,58.4,58.4,58.3,58.3,58.2,58.2,58.3,58.3,58.4,58.5,58.6,58.7,58.8,58.9,59.1,59.2,59.3,59.4,59.6,59.7,59.8,59.8,59.9,59.9,59.9,59.9,59.9,59.9,59.8,59.7,59.7,59.6,59.5,59.3,59.2,59.2,59.1,59,59,58.9,58.9,59,59,59,59.1,59.2,59.3,59.4,59.6,59.7,59.8,60,60.1,60.2,60.4,60.5,60.7,60.8,60.9,61.1,61.2,61.4,61.5,61.6,61.8,61.9,62.1,62.2,62.3,62.4,62.6,62.7,62.8,62.8,62.9,62.9,62.9,62.9,62.9,62.9,62.8,62.7,62.6,62.5,62.4,62.3,62.2,62,61.9,61.8,61.7,61.5,61.4,61.3,61.3,61.2,61.1,61.1,61,60.9,60.9,60.9,60.8,60.8,60.7,60.7,60.7,60.6,60.6,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.6,60.6,60.7,60.8,60.9,61,61.2,61.3,61.4,61.6,61.7,61.9,62,62.1,62.3,62.4,62.6,62.7,62.8,63,63.1,63.3,63.4,63.5,63.7,63.8,64,64.1,64.2,64.4,64.5,64.7,64.8,64.9,65.1,65.2,65.4,65.5,65.6,65.8,65.9,66.1,66.2,66.3,66.5,66.6,66.8,66.9,67,67.2,67.3,67.4,67.5,67.6,67.7,67.8,67.8,67.9,67.9,67.9,67.8,67.8,67.7,67.6,67.6,67.5,67.3,67.3,67.2,67.1,67,67,66.9,66.9,67,67,67,67.1,67.2,67.3,67.4,67.6,67.7,67.8,68,68.1,68.2,68.4,68.5,68.6,68.7,68.8,68.9,69,69.1,69.1,69.2,69.2,69.3,69.3,69.3,69.3,69.3,69.4,69.4,69.4,69.4,69.4,69.4,69.4,69.4,69.4,69.4,69.3,69.3,69.2,69.1,69.1,69,68.9,68.8,68.7,68.6,68.5,68.4,68.3,68.2,68.1,68,68,67.9,67.8,67.8,67.8,67.7,67.7,67.7,67.7,67.7,67.7,67.8,67.8,67.9,68,68,68.1,68.3,68.4,68.5,68.6,68.8,69,69.1,69.3,69.5,69.7,69.9,70.1,70.3,70.5,70.7,70.9,71.1,71.3,71.4,71.6,71.8,71.9,72.1,72.2,72.3,72.5,72.6,72.6,72.7,72.8,72.8,72.9,72.9,72.9,72.8,72.8,72.7,72.6,72.5,72.3,72.1,71.9,71.7,71.4,71.1,70.8,70.5,70.2,69.8,69.5,69.1,68.8,68.5,68.1,67.8,67.5,67.2,66.9,66.7,66.5,66.4,66.3,66.2,66.2,66.3,66.4,66.5,66.7,66.9,67.1,67.4,67.6,67.9,68.2,68.4,68.6,68.8,69,69.1,69.2,69.3,69.3,69.2,69.2,69,68.9,68.6,68.4,68.1,67.8,67.5,67.2,66.9,66.5,66.2,65.8,65.5,65.1,64.7,64.4,64,63.7,63.3,63,62.6,62.2,61.9,61.6,61.3,61,60.7,60.4,60.2,60,59.8,59.7,59.6,59.5,59.5,59.5,59.6,59.7,59.8,60,60.2,60.5,60.7,61,61.3,61.6,62,62.3,62.6,62.9,63.2,63.5,63.8,64.1,64.3,64.5,64.6,64.8,64.9,65,65.1,65.2,65.2,65.3,65.4,65.4,65.5,65.6,65.7,65.8,65.9,66,66.2,66.4,66.5,66.8,67,67.2,67.5,67.7,68,68.3,68.6,68.9,69.2,69.5,69.8,70.1,70.4,70.7,71,71.3,71.6,71.9,72.2,72.5,72.8,73.1,73.5,73.8,74.1,74.4,74.8,75.1,75.5,75.8,76.2,76.5,76.9,77.2,77.6,78,78.3,78.7,79,79.4,79.8,80.1,80.5,80.8,81.2,81.6,81.9,82.3,82.6,83,83.4,83.7,84.1,84.4,84.8,85.2,85.5,85.9,86.2,86.6,87,87.3,87.7,88,88.4,88.8,89.1,89.5,89.8,90.2,90.6,90.9,91.3,91.6,92,92.3,92.6,92.9,93.3,93.6,93.8,94.1,94.4,94.6,94.8,95,95.2,95.4,95.6,95.8,96,96.2,96.4,96.6,96.8,97,97.3,97.5,97.8,98,98.3,98.6,98.9,99.3,99.6,99.9,100.3,100.6,101,101.3,101.7,102,102.4,102.7,103.1,103.4,103.8,104.1,104.5,104.8,105.2,105.6,105.9,106.3,106.6,107,107.3,107.7,108,108.3,108.7,109,109.3,109.6,109.8,110.1,110.3,110.5,110.7,110.9,111.1,111.3,111.4,111.6,111.7,111.9,112,112.1,112.3,112.4,112.6,112.7,112.9,113.1,113.3,113.5,113.7,114,114.2,114.5,114.7,115,115.2,115.5,115.7,115.9,116.1,116.3,116.4,116.6,116.6,116.7,116.7,116.7,116.7,116.7,116.6,116.6,116.5,116.4,116.3,116.2,116.1,116,115.9,115.8,115.7,115.6,115.5,115.4,115.3,115.3,115.2,115.2,115.1,115.1,115.1,115.1,115.1,115.1,115.2,115.2,115.2,115.3,115.4,115.5,115.6,115.7,115.9,116,116.2,116.4,116.6,116.8,117.1,117.4,117.6,117.9,118.2,118.6,118.9,119.2,119.6,119.9,120.3,120.6,121,121.4,121.7,122.1,122.4,122.8,123.2,123.5,123.9,124.2,124.6,125,125.3,125.7,126,126.4,126.7,127.1,127.4,127.8,128.1,128.4,128.7,129,129.3,129.5,129.8,130,130.1,130.3,130.4,130.5,130.6,130.7,130.8,130.9,130.9,131,131.1,131.1,131.2,131.4,131.5,131.7,131.9,132.1,132.3,132.6,132.9,133.2,133.5,133.8,134.2,134.5,134.9,135.2,135.6,136,136.3,136.7,137,137.4,137.8,138.1,138.5,138.8,139.2,139.6,139.9,140.3,140.6,141,141.4,141.7,142.1,142.4,142.8,143.1,143.5,143.8,144.2,144.5,144.8,145.1,145.4,145.7,146,146.3,146.6,146.9,147.1,147.4,147.6,147.9,148.2,148.4,148.7,149,149.2,149.5,149.8,150.1,150.4,150.7,151,151.3,151.6,151.9,152.2,152.5,152.8,153.1,153.3,153.6,153.8,154,154.1,154.2,154.3,154.4,154.4,154.4,154.3,154.2,154.1,153.9,153.8,153.5,153.3,153.1,152.8,152.6,152.3,152.1,151.8,151.6,151.4,151.1,150.9,150.8,150.6,150.5,150.3,150.2,150.1,150,150,149.9,149.8,149.7,149.6,149.5,149.3,149.2,149,148.8,148.6,148.4,148.1,147.8,147.5,147.2,146.9,146.6,146.2,145.9,145.5,145.2,144.8,144.5,144.1,143.8,143.5,143.1,142.8,142.5,142.2,142,141.7,141.5,141.2,141,140.8,140.6,140.5,140.3,140.2,140.1,140,139.9,139.8,139.8,139.7,139.7,139.7,139.6,139.6,139.6,139.6,139.5,139.5,139.4,139.3,139.2,139.1,138.9,138.8,138.6,138.3,138.1,137.8,137.5,137.2,136.9,136.5,136.2,135.8,135.5,135.1,134.7,134.4,134,133.7,133.3,132.9,132.6,132.2,131.9,131.5,131.1,130.8,130.4,130.1,129.7,129.4,129,128.6,128.3,128,127.6,127.3,127,126.7,126.4,126.2,125.9,125.7,125.5,125.3,125.1,125,124.8,124.7,124.6,124.5,124.3,124.2,124,123.9,123.7,123.5,123.3,123.1,122.8,122.5,122.2,121.9,121.6,121.3,120.9,120.6,120.2,119.9,119.5,119.2,118.8,118.4,118.1,117.7,117.4,117,116.7,116.3,116,115.7,115.3,115,114.6,114.3,114,113.6,113.3,112.9,112.6,112.2,111.9,111.5,111.2,110.8,110.4,110.1,109.7,109.4,109,108.6,108.3,107.9,107.6,107.2,106.8,106.5,106.1,105.8,105.5,105.2,104.9,104.6,104.3,104.1,103.9,103.8,103.7,103.6,103.6,103.6,103.6,103.7,103.8,103.9,104,104.1,104.1,104.2,104.2,104.2,104.1,104.1,103.9,103.7,103.5,103.3,103,102.7,102.4,102.1,101.7,101.4,101,100.7,100.4,100,99.7,99.4,99.1,98.9,98.7,98.5,98.3,98.2,98.1,98.1,98,98,98,98.1,98.1,98.2,98.3,98.3,98.4,98.4,98.5,98.5,98.5,98.6,98.5,98.5,98.5,98.4,98.4,98.3,98.2,98.1,98,97.9,97.8,97.8,97.7,97.6,97.5,97.5,97.4,97.4,97.3,97.3,97.3,97.3,97.3,97.4,97.4,97.4,97.5,97.5,97.6,97.6,97.7,97.7,97.8,97.9,97.9,98,98,98,98.1,98.1,98.1,98.2,98.2,98.2,98.2,98.2,98.3,98.3,98.3,98.3,98.4,98.4,98.4,98.5,98.5,98.6,98.7,98.7,98.8,98.9,99.1,99.2,99.3,99.5,99.7,99.9,100.1,100.3,100.6,100.8,101.1,101.4,101.7,102,102.3,102.6,102.9,103.3,103.6,104,104.3,104.7,105,105.4,105.7,106.1,106.5,106.8,107.2,107.5,107.9,108.3,108.6,109,109.3,109.7,110.1,110.4,110.8,111.1,111.5,111.9,112.2,112.6,112.9,113.3,113.7,114,114.4,114.7,115.1,115.5,115.8,116.2,116.5,116.9,117.3,117.6,118,118.3,118.7,119.1,119.4,119.8,120.1,120.5,120.9,121.2,121.6,121.9,122.3,122.7,123,123.4,123.7,124.1,124.5,124.8,125.2,125.5,125.9,126.3,126.6,127,127.3,127.7,128.1,128.4,128.8,129.1,129.5,129.8,130.2,130.5,130.8,131.2,131.5,131.8,132.1,132.4,132.7,133,133.2,133.5,133.7,134,134.2,134.5,134.7,134.9,135.1,135.3,135.6,135.8,136,136.2,136.4,136.6,136.8,137,137.2,137.4,137.6,137.9,138.1,138.3,138.5,138.7,138.9,139.2,139.4,139.6,139.8,140.1,140.3,140.6,140.8,141,141.3,141.5,141.8,142.1,142.3,142.6,142.8,143.1,143.3,143.6,143.9,144.1,144.3,144.6,144.8,145.1,145.3,145.5,145.7,145.9,146.1,146.2,146.4,146.5,146.7,146.8,146.9,146.9,147,147,147.1,147.1,147.1,147.1,147,147,147,146.9,146.8,146.8,146.7,146.6,146.5,146.4,146.4,146.3,146.2,146.1,146.1,146],w:[6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.4,6.4,6.3,6.3,6.2,6.2,6.1,6.1,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5.9,5.8,5.7,5.5,5.4,5.3,5.2,5.1,5,4.9,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.8,4.9,5,5.1,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6.4,6.9,7.3,7.7,8.1,8.6,9,9.4,9.9,10.3,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.5,10.3,9.9,9.5,9.2,8.8,8.4,8,7.6,7.3,6.9,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.4,6.3,6.1,6,5.9,5.7,5.6,5.4,5.3,5.1,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5.8,5.7,5.5,5.3,5.1,5,4.8,4.6,4.5,4.3,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.4,4.7,5.1,5.5,5.8,6.2,6.6,6.9,7.3,7.6,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],off:[-170,-90,-45,-20,20,45,90,170],lado:[[21,22,22,22,22,23,21,14,4,-5,-9,-9,-10,-10,-11,-12,-13,-14,-15,-16,-17,-18,-19,-20,-20,-21,-21,-21,-21,-21,-20,-19,-19,-18,-17,-17,-16,-16,-15,-13,-8,0,6,8,7,6,5,4,0,-7,-15,-19,-20,-20,-20,-21,-21,-21,-21,-21,-21,-19,-16,-13,-12,-11,-11,-11,-11,-10,-9,-7,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-9,-9,-9,-9,-9,-9,-8,-8,-7,-7,-6,-6,-5,-4,-3,-2,-1,0,0,0,0,0,0,1,1,1,0,-2,-5,-7,-8,-8,-9,-9,-9,-8,-6,-4,-1,1,1,1,0,0,0,0,1,0,0,0,1,2,2,4,6,9,10,10,9,9,10,10,11,11,11,10,9,8,7,7,6,6,6,5,3,0,0,0,-1,-2,-3,-5,-9,-12,-15,-16,-16,-15,-14,-14,-15,-17,-18,-17,-15,-14,-12,-11,-10,-9,-10,-12,-14,-15,-15,-13,-10,-7,-3,-1,0,0,-1,-2,-3,-4,-5,-6,-7,-6,-5,-4,-3,-4,-4,0,8,16,19,17,13,10,9,9,10,11,11,11,10,7,4,1,0,3,11,23,34,40,42,40,39,39,40,42,46,49,51,51,51,51,51,51,50,49,48,49,48,46,42,37,31,26,23,20,18,16,14,13,12,11,9,4,-1,-5,-5,-3,-1,-1,-3,-5,-7,-9,-9,-8,-8,-9,-12,-15,-15,-13,-9,-4,-1,2,2,0,-4,-8,-11,-11,-8,-3,2,4,4,4,4,3,2,1,-1,-2,-3,-4,-5,-5,-5,-4,-4,-3,-3,-2,-1,1,2,2,2,1,-1,-2,-2,-3,-3,-3,-3,-2,-2,-3,-3,-2,0,2,3,3,3,3,2,1,-1,-4,-7,-9,-11,-12,-12,-11,-9,-8,-7,-6,-5,-3,0,2,4,4,4,3,2,1,1,0,-1,-2,-4,-6,-7,-5,-4,-2,0,3,10,18,23,22,17,12,8,6,4,4,3,3,2,2,1,1,1,1,0,0,0,-1,-1,-1,-2,-2,-4,-5,-7,-10,-12,-14,-16,-19,-21,-22,-22,-22,-22,-21,-21,-20,-20,-20,-21,-21,-21,-21,-21,-21,-20,-20,-20,-20,-21,-21,-22,-22,-22,-22,-22,-22,-22,-22,-22,-21,-20,-20,-19,-15,-9,-3,-1,0,0,1,1,2,2,3,3,3,3,4,5,5,4,3,2,0,-3,-7,-11,-14,-16,-16,-15,-15,-15,-15,-13,-11,-7,-3,0,2,4,6,7,9,11,13,14,14,15,15,15,15,14,13,11,8,5,2,0,-1,-1,1,6,12,19,24,25,23,21,19,18,18,17,17,16,15,14,14,14,14,14,14,14,14,14,14,15,16,19,22,25,27,27,26,25,25,27,30,33,35,36,36,37,37,36,35,35,34,32,28,21,15,10,6,4,2,1,1,2,4,8,12,15,19,23,26,28,29,30,30,30,29,27,23,20,18,16,16,16,17,18,18,18,17,16,14,12,11,9,9,9,10,13,17,19,20,18,16,17,20,24,27,28,28,26,25,23,22,23,26,30,32,31,24,13,8,10,16,18,17,16,14,12,10,8,7,6,7,7,8,8,8,8,8,8,8,8,7,6,6,6,7,9,10,11,10,10,9,7,5,3,2,1,1,0,-1,-3,-4,-5,-7,-8,-10,-11,-12,-13,-14,-15,-16,-16,-16,-17,-18,-18,-19,-19,-20,-20,-20,-20,-20,-20,-20,-20,-20,-20,-20,-19,-19,-19,-19,-19,-18,-17,-16,-14,-13,-11,-10,-10,-11,-11,-12,-11,-10,-9,-9,-9,-8,-8,-8,-7,-6,-5,-4,-2,-1,0,1],[11,11,11,11,11,11,10,7,2,-2,-4,-4,-4,-4,-5,-5,-6,-7,-8,-9,-10,-10,-11,-12,-12,-13,-13,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-12,-7,-1,3,5,5,4,3,2,0,-3,-6,-7,-7,-7,-6,-5,-5,-4,-4,-4,-3,-2,-1,0,0,0,0,0,-1,0,0,1,2,2,2,2,2,2,1,1,0,-1,-1,-2,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-3,-3,-2,-1,-1,-1,-1,-1,-2,-3,-3,-3,-4,-4,-4,-5,-5,-5,-5,-4,-4,-4,-3,-1,1,2,2,1,1,0,0,1,1,1,2,2,2,2,2,3,5,6,6,6,6,5,5,6,6,6,5,5,4,3,3,3,3,3,3,3,2,0,0,0,-1,-2,-3,-5,-7,-10,-12,-13,-12,-11,-9,-8,-8,-9,-9,-8,-7,-6,-5,-4,-4,-4,-5,-6,-8,-9,-10,-9,-8,-6,-3,-1,-1,-1,-1,-2,-3,-3,-4,-4,-5,-4,-3,-2,-2,-3,-3,-2,2,5,7,6,5,4,4,4,4,4,5,5,4,3,1,-1,-1,0,3,7,11,13,14,14,14,15,17,19,22,24,26,26,25,24,23,22,21,20,19,19,20,20,20,18,15,12,8,5,3,1,0,0,0,0,-2,-4,-7,-9,-9,-8,-7,-8,-9,-11,-12,-12,-11,-10,-9,-9,-9,-10,-9,-8,-7,-6,-6,-6,-6,-6,-7,-8,-9,-9,-8,-6,-4,-3,-4,-4,-5,-4,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,0,0,1,2,1,1,0,-1,-1,-1,-2,-2,-1,-1,-1,-2,-1,-1,1,2,2,2,2,2,1,-1,-3,-4,-6,-7,-7,-7,-7,-6,-5,-3,-2,-1,0,1,3,5,6,5,4,2,2,1,0,-1,-1,-2,-3,-5,-5,-4,-2,-1,0,2,4,7,8,7,5,3,1,-1,-1,-1,0,-1,-1,-2,-2,-3,-3,-3,-4,-4,-4,-4,-5,-5,-5,-6,-6,-7,-8,-9,-10,-12,-13,-14,-15,-16,-16,-16,-15,-15,-14,-14,-13,-13,-14,-14,-14,-15,-15,-14,-14,-13,-12,-12,-11,-11,-10,-10,-9,-8,-8,-9,-9,-9,-9,-9,-8,-8,-8,-6,-2,1,3,3,3,4,4,5,5,5,4,5,5,5,5,5,4,4,2,1,0,-2,-4,-5,-6,-6,-6,-6,-6,-6,-6,-5,-3,-2,-1,0,0,1,3,4,6,7,8,8,9,9,9,9,9,8,6,5,4,2,1,1,1,2,4,6,9,11,12,13,12,12,11,10,9,8,7,6,6,6,7,8,9,10,11,12,13,14,15,15,16,18,19,19,18,16,14,13,14,15,16,17,17,18,18,18,18,17,16,15,14,13,13,12,10,8,7,6,5,5,5,5,6,7,8,10,11,12,13,14,14,14,14,13,11,9,8,8,8,8,8,8,9,10,11,12,13,12,12,12,11,11,11,11,12,13,13,13,11,9,8,10,13,16,19,20,20,19,17,15,14,14,15,15,14,11,6,4,5,7,7,7,6,5,4,3,2,2,3,3,2,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,2,3,4,4,3,2,0,-1,-2,-3,-3,-3,-3,-3,-4,-4,-4,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-7,-7,-7,-7,-7,-8,-8,-8,-8,-7,-7,-7,-7,-7,-7,-7,-6,-5,-4,-3,-2,-2,-2,-2,-2,-1,-1,0,0,0,0,0,1,1,1,1,2,3,3,4,5,6],[5,5,5,6,6,6,5,4,1,-1,-2,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-5,-6,-6,-7,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-5,-2,0,1,1,1,0,0,-1,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,1,1,1,1,0,0,0,0,0,0,1,1,1,2,2,2,2,2,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,0,0,-1,-1,-1,-1,0,0,0,0,0,-1,-1,-1,-1,-2,-1,-1,-1,0,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,2,3,3,3,3,3,2,2,3,3,3,3,3,2,2,2,1,1,1,1,1,1,0,0,0,0,-1,-1,-2,-4,-5,-6,-7,-6,-5,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-1,-2,-3,-4,-5,-6,-6,-6,-5,-4,-2,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-1,-1,-1,-2,-2,-1,0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,-1,-1,0,1,2,4,5,6,6,6,6,7,8,9,10,11,10,10,9,8,7,7,6,6,6,7,8,9,8,7,5,2,0,-1,-2,-1,-1,0,-1,-2,-4,-6,-7,-7,-6,-6,-6,-6,-7,-7,-6,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-5,-5,-4,-4,-4,-5,-5,-4,-4,-3,-3,-3,-4,-4,-4,-3,-3,-3,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,1,1,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,1,1,1,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-3,-2,-1,-1,-1,0,1,2,2,2,2,1,1,1,0,0,-1,-1,-1,-2,-2,-2,-2,-1,0,0,1,1,2,2,2,1,0,-1,-1,-1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-3,-3,-4,-4,-5,-5,-6,-7,-8,-8,-8,-8,-8,-7,-7,-7,-7,-7,-8,-8,-8,-8,-8,-8,-8,-7,-6,-6,-5,-5,-4,-3,-2,-1,-1,-1,-2,-2,-2,-2,-1,-1,-2,-1,0,1,2,2,2,3,3,4,4,4,4,4,4,4,4,4,3,2,1,1,0,-1,-1,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,0,1,2,3,4,5,5,5,6,5,5,5,4,3,2,2,1,1,1,1,2,3,4,5,5,5,5,5,5,4,4,3,2,2,2,2,3,3,4,5,6,7,8,8,8,8,8,8,8,8,8,7,6,5,5,5,6,6,6,7,7,7,7,7,6,5,5,5,6,6,6,5,5,5,4,4,4,4,5,5,4,5,5,5,6,6,6,6,6,5,4,3,3,3,3,3,4,4,4,5,6,7,7,7,7,7,7,7,7,7,7,7,7,6,5,4,4,5,6,8,10,10,10,10,9,8,7,6,6,6,6,4,3,2,2,3,3,3,2,1,1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,1,1,1,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,0,0,1,1,1,1,1,1,2,2,2,2,2,2,2,3,3,3,4,4,4,4,4],[2,2,2,2,2,2,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-2,-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,2,1,1,1,1,1,2,2,2,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-3,-3,-3,-3,-3,-2,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,2,3,3,2,2,2,3,3,4,4,4,3,3,2,2,2,2,2,2,3,3,3,3,3,2,1,0,-1,-1,-1,0,0,0,-1,-2,-3,-4,-4,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,0,0,0,0,0,1,1,0,0,0,-1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-3,-2,-2,-2,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,0,0,0,0,-1,-1,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,0,1,2,2,2,2,2,2,2,2,2,2,1,1,1,1,0,0,1,1,1,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,2,2,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,2,2,2,2,1,1,1,1,1,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,3,4,4,4,4,4,3,3,2,2,2,2,1,1,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2],[-2,-2,-1,-1,-1,-2,-2,-1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-2,-1,-1,-2,-2,-2,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,0,0,0,0,0,1,2,2,3,3,3,2,1,1,2,2,2,1,1,1,1,1,1,1,1,1,2,3,3,3,3,3,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,1,1,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-2,-3,-2,-2,-2,-2,-3,-3,-3,-3,-2,-2,-2,-1,-1,-1,-1,-2,-2,-3,-3,-3,-2,-1,0,1,1,1,1,1,1,1,2,3,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,3,3,3,3,3,3,2,2,2,1,1,1,2,2,2,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,2,2,1,1,1,0,0,0,0,-1,-1,-1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,2,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,3,3,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,-1,-1,-1,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-1,-2,-2,-3,-4,-4,-5,-5,-5,-4,-3,-2,-1,0,0,0,1,1,0,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3],[-2,-2,-2,-2,-3,-3,-3,-2,-1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,4,5,5,5,5,5,5,5,5,5,5,5,5,4,4,3,3,2,2,1,1,0,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-2,-1,-1,-1,-1,0,0,0,1,1,1,1,1,1,0,0,0,1,1,2,2,2,2,3,3,4,4,4,4,4,4,3,2,2,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-3,-3,-3,-3,-4,-4,-4,-4,-3,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-1,-1,-1,0,0,2,4,6,7,7,6,4,3,3,4,5,4,3,3,3,3,3,2,1,2,3,6,8,9,9,8,7,6,4,3,3,4,4,4,3,2,2,2,2,2,3,4,4,4,3,2,1,0,-1,-2,-2,-2,-2,-2,-2,-3,-3,-3,-2,-2,-1,0,0,1,1,1,0,-2,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-3,-3,-3,-2,-2,-2,-3,-4,-5,-6,-6,-4,-1,2,2,2,3,4,4,4,5,6,7,9,9,9,9,8,8,8,8,8,8,7,7,7,7,7,7,7,6,5,5,6,6,6,6,6,6,5,5,4,3,3,3,4,5,6,6,5,4,2,2,2,2,2,1,1,0,0,0,1,0,0,0,-1,-1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,-1,-1,0,0,0,0,1,2,2,3,4,5,5,5,4,3,2,1,0,0,-1,-1,-2,-2,-1,-1,-1,0,0,0,1,1,1,1,1,2,1,1,0,0,0,0,-1,-1,-1,0,1,1,0,-2,-3,-4,-4,-3,-2,-2,-2,-2,-2,-1,-1,0,0,0,0,0,0,0,0,1,1,2,2,3,4,5,5,6,7,7,6,6,6,6,7,7,8,8,9,9,8,8,7,5,3,2,1,1,0,0,0,0,0,-1,-1,-1,-1,-1,-1,0,0,-1,-2,-4,-4,-5,-5,-6,-6,-6,-6,-6,-5,-5,-5,-6,-5,-5,-4,-3,-2,-1,-1,0,0,0,0,0,0,0,0,-1,-1,-1,-2,-2,-3,-4,-4,-5,-5,-4,-4,-3,-3,-3,-4,-4,-4,-4,-5,-5,-5,-4,-4,-3,-2,-2,-2,-2,-2,-3,-3,-3,-4,-4,-4,-4,-3,-3,-2,-1,-1,0,0,-1,-2,-3,-4,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-5,-6,-6,-6,-6,-6,-6,-6,-6,-5,-5,-4,-4,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-5,-5,-6,-7,-7,-7,-7,-6,-6,-6,-6,-5,-5,-4,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-6,-6,-7,-8,-8,-8,-8,-8,-8,-8,-7,-7,-6,-5,-4,-3,-3,-3,-4,-5,-8,-10,-11,-11,-10,-8,-5,-2,-1,0,0,1,2,1,0,-1,-2,-2,-2,-2,-1,-1,0,0,1,1,1,2,2,2,2,2,3,3,3,2,1,1,1,1,1,2,1,1,1,1,0,0,0,0,-1,-1,-2,-2,-2,-3,-3,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-6,-6,-7,-7,-6,-6,-6,-6,-6,-6,-6,-7],[-4,-4,-5,-5,-5,-6,-6,-4,-2,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,3,4,5,6,6,6,7,7,7,7,8,8,8,8,8,8,7,6,5,4,3,1,0,-1,-2,-2,-2,-1,0,1,2,2,2,1,1,0,0,1,1,1,0,0,-1,-2,-2,-3,-3,-3,-4,-3,-3,-3,-3,-2,-2,-2,-1,-1,0,0,0,0,0,0,-1,-1,-2,-2,-2,-3,-3,-3,-2,-2,-1,-1,0,1,1,2,2,1,0,0,-1,-1,0,1,2,3,4,5,5,6,6,6,6,6,6,5,5,4,3,2,2,2,2,2,1,0,0,0,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-4,-4,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-3,-3,-4,-4,-4,-3,-3,-2,-1,1,4,8,13,15,14,11,7,4,5,7,9,8,7,6,6,7,6,4,3,4,8,14,18,20,20,18,16,13,10,8,9,11,12,11,8,5,4,4,5,6,8,10,10,10,8,6,3,1,-2,-3,-4,-4,-4,-4,-4,-5,-6,-6,-6,-5,-3,-1,1,2,3,3,3,1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,-2,-6,-8,-8,-4,2,6,8,8,8,9,10,12,13,16,18,19,19,18,18,18,18,19,19,18,16,14,14,15,16,16,15,15,14,13,12,12,12,12,12,12,12,11,10,8,6,5,7,10,12,13,13,11,8,6,5,4,4,3,2,1,1,1,1,1,1,1,0,0,0,0,1,2,3,3,3,3,2,2,2,1,1,0,-1,-1,-1,-1,0,1,2,4,4,5,7,8,8,9,8,7,5,3,1,-2,-3,-4,-4,-4,-3,-2,-1,0,1,1,1,1,2,2,2,2,2,2,1,0,0,1,1,0,-1,0,1,2,1,-1,-4,-6,-7,-7,-6,-5,-5,-5,-5,-5,-5,-4,-3,-2,-2,-2,-2,-2,-1,0,1,2,3,5,6,7,8,9,10,10,10,11,11,11,12,12,13,14,15,15,15,15,13,11,9,6,4,2,0,-2,-3,-4,-4,-5,-6,-7,-7,-7,-7,-6,-5,-4,-4,-5,-6,-7,-9,-10,-12,-13,-13,-12,-11,-11,-10,-9,-9,-8,-7,-5,-4,-2,-1,0,0,1,0,0,-1,-1,-2,-3,-4,-4,-5,-6,-6,-7,-8,-8,-7,-7,-7,-7,-7,-7,-8,-9,-10,-10,-11,-11,-11,-11,-10,-9,-7,-7,-6,-5,-5,-5,-6,-7,-8,-9,-9,-9,-8,-6,-5,-3,-1,0,0,0,-2,-4,-7,-9,-12,-14,-16,-16,-16,-16,-16,-16,-15,-15,-14,-14,-14,-14,-14,-15,-15,-15,-14,-13,-11,-9,-8,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-6,-7,-7,-9,-11,-13,-15,-16,-16,-16,-15,-14,-14,-13,-12,-10,-9,-8,-7,-7,-6,-6,-6,-7,-8,-9,-11,-12,-13,-14,-15,-16,-16,-16,-15,-13,-11,-9,-7,-5,-5,-4,-4,-3,-3,-4,-5,-7,-9,-10,-10,-9,-7,-5,-3,-1,0,1,3,3,2,2,2,3,4,5,5,6,6,7,7,7,8,8,8,9,9,10,11,12,13,13,13,11,8,5,3,2,2,1,1,0,0,1,1,0,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10,-11,-12,-13,-13,-14,-14,-14,-14,-14,-14,-14,-13,-13,-12,-12,-12,-11,-11,-11,-10,-10,-10,-10,-9,-9,-9,-8,-8,-8,-8,-8,-8,-8,-9,-9,-10,-10,-11,-11,-11,-11,-12,-12,-12,-13,-13,-13,-13,-13,-13,-13,-12,-12,-12,-12,-12,-12,-12],[-7,-8,-8,-8,-9,-10,-10,-9,-7,-6,-7,-8,-8,-8,-8,-7,-7,-7,-8,-8,-8,-7,-6,-5,-5,-4,-3,-2,-1,0,0,1,2,2,3,4,4,5,5,6,8,10,11,10,8,7,5,3,1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-2,-2,-1,-1,0,0,0,1,1,1,2,2,2,2,2,1,1,0,-1,-2,-3,-4,-4,-5,-5,-5,-4,-4,-4,-3,-2,-2,-1,0,0,1,2,2,2,2,2,2,2,4,7,9,10,10,9,9,8,8,7,6,5,4,3,3,4,3,2,1,0,-1,-2,-2,-3,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-4,-4,-3,-2,-2,-3,-4,-4,-4,-4,-4,-4,-5,-5,-6,-7,-8,-7,-5,-3,-2,-1,1,6,13,20,24,22,17,11,6,6,10,14,15,14,14,13,13,11,8,6,8,16,26,35,38,37,34,30,26,22,20,23,27,27,23,16,10,7,7,9,12,16,19,20,19,16,14,10,6,3,0,-2,-4,-6,-7,-8,-9,-9,-8,-7,-5,-2,2,6,9,11,13,14,14,13,11,10,11,12,14,14,13,13,12,12,11,10,11,12,12,10,5,-1,-5,-4,1,8,13,15,17,19,23,26,29,32,34,34,33,32,32,32,34,37,39,39,37,34,33,34,35,34,32,30,28,27,26,26,25,25,24,24,24,24,21,17,13,11,12,18,24,28,27,24,21,16,13,11,9,7,5,4,2,2,2,2,2,2,1,0,0,0,0,2,3,4,5,4,3,3,2,2,2,1,-1,-2,-1,0,2,5,8,9,10,11,12,12,13,13,11,9,6,2,-2,-6,-9,-10,-9,-8,-5,-2,0,2,3,3,4,3,3,2,2,2,3,3,2,1,1,1,2,3,2,1,1,1,1,-1,-5,-9,-11,-12,-12,-12,-12,-12,-11,-11,-11,-10,-10,-9,-8,-7,-5,-4,-2,0,1,2,3,5,6,8,10,10,11,11,11,11,12,12,13,14,15,16,17,18,19,20,19,17,14,11,6,1,-4,-8,-11,-14,-15,-16,-17,-18,-19,-20,-19,-18,-17,-15,-14,-13,-13,-12,-13,-16,-19,-22,-23,-23,-21,-20,-17,-14,-12,-11,-10,-7,-4,-1,1,3,4,4,3,1,-1,-3,-5,-7,-9,-11,-13,-14,-16,-17,-18,-18,-19,-19,-19,-19,-19,-19,-20,-21,-22,-23,-23,-24,-24,-23,-20,-16,-12,-8,-6,-4,-4,-4,-6,-9,-12,-14,-16,-16,-16,-14,-11,-7,-3,1,3,4,3,-1,-6,-11,-16,-21,-26,-31,-34,-36,-37,-37,-36,-36,-36,-35,-34,-33,-34,-35,-37,-37,-36,-33,-29,-24,-20,-18,-18,-19,-20,-20,-18,-14,-11,-8,-6,-6,-6,-8,-10,-13,-18,-23,-27,-30,-29,-28,-26,-25,-24,-24,-22,-20,-18,-17,-16,-15,-13,-13,-13,-15,-16,-17,-18,-18,-18,-18,-18,-18,-16,-15,-13,-10,-6,0,5,6,4,1,-1,-2,-1,-2,-3,-5,-7,-8,-8,-7,-5,-2,0,2,5,7,10,10,8,9,13,19,21,21,22,23,24,25,25,24,24,23,24,25,27,28,29,31,33,33,32,28,22,17,13,12,13,15,17,16,13,10,7,5,4,3,2,0,-2,-4,-6,-9,-11,-14,-16,-18,-20,-22,-24,-25,-27,-28,-29,-29,-30,-30,-29,-29,-29,-29,-29,-29,-29,-29,-29,-28,-28,-28,-28,-27,-27,-26,-25,-25,-24,-25,-25,-26,-27,-28,-28,-28,-28,-27,-27,-26,-26,-27,-27,-27,-28,-28,-28,-28,-27,-27,-26,-26,-26,-25,-25,-25]],suelo:["000000000000000000000000000330000000000000000000000000000000000000000000000000000000000000000000000000000003330000000033300000000000000000000000000000000000000000000000300300000000000000011011100100000000000000000000103000000000000000000011111111111111111111111111001110011000010001111110000000011110000101110111111010100000000000000001110000000000000000000010000000000000001100000000001010000000000001000000100011000001011000000100000000000000000111111110000000000000000000011100000010000000000000000001111111111100111011111111111111110000111111111111111111111111111111111111111111111111111111111111011111111100001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111","000000000000000000000000000000003333333300000000000000000000000000000000000000000000000000000000000000000033333000000300000000000000000000000000000000000000000000000000000000000000000000011011100010000000000000000000010300000000000000000300011111111111111111111111001000010001001101000000000000010110000000110010010100000000001000000000000000000011001100001110111111011100010000000000000100010000000011111110000000000010000000000000000000000000001111111110000000000000000000000000000000000000000000000000111111111100110000000000000011111111111111111111111111111111111111111111111111111111111111111111011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100111110000000001","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003333300000000000000000000000000000000000000000000000000000000000000000000000000001000110001101001101101110000010300000000000000000300011111111111111111110111000000000000000000000000000000000001000000010000001010000011111001000000000000000000000001110000000000000001111111111100001000110000000000111100000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111100000000000011111111111111111111111111111111111111111111111111111111111111111111111011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000001111","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003300000000000000000000000000000000000000000000000000000000000000000000000000000010011000001100000000001111110000000000000000000000000000111111111111100000000000000000000000001000000001111111111111111100000000000000000000100000000000111111111011101110000000111100000011010100000111100000000000000000000001111000000000000000000000000000000000000000000000110010000000000011111111111111110000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000001100000000000000000011","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000330000000000000000000000000000000000000000000000000000000000000001111000000000011111111111110000000001001110030000000000000000000000111111111111111111100000000000000000111111111111111111000101010100001000001000100000001100001100000111111111000011110001100110000000000000001100000000000000000000000000000001100000001001000000000000000000000000000000001111111110000000000000001111100000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111001110000000000000000001","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003330000000000000000000000000000000000000000000000000000000000000111000000000011111111111111111100001001100003000000000000003000000111111111111111111100000000000001000111111111111111110000110001110010000000001010000001000111001010111111111000000000011111000000000011000010010000000111001000000000000000000001100010000000000000000000000000011000000111111111100000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000001111111111111111111"],casas:[[987.1,-362.8,46,40.3,1.9,2.6,5,1422],[1156.3,-347.4,10.7,9.2,.27,2,5,1502],[1134.2,-359.2,16.8,4.1,1.8,2,5,1488],[1132,-297.2,8.4,17.4,1.59,2,5,1512],[916.3,-327.8,20.5,43,3.07,4,5,1390],[-49.3,-141.8,15.7,8.4,1.21,1.9,1,78],[-51.2,-144.1,18.1,10.3,1.7,7,1,78],[-41.3,-132.4,15.1,14.3,1.75,6,1,78],[-51.4,-144.3,17.4,9,.2,7,1,78],[-70.3,-0,99.4,89.4,1.95,4.7,0,0],[-59.1,-42,75.9,12,3.09,7,0,42],[-33.3,-69,36.7,28.5,.12,6,0,64],[-24.8,-112.8,16.4,8.2,1.23,1.8,1,78],[-43,-134.4,17.8,9.7,1.18,7,1,78],[83.4,-139,36.3,19.1,.72,3.3,1,154],[29.2,-30,35.5,17.7,.17,7,0,30],[28.1,-2,35.5,44.6,.17,5,0,2],[68.6,0,55.1,52.2,.04,3.7,0,0],[145.8,12.3,39.7,43.1,.06,1.4,1,224],[-36.8,-143.2,47.9,34.8,.39,5,1,80],[-46.8,-138.8,18,16.4,2.71,5,1,78],[171.2,-160.3,44.7,15.4,.04,2.8,1,238],[396,-71.5,142.3,47.7,2.87,5,2,406],[311.9,-52,16.6,3.6,.35,2,1,386],[238.9,-72.9,16.4,3.8,.32,2,1,310],[276.7,-63.5,16.6,3.6,.35,2,1,350],[203.1,-96.1,20.3,22.3,1.95,7,1,272],[165.6,-115.4,49.7,36,1.03,7,1,236],[214.1,-35.4,52,22,3.1,5,1,298],[224.9,13.1,81.8,61.4,1.51,4.5,1,322],[280.3,120.1,50.8,10.5,.83,6,2,492],[296.3,102.4,101.8,68.5,3.13,7,2,492],[292.6,33,64.7,39,3.07,5,2,466],[381.5,108.4,71,76.1,3.05,4.7,2,534],[279.8,120.7,66.5,31.4,1.5,7,2,492],[276.7,124.1,14,11.8,3.04,5,2,492],[60.9,0,57.3,56.7,.13,4.1,0,0],[15.3,0,8,7.3,.03,1,0,0],[37.9,0,22.5,20.4,.08,7,0,0],[936.6,55.9,8.2,5.6,.84,4.5,4,1098],[897.1,50.3,88.7,57.9,.9,6.6,4,1062],[856,45.8,59.9,25.3,.9,5.7,4,1024],[822.6,69.2,82.7,23.3,.9,5,4,986],[847.3,71.7,24.1,13.3,.89,6,4,1008],[792.4,70.1,48.3,10.6,.88,4,3,958],[783.7,91.6,9.8,20.4,1.19,2.8,3,942],[768.7,90.7,84.4,45.2,.88,4.2,3,928],[765.8,69.6,9.3,20.1,1.26,3.7,3,932],[724.2,143.2,57.4,40.8,.82,4.8,3,870],[744.7,113.8,72.6,10.3,.88,3.6,3,898],[510.3,169.5,112.1,88.1,1.83,5,2,700],[592.2,43.1,60.4,46.2,1.09,5,3,776],[624.4,94.3,22.9,10.4,2.84,7,3,790],[603.1,139,79.6,58.2,1.26,6,3,756],[624,111.5,28.5,13.1,1.25,6,3,784],[636.2,110.3,24,10.3,1.23,6,3,796],[652.1,132.8,33.8,41.7,1.26,6,3,804],[685.4,133.9,8.7,6.4,1.29,2,3,836],[695.1,99,64.7,39.6,1.22,6,3,856],[652.1,89.6,36.2,19.3,2.83,6,3,818],[656.7,26.1,76.6,55,2.79,7,3,842],[734.2,.3,59.7,56.7,2.79,7,3,924],[796.6,-20.8,70.6,57.1,2.81,7,4,990],[783.1,-72.6,7.3,5.2,.6,2.3,4,994],[860.9,12.5,7.8,6.4,3.07,2,4,1040],[982.4,8.4,67.8,39.1,.63,4.9,4,1150],[938,-154.7,7.1,5.2,3.01,1.4,5,1282],[1003.9,-94.8,11.7,5.3,2.01,2,5,1218],[1028.5,-95.1,5.8,10.1,2.01,2,5,1218],[1054.4,23.4,14.2,46,1.57,2.6,5,1166],[1014.6,-64.3,46,18.4,1.44,3.9,5,1192],[1039.5,18.6,24.2,24.9,.82,6,4,1164],[1258.9,-130,46,33.9,.75,2.6,6,1726],[1408.6,-305.5,12.8,21.7,1.34,2,6,1790],[1398,-275,28.2,21.8,1.38,2.6,6,1790],[1382.3,-236.2,14,25.5,1.54,2,6,1788],[1435.4,-304.5,8.1,6.2,.95,2,6,1824],[1416.7,-220.5,21.3,10.4,2.95,2,6,1828],[1381.9,-113.6,13.6,4.9,1.75,2,6,1822],[1366.3,-81.5,12.4,2.9,1.8,2,6,1818],[1351.6,-88.1,16.6,5.3,.04,2,6,1806],[1360.7,-108.6,8.2,4.9,1.53,2,6,1808],[1367.1,-134.1,8,10.9,.01,2,6,1806],[1430.4,-129.3,9,8.8,.89,2,6,1856],[1430,-91.1,9.7,3.7,2.9,2,6,1862],[1402,-110.3,5.9,6.8,2.98,2,6,1836],[1443.2,-276.2,8,10.6,1.5,2,6,1850],[1488.7,-253,46,27,2.07,2.6,6,1888],[1489.7,-217.5,4.9,7.3,2.7,2,6,1900],[1535.8,-202,6.6,6.1,3.13,2,6,1958],[1525.6,-244.8,6.1,8.6,.2,2,6,1948],[1515.9,-214.8,22.8,9.9,.21,2,6,1934],[1519.6,-290,31.8,17.9,2.03,2.6,6,1936],[1494.8,-129.1,11,4.5,1.31,2,6,1920],[1492.2,-82.3,7.2,5,1.76,2,6,1922],[1556.9,-262.8,23.1,12.8,1.55,2,6,2e3],[1565.3,-226.5,22.6,15.3,0,2,6,1998],[1320.8,-264.1,10.5,20.5,2.36,2,6,1716],[1364.2,-317.2,22.3,13.4,.91,2,6,1726],[1331.9,-320.9,23.1,3.1,2.39,2,6,1706],[1318.3,-327.5,9.4,6.6,.9,2,6,1696],[1308.5,-360.2,19,5.9,2.58,2,6,1684],[1296.7,-298.3,21.5,11.3,2.47,2,6,1688],[1299.1,-260.4,31.3,4.6,.34,2,6,1700],[1269.1,-193.6,3,30.3,.47,2,6,1694],[1224.6,-168.6,5.4,26,2.52,2,5,1634],[1250.5,-200.1,6.8,6.8,3.14,2,6,1666],[1267.6,-358.4,24.8,17.2,2.52,2,6,1660],[1291.5,-320.8,9.6,7.9,1.03,2,6,1680],[1851.2,-362,12.1,8.8,.15,2,6,2304],[1859.4,-387.2,13.3,7.7,.22,2,6,2312],[1888.9,-364.5,14.4,13.2,2.38,2,6,2332],[1894.3,-387.1,11.2,8.2,1.99,2,6,2334],[1934.5,-377,14.5,6.5,.09,2,6,2360],[1882.7,-220.1,24.5,14.8,.08,2,6,2344],[1798.5,-180.1,29.5,5.6,.29,2,6,2264],[1824.5,-216.5,16.8,4.2,.03,2,6,2282],[1834.5,-334.7,14.1,5.2,1.61,2,6,2280],[1847,-401,9.2,7.1,3.11,2,6,2296],[1805.6,-348.7,11.8,9.1,2.71,2,6,2252],[1805.3,-312.4,8.8,8.2,1.12,2,6,2254],[1821.7,-316,10.6,6,.14,2,6,2268],[1805,-238.4,46,9.2,.22,2,6,2262],[1787.9,-220.9,7,7.3,.17,2,6,2238],[1757.6,-390.6,12.2,6.4,.49,2,6,2220],[1762.4,-308.9,19.3,5.6,3.07,2,6,2216],[1772.8,-232.5,9.8,5.7,2.33,2,6,2216],[1766.2,-184.2,26.7,24.9,2.51,2.6,6,2184],[1731.6,-195.5,13.6,13.5,2.55,2,6,2132],[1637,-298.3,43.4,45.2,2.48,2.6,6,2120],[1656.5,-359.7,31.5,13.5,1.24,2,6,2154],[1749.7,-327.3,5.2,6.8,1.25,2,6,2208],[1587.7,-316.7,16.9,14.4,.47,2,6,2104],[1697.5,-192.7,15.4,13.9,.36,2,6,2094],[1592.7,-280.7,16,20.6,1.89,15,6,2072],[1597.5,-238.2,13.3,8,3.09,2,6,2042],[1649.3,-122.9,11.2,10.4,.03,2,6,2036],[1656.9,-107.7,13.1,4.9,2.73,2,6,2036],[1635.5,-110.3,7.6,6.2,3.11,2,6,2024],[1626.3,-240.3,6,14.6,2.25,2,6,2074],[1713.3,-160.2,25.9,15.7,1.56,2,6,2086],[1733.2,-148.2,12.3,5.6,1.45,2,6,2090],[1920.7,-140.3,15.3,11,2.11,2,6,2450],[1947.1,-152.6,13.8,12,2.01,2,6,2460],[1961.4,-138,10.7,10.9,.91,2,6,2474],[2099.5,-123.3,19.3,12,1.63,2,6,2582],[2083.9,-76.4,16.9,16.6,3.14,2,6,2576],[2121.3,-134.1,10.9,17.8,3.02,2,6,2598],[2160.3,-238,12.9,2.8,2.32,2,6,2650],[2149.2,-256.4,16.5,11.1,2.52,2,6,2640],[2164.9,-289.3,29.4,22.9,2.59,2.6,6,2692],[2186.5,-263.8,22.7,14.7,2.9,2,6,2702],[2244.2,-285.7,24,11,2.64,2,6,2756],[2253,-340.3,18.8,17.9,1.74,2,6,2776],[2206.5,-330.8,21.6,20.9,.89,2,6,2746],[2224.4,-297.1,20.2,7.7,2.56,2,6,2746],[1893.1,-158.3,16.1,10.5,.94,2,6,2408],[1959.7,-300.7,7.2,6.8,.96,2,6,2396],[1976.2,-310.4,12.3,5.1,.7,2,6,2404],[1952.7,-336.8,32.4,46,1.81,2.6,6,2380],[2585.9,-292.1,19.3,11.6,3.01,2,6,3080],[2583.2,-359.2,46,39.6,1.59,2.6,6,3084],[2606.1,-297,5.3,13.8,2.83,2,6,3104],[2559.2,-307.2,18,16.6,.26,2,6,3046],[2544.8,-178.9,16.9,5.6,2.28,2,6,3044],[2543.6,-151.3,20,7,.55,2,6,3046],[2523.9,-187.7,5.6,18.7,.69,2,6,3008],[2449.7,-302,17.2,17.8,.26,2,6,2942],[2489.7,-179.5,4.2,9,3,2,6,2968],[2441.4,-356.9,13.5,4.5,1.54,2,6,2924],[2417.4,-297.7,18.9,5.2,1.3,2,6,2902],[2392.8,-138.3,46,46,1.63,2.6,6,2896],[2387.3,-278.7,6.5,10,3.07,2,6,2876],[2379.9,-303.3,13.2,5.6,2.99,2,6,2868],[2382.3,-358,7.1,6.2,1.89,2,6,2868],[2384.1,-341,28.3,3.7,3.02,2,6,2870],[2400.2,-311.9,11.5,11.3,1.35,2,6,2886],[2411.7,-328.7,13.1,9.5,.15,2,6,2894],[2347.3,-334.9,26.8,8.1,2.78,2,6,2840],[2359.5,-288,6.2,6,1.41,2,6,2850],[2344.9,-136.6,11.1,5.7,2.95,2,6,2830],[2266.7,-300.9,10.6,12.9,2.9,2,6,2776],[2278.1,-268.3,23.1,11.6,2.73,2,6,2776],[3083,-240.4,20.6,35.9,1.83,2.6,7,3574],[3097.3,-430.9,13.2,6,1.03,2,7,3662],[3105.8,-326.5,9.7,5.8,1.47,2,7,3632],[3082.4,-468.6,46,15,2.59,2.6,7,3668],[2872.7,-344.6,31,6.3,.28,2,7,3402],[2863.9,-377.6,13,34.9,2.06,2,7,3456],[2948.5,-388.5,7.1,5.3,.82,2,7,3512],[3032.3,-251.4,9.7,7.3,2.83,2,7,3530],[2923.6,-202.3,5.3,46,2.84,2,7,3410],[2902.7,-147.2,46,46,.08,2.6,7,3388],[2862.8,-179.9,13.7,8.3,1.65,2,7,3342],[2833.9,-266.8,12.4,11.7,2.75,2,7,3348],[2840.5,-332.8,16.6,7.8,1.08,2,7,3376],[2825,-353.3,8.4,7.3,1.01,2,7,3262],[2803.3,-341.4,6.6,8.9,2.68,2,7,3258],[2799,-361.3,8.4,5.3,1.42,2,7,3254],[2788.1,-335.2,10.3,12.8,.19,2,7,3254],[2771.1,-303.7,12.3,9.5,.28,2,7,3252],[2753.2,-168.7,10,5,.95,2,7,3230],[2731.3,-191.1,28.4,33.3,.95,2.6,7,3286],[2704.4,-323.3,46,39.2,1.37,2.6,7,3198],[2678.3,-289.3,16.7,6.7,3.13,2,7,3172],[2683.2,-201.2,6.8,6.7,1.69,2,7,3172],[2666.5,-149,12.3,4.9,1.87,2,7,3148],[2652.8,-177.2,25.9,6.7,1.71,2,6,3130],[2629.9,-287.5,9.3,13.5,2.94,2,6,3126],[2709.3,-374.7,9.2,10.3,1.42,2,7,3224],[3766.2,1090.3,19.1,18.9,2.68,2,11,7122],[4285,732,19.9,9.6,2.68,2,10,5828],[4380,1024.8,16.4,8.7,.24,2,11,6484],[4552.3,934,22.8,8.9,.67,2,10,6122],[4600,1098.3,20,19.2,.3,2,11,6266],[3616.7,342.3,13.8,10.9,1.51,2,9,4724],[3628.5,294.8,5.6,6.7,1.87,2,9,4738],[3605.2,301.5,15.1,13.4,3.06,2,9,4714],[3606.4,278.4,8.7,5.8,1.41,2,9,4716],[3609.4,219.1,6.5,10.2,.77,2,9,4722],[3602.4,189.3,8.9,3.9,.34,2,9,4554],[3596.4,166.8,11.6,17.4,1.28,2,9,4544],[3518,322.9,13,11.9,2.42,2,9,4640],[3422.4,246,35,14.1,1.93,2.6,8,4488],[3481.8,87.9,12.9,10,2.29,2,8,4426],[3475.6,102.4,5.9,5.9,.11,2,8,4436],[3457,222.3,9.5,15.7,1.78,2,8,4506],[3452.8,89.5,19.4,17.4,.86,2,8,4406],[3492.1,22,22,28.2,1.3,2.6,8,4356],[3144.1,-480,9.3,4.1,2.58,2,7,3720],[3181.4,-380.4,17.1,8.9,2.48,2,7,3718],[3194.2,-338.7,15.2,14.2,2.02,2,7,3710],[3217.3,-291.9,16.1,14.4,2.03,2,7,3712],[3196.9,-314.4,21.1,12.1,2.12,2,7,3694],[3230,-347.9,29.7,11.5,.57,2,7,3758],[3236.4,-316.4,14.2,15,2.05,2,7,3756],[3186.4,-496.9,17.9,20.6,2.81,2,7,3758],[3238.7,-488.6,6.3,7.3,.03,2,7,3798],[3241.4,-508.8,10.6,14.8,1.87,2,7,3800],[3210,-473.5,31.5,13.9,2.67,2,7,3782],[3238.3,-384.7,6.1,7.7,.16,2,7,3774],[3249.5,-376.6,8.5,4.5,1.25,2,7,3910],[3315.2,-324.6,18,7.6,1.66,2,7,3928],[3336.7,-394.1,28.7,17,1.24,2.6,7,3868],[3368.4,-308.4,6.3,25.7,3.13,2,8,3966],[3397.4,-230.3,30.7,27.3,1.14,2.6,8,4068],[3335.8,-177,20.6,17.4,2.84,2,8,4100],[3249.8,-197.8,27.7,17.9,.93,2.6,8,4054],[3281,-172,20.6,17.4,2.82,2,8,4088],[3308,-239.4,10.5,3.5,1.39,2,8,4032],[3307.2,-262.4,10.4,18,1.25,2,8,4010],[3320,-289.3,33.4,19.5,1.21,2.6,8,3988],[3250,-237.7,13.5,16.9,1.77,2,8,4016],[3207.1,-262.2,6.1,7.5,1.41,2,8,3982],[3212,-187.8,15.8,7.2,2.1,2,8,4052],[3289.6,-35.8,16.2,13.6,3.11,2,8,4226],[3313.6,-52.3,12.6,4.7,1.32,2,8,4214],[3383.5,-75.3,9.4,11.9,2.7,2,8,4210],[3433.2,-99.5,21.7,7.3,.91,2,8,4202],[3444.1,-75.8,9.4,7.6,2.76,2,8,4222],[3397.5,-32.1,9.9,10.3,1.26,2,8,4252],[3445.6,35.9,46,28.9,.36,2.6,8,4344],[3363.2,109,20.6,15.7,2.53,2,8,4374],[3395.8,140.7,15,14.4,2.27,2,8,4414],[3370.7,181.2,22.6,19.4,1.71,2,8,4428],[3668.2,427.6,18.3,12.3,1.6,2,9,4912],[3687.5,419.3,8.8,6.2,2.62,2,9,4904],[3646.3,472.3,6,6.4,2.32,2,9,4956],[3820.4,471.9,9.4,5.5,2.58,2,9,4962],[3794.3,487.1,11.1,6,2.15,2,9,4976],[3761,484.1,18.4,12.9,1.51,2,9,4972],[3777.9,493.5,10.6,6,2.38,2,9,4982],[3805.6,458.5,12.3,6.6,2.69,2,9,4948],[3795.2,747.7,14.9,12.1,1.18,2,9,5252],[3756.8,844.4,12.8,5.3,2.39,2,9,5278],[3770,789.9,20.5,11.1,1.22,2,9,5266],[3743.6,784.1,24.6,11.9,2.58,2,9,5256],[344.1,-22.7,15,12,1.41,6,2,416],[311.9,-17.4,15,12,1.41,7,2,416],[345.8,-5.9,15,12,1.46,6,2,432],[348.7,26.4,15,12,1.49,5,2,464],[358.2,44.1,15,12,3.13,7,2,512],[390.1,43.4,15,12,3.12,5,2,544],[421.7,42.6,15,12,3.1,7,2,576],[439.2,73.8,15,12,3.09,6,2,592],[453.8,41,15,12,3.1,5,2,608],[477.2,44.6,15,12,.46,5,2,624],[463.1,73.3,15,12,.46,6,2,624],[492.8,54.6,15,12,.62,5,2,640],[487.3,89.9,15,12,.62,5,2,656],[518.9,73.2,15,12,.62,6,2,672],[539.6,86,15,12,.16,7,2,704],[562.8,79.9,15,12,2.83,6,3,736]],montes:[[.8,1.3,2.2,2.6,2.9,3.2,3.5,4,4.4,5.1,5.7,6.2,6.1,6,6.1,5.2,4.8,5.1,5.1,4.5,4.2,4.5,4.6,4.2,4.2,4.1,3.1,2.9,2.9,2.5,2,1.8,1.5,1.2,1.1,.9,.9,.3,.3,.9,2.2,3.5,4.5,6.4,6.9,7.5,8.1,7.8,7.8,8,8.1,7.6,8.1,8.6,8.7,8.8,8.7,8.4,8.7,9.7,10.5,10.5,9.8,9.1,7.9,7.2,6.4,6,4.8,4,3.3,2.7,2.4,2.6,3.6,4.8,4.2,3.2,3.2,4.2,4.4,3.7,3.4,3.2,3,2.9,2.9,2.4,2.3,2,1.7,1,.8,1.6,1.4,.9],[1,1.7,1.8,1.5,1,1.6,2.3,2.8,3.3,3.5,3.7,4.2,4.6,5.3,5.9,6.6,7.1,7.3,6.9,6.9,6.6,6,5.9,5.8,5.7,5,4.9,5.1,4.9,4.6,4.5,3.9,3.1,3.1,3.1,2.6,2,1.9,1.5,1.2,1,.8,.4,.3,1,2.4,3.6,4.8,6.2,6.7,7.1,6.5,6.7,6.9,7,7.1,7.7,7.6,7.8,7.9,8.2,9.1,9.8,9.9,9.1,8.3,7.6,7.1,6.5,5.8,5,4.5,3.8,2.8,3.4,2.7,2.8,3.5,4.8,5.1,3.7,3.3,3.8,5.1,4.3,3.8,3.6,3.4,3.3,3.4,3.4,2.6,2.6,2.3,2,1.3],[1.4,2,2.6,3,3.4,3.9,4.2,4.6,5.2,5.4,6.2,6.8,7.5,8.1,7.9,7.7,7.5,6.9,6,5.9,5.9,5.5,4.9,4.5,4.9,5.2,4.4,4.6,3.9,3.2,3,3,2.4,2,1.4,1.2,1,1,.3,.3,.3,.9,1.9,1.9,3.5,4.3,5.1,5.4,5.5,5.3,5.2,5.5,6,6.2,6.2,6.3,7.2,8.1,7.8,7.3,6.4,6,5.4,4.5,4.2,3.7,3.1,2.2,2.2,3,2.6,2.7,3.7,4.8,4.7,3.4,3.1,3.9,4.9,4.3,3.6,3.8,3.5,3.3,3.5,3.2,2.4,2.2,2.4,2.3,1.7,1,1.2,1.8,1.7,1.1],[1.5,2.4,2.7,3.1,3.5,4.2,4.4,4.6,5,5.7,6.1,6.2,6.5,7,7.6,8.4,8.8,8.9,8.3,7.7,7,5.9,6.2,5.9,5.4,4.9,4.9,5.1,4.5,4.4,3.5,3.1,3.1,2.7,2.7,2.6,2.5,2.5,2.5,2.5,2.8,3.1,3.1,3.5,3.5,4.6,5,5.2,5.1,5.2,5.3,5.7,6,6.2,7.2,8.2,7.6,6.8,6.6,6.1,5.2,4.8,4.4,3.8,3.3,2.4,1.9,2.3,2.6,3.2,3,3.9,5,5.4,4.2,3.8,3.6,4.9,5.3,4.8,4.5,4.5,4.3,3.9,4.4,3.9,3.1,2.9,2.8,2.6,2.1,1.6,1.2,1.8,2.1,1.9],[1.5,1,1.5,2,2.9,3.2,3.8,4,4.1,4.4,4.5,4.8,5.4,5.4,5,4.9,5.2,5.6,6,6.9,7.2,7.4,6.7,5.8,5.3,4.8,4.1,4.2,4.1,3.7,3.4,2.6,2.5,2.2,1.7,1.3,.9,.9,.3,.5,.4,1.1,2.3,3.1,3.6,3.5,3.6,4,4.1,4.8,5.4,6.5,5.9,5.3,5,6,5.6,5.1,4.7,4.2,3.8,3.8,2.2,1.7,1.1,1.4,3,3,4.5,4.6,5.3,6.1,6.7,6.6,6.6,6.2,6.2,6.3,6.1,5.5,4.9,4.4,4.7,5.1,4.8,4,3.6,3.4,3.1,2.7,2.3,1.7,1.3,1.8,2.1,2],[4.8,4.7,5.5,5.9,5.9,6.3,6.9,7.4,8.2,8.5,8.4,8.8,8.7,8.5,8.7,8.6,8.5,8.7,8.9,9.1,9.4,9.1,9.3,9.3,9.7,9.9,9.9,10.3,10.3,10,10,9.6,8.6,7.9,7.9,6.8,7.1,6.5,5.7,5.7,5.3,4.9,4.3,3.7,3,2.6,2.4,2.4,2.4,3,3.6,4.1,3.8,4.6,4.2,3.4,3.2,3.2,3.1,3,2.7,3.3,3.2,3.6,4.1,4.5,4.5,5.1,5.3,5.6,5.4,5.4,4.9,4.4,4.3,4.4,4.1,3.3,2.9,2.6,2.8,3.4,3.3,2.7,3,2.9,3.2,3.1,2.4,2,2.5,3.1,3.3,3.5,4.2,4.7],[10.1,8.6,8.6,4.8,4.8,4.2,4,3.8,3.3,3.3,4,4.5,5.5,5.8,6.4,7.3,7.5,8,8.3,8.5,8.7,8.8,9,9.7,10.1,10.1,10.2,9.4,9.1,8.7,8.4,7.8,7.2,6.4,6.4,5.5,4.7,4,3.5,3.3,3,2.7,2.2,1.9,2,2.5,3,2.9,3.8,2.7,2.6,2.5,3.1,3.7,4,4.1,4.5,4,4.5,4.3,3.4,3.5,3.5,3.6,4.3,4.6,5,4,3.6,3.6,3.4,3.4,4,4.7,5.6,5.9,5.9,6.7,6.7,7.3,9,9.9,11.2,11.7,12.5,12.5,12.7,13.5,13.4,13.4,12.9,12.9,12.1,11.2,11.2,10.1],[2.3,2.3,4,4.4,5.9,5.9,8,9.6,9.2,10.3,10.3,10.1,9.5,9.4,9.3,9.5,9.5,11.3,11.3,12.1,12.1,11.8,11.8,10.6,9.4,9.2,8.8,7.9,7.2,6.6,6.4,5.4,5.4,4.7,4.2,4.2,3.1,2.8,3.7,4.2,4.6,4.4,3.9,2.8,2.3,2.9,4,5.5,6.2,7.1,7.8,8.3,9.2,10,10.5,10.4,10.6,11,10.9,10.9,10.9,10.8,10.7,10.4,9.9,10.7,11.5,12,12.7,12.9,12.9,12.6,12.1,11.6,11.2,10.3,9.5,8.5,8.2,7.4,7.2,8.1,8.1,7.6,7.6,6.6,6,5.2,4.3,4.2,4,3.7,2.7,2,2.1,2.1],[3.6,3.3,2.5,2.4,2.4,2,2.1,2.5,2.5,3,2.8,3.4,3.5,4.5,4.5,4.5,4.7,4.8,4.5,4.5,4.5,3.9,4.4,4.7,5.1,4.7,4.2,3.9,4,3.5,2.3,2.7,3.7,4.6,4.4,3.9,4.1,4.7,5.2,4.9,4.7,4.3,3.7,3.1,2.3,2.1,1.3,.9,2.1,2.6,3,3.2,3.4,4.2,4.8,4.8,5.1,6,6.4,6.8,7.4,8.1,8.7,9.1,8.7,7.5,7.1,6.7,6.5,5.9,5.5,5.1,4.8,4.4,4.6,5.1,5,5.2,5.5,5.2,5.3,5.2,4.8,4.3,2.8,2.3,1.6,1.3,.7,1.1,1.9,2.3,2.4,2.5,2.5,3.3],[4.2,3.8,3.6,3.2,4,3.6,3.6,3.4,3.4,3.4,3.3,3.2,3.1,3,3.5,3.9,4.2,4.6,4.9,4.8,4.9,5,4.6,4.4,4.6,3.5,2.9,2.2,2.1,2.2,2.6,3.5,3.8,2.8,2.3,1.7,1.5,2.2,2.5,2.6,3.2,2.8,2.3,2,1.8,.9,.8,1.7,2.3,2.8,3.3,3.8,4.5,5.4,5.7,4.7,5.2,5.5,6.1,6.5,6.5,6,5.9,5.3,4.9,4.4,3.9,4,5.4,5.4,5.5,5.6,5.5,5.5,5.7,6.3,5.3,5.3,4.9,4.6,4.6,3.3,2.2,1.6,1.1,.7,.5,.8,1.8,3,3.3,3.3,2.7,3.4,3.2,3.5],[4.6,4.1,4.1,4.3,5.1,5.5,5.1,4.8,4.9,4.6,4.8,4.6,4.8,4.4,4.4,4.3,3.8,4.3,4.1,4.7,5.2,5.2,5.7,5.7,5.7,5.7,5.2,4.3,4.3,3.6,3.6,3,3,1.7,1.8,3.1,3.1,2.2,1.6,1.5,2,2.1,2.6,2.1,1.8,1.3,.7,1.1,1.6,1.8,2.2,3,3.7,4.2,3.2,3.5,3.2,2.8,2.6,2.2,2.5,2,2,2.9,4,4.9,4.7,5,5.2,5.3,5.4,5.4,5.8,5.9,5.2,5.4,5.1,5.1,4,4.4,2.3,2.3,2.3,3,4.1,4.7,4.3,5,5,5.3,5.5,6.5,6.5,5.9,5.9,5],[5,4.7,4.4,4.8,4.5,4.7,4.6,4.8,4.9,4.6,4.6,4.6,4.4,4,3.6,3.5,4,4.7,4.7,4.9,4.8,5.4,5.6,5.3,5.2,5.2,4.6,4.7,4.7,3.9,4,3.3,2.6,2,1.8,1.4,1,1,1.8,2.5,2,1.4,.9,1.3,1.6,1.7,1.4,.9,.4,.7,1.1,1.2,1.3,1.4,1.9,2.7,2.2,1.7,2.2,1.8,1.8,1.7,1.4,.9,1.9,3.1,3.5,3.8,4.1,4.2,4.4,4.5,5.1,4.5,4.2,4.4,4.6,4,4.1,2.7,2.8,1,1.1,.5,1.4,2.6,2.6,2.2,2.1,3.3,3,3,3.1,4,4.2,4.8],[5.9,5.6,6.5,6.7,7.3,7.4,7.9,7.2,7.3,7.2,7.1,7.2,7.6,7.4,7.5,6.9,6.4,5.6,5.5,5,5.2,5.7,5.9,5.6,5.7,6.4,6.4,5.9,5.5,4.5,4.5,4.5,4.8,4.5,3.7,3.8,3.1,2.4,1.7,1.2,1.1,1.8,1.9,1.1,.9,1.3,1.6,1.2,.7,.3,.7,1,.8,1.1,1.3,1.9,1.8,1.5,2.1,1.6,1.7,1.5,1,1.3,2.3,2.9,3.3,3.4,3.7,4.1,4.1,4.7,4,3.9,4.2,4.4,4.1,3.5,3,2.7,1,.9,2,2.6,2.2,2.4,3.2,4.2,4.3,4.5,4.9,5.8,6,5.5,5.4,5.6],[2.2,2.1,1.6,1.4,1.5,.9,.7,1.5,.9,.8,1.1,1.2,.8,1.1,1.9,2.8,4,4.7,5.1,5,5.3,5.9,6.3,6.5,6.7,6.1,5.7,5.5,5.5,4.9,4.6,4.6,3.2,2.3,2.1,1.7,2.7,2.7,2.5,3.1,3.1,3,2.2,1.9,1.3,.8,1,.9,.8,.4,.3,.3,.6,.5,.7,1.4,1,1.3,1.7,1.3,1.3,1,.8,.4,1.4,2,2.5,2.9,3.1,3.5,3.3,3.9,3.5,3.5,3.6,3.9,3,3.2,1.3,1.4,1.2,1.5,1.7,2.1,3,3.4,4.2,4.2,4.3,4.3,4.1,4.1,3.1,3.9,3.9,3.8],[2.6,2.2,1.8,1.7,1.6,1.1,1.2,1.3,1.3,1.1,1,1.4,1,.5,.8,1.7,2.1,2.9,4,4.8,5.6,6,5.9,5.9,6.3,6.7,6.8,7,6.3,5.8,5.6,5.1,4.7,4.3,3.1,2.7,2.2,1.9,1.8,1.7,2,1.8,2.3,3.1,3.7,3.7,2.9,2,1.6,1.1,1.1,.8,.8,1.2,.8,1.3,1.7,1.2,1.7,1.3,1.5,1.2,.9,1.3,2,2.5,3.4,3.1,3.4,3.4,3.9,3.3,3.8,3.8,3.8,3.5,3.7,4.2,6.8,6.8,7.6,7.6,7.6,7.6,6.9,6.1,6.1,4.3,4.3,3.5,3.2,3,3.3,4.2,4.2,4],[2.8,2.6,2.7,2.5,2.1,1.7,1.6,2.1,1.9,2.3,2.1,1.9,1.3,1.6,1.7,1.9,3.1,3.6,3.8,4.4,5.5,6.2,7.3,7.7,8.4,8.6,8.5,8,8.5,8.8,8.7,8.5,7.5,6.9,6.5,6.4,5.9,5.5,6,5,5,4.1,3.7,2.8,2.9,2.8,2.8,3.1,3.4,4.3,3.9,3.6,4.1,4.8,5.4,5.7,5.7,5.9,5.9,6.8,7.4,7.4,7.5,8,8.2,8.7,8.2,8.2,8.2,8,7.8,7.6,7.4,7.5,7.2,7,6.6,6.4,6,5,4.2,4.4,4.4,4.6,4.6,4.7,4.2,4.3,3.7,3.7,3.5,3.9,5.1,5.1,4.8,3.3],[3.2,3.3,3.2,3.3,2.7,2.6,2.8,3.3,3.6,4.2,3.8,3.5,4,4.1,4.5,4.4,4.8,4.8,4.9,5.8,5.9,6.6,6.9,7.3,8.3,9.3,9.7,10,10.9,10.9,10.3,10.2,9.9,10,9.6,8.8,7.5,7,6.8,7.1,6.8,6.4,5.6,5.3,5.3,5.6,6.4,6.4,6.9,6.9,6.3,4.7,4.7,3.7,3.6,3.8,4.7,4.9,4.8,5.5,5.9,6,6.1,6.6,6.5,6.5,6.7,6.7,6.3,6.8,6.6,6.3,6.3,6.4,6.4,6.4,6.4,5,4.8,4.1,4.2,4.6,5,5.2,5.2,5.1,5.3,5.1,5.5,5.5,5.3,5.8,5.8,5,4.4,4.4],[2.7,2.5,2.3,2.2,1.9,1.4,1.3,2,1.9,2.3,1.7,1.7,1.4,1.3,2,3.2,3.5,4,4.6,5.1,6.2,7.3,8,8.8,9.2,9.7,9.6,9,9,9.3,9.6,9.2,9,8.1,7.2,6.6,6.5,6.5,6.1,5.5,4.8,4.5,4.6,4.5,4.5,4.5,4.5,3.9,2.8,2.8,2.9,2.7,3,3.2,2.7,2.4,2.7,3.2,3.8,4.1,4,4,4.1,4.6,4.8,4.8,4.8,5.1,5.4,5.1,5.2,5.3,4.9,5,5,4.8,4.6,4.7,4,2.9,3.2,2.9,2.6,3.2,3,2.5,2.7,2.7,2.9,3.2,3.5,4.3,4.9,4.7,3.7,2.9],[2.1,1.8,1.7,1.3,1.5,1.1,1.4,1.2,1.8,1.8,1.4,1.3,1.5,1.9,2.7,3.4,4.4,5.9,6.6,7,8.2,8.3,8.2,8.3,8.3,8.5,9.1,9,9.1,8.9,8.8,7.6,7,6.7,6.5,6.1,5.1,4.7,4.3,4.3,3.9,3.7,3.3,2.9,1.8,1.6,1.8,1.8,1.6,1.7,1.5,1.7,2,1.8,1.6,1.9,2,2,1.3,1.7,1.2,1.1,1.5,1.9,2.2,2.6,2.2,2.9,3.2,3,3.4,3.3,3.2,3.4,3.7,3.1,3.2,3.4,3.1,2.9,2.9,2.4,2.3,1.8,2.4,2.2,2.3,2.3,2.6,2.8,2.9,3.3,4.2,4,3.3,2.4]]};var jl=Ee.paso*2,va=Ee.x.length,_s=(va-1)*jl,pe=_s-100,n2=Ee.x,i2=Ee.y.map(i=>-i),s2=Ee.h,Kl=Ee.w,Ql=(i,t,e)=>{let n=i[Math.max(0,t-1)],s=i[t],r=i[Math.min(va-1,t+1)],a=i[Math.min(va-1,t+2)];return .5*(2*s+(r-n)*e+(2*n-5*s+4*r-a)*e*e+(3*s-n-3*r+a)*e*e*e)},sn=Math.floor(_s)+1,ms=new Float32Array(sn),gs=new Float32Array(sn),ya=new Float32Array(sn),ec=new Float32Array(sn),Nn=new Float32Array(sn),Vh=new Float32Array(sn),Gh=new Float32Array(sn);for(let i=0;i<sn;i++){let t=Math.min(va-2,Math.floor(i/jl)),e=i/jl-t;ms[i]=Ql(n2,t,e),gs[i]=Ql(i2,t,e),ya[i]=Ql(s2,t,e),ec[i]=Kl[t]+(Kl[t+1]-Kl[t])*e}for(let i=0;i<sn;i++){let t=Math.max(0,i-2),e=Math.min(sn-1,i+2);if(Nn[i]=Math.atan2(ms[e]-ms[t],gs[e]-gs[t]),i){for(;Nn[i]-Nn[i-1]>Math.PI;)Nn[i]-=Math.PI*2;for(;Nn[i]-Nn[i-1]<-Math.PI;)Nn[i]+=Math.PI*2}Gh[i]=Math.atan2(ya[e]-ya[t],e-t)}for(let i=0;i<sn;i++){let t=Math.max(0,i-4),e=Math.min(sn-1,i+4);Vh[i]=(Nn[e]-Nn[t])/(e-t)}function Lt(i,t=0,e={}){i=Math.min(Math.max(i,0),sn-1.001);let n=i|0,s=i-n,r=a=>a[n]+(a[n+1]-a[n])*s;return e.angle=r(Nn),e.half=r(ec),e.curve=r(Vh),e.pitch=r(Gh),e.s=i,e.x=r(ms)+Math.cos(e.angle)*t,e.z=r(gs)-Math.sin(e.angle)*t,e.y=r(ya),e}var pn=Ee.zonas.map(([i,t],e)=>({id:i,start:t,end:Ee.zonas[e+1]?.[1]??_s})),xs=i=>{let t=pn.length-1;for(;t&&pn[t].start>i;)t--;return pn[t]},js=24,tc=new Map;for(let i=0;i<sn;i+=3){let t=`${Math.floor(ms[i]/js)},${Math.floor(gs[i]/js)}`;(tc.get(t)??tc.set(t,[]).get(t)).push(i)}function Ma(i,t,e=48){let n=1e9,s=0,r=Math.floor(i/js),a=Math.floor(t/js),o=Math.ceil(e/js);for(let l=-o;l<=o;l++)for(let h=-o;h<=o;h++)for(let c of tc.get(`${r+l},${a+h}`)??[]){let f=(ms[c]-i)**2+(gs[c]-t)**2;f<n&&(n=f,s=c)}return n=Math.sqrt(n),{distance:n,edge:n-ec[s],s}}var r2=new Set(["kareaga","arizgoiti","bares","lehendakari","finca"]),Qs=Ee.off,xa=Ee.lado;function tr(i,t){let e=Lt(i).half,n=Math.abs(t)-e,s=xs(i);if(n<=2.5)return-.04;let r=Math.min(xa[0].length-1.001,i/(Ee.paso*5)),a=Math.floor(r),o=r-a,l=0;for(;l<Qs.length-2&&Qs[l+1]<t;)l++;let h=u=>xa[u][a]+(xa[u][a+1]-xa[u][a])*o,c=Math.min(1,Math.max(0,(t-Qs[l])/(Qs[l+1]-Qs[l]))),f=h(l)+(h(l+1)-h(l))*c,d=Math.min(1,(n-2.5)/(r2.has(s.id)?90:26));if(f*=d*d*(3-2*d),s.id==="ariz"||s.id==="enlace"&&i<s.start+60){let u=Math.min(Math.abs(i-mn)/62,1);f-=9*(1-u**6)*Math.min(1,Math.max(0,n-.5)/3)}return f-.04}var mn=pn.find(i=>i.id==="ariz").start+105;function ve(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Hh=4,Wh=i=>{Hh=i};function ce(i,t,e,{repeat:n=!0,color:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let a=r.getContext("2d",{willReadFrequently:!1});e(a,i,t);let o=new ia(r);return n&&(o.wrapS=o.wrapT=Bs),s&&(o.colorSpace=Ye),o.anisotropy=Hh,o.minFilter=Xn,o}function wa(i,t,e,n,s,r=1,a=2){let o=ve(r);for(let l=0;l<n;l++){i.fillStyle=s[l%s.length];let h=.6+o()*a;i.fillRect(o()*t,o()*e,h,h)}}function Di(i,t,e,n,s,r){let a=ve(r);for(let o=0;o<n;o++){let l=a()*t,h=a()*e,c=30+a()*110,f=i.createRadialGradient(l,h,0,l,h,c);f.addColorStop(0,s),f.addColorStop(1,"#0000"),i.fillStyle=f,i.fillRect(l-c,h-c,c*2,c*2)}}var Sa=(i,t,e,n="#7d7f83")=>{i.fillStyle=n,i.fillRect(0,0,t,e),Di(i,t,e,16,"#0000001c",3),Di(i,t,e,10,"#ffffff10",9),wa(i,t,e,16e3,["#ffffff1c","#00000030","#ffffff10","#00000020"],5)},ba=(i,t,e,n)=>{for(let s of n){let r=i.createLinearGradient(s-t*.035,0,s+t*.035,0);r.addColorStop(0,"#0000"),r.addColorStop(.5,"#00000026"),r.addColorStop(1,"#0000"),i.fillStyle=r,i.fillRect(s-t*.035,0,t*.07,e)}},Xh={calle:()=>ce(512,512,(i,t,e)=>{Sa(i,t,e),ba(i,t,e,[.15,.35,.65,.85].map(n=>n*t)),i.fillStyle="#e9e6dc",i.fillRect(t*.03,0,7,e),i.fillRect(t*.97-7,0,7,e),i.fillRect(t/2-4,0,8,e*.5)}),plaza:()=>ce(512,512,(i,t,e)=>{i.fillStyle="#3d4145",i.fillRect(0,0,t,e);let n=ve(4);for(let s=0;s<32;s++)for(let r=0;r<21;r++){let a=84+n()*30;i.fillStyle=`rgb(${a},${a+3},${a+8})`,i.fillRect((r+s%2*.5)*t/20-t/40+1,s*16+1,t/20-2,14)}i.fillStyle="#d9a62c",i.fillRect(t*.02,0,9,e),i.fillRect(t*.98-9,0,9,e)}),baldosa:()=>ce(512,512,(i,t,e)=>{i.fillStyle="#80858b",i.fillRect(0,0,t,e);let n=ve(8);for(let s=0;s<16;s++)for(let r=0;r<9;r++){let a=138+n()*30;i.fillStyle=`rgb(${a},${a+2},${a+6})`,i.fillRect((r+s%2*.5)*64-32+1,s*32+1,62,30)}i.fillStyle="#4d5157",i.fillRect(t*.2,0,12,e),i.fillRect(t*.8-12,0,12,e),wa(i,t,e,5e3,["#ffffff18","#0000001c"],6)}),autopista:()=>ce(1024,512,(i,t,e)=>{Sa(i,t,e,"#86888b"),ba(i,t,e,[.13,.22,.41,.5,.68,.78].map(n=>n*t)),i.fillStyle="#f1efe8",i.fillRect(t*.055,0,9,e),i.fillRect(t*.875,0,9,e);for(let n of[.325,.6])i.fillRect(t*n,0,8,e*.42)}),carretera:()=>ce(512,512,(i,t,e)=>{Sa(i,t,e,"#818386"),ba(i,t,e,[.16,.36,.64,.84].map(n=>n*t)),i.fillStyle="#efece2",i.fillRect(t*.05,0,7,e),i.fillRect(t*.95-7,0,7,e),i.fillRect(t/2-4,0,8,e*.4)}),camino:()=>ce(512,512,(i,t,e)=>{Sa(i,t,e,"#8f8a80"),ba(i,t,e,[.3,.7].map(s=>s*t));let n=ve(12);for(let s=0;s<2600;s++){let r=Math.pow(n(),2.4)*.22,a=(n()<.5?r:1-r)*t;i.fillStyle=["#8a5b32b0","#6d4526a0","#a9783f90","#56683c90"][s%4],i.save(),i.translate(a,n()*e),i.rotate(n()*6),i.fillRect(-5,-1,10,2),i.restore()}}),patio:()=>ce(512,512,(i,t,e)=>{i.fillStyle="#5c5b5c",i.fillRect(0,0,t,e);let n=ve(15);for(let s=0;s<32;s++)for(let r=0;r<17;r++){let a=104+n()*40;i.fillStyle=`rgb(${a},${a-3},${a-5})`,i.fillRect((r+s%2*.5)*32-16+1,s*16+1,30,14)}})},qh=()=>ce(512,512,(i,t,e)=>{i.fillStyle="#8fa35c",i.fillRect(0,0,t,e),Di(i,t,e,22,"#6a874c55",2),Di(i,t,e,18,"#bfb97344",7);let n=ve(3);for(let s=0;s<9e3;s++){i.strokeStyle=["#7d9650","#a0b168","#6c8748","#b9bd7a"][s%4]+"90";let r=n()*t,a=n()*e;i.beginPath(),i.moveTo(r,a),i.lineTo(r+n()*4-2,a-3-n()*6),i.stroke()}}),ic=()=>ce(256,256,(i,t,e)=>{i.fillStyle="#8d8b86",i.fillRect(0,0,t,e);let n=ve(21);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let a=160+n()*26;i.fillStyle=`rgb(${a},${a-3},${a-9})`,i.fillRect(r*32+1,s*32+1,30,30)}}),Yh=()=>ce(256,256,(i,t,e)=>{i.fillStyle="#b5b2a9",i.fillRect(0,0,t,e),Di(i,t,e,12,"#3a3a3030",4),wa(i,t,e,4e3,["#ffffff20","#00000018"],4),i.fillStyle="#00000030",i.fillRect(0,0,3,e)});function a2(i,t,e,n,s){let r=ve(s);for(let a=0;a<e/6;a++)for(let o=-1;o<t/14+1;o++)i.fillStyle=n[Math.floor(r()*n.length)],i.fillRect(o*14+a%2*7+.5,a*6+.5,13,5)}function nc(i,t,e,n,s,r,a="#f2efe6"){i.fillStyle="#0003",i.fillRect(t-3,e-2,n+8,s+7),i.fillStyle=a,i.fillRect(t-3,e-3,n+6,s+6);let o=i.createLinearGradient(0,e,0,e+s);o.addColorStop(0,"#8fb0c4"),o.addColorStop(.5,"#4d6578"),o.addColorStop(1,"#2c3a47"),i.fillStyle=o,i.fillRect(t,e,n,s);let l=[0,.25,.45,.8,1][Math.floor(r()*5)]*s;i.fillStyle=["#d8cfba","#b9a98b","#8a6a4c"][Math.floor(r()*3)],i.fillRect(t,e,n,l),i.fillStyle="#0002";for(let h=3;h<l;h+=4)i.fillRect(t,e+h,n,1);i.fillStyle=a,i.fillRect(t+n/2-1.5,e,3,s)}var vs=(i,{mortar:t="#c9b9a6",balcony:e=[],rail:n="#4a4d50",band:s=null,seed:r=1,frame:a}={})=>()=>ce(512,512,(o,l,h)=>{o.fillStyle=t,o.fillRect(0,0,l,h),i.length>1?a2(o,l,h,i,r):(o.fillStyle=i[0],o.fillRect(0,0,l,h),Di(o,l,h,12,"#00000014",r));let c=ve(r*31);for(let f=0;f<4;f++){s&&(o.fillStyle=s,o.fillRect(0,f*128+118,l,10),o.fillStyle="#0002",o.fillRect(0,f*128,l,3));for(let d=0;d<4;d++){let u=d*128,m=f*128;if(e.includes(d)){o.fillStyle="#0005",o.fillRect(u+10,m+18,108,100),nc(o,u+26,m+26,76,84,c,a),o.fillStyle="#e4ded0",o.fillRect(u+6,m+112,116,9),o.strokeStyle=n,o.lineWidth=2;for(let _=8;_<118;_+=7)o.beginPath(),o.moveTo(u+_,m+78),o.lineTo(u+_,m+112),o.stroke();if(o.fillStyle=n,o.fillRect(u+6,m+75,116,4),c()<.35){o.fillStyle=["#b6453c","#d98e3f","#4f7d46"][Math.floor(c()*3)];for(let _=0;_<9;_++)o.fillRect(u+12+_*11,m+69+c()*5,8,7)}}else nc(o,u+36,m+32,56,68,c,a)}}}),Zh=[vs(["#a4573f","#b06349","#98503a","#ad5d45"],{balcony:[0,3],band:"#d9cdb8",seed:2}),vs(["#bd8a62","#c59469","#b2805a","#c99a72"],{balcony:[1,2],band:"#eadfca",seed:5,rail:"#7c5b3a"}),vs(["#d2cdc2","#dcd7cc","#c9c3b6"],{balcony:[1],mortar:"#b9b3a6",band:"#aa5b43",seed:8}),vs(["#c8675e","#d0716a","#c9635b"],{balcony:[],mortar:"#dd9188",band:"#f0e5d6",seed:11}),vs(["#e3b75e"],{balcony:[],band:"#8d8676",seed:14,frame:"#6f7370"}),vs(["#8d4a39","#97523f","#834434"],{balcony:[0,1,2,3],band:"#c5b79f",seed:17,rail:"#2f4a5c"})],$h=()=>ce(512,512,(i,t,e)=>{i.fillStyle="#eee8da",i.fillRect(0,0,t,e),Di(i,t,e,12,"#6b5a4018",4);let n=ve(6);for(let s=0;s<4;s++)for(let r=0;r<4;r++)nc(i,r*128+42,s*128+34,44,58,n,"#7a3b2c"),i.fillStyle="#7a3b2c",i.fillRect(r*128+18,s*128+32,20,62),i.fillRect(r*128+90,s*128+32,20,62)}),Jh=()=>ce(256,256,(i,t,e)=>{i.fillStyle="#c3c8c9",i.fillRect(0,0,t,e);for(let n=0;n<t;n+=8)i.fillStyle="#00000018",i.fillRect(n,0,3,e);i.fillStyle="#5b7f95",i.fillRect(0,20,t,34),i.fillStyle="#7d8a90",i.fillRect(30,130,90,126)}),Kh=()=>ce(1024,128,(i,t,e)=>{let n=["TABERNA","KAFETEGIA","OKINDEGIA","PINTXOS","JATETXEA","LIBURUDENDA","SAGARDOTEGIA","LOREDENDA"],s=["#223244","#7c2e33","#3c5b4a","#26282b","#8a5a2b","#2f5570","#5d3b2a","#9c5a6c"],r=ve(3);for(let a=0;a<8;a++){let o=a*128;i.fillStyle="#cbc2b1",i.fillRect(o,0,128,e),i.fillStyle=s[a],i.fillRect(o+4,4,120,26),i.fillStyle="#f4ecd8",i.font="600 15px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n[a],o+64,18,112);let l=i.createLinearGradient(0,30,0,128);l.addColorStop(0,"#f5d79a"),l.addColorStop(.6,"#a98451"),l.addColorStop(1,"#3a342d"),i.fillStyle=l,i.fillRect(o+8,34,72,86),i.fillStyle="#2c3236",i.fillRect(o+84,34,34,94),i.fillStyle="#8fa4ad",i.fillRect(o+88,40,26,70);for(let h=0;h<9;h++)i.fillStyle=["#7d3b2f","#e7d3a5","#40574a"][h%3],i.fillRect(o+12+r()*62,78+r()*26,6,12)}}),Aa=()=>ce(256,256,(i,t,e)=>{i.fillStyle="#9a4c33",i.fillRect(0,0,t,e);let n=ve(9);for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.fillStyle=`hsl(${12+n()*9} ${44+n()*14}% ${36+n()*13}%)`,i.fillRect(r*16+1,s*16,14,14),i.fillStyle="#0004",i.fillRect(r*16,s*16+13,16,3)}),Ta=()=>ce(512,512,(i,t,e)=>{i.fillStyle="#8b7355",i.fillRect(0,0,t,e);let n=ve(22),s=0;for(;s<e;){let r=26+n()*26,a=-n()*40;for(;a<t;){let o=34+n()*66;i.fillStyle=`hsl(${30+n()*12} ${26+n()*20}% ${46+n()*22}%)`,i.beginPath(),i.roundRect(a+2,s+2,o-4,r-4,7),i.fill(),a+=o}s+=r}wa(i,t,e,6e3,["#ffffff1c","#0000001c"],2)}),Qh=(i,t,e,n,s)=>Array.from({length:n},()=>{let r=i()*7,a=Math.sqrt(i())*s;return[t/2+Math.cos(r)*a,e/2+Math.sin(r)*a*.86,20+i()*26]}),jh=()=>ce(256,256,(i,t,e)=>{let n=ve(31);for(let[s,r,a]of Qh(n,t,e,30,92))for(let o=0;o<46;o++){let l=n()*7,h=Math.sqrt(n())*a,c=s+Math.cos(l)*h,f=r+Math.sin(l)*h*.55;i.strokeStyle=`hsl(${88+n()*34} ${26+n()*16}% ${26+n()*20+(a-(f-r))/a*7}%)`,i.lineWidth=1.9;for(let d=0;d<3;d++)i.beginPath(),i.moveTo(c,f),i.lineTo(c+(n()-.5)*24,f+(n()-.35)*18),i.stroke()}},{repeat:!1}),tu=()=>ce(256,256,(i,t,e)=>{let n=ve(41);for(let[s,r,a]of Qh(n,t,e,38,90))for(let o=0;o<44;o++){let l=n()*7,h=Math.sqrt(n())*a*.9,c=Math.sin(l)*h*.8;i.save(),i.translate(s+Math.cos(l)*h,r+c),i.rotate(n()*7),i.fillStyle=`hsl(${74+n()*34} ${34+n()*18}% ${33+n()*17-c/a*9}%)`,i.beginPath(),i.ellipse(0,0,6+n()*5,3.5+n()*2,0,0,7),i.fill(),i.restore()}},{repeat:!1}),eu=()=>ce(128,256,(i,t,e)=>{i.fillStyle="#6b4a37",i.fillRect(0,0,t,e);let n=ve(51);for(let s=0;s<700;s++)i.fillStyle=["#8a6047","#503527","#9c7257","#3f2b20"][s%4],i.fillRect(n()*t,n()*e,2+n()*5,10+n()*26)}),er=(i,{bg:t="#1f58a5",ink:e="#fff",w:n=512,h:s=256,font:r='600 62px "Helvetica Neue", Arial, sans-serif',border:a=!0}={})=>ce(n,s,o=>{o.fillStyle=t,o.fillRect(0,0,n,s),a&&(o.strokeStyle=e,o.lineWidth=7,o.beginPath(),o.roundRect(12,12,n-24,s-24,20),o.stroke()),o.fillStyle=e,o.font=r,o.textAlign="center",o.textBaseline="middle",i.forEach((l,h)=>o.fillText(l,n/2,s*(h+.5+.18)/(i.length+.36),n-56))},{repeat:!1}),Ea=()=>ce(256,256,(i,t,e)=>{i.fillStyle="#3b2a20",i.fillRect(0,0,t,e);let n=ve(61);for(let s=0;s<260;s++)i.fillStyle=["#4d382b","#2c1f18","#5a4434"][s%3],i.fillRect(n()*t,n()*e,60+n()*120,1+n()*2)}),nu=()=>ce(1024,512,(i,t,e)=>{let n=ve(71);i.clearRect(0,0,t,e);for(let s=0;s<15;s++){let r=n()*t,a=e*(.3+n()*.42),o=26+n()*60;for(let l=0;l<26;l++){let h=r+(n()-.5)*o*4.4,c=a+(n()-.62)*o*.7,f=o*(.25+n()*.55);for(let d of[0,t,-t]){let u=i.createRadialGradient(h+d,c,0,h+d,c,f);u.addColorStop(0,"#ffffff2e"),u.addColorStop(1,"#ffffff00"),i.fillStyle=u,i.fillRect(h+d-f,c-f,f*2,f*2)}}}});var je=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new Gt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)e.toArray(s,r*3);return i.setAttribute("color",new Ce(s,3)),i.deleteAttribute("uv"),i},nr=(i,t,e,n,s,r,a=0,o=0)=>new Te(i,t,e,7).translate(0,-e/2,0).rotateX(o).rotateZ(a).translate(n,s,r);function o2({skin:i="#d9a583",hair:t="#2e211b",top:e,legs:n,skirt:s,scarf:r,vest:a,stripe:o,hat:l},h){let c=[je(new se(.115,9,8).scale(.92,1.15,1).translate(0,1.6,0),i),je(new se(.125,9,6,0,7,0,1.75).scale(.98,1.1,1.05).rotateX(-.35).translate(0,1.63,-.012),t),je(new Un(.165,.32,3,9).scale(1.1,1,.72).translate(0,1.22,0),a??e)];if(a&&c.push(je(new Be(.13,.42,.05).translate(0,1.27,.105),e)),s){if(c.push(je(new Te(.16,.34,.55,12).translate(0,.82,0),s),je(nr(.055,.045,.55,.08,.58,0),i),je(nr(.055,.045,.55,-.08,.58,0),i)),o)for(let f of[.62,.7])c.push(je(new hn(.345-(f-.6)*.33,.014,4,14).rotateX(Math.PI/2).translate(0,f,0),o))}else c.push(je(nr(.085,.06,.9,.09,.93,0),n),je(nr(.085,.06,.9,-.09,.93,0),n));for(let f of[-1,1]){let d=h===2||h===1&&f>0?[f*2.65,-.1]:[f*.25,-.35];c.push(je(nr(.055,.042,.54,f*.2,1.4,0,d[0],d[1]),e));let u=.56;c.push(je(new se(.05,6,5).translate(f*.2+Math.sin(d[0])*u,1.4-Math.cos(d[0])*u,0),i))}return r&&c.push(je(new Tn(.17,.2,8).rotateX(Math.PI).translate(0,1.41,.03),r)),l&&c.push(je(new Te(.24,.26,.02,14).translate(0,1.71,0),l),je(new Te(.11,.125,.12,10).translate(0,1.77,0),l)),Qe(c)}function ru(i,t,e,n){let s=[{top:"#f4f0e6",vest:"#20242a",legs:"#23272d",scarf:"#b62f38"},{top:"#f4f0e6",skirt:"#6a7f9c",stripe:"#1f2d42",scarf:"#f4f0e6",vest:"#8d98a6",hair:"#3a2519"},{top:"#f4f0e6",vest:"#3b5a86",legs:"#2c3038",scarf:"#3b6fb0",hair:"#77573a"},{top:"#f2ece0",skirt:"#a7353d",stripe:"#26201f",scarf:"#f4f0e6",vest:"#26282c",hair:"#251813"}],r=[{top:"#2c3e50",vest:"#2c3e50",legs:"#26333f"},{top:"#d9a583",vest:"#8fb3a2",skirt:"#8fb3a2",hair:"#3a2519"},{top:"#d9a583",vest:"#d8a24a",skirt:"#d8a24a",hair:"#6a4427",hat:"#e7d3a4"},{top:"#8a7f6e",vest:"#8a7f6e",legs:"#6f6657",hair:"#8c8379"},{top:"#d9a583",vest:"#b65d6e",skirt:"#b65d6e",hair:"#221713"}],a={value:0},o=new Qn({vertexColors:!0,side:De});o.onBeforeCompile=f=>{f.uniforms.crowdTime=a,f.vertexShader=`uniform float crowdTime;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7;transformed.y+=abs(sin(crowdTime*(5.+fract(ph)*2.)+ph))*.16*step(.3,fract(ph*.37));transformed.x+=sin(crowdTime*6.+ph)*.05*max(position.y-1.3,0.);`)};let l=[s,r].map(f=>f.flatMap(d=>[1,2].map(u=>o2(d,u)))),h=new Map,c=new Se;for(let f of i){let d=f.wedding?1:0,u=Math.floor(t()*l[d].length),m=`${d}-${u}-${Math.floor(f.s/e)}`;(h.get(m)??h.set(m,{g:l[d][u],s:f.s,list:[]}).get(m)).list.push(f)}for(let{g:f,s:d,list:u}of h.values()){let m=new An(f,o,u.length);u.forEach((_,g)=>{c.position.set(_.x,_.y,_.z),c.rotation.y=_.face+(t()-.5)*.7,c.scale.setScalar(.94+t()*.16),c.updateMatrix(),m.setMatrixAt(g,c.matrix)}),m.computeBoundingSphere(),m.castShadow=!0,n(d).add(m)}return{tick:f=>{a.value=f}}}var su=(i,t=32)=>new qs(i.map(([e,n])=>new yt(e,n)),t);function au(){let i=(A,w={})=>new le({color:A,roughness:.75,...w}),t=i("#dca888",{roughness:.6}),e=i("#fbf5ea",{roughness:.55,side:De}),n=i("#24384c"),s=i("#2b1b14",{roughness:.5}),r=i("#fffdf7"),a=i("#c8a05a",{metalness:.6,roughness:.35}),o=(A,w,y,D=0,V=0,G=0)=>{let k=new ne(w,y);return k.position.set(D,V,G),k.castShadow=!0,A.add(k),k},l=(A,w,y,D,V,G)=>{let k=new de;return k.position.set(y,D,0),k.rotation.set(G,0,V),o(k,new Un(.05,.46,4,10),w,0,-.27,0),o(k,new se(.052,10,8),t,0,-.56,0),A.add(k),k},h=(A,w)=>{o(A,new se(.125,24,20),t).scale.set(.9,1.14,.96);for(let D of[-1,1])o(A,new se(.0165,10,8),i("#fffaf2"),D*.043,.018,.108),o(A,new se(.0105,8,6),i("#2a1710"),D*.043,.017,.1195),o(A,new Be(.04,.008,.01),s,D*.043,.052,.112),o(A,new se(.022,8,6),t,D*.114,0,0);o(A,new Tn(.016,.045,8),t,0,-.012,.122);let y=o(A,new hn(.03,.0065,6,14,Math.PI),i(w),0,-.046,.108);y.rotation.z=Math.PI},c=new de;o(c,su([[.62,0],[.56,.12],[.42,.42],[.27,.78],[.155,1.02],[.16,1.1],[.185,1.24],[.15,1.36],[0,1.37]],48),e),o(c,new hn(.157,.012,8,30),a,0,1.03).rotation.x=Math.PI/2,o(c,new Te(.045,.055,.14,12),t,0,1.43),o(c,new se(.15,18,10,0,7,0,1.2),t,0,1.28).scale.set(1.15,.72,.75);let f=new de;f.position.set(0,1.61,0),c.add(f),h(f,"#b8434c"),o(f,new se(.138,24,16,0,7,0,1.85),s,0,.014,-.012).rotation.x=-.62,o(f,new Un(.1,.24,6,14),s,0,-.13,-.085).scale.set(1.15,1,.6);let d=new ze(.62,1.5,10,14),u=d.attributes.position;for(let A=0;A<u.count;A++){let w=.5-u.getY(A)/1.5;u.setXYZ(A,u.getX(A)*(.35+w*1.25),u.getY(A),-Math.cos(u.getX(A)*4)*.12-w*w*.45+Math.sin(u.getX(A)*26)*.012*w)}d.computeVertexNormals(),o(f,d,new le({color:"#fffaf0",transparent:!0,opacity:.55,side:De,depthWrite:!1}),0,-.66,-.02).castShadow=!1;for(let A=0;A<7;A++)o(f,new se(.02,7,6),A%2?a:r,Math.sin((A-3)*.42)*.125,.1+Math.cos((A-3)*.42)*.035,-.01);let m=l(c,t,.18,1.33,2.5,0);l(c,t,-.18,1.33,-.35,-.5);let _=new de;for(let A of[-1,1])o(_,new Un(.082,.78,4,12),n,A*.1,.5),o(_,new se(.085,12,8),i("#1a1310",{roughness:.35}),A*.1,.05,.06).scale.set(.85,.6,1.5);o(_,su([[0,.82],[.2,.82],[.19,1.02],[.235,1.36],[.16,1.47],[.06,1.5]],28),n).scale.z=.68,o(_,new Tn(.088,.4,3),r,0,1.3,.118).rotation.set(Math.PI-.12,0,0),o(_,new Be(.036,.25,.02),i("#8fb3a2"),0,1.31,.165),o(_,new la(.03,0),i("#f0dfc0"),.12,1.35,.15),o(_,new Te(.056,.062,.12,12),t,0,1.53);let g=new de;g.position.set(0,1.715,0),_.add(g),h(g,"#a5584f"),o(g,new se(.135,24,14,0,7,0,1.5),s,0,.03,-.014).rotation.x=-.4;let p=o(g,new se(.127,24,14,0,7,1.85,1.3),s,0,.004,.008);p.scale.set(.93,1.16,1),p.rotation.x=-.16,o(g,new Un(.011,.055,4,8),s,0,-.032,.121).rotation.z=Math.PI/2;let S=l(_,n,-.25,1.4,-2.5,0);l(_,n,.25,1.4,.3,-.3);let M=new de,v=i("#a9642f"),N=i("#e8cfae");o(M,new Un(.11,.34,5,12),v,0,.4,0).rotation.x=Math.PI/2;for(let A of[-.06,.06])for(let w of[-.17,.18])o(M,new Te(.034,.024,.34,8),v,A,.18,w),o(M,new se(.032,8,6),N,A,.025,w+.012);o(M,new se(.1,14,10),v,0,.6,.3),o(M,new Tn(.055,.15,10),v,0,.58,.41).rotation.x=Math.PI/2,o(M,new se(.02,8,6),s,0,.6,.485);for(let A of[-1,1])o(M,new se(.05,8,8),v,A*.09,.6,.28).scale.set(.35,1.3,.8),o(M,new se(.013,6,6),s,A*.045,.63,.385);o(M,new Tn(.12,.17,12),i("#b62f38"),0,.46,.25).rotation.x=.5;let R=o(M,new Un(.018,.24,4,8),v,0,.54,-.33);R.rotation.x=-.8,c.position.x=-.42,_.position.x=.48,M.position.set(1.35,0,.25),M.rotation.y=-.25;let L=new de;return L.add(c,_,M),{all:L,tick(A){m.rotation.z=2.5+Math.sin(A*7)*.32,S.rotation.z=-2.5+Math.sin(A*6.4+1)*.3,c.position.y=Math.abs(Math.sin(A*3.2))*.05,_.position.y=Math.abs(Math.sin(A*3+.8))*.05,R.rotation.z=Math.sin(A*16)*.7,M.position.y=Math.abs(Math.sin(A*5))*.06}}}var{lerp:ir,clamp:Ra,smoothstep:G2}=ma,gn=150,tn=i=>pn.find(t=>t.id===i);function ou(i,{density:t=1}={}){let e=Array.from({length:Math.ceil(_s/gn)},(x,I)=>{let U=new de,F=Lt(I*gn+gn/2);return U.userData={x:F.x,z:F.z},i.add(U),U}),n=x=>e[Ra(Math.floor(x/gn),0,e.length-1)],s=ve(2027),r=new Map,a=(x,I,U,F=!0)=>{let W=n(x),Q=I.uuid+e.indexOf(W);r.has(Q)||r.set(Q,{c:W,material:I,shadow:F,list:[]}),U.index&&(U=U.toNonIndexed());for(let at of Object.keys(U.attributes))["position","normal","uv",...I.vertexColors?["color"]:[]].includes(at)||U.deleteAttribute(at);r.get(Q).list.push(U)},o=x=>new le({roughness:.88,metalness:0,...x}),l={grass:new Qn({map:qh(),side:De}),pavement:o({map:ic()}),square:o({map:ic(),color:"#b9b4ab",side:De}),concrete:o({map:Yh()}),kerb:o({color:"#b9b5ab"}),roofFlat:o({color:"#8a8680"}),tiles:o({map:Aa()}),stone:o({map:Ta()}),wood:o({map:Ea()}),white:o({color:"#eee9dd"}),plaster:o({color:"#f1ece0",roughness:.95}),metal:o({color:"#b9bfc3",metalness:.65,roughness:.42}),dark:o({color:"#25292d",roughness:.7}),blue:o({color:"#1f5c8c",roughness:.5}),awning:o({color:"#23262a",side:De}),red:o({color:"#a4323c"}),cream:o({color:"#ead9bd"}),green:o({color:"#54764f"}),screen:o({color:"#a9c4aa",side:De}),glass:o({color:"#40586a",metalness:.5,roughness:.18}),lamp:new wn({color:"#fff0c8"}),redFence:o({color:"#c4473a"}),flower:o({color:"#c04f86"}),tint:o({vertexColors:!0,side:De}),water:o({color:"#3f6660",roughness:.3,metalness:.1}),shops:o({map:Kh(),emissive:"#ffcf8a",emissiveIntensity:.05}),farm:o({map:$h()}),shed:o({map:Jh(),roughness:.6}),facades:Zh.map(x=>o({map:x()}))},h=Object.fromEntries(Object.entries(Xh).map(([x,I])=>[x,o({map:I(),roughness:x==="camino"?.95:.82})])),c={kareaga:"calle",arizgoiti:"plaza",bares:"baldosa",lehendakari:"calle",ariz:"calle",enlace:"carretera",a8:"autopista",salida:"carretera",subida:"carretera",autzagane:"carretera",bi635:"carretera",bosque:"camino",finca:"patio"},f=new Set(["kareaga","arizgoiti","bares","lehendakari","ariz"]),d={},u=(x,I,U,F,W,Q=0)=>{let at=[],ut=[],nt=[],St=F(Lt(x),x).length,Bt=Math.max(1,Math.ceil((I-x)/U));for(let Pe=0;Pe<=Bt;Pe++){let be=x+(I-x)*Pe/Bt,re=Lt(be),me=F(re,be);for(let[Le,Fe=0,Ge=null]of me)Lt(be,Le,d),at.push(d.x,re.y+Fe+Q,d.z),ut.push(...W(Le,be,re,Ge));if(Pe)for(let Le=1;Le<St;Le++){let Fe=(Pe-1)*St+Le-1,Ge=Fe+1,Cn=Pe*St+Le-1,we=Cn+1;nt.push(Fe,Ge,Cn,Ge,we,Cn)}}let Zt=new xe;return Zt.setAttribute("position",new ie(at,3)),Zt.setAttribute("uv",new ie(ut,2)),Zt.setIndex(nt),Zt.computeVertexNormals(),Zt},m=(x,I,U,F)=>{for(let W=x;W<I-.01;){let Q=Math.min(I,(Math.floor(W/U+1e-6)+1)*U);F(W,Q),W=Q}},_=(x,I,U)=>{let F=new ne(I,U);F.receiveShadow=!0,n(x).add(F)};for(let x of pn)if(m(x.start,x.end,gn,(I,U)=>_((I+U)/2,u(I,U,3,F=>[[F.half,0,0],[0,.03,.5],[-F.half,0,1]],(F,W,Q,at)=>[at,W/12]),h[c[x.id]])),f.has(x.id)||x.id==="finca")for(let I of[-1,1])m(x.start,x.end,gn,(U,F)=>{let W=x.id==="finca"?1.2:x.id==="ariz"?2.6:5,Q=ut=>[[I*ut.half,0],[I*(ut.half+.02),.15],[I*(ut.half+W),.17]],at=I>0?ut=>Q(ut).reverse():Q;_((U+F)/2,u(U,F,3,at,(ut,nt)=>[ut/2,nt/2]),l.pavement)});let g=[0,1.5,4,9,18,34,60,100,165];for(let x of[-1,1])m(0,_s,gn,(I,U)=>{let F=new Map,W=(at,ut)=>{let nt=F.get(ut);if(!nt){let St=at.half;nt=[];for(let Bt of g){let Zt=at.half+Bt;if(Lt(ut,x*Zt,d),Bt>4&&Ma(d.x,d.z,Math.min(Zt+6,170)).distance<Zt*.93){nt.push([x*St,nt.at(-1)[1]]);continue}St=Zt,nt.push([x*Zt,tr(ut,x*Zt)-(Bt===0?.03:0)])}x>0&&nt.reverse(),F.set(ut,nt)}return nt},Q=U<=tn("ariz").start+30||I>=tn("finca").start&&!1;_((I+U)/2,u(I,U,7.5,W,(at,ut)=>Q?[at/3,ut/3]:[at/11,ut/11]),Q?l.square:l.grass)});let p=new Se,S=(x,I,U,F=0,W=0,Q=0)=>(Lt(I,U,d),p.position.set(d.x,d.y+F,d.z),p.rotation.set(0,0,0),p.rotation.order="YXZ",p.rotation.y=d.angle+W,p.rotation.x=Q,p.updateMatrix(),x.applyMatrix4(p.matrix)),M=(x,I,U,F=0,W=F)=>{let Q=new Be(x,I,U).toNonIndexed();if(F){let at=Q.attributes;for(let ut=0;ut<at.position.count;ut++){let nt=Math.abs(at.normal.getX(ut)),St=Math.abs(at.normal.getY(ut));at.uv.setXY(ut,(nt>.5?at.position.getZ(ut)+U/2:at.position.getX(ut)+x/2)/F,(St>.5?at.position.getZ(ut):at.position.getY(ut)+I/2)/W)}}return Q},v=(x,I)=>{let U=new Gt(I),F=x.attributes.position.count,W=new Float32Array(F*3);for(let Q=0;Q<F;Q++)U.toArray(W,Q*3);return x.setAttribute("color",new Ce(W,3)),x},N=(x,I,U,F=.6)=>{let W=x/2+F,Q=I/2+F,at=Math.max(0,x>I?W-Q:0),ut=Math.max(0,I>x?Q-W:0),nt=[[-W,0,Q],[W,0,Q],[W,0,-Q],[-W,0,-Q],[-at,U,ut],[at,U,ut],[at,U,-ut],[-at,U,-ut]],St=[],Bt=[],Zt=(...be)=>{for(let me of[[0,1,2],[0,2,3]])for(let Le of me){let Fe=nt[be[Le]];St.push(...Fe)}let re=Math.hypot(nt[be[1]][0]-nt[be[0]][0],nt[be[1]][2]-nt[be[0]][2])/4;Bt.push(0,0,re,0,re*.75,1.3,0,0,re*.75,1.3,re*.25,1.3)};Zt(0,1,5,4),Zt(1,2,6,5),Zt(2,3,7,6),Zt(3,0,4,7);let Pe=new xe;return Pe.setAttribute("position",new ie(St,3)),Pe.setAttribute("uv",new ie(Bt,2)),Pe.computeVertexNormals(),Pe},R=(x,I,U,F=.8,W=.25)=>{let Q=new Ei,at=x/2+F;Q.moveTo(-at,-F*U/(x/2)),Q.lineTo(0,U),Q.lineTo(at,-F*U/(x/2)),Q.lineTo(at,-F*U/(x/2)+W),Q.lineTo(0,U+W),Q.lineTo(-at,-F*U/(x/2)+W);let ut=new us(Q,{depth:I+F*2,bevelEnabled:!1});ut.translate(0,0,-I/2-F);let nt=ut.attributes.uv,St=ut.attributes.position;for(let Bt=0;Bt<nt.count;Bt++)nt.setXY(Bt,St.getZ(Bt)/4,St.getX(Bt)/4);return ut},L=[[66,-33,44],[250,-24,26],[330,34,24],[pe+62,0,70]].map(([x,I,U])=>({...Lt(x,I,{}),d:U})),A=(x,I,U,F,W)=>{let Q=x.attributes;for(let at=0;at<Q.position.count;at++){let ut=Math.abs(Q.normal.getX(at))>.5;Q.uv.setXY(at,(ut?Q.position.getZ(at)+F/2:Q.position.getX(at)+I/2)/(ut?F:I)*Math.max(1,Math.round((ut?F:I)/3.5))/4+W,(Q.position.getY(at)+U/2)/12)}return x},w=(x,I,U,F,W)=>{let Q=x.attributes;for(let at=0;at<Q.position.count;at++){let ut=Math.abs(Q.normal.getX(at))>.5,nt=ut?F:I,St=(ut?-Math.sign(Q.normal.getX(at))*Q.position.getZ(at):(Math.sign(Q.normal.getZ(at))||1)*Q.position.getX(at))+nt/2;Q.uv.setXY(at,St/nt*Math.max(1,Math.round(nt/5))/8+W,Q.position.getY(at)/U+.5)}return x};Ee.casas.forEach(([x,I,U,F,W,Q,at,ut],nt)=>{let St=x,Bt=-I;if(L.some(we=>Math.hypot(we.x-St,we.z-Bt)<we.d))return;let Zt=pn[at].id,Pe=at<=4,be=Ma(St,Bt,120),re=Lt(be.s),me=Math.cos(re.angle)*(St-re.x)-Math.sin(re.angle)*(Bt-re.z),Le=re.y+Math.min(0,tr(be.s,me))-.3,Fe=re.y+Math.max(tr(be.s,me),0),Ge=we=>(p.position.set(St,0,Bt),p.rotation.set(0,W,0),p.updateMatrix(),we.applyMatrix4(p.matrix)),Cn=be.edge>70;if(Pe&&Q>2.5){let we=Math.round(Q)*3,_n=4,Ui=l.facades[Zt==="lehendakari"&&nt%5===1?3:Zt==="lehendakari"&&nt%7===2?4:[0,1,2,5][nt%4]];a(ut,l.shops,Ge(w(M(U,_n+1,F),U,_n+1,F,nt%8/8).translate(0,Le+_n/2+.2,0))),a(ut,Ui,Ge(A(M(U+.5,we,F+.5),U,we,F,0).translate(0,Le+_n+we/2+.6,0))),a(ut,l.roofFlat,Ge(M(U+1.2,.5,F+1.2).translate(0,Le+_n+we+.8,0))),Cn||a(ut,l.concrete,Ge(M(Math.min(5,U*.4),2.6,Math.min(5,F*.4),4).translate(U*.15,Le+_n+we+2,0)))}else Q>2.5||U*F>520?(a(ut,l.shed,Ge(A(M(U,7.5+2,F),U,7.5,F,0).translate(0,Fe+7.5/2-1,0))),a(ut,l.roofFlat,Ge(M(U+.8,.4,F+.8).translate(0,Fe+7.5,0)))):(a(ut,l.farm,Ge(A(M(U,9,F),U,9,F,0).translate(0,Fe+6/2-1.5,0))),a(ut,l.tiles,Ge(N(U,F,Math.min(U,F)*.24).translate(0,Fe+6,0))))});let y=(x,I,U,F,W=.75,Q=4)=>m(x,I,gn,(at,ut)=>{let nt=Math.sign(U(Lt(at)));a((at+ut)/2,F,u(at,ut,4,St=>nt>0?[[U(St)+.06,W+.15],[U(St),W+.15],[U(St),W-.15]]:[[U(St),W-.15],[U(St),W+.15],[U(St)-.06,W+.15]],(St,Bt)=>[St,Bt]));for(let St=at;St<ut;St+=Q)a(St,F,S(M(.1,W+.3,.1),St,U(Lt(St))+nt*.1,W/2-.1))}),D=(x,I,U,F,W,Q=.35,at=3)=>m(x,I,gn,(ut,nt)=>a((ut+nt)/2,F,u(ut,nt,4,St=>{let Bt=U(St);return[[Bt+Q,-.4],[Bt+Q*.7,W],[Bt-Q*.7,W],[Bt-Q,-.4]]},(St,Bt)=>[Bt/at,Math.abs(St%1)*W/at]))),V=(x,I,U=l.dark,F=7)=>{let W=Math.sign(I);a(x,U,S(new Te(.06,.11,F,7),x,I,F/2)),a(x,U,S(M(1.9,.1,.12),x,I-W*.85,F)),a(x,l.lamp,S(M(.7,.07,.24),x,I-W*1.6,F-.09))},G=(x,I)=>{a(x,l.blue,S(M(.8,.7,.8),x,I,.35)),a(x,l.blue,S(new Te(.07,.15,4.6,8),x,I,2.9)),a(x,l.blue,S(M(1.5,.07,.07),x,I,4.9));for(let U of[-.72,.72])a(x,l.lamp,S(new Te(.24,.14,.5,6),x,I+U,5.25)),a(x,l.blue,S(new Tn(.32,.3,6),x,I+U,5.65))},k=(x,I,U,F,W,Q,at,{posts:ut=!0,turn:nt=Math.PI}={})=>{let St=er(Q,{w:512,h:Math.round(512*W/F),...at}),Bt=new ne(new ze(F,W),new le({map:St,roughness:.6}));if(Lt(x,I,d),Bt.position.set(d.x,d.y+U,d.z),Bt.rotation.y=d.angle+nt,n(x).add(Bt),a(x,l.metal,S(M(F+.1,W+.1,.08),x+.08,I,U)),ut)for(let Zt of[-F*.36,F*.36])a(x,l.metal,S(M(.12,U+W/2,.12),x+.14,I+Zt,(U+W/2)/2))},it=(x,I,U)=>{let F=Lt(x),W=F.half+1.2;for(let Q of[-1,1])a(x,l.metal,S(M(.35,7.4,.35),x,Q*W,3.7));a(x,l.metal,S(M(W*2,.45,.35),x,0,7.2)),k(x-.25,0,6.9,8.4,2.9,I,U,{posts:!1})},Y=(x,I,U)=>{a(x,l.metal,S(new Te(.42,.42,.05,10),x,I,.9)),a(x,l.metal,S(new Te(.04,.04,.75,5),x,I,.52));for(let[F,W]of[[.75,0],[-.75,0],[0,.7]])a(x,l.dark,S(M(.42,.06,.42),x+F,I+W,.62)),a(x,l.dark,S(M(.42,.5,.05),x+F+Math.sign(F)*.2,I+W,.88)),a(x,l.dark,S(M(.34,.46,.34),x+F,I+W,.38))},ht=(x,I,U=!1)=>{a(x,l.dark,S(new Te(.62,.5,.7,12),x,I,.5));for(let F=0;F<9;F++)a(x,l.green,S(new Tn(.1,1.15,4).translate(0,.55,0).rotateX(.75).rotateY(F*.7),x,I,.8));if(U)for(let F=0;F<8;F++)a(x,l.flower,S(new se(.13,6,5),x+Math.sin(F*2.4)*.36,I+Math.cos(F*2.4)*.36,.95+F%3*.1))},$=x=>{let I=Lt(x),U=I.half+5,F=["#a4323c","#f3ead6","#3f6d4b","#e2a94d","#2f5578"];for(let W=0;W<=22;W++){let Q=W/22*2-1,at=7.4-(1-Q*Q)*1.5;if(W<22){let nt=(W+1)/22*2-1,St=7.4-(1-nt*nt)*1.5,Bt=Math.hypot((nt-Q)*U,St-at);a(x,l.dark,S(M(Bt,.025,.025).rotateZ(Math.atan2(St-at,(nt-Q)*U)),x,(Q+nt)/2*U,(at+St)/2))}let ut=new xe;ut.setAttribute("position",new ie([-.3,0,0,.3,0,0,0,-.62,0],3)),ut.setAttribute("uv",new ie([0,0,1,0,0,1],2)),ut.computeVertexNormals(),a(x,l.tint,v(S(ut,x,Q*U,at),F[W%5]),!1)}},mt=[];{let U=-Math.PI/2,F=(nt,St,Bt,Zt,Pe,be,re,me=0,Le=me)=>a(66,re,S(M(nt,St,Bt,me,Le).translate(Zt,Pe,be),66,-33,0,-U)),W=(nt,St,Bt=2,Zt=1.5)=>{F(Bt,Zt,.12,nt,St,6.06,l.glass),F(.08,Zt,.16,nt,St,6.08,l.white)};F(46,1.3,26,0,.1,-2,l.concrete,4),F(46,.12,26,0,.8,-2,l.pavement,2),F(34,8.4,12,0,8.8,0,l.plaster),F(35,.4,13,0,13.1,0,l.white),F(35,.35,12.8,0,8.9,.1,l.white),F(34,4,7,0,2.8,-2.5,l.glass);for(let nt=0;nt<9;nt++)F(.5,4,.5,-16+nt*4,2.8,5.4,l.cream);for(let nt of[7,11.2])for(let St=0;St<13;St++)(Math.abs(St*2.5-15)>4||nt>8)&&W(St*2.5-15,nt);F(8.5,8,9,3,17,0,l.plaster),F(9,.4,9.5,3,21.1,0,l.white);for(let nt of[4.6,6.2])F(1.1,1.4,.1,nt,18.6,4.56,l.glass);let Q=ce(256,256,nt=>{nt.fillStyle="#fffdf6",nt.beginPath(),nt.arc(128,128,124,0,7),nt.fill(),nt.strokeStyle="#22303c",nt.lineWidth=10,nt.beginPath(),nt.arc(128,128,118,0,7),nt.stroke();for(let St=0;St<12;St++)nt.save(),nt.translate(128,128),nt.rotate(St*Math.PI/6),nt.fillStyle="#22303c",nt.fillRect(-4,-106,8,20),nt.restore();nt.lineWidth=11,nt.lineCap="round";for(let[St,Bt]of[[5.8,58],[0,86]])nt.beginPath(),nt.moveTo(128,128),nt.lineTo(128+Math.sin(St)*Bt,128-Math.cos(St)*Bt),nt.stroke()},{repeat:!1}),at=new ne(S(new Ys(1.5,32).translate(1,18.4,4.58),66,-33,0,-U),o({map:Q}));n(66).add(at),[["#c8313c","#2e7d4a"],["#c8313c","#e9b93a"],["#274b93","#e9c33a"]].forEach(([nt,St],Bt)=>{let Zt=1+Bt*2;F(.07,6,.07,Zt,24,3,l.metal),a(66,l.tint,v(S(M(1.5,1,.03).translate(Zt+.8,26.2,3),66,-33,0,-U),nt)),a(66,l.tint,v(S(M(1.52,.3,.05).translate(Zt+.8,26.2,3),66,-33,0,-U),St))});let ut=new ne(S(new ze(9,1).translate(-9,9.1,6.5),66,-33,0,-U),o({map:er(["AYUNTAMIENTO DE BASAURI"],{bg:"#f4efe2",ink:"#2c3e50",w:1024,h:114,font:"600 58px Georgia, serif",border:!1})}));n(66).add(ut);for(let nt=0;nt<9;nt++)F(3.6,1,1.4,-18+nt*4.5,1.3,9.8,l.green)}{let U=(F,W,Q,at,ut,nt,St)=>a(250,St,S(M(F,W,Q).translate(at,ut,nt),250,-24,0,Math.PI/2));U(40,13,20,0,6,0,l.red);for(let F of[.8,5.2,11.8])U(41,.7,21,0,F,0,l.cream);U(42,.5,22,0,13,0,l.cream);for(let F=0;F<7;F++){let W=-16.5+F*5.5;U(2.7,3.6,.3,W,8.4,10.1,l.cream),U(1.9,2.7,.3,W,8.3,10.2,l.glass),U(3.3,.4,.6,W,10.4,10.2,l.cream),F<6&&U(.8,11,.7,W+2.75,6.5,10.1,l.cream)}}{let U=(W,Q)=>a(330,Q,S(W,330,34,0,-Math.PI/2)),F=(W,Q,at,ut,nt,St,Bt,Zt=0)=>U(M(W,Q,at,Zt).translate(ut,nt,St),Bt);F(30,11,15,0,5,0,l.plaster),U(N(30,15,4).translate(0,10.6,0),l.tiles);for(let W=0;W<6;W++)F(1.5,4,.2,-12+W*4.8,5.8,7.6,l.glass);F(6.5,20,6.5,16,10,3,l.plaster),F(7.3,.6,7.3,16,20,3,l.cream),F(4.8,5,4.8,16,22.6,3,l.plaster),F(5.5,.5,5.5,16,25.2,3,l.cream),U(new se(2.3,14,10,0,7,0,1.6).translate(16,25.4,3),l.stone),F(.16,2.4,.16,16,28.6,3,l.dark),F(1,.16,.16,16,28.9,3,l.dark)}for(let x=92;x<400;x+=26){let I=Lt(x).half+1.3;V(x,I),V(x+13,-I)}let _t=tn("bares");for(let x=_t.start+6;x<_t.end-8;x+=3.4){let I=Lt(x),U=Math.floor((x-_t.start)/34)%2?1:-1;Math.abs(I.curve)>.02||(Y(x,U*(I.half+1.9),0),s()<.7&&Y(x+.4,U*(I.half+4),0))}for(let x=_t.start+10;x<_t.end-10;x+=17){let I=Lt(x);if(Math.abs(I.curve)>.02)continue;let U=Math.floor((x-_t.start)/34)%2?1:-1,F=M(4.2,.09,12).rotateZ(U*-.16);a(x,l.awning,S(F,x,U*(I.half+3),3));for(let W of[-5.5,5.5])a(x,l.metal,S(M(.07,3,.07),x+W,U*(I.half+1.1),1.5));ht(x,-U*(I.half+1)),ht(x+7,-U*(I.half+1),!0)}for(let x=_t.start+4;x<_t.end;x+=15)$(x);for(let x of["lehendakari"])for(let I=tn(x).start+8;I<tn(x).end;I+=24){let U=Lt(I).half+.9;V(I,U),V(I+12,-U)}let Ct=tn("ariz");for(let x of[-1,1]){y(mn-70,mn+70,I=>x*(I.half+2.5),l.blue,1,2),D(mn-70,mn+70,I=>x*(I.half+2.7),l.concrete,.1,.3);for(let I=mn-66;I<mn+70;I+=22)G(I,x*(Lt(I).half+2))}for(let x of[-34,0,34])for(let I of[-1,1])a(mn+x,l.concrete,S(M(3,9,3,4),mn+x,I*6,-4.9));{Lt(mn,0,d);let x=new ne(new ze(330,74).rotateX(-Math.PI/2),l.water);x.position.set(d.x,d.y-7.2,d.z),x.rotation.y=d.angle,n(mn).add(x)}let It=tn("a8");D(It.start-30,It.end,x=>x.half+.6,l.concrete,.95,.32),m(It.start+20,It.end-20,gn,(x,I)=>_((x+I)/2,u(x,I,5,U=>[[U.half+12.5,.02],[U.half+1,.02]],(U,F,W)=>[(U-W.half-1)/11.5*.9+.04,F/12]),h.autopista)),y(It.start,It.end,x=>x.half+13,l.metal),y(It.start,It.start+420,x=>-x.half-.5,l.metal),D(It.start+420,It.start+820,x=>-x.half-1,l.screen,4.2,.16),y(It.start+820,It.end,x=>-x.half-.5,l.metal);for(let x=It.start+20;x<It.end;x+=48)V(x,Lt(x).half+.6,l.metal,9);it(It.start+90,["A-8  \u2191","Donostia \xB7 San Sebasti\xE1n"]),it(It.start+900,["AP-8  \u2191","Amorebieta \xB7 Gernika"]),it(It.end-130,["Salida  \u2197","Amorebieta \xB7 Gernika"]);{let x=It.start+610,I=ce(1024,160,(W,Q,at)=>{W.clearRect(0,0,Q,at),W.font='italic 900 104px "Arial Black", Arial, sans-serif',W.textAlign="center",W.textBaseline="middle",W.lineJoin="round",W.lineWidth=20,W.strokeStyle="#17222d",W.strokeText("\xA1VIVAN LOS NOVIOS!",Q/2,at/2,Q-40),W.fillStyle="#f2b640",W.fillText("\xA1VIVAN LOS NOVIOS!",Q/2,at/2,Q-40)},{repeat:!1}),U=Lt(x),F=new ne(new ze(20,3.1),new le({map:I,transparent:!0,side:De}));Lt(x,-U.half-.8,d),F.position.set(d.x,d.y+2.2,d.z),F.rotation.y=d.angle+Math.PI/2,n(x).add(F)}let Jt=tn("subida"),q=tn("autzagane"),ot=tn("bi635"),wt=tn("bosque"),dt=tn("salida");for(let x of[-1,1])y(tn("enlace").start+70,It.start,I=>x*(I.half+.5),l.metal),y(dt.start+20,dt.end,I=>x*(I.half+.5),l.metal),y(Jt.start,Jt.end,I=>x*(I.half+.5),l.metal),y(ot.start,ot.end,I=>x*(I.half+.5),l.metal);y(q.start,q.end,x=>-x.half-2.2,l.metal),y(q.start,q.end,x=>x.half+2.2,l.wood,.8,3),y(Jt.start+40,Jt.end-60,x=>-x.half-2.4,l.redFence,1.3,2);let Ot={bg:"#f7f5ee",ink:"#22262a"};k(dt.start+330,-Lt(dt.start+330).half-3.2,2.9,3.6,1.7,["AMOREBIETA"],Ot),k(dt.end-190,Lt(dt.end-190).half+3.6,3.1,4.4,2.3,["\u2190 Gernika","\u2190 Muxika"],Ot),k(Jt.start+180,-Lt(Jt.start+180).half-4.4,3,4.2,2.1,["BI-635","Muxika \xB7 Gernika"],{bg:"#e07b2c"}),k(q.start+30,-Lt(q.start+30).half-3,2.6,3,1.5,["\u21B1 Autzagane"],Ot),k(ot.start+30,-Lt(ot.start+30).half-3,2.8,3.4,1.6,["MUXIKA"],Ot),k(wt.start+50,Lt(wt.start+50).half+2.6,2,2.6,1.3,["\u2191 Pagaigoikoa"],{bg:"#4d382b",ink:"#fff6e2"});for(let x of[wt.start+320,wt.end-190])k(x,-Lt(x).half-2,1.5,1.9,1.1,[x<wt.end-300?"\xA1Ya casi!":"Boda \u2192"],{bg:"#f4efe2",ink:"#2c3e50",font:"italic 600 84px Georgia, serif"});let qt=x=>{let I=new Qn({map:x,alphaTest:.36,side:De});return I.onBeforeCompile=U=>{U.fragmentShader=U.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},I},Nt=x=>{let I=Qe(x.map(([W,Q,at,ut,nt,St,Bt])=>new ze(W,Q).rotateX(Bt).rotateY(St).translate(at,ut,nt))),U=I.attributes.normal,F=I.attributes.position;for(let W=0;W<U.count;W++){let Q=new O(F.getX(W)*.5,1.2,F.getZ(W)*.5).normalize();U.setXYZ(W,Q.x,Q.y,Q.z)}return I},te=Nt([[4.6,4.6,.1,11.6,0,.3,-1.15],[4.4,4.4,0,13.3,.1,2.1,-1.1],[3.9,4.2,0,12.8,0,0,0],[3.9,4.2,0,12.8,0,Math.PI/2,0],[2.9,3.6,0,15.4,0,.8,0],[2.9,3.6,0,15.4,0,2.37,0]]),lt=Nt([[6.5,5.6,0,5.6,0,0,0],[6.5,5.6,0,5.6,0,Math.PI/3,0],[6.5,5.6,0,5.6,0,Math.PI*2/3,0],[6.6,6.6,0,5.4,0,.4,-Math.PI/2],[5,5,0,7.2,0,1,-Math.PI/2]]),pt=Nt([[2.6,1.9,0,.8,0,0,0],[2.6,1.9,0,.8,0,Math.PI/2,0],[2.6,2.4,0,1,0,.6,-1.3]]),P=new Te(.13,.27,14.5,6,1,!0).translate(0,7,0),Ft=new Te(.2,.36,4.6,6,1,!0).translate(0,2,0),ft=new Qn({map:eu()}),Tt=qt(jh()),gt=qt(tu()),Wt={pine:[[P,ft],[te,Tt]],oak:[[Ft,ft],[lt,gt]],bush:[[pt,gt]]},Et=new Map,E=Ee.casas.map(x=>[x[0],-x[1],Math.max(x[2],x[3])*.62+2]),b=(x,I,U,F=1)=>{Lt(I,U,d);let W=d.x,Q=d.z;if(Ma(W,Q,30).edge<(x==="bush"?1:2.2)||E.some(nt=>Math.abs(nt[0]-W)<nt[2]&&Math.abs(nt[1]-Q)<nt[2])||L.some(nt=>Math.hypot(nt.x-W,nt.z-Q)<nt.d*.8))return;let ut=Math.floor(I/gn)+x;(Et.get(ut)??Et.set(ut,{kind:x,s:I,list:[]}).get(ut)).list.push([W,d.y+tr(I,U)-.1,Q,F*(.8+s()*.5),s()*7])},X=(x,I)=>{let U=[-110,-60,-28,28,60,110],F=U.reduce((W,Q,at)=>Math.abs(Q-I)<Math.abs(U[W]-I)?at:W,0);return Ee.suelo[F][Ra(Math.round(x/10),0,Ee.suelo[F].length-1)]};for(let x=It.start-420;x<pe-10;x+=2.1/t){let I=xs(x),U=Lt(x),F=I.id==="a8"?15:0;for(let W of[-1,1]){let Q=W>0&&F?F+U.half:U.half+2.6,at=I.id==="bosque"||I.id==="autzagane",ut=W*(Q+Math.pow(s(),1.5)*(I.id==="bosque"?42:95)),nt=X(x,ut);I.id==="bosque"?((x<wt.end-70||s()<.3)&&b("pine",x,ut,1.15),s()<.3&&b("bush",x+s(),W*(Q+s()*9),.8)):nt==="1"?b(s()<(at?.7:.55)?"pine":"oak",x,ut,1):s()<.13&&b("oak",x,ut,.85),s()<.1&&b("bush",x,W*(Q+s()*14),1)}}for(let x=92;x<330;x+=13)b("oak",x,Lt(x).half+5.2,.62);for(let x=Ct.start-90;x<Ct.start+20;x+=9)b("oak",x,-Lt(x).half-6.5,.75);for(let x=Ct.start+190;x<It.start;x+=5)b("oak",x,(s()<.5?-1:1)*(12+s()*30),.9);for(let[x,I,U]of[[pe+30,26,1.9],[pe+14,-24,1.4],[pe+48,-34,1.6],[pe+80,30,1.5]])b("oak",x,I,U);let tt=new Se;for(let{kind:x,s:I,list:U}of Et.values())for(let[F,W]of Wt[x]){let Q=new An(F,W,U.length);U.forEach(([at,ut,nt,St,Bt],Zt)=>{tt.position.set(at,ut,nt),tt.scale.set(St,St*(1+Bt%1*.25),St),tt.rotation.y=Bt,tt.updateMatrix(),Q.setMatrixAt(Zt,tt.matrix)}),Q.castShadow=!0,Q.receiveShadow=W===ft,Q.computeBoundingSphere(),n(I).add(Q)}let ct=[];for(let x=6;x<80;x+=1.7)ct.push([x,Lt(x).half+1.2+s()*2.6],[x,-Lt(x).half-1-s()*1.6]);for(let x=_t.start+4;x<_t.end-4;x+=1.25){let I=s()<.5?-1:1;ct.push([x,I*(Lt(x).half+.9+s()*4)])}for(let x=110;x<400;x+=6)ct.push([x,(s()<.6?1:-1)*(Lt(x).half+1.2+s()*3)]);for(let x=tn("lehendakari").start;x<tn("lehendakari").end;x+=7)ct.push([x,(s()<.5?1:-1)*(Lt(x).half+1.6+s()*2)]);for(let x=pe-34;x<pe+22;x+=1.5)for(let I of[-1,1])ct.push([x,I*(Lt(x).half+.9+s()*2)]);let rt=ru(ct.map(([x,I])=>(Lt(x,I,d),{s:x,x:d.x,y:d.y+.16,z:d.z,face:d.angle-Math.sign(I)*Math.PI/2,party:x<_t.end,wedding:x>pe-60})),s,gn,n);for(let{c:x,material:I,shadow:U,list:F}of r.values()){let W=new ne(Qe(F),I);W.castShadow=U,W.receiveShadow=!0,x.add(W),F.forEach(Q=>Q.dispose())}r.clear();for(let x of e)x.traverse(I=>{I.matrixAutoUpdate=!1,I.updateMatrix()});let Rt={top:new Gt,low:new Gt,sun:new O,glow:new Gt,haze:new Gt,hill:new Gt},bt=new ne(new se(1400,32,20),new cn({side:Ze,depthWrite:!1,fog:!1,uniforms:{top:{value:Rt.top},low:{value:Rt.low},sun:{value:Rt.sun},glow:{value:Rt.glow},map:{value:nu()}},vertexShader:"varying vec3 d;varying vec2 u;void main(){d=normalize(position);u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,low,sun,glow;uniform sampler2D map;varying vec3 d;varying vec2 u;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.62,h),.72));float s=max(dot(n,sun),0.);c+=glow*(pow(s,9.)*.34+pow(s,90.)*.5+pow(s,1600.)*7.);float k=texture2D(map,vec2(u.x*2.,u.y*1.5-.42)).a*smoothstep(.02,.2,h);c=mix(c,mix(vec3(1.25),low*1.3+glow*.25,.35)+glow*pow(s,5.)*.5,min(k*1.1,.85));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));bt.renderOrder=-3,bt.frustumCulled=!1;let H=Ee.montes[0].length,j=2,et=new xe,Mt=new Float32Array((H+1)*2*3*j),Dt=new Float32Array((H+1)*2*j),Ut=[];for(let x=0;x<j;x++)for(let I=0;I<H;I++){let U=(x*(H+1)+I)*2;Ut.push(U,U+1,U+2,U+1,U+3,U+2)}for(let x=0;x<Dt.length;x++)Dt[x]=x%2+(x>=(H+1)*2?2:0);et.setAttribute("position",new Ce(Mt,3)),et.setAttribute("tone",new Ce(Dt,1)),et.setIndex(Ut);let xt=new ne(et,new cn({side:De,fog:!1,uniforms:{haze:{value:Rt.haze},hill:{value:Rt.hill}},vertexShader:"attribute float tone;varying float t;varying vec3 w;void main(){t=tone;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 haze,hill;varying float t;varying vec3 w;float n(vec2 p){return fract(sin(dot(floor(p),vec2(12.9,78.2)))*43758.5);}void main(){float l=t>1.5?1.:0.,u=t-l*2.;float a=atan(w.z,w.x);vec3 c=mix(haze,mix(hill,haze,l>.5?.1:.5),smoothstep(-.1,.75,u));c*=.94+.1*n(vec2(a*220.,w.y*.12));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));xt.renderOrder=-2,xt.frustumCulled=!1,xt.material.depthWrite=!1;let $t=new ne(new Ys(1100,40).rotateX(-Math.PI/2),new Qn({color:"#6c8a4a"}));i.add(bt,xt,$t);let Yt=[[0,{top:"#1f6cc4",low:"#bfe0f0",glow:"#ffe9c0",haze:"#c3d8e0",hill:"#3f7350",light:"#fff0d6",power:4,ambient:2.3,sun:[.5,.68,.5]}],[It.start,{top:"#2170c0",low:"#cfe4ea",glow:"#ffe2ae",haze:"#c9d9da",hill:"#3c6c46",light:"#ffecca",power:4,ambient:2.2,sun:[-.15,.75,.6]}],[q.start,{top:"#4b7db0",low:"#f0dcbc",glow:"#ffd08a",haze:"#dcd2bb",hill:"#4a6f49",light:"#ffdfae",power:4,ambient:2.1,sun:[-.6,.5,.45]}],[wt.start,{top:"#567fa9",low:"#f4d8b2",glow:"#ffbb6c",haze:"#e6c9a4",hill:"#566e4c",light:"#ffd9a6",power:4.1,ambient:2.3,sun:[-.4,.5,.7]}],[pe,{top:"#5f86ad",low:"#f6dcba",glow:"#ffbf7c",haze:"#e6d3b6",hill:"#566b50",light:"#ffe2ba",power:4.1,ambient:2.9,sun:[.56,.5,.52]}]],Xt=new Gt,C=new Gt,st=(x,I,U,F)=>x.copy(Xt.set(I)).lerp(C.set(U),F),Z={light:new Gt,power:3,ambient:1,mood:Rt};return{chunks:e,crowd:rt,state:Z,update(x,I,U){for(let re of e)re.visible=Math.hypot(re.userData.x-I.position.x,re.userData.z-I.position.z)<U;let F=Yt.length-2;for(;F&&Yt[F][0]>x;)F--;let[W,Q]=Yt[F],[at,ut]=Yt[F+1],nt=Ra((x-W)/(at-W),0,1);for(let re of["top","low","glow","haze","hill"])st(Rt[re],Q[re],ut[re],nt);st(Z.light,Q.light,ut.light,nt),Z.power=ir(Q.power,ut.power,nt),Z.ambient=ir(Q.ambient,ut.ambient,nt),Rt.sun.set(...Q.sun.map((re,me)=>ir(re,ut.sun[me],nt))).normalize(),bt.position.copy(I.position),xt.position.copy(I.position),$t.position.set(I.position.x,Lt(x).y-42,I.position.z);let St=Ra(x/400,0,Ee.montes.length-1.001),Bt=Math.floor(St),Zt=Ee.montes[Bt],Pe=Ee.montes[Bt+1],be=1150;for(let re=0;re<j;re++)for(let me=0;me<=H;me++){let Le=me/H*Math.PI*2,Fe=ir(Zt[me%H],Pe[me%H],St-Bt),Ge=ir(Zt[(me*7+31)%H],Pe[(me*7+31)%H],St-Bt),Cn=Math.tan((re?Fe*.62+Math.sin(me*1.7)*.35+Ge*.06:Fe*1.25+.6)*Math.PI/180)*be,we=(re*(H+1)+me)*6,_n=Math.cos(Le)*be,Ui=-Math.sin(Le)*be;Mt[we]=_n,Mt[we+1]=-120,Mt[we+2]=Ui,Mt[we+3]=_n,Mt[we+4]=Cn,Mt[we+5]=Ui}et.attributes.position.needsUpdate=!0}}}function ys(i,t=28,e=5){let n=[];for(let l=0;l<i.length-1;l++)for(let h=0;h<e;h++){let c=h/e,f=i[Math.max(0,l-1)],d=i[l],u=i[l+1],m=i[Math.min(i.length-1,l+2)];n.push(d.map((_,g)=>{let p=(u[g]-f[g])/2,S=(m[g]-d[g])/2,M=c*c,v=M*c;return(2*v-3*M+1)*d[g]+(v-2*M+c)*p*.8+(3*M-2*v)*u[g]+(v-M)*S*.8}))}n.push(i.at(-1));let s=[],r=[],a=n.length;for(let[l,h,c,f,d]of n)for(let u=0;u<t;u++){let m=u/t*Math.PI*2,_=Math.cos(m),g=Math.sin(m),p=2/d;s.push(Math.sign(_)*Math.abs(_)**p*h,(c+f)/2+Math.sign(g)*Math.abs(g)**p*(f-c)/2,l)}for(let l=0;l<a-1;l++)for(let h=0;h<t;h++){let c=l*t+h,f=l*t+(h+1)%t,d=c+t,u=f+t;r.push(c,f,d,f,u,d)}for(let[l,h]of[[0,1],[a-1,0]]){let[c,,f,d]=n[l],u=s.length/3;s.push(0,(f+d)/2,c);for(let m=0;m<t;m++){let _=l*t+m,g=l*t+(m+1)%t;h?r.push(u,g,_):r.push(u,_,g)}}let o=new xe;return o.setAttribute("position",new ie(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var l2=i=>(i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv"),i),We=i=>Qe(i.map(l2)),Ie=(i,t,e,n,s,r)=>new Be(i,t,e).translate(n,s,r),uu={clasico:{name:"El cl\xE1sico",wheels:[1.02,-.98,.66,.29],body:[[-1.68,.48,.42,.74,2.6],[-1.55,.66,.3,.88,2.8],[-1.1,.74,.25,.98,3],[-.3,.76,.24,.95,3.4],[.6,.76,.24,.92,3.4],[1.15,.72,.25,.84,3],[1.52,.62,.3,.74,2.7],[1.66,.44,.42,.64,2.5]],cabin:[[-1.32,.42,.8,.94,3],[-.85,.6,.82,1.33,3.2],[-.3,.64,.82,1.43,3.4],[.25,.62,.82,1.4,3.4],[.72,.6,.82,1.05,3.2],[.92,.5,.8,.9,3]],roof:[[-.92,.46,1.3,1.35,3],[-.6,.575,1.34,1.42,3.4],[-.1,.6,1.38,1.465,3.6],[.25,.58,1.36,1.43,3.4],[.38,.5,1.33,1.38,3]]},furgoneta:{name:"La furgoneta",wheels:[1.28,-1.22,.78,.33],body:[[-2,.62,.4,1.05,3.4],[-1.92,.8,.3,1.1,4],[-1,.87,.27,1.12,5],[.6,.87,.27,1.12,5],[1.55,.85,.27,1.1,4.4],[1.88,.76,.32,1.04,3.6],[2,.55,.42,.95,3]],cabin:[[-1.94,.68,1.05,1.78,4.5],[-1.6,.79,1.05,1.86,5],[.8,.79,1.05,1.86,5],[1.35,.76,1.05,1.8,4.6],[1.8,.66,1.02,1.25,4]],roof:[[-1.97,.6,1.72,1.8,4],[-1.6,.8,1.74,1.96,4.6],[0,.82,1.76,2.02,5],[1,.8,1.74,1.96,4.6],[1.42,.62,1.72,1.8,4]]},deportivo:{name:"El descapotable",wheels:[1.28,-1.22,.78,.32],body:[[-2,.58,.44,.8,2.8],[-1.85,.78,.3,.9,3],[-1.2,.85,.24,.93,3],[-.3,.82,.23,.86,3.4],[.5,.82,.23,.85,3.4],[1.3,.82,.24,.78,3],[1.85,.7,.28,.66,2.7],[2.05,.48,.36,.56,2.5]],cabin:null,roof:null}},c2=new le({color:"#17191b",roughness:.92}),sr=new le({color:"#e6e9ea",metalness:.95,roughness:.16}),fu=new Ci({color:"#20323d",roughness:.06,metalness:.2,clearcoat:1}),du=new le({color:"#fffbe9",emissive:"#fff0c0",emissiveIntensity:1.1}),pu=new le({color:"#c11f22",emissive:"#ff2a18",emissiveIntensity:.9}),lu=new le({color:"#7b4a30",roughness:.8}),cu=new le({color:"#101214",roughness:1}),h2=new le({color:"#dca888"}),u2=new le({color:"#2b1b14"}),f2=new le({color:"#2c3e50"}),hu=new le({color:"#f3ead6",roughness:.7}),d2=i=>({rubber:We([new hn(i*.78,i*.25,10,26).rotateY(Math.PI/2),new Te(i*.8,i*.8,i*.42,20).rotateZ(Math.PI/2)]),metal:We([new se(i*.5,16,8,0,7,0,1.2).rotateZ(-Math.PI/2).scale(.55,1,1).translate(i*.08,0,0),new hn(i*.6,i*.035,6,24).rotateY(Math.PI/2).translate(i*.22,0,0)])});function sc(i,t,{driver:e=!0,plate:n=!0}={}){let s=uu[i],r=new de,a=new de,o=new Ci({color:t,metalness:.15,roughness:.36,clearcoat:1,clearcoatRoughness:.08}),l=(N,R,L=a)=>{let A=new ne(N,R);return A.castShadow=!0,L.add(A),A};r.add(a);let h=s.body.at(-1),c=s.body[0],[f,d,u,m]=s.wheels,_=Math.max(...s.body.map(N=>N[1]));if(l(ys(s.body),o),s.cabin){l(ys(s.cabin),fu);let N=[ys(s.roof)];l(We(N),i==="furgoneta"?hu:o);let R=[],L=s.cabin;for(let A of[-1,1])for(let w of i==="furgoneta"?[-1.5,-.6,.3,1.15]:[-.68,.02]){let y=L.reduce((D,V)=>Math.abs(V[0]-w)<Math.abs(D[0]-w)?V:D);R.push(Ie(.05,y[3]-y[2],.085,A*(y[1]+.002),(y[2]+y[3])/2,w))}l(We(R),o)}else{l(Ie(1.2,.1,1.3,0,.87,-.35),cu),l(We([-.36,.36].flatMap(R=>[Ie(.5,.5,.16,R,1.02,-.92).rotateX(0),Ie(.5,.12,.5,R,.9,-.65)])),lu);let N=l(new ze(1.3,.42).rotateX(-.5).translate(0,1.06,.42),new Ci({color:"#bcd3da",transparent:!0,opacity:.3,roughness:.05,side:2}));N.castShadow=!1,l(We([Ie(1.36,.035,.035,0,1.25,.32),Ie(.035,.46,.035,-.66,1.06,.42).rotateX(0),Ie(.035,.46,.035,.66,1.06,.42)]),sr),e&&(l(We([new se(.13,14,12).scale(.95,1.15,1).translate(.36,1.4,-.62)]),h2),l(new se(.145,14,10,0,7,0,1.7).rotateX(-.4).translate(.36,1.43,-.64),u2),l(new se(.24,14,10).scale(1,1,.7).translate(.36,1.05,-.64),f2))}l(We([-1,1].flatMap(N=>[f,d].map(R=>new Te(m*1.2,m*1.2,.09,22).rotateZ(Math.PI/2).translate(N*(_-.055),m+.04,R)))),cu),l(We([...[[h[0]+.03,1],[c[0]-.03,-1]].flatMap(([N])=>[Ie(_*1.55,.075,.07,0,.37,N),...[-1,1].map(R=>Ie(.08,.07,.26,R*_*.79,.37,N-Math.sign(N)*.12))]),...[-1,1].flatMap(N=>[Ie(.02,.03,.2,N*(_+.004),.76,-.1),Ie(.02,.025,f-d-m*2.3,N*(_-.004),.48,(f+d)/2)]),Ie(.5,.03,.03,0,.6,h[0]-.01)]),sr);let g=i==="furgoneta"?.82:.62,p=_*.68,S=h[0]-.14;if(l(We([-1,1].map(N=>new se(.115,16,10).scale(1,1,.6).translate(N*p,g,S))),du),l(We([-1,1].map(N=>new hn(.12,.018,6,20).translate(N*p,g,S+.02))),sr),l(We([-1,1].map(N=>Ie(.12,.17,.05,N*_*.72,.66,c[0]+.06))),pu),n){let N=ce(256,64,R=>{R.fillStyle="#f7f6f0",R.fillRect(0,0,256,64),R.fillStyle="#1b4d9b",R.fillRect(0,0,26,64),R.fillStyle="#1d2226",R.font="700 46px Arial, sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText("1906 A\u2665B",142,35,210)},{repeat:!1});l(new ze(.52,.13).rotateY(Math.PI).translate(0,.5,c[0]-.07),new le({map:N}))}i==="clasico"&&(l(We([Ie(.9,.03,.8,0,1.53,-.15),Ie(.03,.08,.03,.4,1.49,.2),Ie(.03,.08,.03,-.4,1.49,.2),Ie(.03,.08,.03,.4,1.49,-.5),Ie(.03,.08,.03,-.4,1.49,-.5)]),sr),l(Ie(.55,.2,.4,-.08,1.65,-.2),lu),l(We([Ie(.56,.21,.04,-.08,1.65,-.08),Ie(.56,.21,.04,-.08,1.65,-.32)]),hu));let M=d2(m),v=[];for(let[N,R]of[[1,f],[-1,f],[1,d],[-1,d]]){let L=new de,A=new de;L.position.set(N*u,m,R),N<0&&(A.scale.x=-1),l(M.rubber,c2,A),l(M.metal,sr,A),L.add(A),r.add(L),v.push({pivot:L,spin:A,front:R===f})}return{car:r,shell:a,wheels:v,radius:m,paint:o,rear:c[0],width:_}}function mu(i,t){let e=uu.clasico,n=[ys([[-2,.7,.4,.9,3.4],[-1.8,.84,.28,.98,4],[0,.88,.26,.95,5],[1.5,.84,.28,.86,4],[2.05,.66,.36,.7,3]],16,3),ys([[-1.55,.62,1.38,1.42,4],[-.9,.68,1.4,1.46,4],[.2,.66,1.39,1.44,4],[.45,.6,1.34,1.38,4]],12,2)],s=[ys([[-1.85,.6,.85,1,3],[-1.3,.7,.9,1.4,4],[.2,.7,.9,1.42,4],[1.05,.66,.84,.92,3]],14,3),...[-1,1].flatMap(u=>[1.25,-1.25].map(m=>new Te(.32,.32,.22,14).rotateZ(Math.PI/2).translate(u*.78,.32,m)))],r=[-1,1].map(u=>Ie(.24,.14,.05,u*.6,.74,-2)),a=[-1,1].map(u=>Ie(.26,.13,.06,u*.6,.68,1.97)),o=new Ci({metalness:.2,roughness:.4,clearcoat:.8}),l=new de,h=[[We(n),o],[We(s),fu],[We(r),pu],[We(a),du]].map(([u,m])=>{let _=new An(u,m,i);return _.castShadow=!0,_.frustumCulled=!1,l.add(_),_}),c=["#e8e9e6","#25282c","#8d9499","#a8282c","#2d4f78","#ece9df","#5d6a62"],f=new Gt;for(let u=0;u<i;u++)h[0].setColorAt(u,f.set(c[Math.floor(t()*c.length)]));let d=new Se;return{group:l,set(u,m,_,g,p,S=0,M=!0){d.position.set(m,_,g),d.rotation.set(-S,p,0,"YXZ"),d.scale.setScalar(M?1:0),d.updateMatrix();for(let v of h)v.setMatrixAt(u,d.matrix)},flush(){for(let u of h)u.instanceMatrix.needsUpdate=!0}}}function gu(){let i=A=>new le({roughness:.9,...A}),t=i({map:Ta()}),e=i({color:"#f3eee2"}),n=i({map:Ea()}),s=i({map:Aa()}),r=i({color:"#31485a",roughness:.2,metalness:.3,emissive:"#ffb45c",emissiveIntensity:.3}),a=i({color:"#2f5f8e"}),o=i({color:"#2a211c",emissive:"#7a4520",emissiveIntensity:.35}),l=[i({color:"#b8407e"}),i({color:"#e0792e"}),i({color:"#f3ead6"})],h=i({color:"#476a3c"}),c=new wn({color:"#ffe0a0"}),f=new de,d=new Map,u=(A,w)=>{A.index&&(A=A.toNonIndexed()),(d.get(w)??d.set(w,[]).get(w)).push(A)},m=(A,w,y,D,V,G,k,it=2.6,Y=0)=>{let ht=new Be(A,w,y).toNonIndexed(),$=ht.attributes;for(let mt=0;mt<$.position.count;mt++){let _t=Math.abs($.normal.getX(mt))>.5,Ct=Math.abs($.normal.getY(mt))>.5;$.uv.setXY(mt,(_t?$.position.getZ(mt):$.position.getX(mt))/it,(Ct?$.position.getZ(mt):$.position.getY(mt))/it)}Y&&ht.rotateZ(Y),u(ht.translate(D,V,G),k)},_=22,g=17,p=4.2,S=7.4,M=11.6,v=(A,w,y,D,V=3)=>{let G=new Ei;A.forEach(([Y,ht],$)=>$?G.lineTo(Y,ht):G.moveTo(Y,ht));let k=new us(G,{depth:w,bevelEnabled:!1}),it=k.attributes.uv;for(let Y=0;Y<it.count;Y++)it.setXY(Y,it.getX(Y)/V,it.getY(Y)/V);k.translate(0,0,y),u(k,D)};for(let A of[-1,1])m(7.2,p,g,A*7.4,p/2,-g/2,t);m(8,p,g-5,0,p/2,-g/2-2.5,t),m(6.4,3,.2,0,1.6,-4.85,o),m(.6,p,.6,0,p/2,-.5,t),m(8.4,.5,.6,0,p-.1,-.3,n),v([[-_/2,p],[_/2,p],[_/2,S],[0,M],[-_/2,S]],g,-g,e),m(_+.2,.36,.22,0,p+.2,.06,n),m(_+.1,.28,.2,0,S,.06,n);for(let A of[-10.8,-7.4,-4.2,4.2,7.4,10.8])m(.34,S-p,.2,A,(S+p)/2,.06,n);for(let A of[-4.2,4.2,0])m(.3,A?2.4:1,.2,A,S+(A?1.2:3.2),.06,n);for(let A of[-1,1])m(.26,4,.2,A*9.2,5.8,.05,n,2.6,A*.85),m(.26,3.6,.2,A*5.8,5.8,.05,n,2.6,-A*.85),m(.24,3,.2,A*2.4,8.7,.05,n,2.6,A*.9);let N=(M-S)/(_/2);v([[-_/2-2.3,S-2.3*N],[0,M],[_/2+2.3,S-2.3*N],[_/2+2.3,S-2.3*N+.34],[0,M+.36],[-_/2-2.3,S-2.3*N+.34]],g+3,-g-.9,n),v([[-_/2-2.5,S-2.5*N+.32],[0,M+.36],[_/2+2.5,S-2.5*N+.32],[_/2+2.5,S-2.5*N+.52],[0,M+.58],[-_/2-2.5,S-2.5*N+.52]],g+3.2,-g-1,s,4);for(let A of[-1,1]){m(.24,3,.24,A*(_/2+.9),S-1.9,1,n,2.6,-A*.72);for(let w of[.6])m(.3,.3,1.8,A*_/4,S+1.9,w,n)}m(8.6,.24,1.7,0,p+.5,.9,n),m(8.6,.14,.12,0,p+1.75,1.66,n),m(8.6,.12,.12,0,p+.75,1.66,n);for(let A=0;A<=30;A++)m(.075,1,.075,-4.2+A*.28,p+1.24,1.66,n);for(let A of[-1,1])m(.18,1.35,.18,A*4.25,p+1.2,1.64,n),m(.1,.12,1.6,A*4.25,p+1.75,.9,n);for(let A of[-2.3,0,2.3])m(1.25,2.2,.12,A,p+1.75,.05,n),m(1,2,.14,A,p+1.75,.08,r),m(.09,2,.17,A,p+1.75,.09,a);for(let[A,w,y,D]of[[-7.4,5.9,1.1,1.1],[7.4,5.9,1.1,1.1],[-.9,9.6,.8,.7],[.9,9.6,.8,.7],[-7.6,2.5,1,1.1],[7.6,2.5,1,1.1]])m(y+.3,D+.3,.12,A,w,.06,n),m(y,D,.14,A,w,.09,r);m(5,3,9,-13.4,1.5,-6,t),v([[-16.6,2.8],[-10.9,4.9],[-10.9,5.1],[-16.6,3]],10,-11,s,4),m(4,2.8,8,13,1.4,-7,e),v([[10.9,4.7],[15.8,2.6],[15.8,2.8],[10.9,4.9]],9,-11.5,s,4);for(let A of[-7.4,7.4]){m(3.2,.14,.5,A,.55,.7,n);for(let w of[-1.2,1.2])m(.16,.5,.4,A+w,.27,.7,n)}for(let A=0;A<9;A++){let w=-4+A;for(let y=0;y<3;y++)u(new se(.15,7,5).translate(w+Math.sin(y*2+A)*.2,p+.95+y%2*.16,1.85),l[(A+y)%3]);u(new se(.2,7,5).translate(w,p+.82,1.8),h)}let R=[];for(let[A,w]of[[[-11,7,2.4],[-7.5,4.2,15]],[[11,7,2.4],[7.5,4.2,15]],[[-11,7,2.4],[0,8.4,2.2]],[[11,7,2.4],[0,8.4,2.2]]])for(let y=0;y<=16;y++){let D=y/16;R.push(new se(.085,7,5).translate(A[0]+(w[0]-A[0])*D,A[1]+(w[1]-A[1])*D-Math.sin(D*Math.PI)*.9,A[2]+(w[2]-A[2])*D))}for(let A of R)u(A,c);for(let A of[-7.5,7.5])m(.12,4.3,.12,A,2.1,15,n);for(let[A,w]of d){let y=new ne(Qe(w),A);y.castShadow=A!==c,y.receiveShadow=!0,f.add(y)}let L=new ne(new Be(5.4,1,.12),i({map:er(["PAGAIGOIKOA"],{bg:"#8d7454",ink:"#fffdf6",w:1024,h:190,font:'800 128px "Trebuchet MS", sans-serif',border:!1})}));return L.position.set(0,p-.75,.12),f.add(L),f}var p2={kareaga:31,arizgoiti:33,bares:29,lehendakari:37,ariz:39,enlace:41,a8:60,salida:43,subida:49,autzagane:37,bi635:50,bosque:34,finca:28},m2=new Set(["kareaga","arizgoiti","bares","lehendakari","ariz","enlace","a8","salida","subida","bi635"]),Fn=(i,t,e)=>Math.min(e,Math.max(t,i)),rr={};function g2(i,t){let e=99;for(let n=0;n<66;n+=6){let s=Math.abs(Lt(i+n,0,rr).curve);s>.004&&(e=Math.min(e,Math.sqrt(t/s+46*Math.max(0,n-4))))}return e}var pi=24,_u=5,Ms=11,Rn=pn.find(i=>i.id==="a8"),_2=[.62,.08,-.48];function xu(i){let t=ve(Math.floor(Math.random()*1e9)),e={s:pi,l:0,v:0,psi:0,steer:0,turbo:.3,boosting:!1,bump:0,off:!1,slide:0},n=Array.from({length:_u},(c,f)=>({s:pi+7+Math.floor(f/2)*7+f%2*3,l:f%2?2.6:-2.6,v:0,psi:0,steer:0,slide:0,skill:[.965,.98,.99,1,1.01][f],goal:f%2?.45:-.45,next:0,done:0,bump:0})),s=Array.from({length:Ms},(c,f)=>({s:Rn.start+130+f*(Rn.end-Rn.start-260)/Ms,lane:_2[Math.floor(t()*3)],l:0,v:27+t()*7,near:!1})),r=[];for(let c=130,f=0;c<pe-60;c+=74+t()*46,f++){let d=Lt(c),u=(t()*2-1)*.62;for(let m=0;m<3;m++)r.push({s:c+m*7,l:Fn(u*d.half,-d.half+1.2,d.half-1.2),y:.9,taken:0})}let a={me:e,rivals:n,traffic:s,rings:r,time:0,state:"salida",count:0,zone:null,place:_u+1,collected:0,hits:0},o=()=>{a.place=1+n.filter(c=>(c.done?1e6-c.done:c.s)>e.s).length};function l(c,f,d,u,m){let _=Lt(c.s,0,rr),g=xs(c.s).id,p=_.half-1,S=_.curve,M=p2[g]*m*(u?1.28:1),v=Math.min(M,g2(c.s,u?37:31)*(m>1?1:m))*(c.off?.62:1);c.v+=Fn(v-c.v,-30*f,(u?26:15-Math.min(9,c.v*.16))*f),c.steer+=Fn(d-c.steer,-7*f,7*f);let N=Fn(10.5/Math.max(c.v,8),.14,.5);c.psi+=(c.steer*N-c.psi)*Math.min(1,9*f),c.slide+=(Fn(-S*c.v*c.v*.0125,-.34,.34)-c.slide)*Math.min(1,4*f),c.l+=(Math.sin(c.psi)*c.v-Lt(c.s,0,rr).curve*c.v*c.v*.125)*f,c.s+=c.v*Math.cos(c.psi)/Math.max(.45,1-S*c.l)*f;let R=m2.has(g)||g==="finca"?p:_.half+1.6;if(c.off=Math.abs(c.l)>_.half-.4&&R>p,c.bump=Math.max(0,c.bump-f),Math.abs(c.l)>R){let L=Math.sign(c.l);c.l=L*R,c.psi=-L*.05;let A=c.v>12&&!c.bump;return A?(c.v*=.8,c.bump=.45):c.v*=1-.35*f,A?"golpe":"roce"}}function h(c,f,d){let u=f.s-c.s,m=f.l-c.l;if(Math.abs(u)>3.9||Math.abs(m)>1.75)return!1;if(Math.abs(u)>2.6){let _=u>0?f:c,g=u>0?c:f;if(g.v>_.v){let p=g.v;g.v=_.v*.93,_.v=Math.min(_.v+(p-_.v)*.6,62)}g.s=_.s-3.95}else{let _=(1.78-Math.abs(m))*.5*(Math.sign(m)||1);c.l-=_,f.l+=_}return!0}return a.step=(c,f)=>{if(a.state==="salida"){let u=Math.ceil(3.2-a.count);a.count+=c;let m=Math.ceil(3.2-a.count);m!==u&&m>0&&m<=3&&i({type:"cuenta",n:m}),a.count>=3.2&&(a.state="carrera",i({type:"cuenta",n:0}));return}a.state==="carrera"&&(a.time+=c);let d=a.state==="llegada";if(d){let u=pe+13-e.s;e.v=Math.max(0,Math.min(e.v,Math.sqrt(Math.max(0,u)*2*24))),e.s+=e.v*c,e.l+=(-3.4-e.l)*Math.min(1,1.6*c),e.psi*=.9,e.slide*=.9,e.steer*=.9,e.boosting=!1}else{e.boosting=f.turbo&&e.turbo>(e.boosting?0:.08),e.turbo=Fn(e.turbo+(e.boosting?-.34:.022)*c,0,1),l(e,c,Fn(f.steer,-1,1),e.boosting,1.02)==="golpe"&&(a.hits++,i({type:"golpe"}));let m=xs(e.s);m!==a.zone&&(a.zone=m,i({type:"zona",id:m.id}))}n.forEach((u,m)=>{u.next-=c,u.next<=0&&(u.next=1.2+t()*2.4,u.goal=(t()*2-1)*.62);let _=u.s-e.s,g=Lt(u.s+14,0,rr),p=Fn(g.curve*16,-.5,.5),S=Fn(u.goal+p,-.78,.78)*g.half;for(let v of[...s,...n,e]){if(v===u)continue;let N=v.s-u.s;N>0&&N<26&&Math.abs(v.l-u.l)<2.4&&v.v<u.v+2&&(S=v.l+(v.l>0?-3.2:3.2))}u.steer??=0;let M=_>0?1-Math.min(.13,_/900):1+Math.min(.12,-_/700);if(u.done){let v=pe+20+m*1.5-u.s;u.v=Math.max(0,Math.min(u.v,Math.sqrt(Math.max(0,v)*2*22))),u.s+=u.v*c,u.l+=((m%2?1:-1)*(5.4+m%3)-u.l)*Math.min(1,1.5*c),u.psi*=.9,u.slide*=.9;return}u.off=!1,l(u,c,Fn((S-u.l)*.5+g.curve*u.v*.42,-1,1),!1,u.skill*M),u.s>=pe&&(u.done=a.time||1,d||i({type:"rival"}))});for(let u of s)u.s+=u.v*c,u.s>Rn.end-30&&(u.s=Rn.start+60),u.l=u.lane*Lt(u.s,0,rr).half;if(!d){for(let u of[...n.filter(m=>!m.done),...s])h(e,u,c)&&!e.bump&&(e.bump=.7,e.v*=.97,a.hits++,i({type:"golpe",car:!0}));for(let u of s){let m=Math.abs(u.s-e.s)<3&&Math.abs(u.l-e.l)<3;m&&!u.near&&!e.bump&&e.v>u.v+8&&(e.turbo=Math.min(1,e.turbo+.08),i({type:"roce"})),u.near=m}for(let u of r)!u.taken&&Math.abs(u.s-e.s)<1.8&&Math.abs(u.l-e.l)<1.5&&(u.taken=a.time||.01,a.collected++,e.turbo=Math.min(1,e.turbo+.055),i({type:"alianza",n:a.collected}));o(),e.s>=pe&&(a.state="llegada",a.arrival={time:a.time,place:a.place},i({type:"meta",...a.arrival,collected:a.collected,hits:a.hits}))}for(let u=0;u<n.length;u++)for(let m=u+1;m<n.length;m++)!n[u].done&&!n[m].done&&h(n[u],n[m],c)},a}function vu(){let i,t,e,n,s,r,a,o,l,h=!1,c=(d,u,m,_="sine",g=.2,p=d)=>{let S=i.createOscillator(),M=i.createGain();S.type=_,S.frequency.setValueAtTime(d,u),S.frequency.exponentialRampToValueAtTime(p,u+m),M.gain.setValueAtTime(g,u),M.gain.exponentialRampToValueAtTime(.001,u+m),S.connect(M).connect(t),S.start(u),S.stop(u+m)},f=(d,u,m,_="lowpass")=>{let g=i.createBufferSource(),p=i.createGain(),S=i.createBiquadFilter(),M=i.currentTime;g.buffer=l,S.type=_,S.frequency.value=m,p.gain.setValueAtTime(u,M),p.gain.exponentialRampToValueAtTime(.001,M+d),g.connect(S).connect(p).connect(t),g.start(M,Math.random()),g.stop(M+d)};return{unlock(){if(!i){let d=window.AudioContext||window.webkitAudioContext;if(!d)return;i=new d,t=i.createGain(),t.gain.value=h?0:.5,t.connect(i.destination),l=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let u=l.getChannelData(0);for(let g=0;g<u.length;g++)u[g]=Math.random()*2-1;s=i.createBiquadFilter(),s.type="lowpass",s.frequency.value=500,r=i.createGain(),r.gain.value=0,e=i.createOscillator(),e.type="sawtooth",n=i.createOscillator(),n.type="square";let m=i.createGain();m.gain.value=.4,e.connect(s),n.connect(m).connect(s),s.connect(r).connect(t),e.start(),n.start(),a=i.createBufferSource(),a.buffer=l,a.loop=!0;let _=i.createBiquadFilter();_.type="bandpass",_.frequency.value=700,_.Q.value=.4,o=i.createGain(),o.gain.value=0,a.connect(_).connect(o).connect(t),a.start()}i.state==="suspended"&&i.resume()},set(d,u,m){if(!i)return;let _=i.currentTime,g=[0,11,19,28,38,50,99],p=0;for(;d>g[p+1];)p++;let S=46+(d-g[p])/(g[p+1]-g[p])*62+p*7+(u?16:0);e.frequency.setTargetAtTime(S,_,.05),n.frequency.setTargetAtTime(S/2,_,.05),s.frequency.setTargetAtTime(320+d*17+(u?700:0),_,.08),r.gain.setTargetAtTime(m?.13:0,_,.1),o.gain.setTargetAtTime(m?Math.min(.2,d*d/16e3+(u?.08:0)):0,_,.15)},play(d){if(!i||h)return;let u=i.currentTime;d==="cuenta"&&c(440,u,.22,"triangle",.3),d==="ya"&&c(880,u,.6,"triangle",.35),d==="alianza"&&(c(1320,u,.12,"sine",.13),c(1980,u+.05,.22,"sine",.11)),d==="golpe"&&(f(.22,.7,380),c(95,u,.2,"sine",.5,42)),d==="turbo"&&f(.6,.28,1600,"bandpass"),d==="roce"&&c(620,u,.16,"triangle",.14,940),d==="meta"&&([523,659,784,1047,784,1047].forEach((m,_)=>c(m,u+_*.15,.42,"triangle",.24)),f(2.6,.28,1900,"bandpass"))},mute(d){h=d,i&&t.gain.setTargetAtTime(d?0:.5,i.currentTime,.03)},close(){i?.close(),i=null}}}var{lerp:Ca,clamp:rc,damp:Ia}=ma;function g3(){let i=Ee.x.filter((r,a)=>a%12===0),t=Ee.y.filter((r,a)=>a%12===0),e=Math.min(...i),n=Math.max(...t),s=Math.max(...i)-e;return{points:i.map((r,a)=>[(r-e)/s,(n-t[a])/s]),height:(n-Math.min(...t))/s,where:r=>{let a=Lt(r);return[(a.x-e)/s,(n+a.z)/s]}}}function x2(i){i.updateMatrixWorld(!0);let t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.map)return;let s=n.geometry.clone();if(s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.applyMatrix4(n.matrixWorld),n.matrixWorld.determinant()<0){let r=s.attributes.position.array,a=s.attributes.normal.array;for(let o=0;o<r.length;o+=9)for(let l of[r,a])for(let h=0;h<3;h++)[l[o+h],l[o+3+h]]=[l[o+3+h],l[o+h]]}(t.get(n.material)??t.set(n.material,[]).get(n.material)).push(s)});let e=new de;for(let[n,s]of t){let r=new ne(Qe(s),n);r.castShadow=!0,e.add(r)}return e}async function _3(i,{onEvent:t=()=>{},calm:e=!1,quality:n=1}={}){let s=new jr({canvas:i,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=Ye,s.toneMapping=Ol,s.toneMappingExposure=.8,s.shadowMap.enabled=!0,s.shadowMap.type=Nl,Wh(Math.min(8,s.capabilities.getMaxAnisotropy()));let r=new ea,a=new Ke(64,1,.3,1600);r.fog=new ta("#c3d8e0",.0021);let o=Math.min(screen.width,screen.height)<800,l=o?560:760,h=()=>new Promise(H=>setTimeout(H));await h();let c=ou(r,{density:o?.8:1.15});await h();let f=new fa("#fff",3),d=new ua("#cfe2ee","#6e7350",1);f.castShadow=!0,f.shadow.mapSize.setScalar(o?1536:2048),Object.assign(f.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:260}),f.shadow.bias=-6e-4,f.shadow.normalBias=.06,r.add(f,f.target,d);let u=new hs(s),m=[0,pn.find(H=>H.id==="autzagane").start,pe].map(H=>{let j=Lt(H);a.position.set(j.x,j.y+30,j.z),c.update(H,a,0);let et=u.fromScene(r,.02,1,1500).texture;return[H,et]});u.dispose(),await h();let _=null,g="",p="";function S(H,j){H===g&&j===p||(_&&r.remove(_.car),g=H,p=j,_=sc(H,j),r.add(_.car))}let M=[["clasico","#d8a24a"],["furgoneta","#a4323c"],["clasico","#e9e2d0"],["deportivo","#34506b"],["furgoneta","#5f8a78"]].map(([H,j])=>{let et=new de;return et.add(x2(sc(H,j,{plate:!1}).car)),r.add(et),et}),v=mu(Ms+12,ve(5));r.add(v.group);let N=Qe([new hn(.5,.075,10,30).translate(-.22,0,0),new hn(.5,.075,10,30).rotateY(.5).translate(.3,.1,0)]),R=new le({color:"#ffcf5e",metalness:1,roughness:.16,emissive:"#f0a51e",emissiveIntensity:.65}),L=new An(N,R,400);L.frustumCulled=!1,L.castShadow=!0,r.add(L);let A=Lt(pe),w=(H,j,et=0,Mt=0)=>{let Dt=Lt(j,et);return H.position.set(Dt.x,Dt.y,Dt.z),H.rotation.y=Dt.angle+Mt,r.add(H),H},y=au();y.all.scale.setScalar(1.12),w(y.all,pe+27,0,Math.PI);let D=w(gu(),pe+52,0,Math.PI);{let H=new de,j=new le({color:"#5d4331",roughness:.9}),et=A.half+.7;for(let Xt of[-1,1]){let C=new ne(new Be(.35,6.4,.35),j);C.position.set(Xt*et,3.2,0),H.add(C)}let Mt=new ne(new Be(et*2+.8,.35,.4),j);Mt.position.y=6.3,H.add(Mt);let Dt=ve(9),Ut=["#f6ead9","#e8a7a0","#d8a24a","#8fb3a2","#c8808f"],xt=Ut.map(()=>[]),$t=[];for(let Xt=0;Xt<210;Xt++){let C=Dt()*2-1,st=Math.abs(C)>.72,Z=st?Math.sign(C)*et:C/.72*et,x=st?6.3-(Math.abs(C)-.72)*15:6.3;(Xt%3?xt[Xt%5]:$t).push(new se(Xt%3?.16+Dt()*.13:.25,7,5).translate(Z+(Dt()-.5)*.6,x+(Dt()-.5)*.6,(Dt()-.5)*.7))}xt.forEach((Xt,C)=>H.add(new ne(Qe(Xt),new le({color:Ut[C],roughness:.8})))),H.add(new ne(Qe($t),new le({color:"#4d6c3f",roughness:.9})));let Yt=new ne(new ze(7.6,1.5),new le({map:ce(1024,202,(Xt,C,st)=>{Xt.fillStyle="#f4efe2",Xt.fillRect(0,0,C,st),Xt.strokeStyle="#c8a05a",Xt.lineWidth=8,Xt.strokeRect(14,14,C-28,st-28),Xt.fillStyle="#2c3e50",Xt.font="italic 600 104px Georgia, serif",Xt.textAlign="center",Xt.textBaseline="middle",Xt.fillText("Ainhoa y Borja",C/2,st/2+6)},{repeat:!1}),roughness:.8}));Yt.position.set(0,5.1,-.1),Yt.rotation.y=Math.PI,H.add(Yt),H.traverse(Xt=>{Xt.castShadow=!0}),w(H,pe)}{let H=Lt(pi+14),j=new ne(new ze(H.half*1.9,1.6).rotateX(-Math.PI/2),new le({map:ce(512,64,(et,Mt,Dt)=>{for(let Ut=0;Ut<16;Ut++)for(let xt=0;xt<2;xt++)et.fillStyle=(Ut+xt)%2?"#f5f2ea":"#1d2226",et.fillRect(Ut*32,xt*32,32,32)},{repeat:!1}),polygonOffset:!0,polygonOffsetFactor:-2}));j.receiveShadow=!0,w(j,pi+14),j.position.y+=.05}let V=new ne(Qe([-.3,.3].map(H=>new se(.12,10,8).scale(1,1,4).translate(H,.36,-.3))),new wn({color:"#ffb347",transparent:!0,opacity:.9,blending:zr,depthWrite:!1}));r.add(V);let G=420,k=new An(new ze(.16,.1),new wn({side:2}),G),it=Array.from({length:G},()=>({p:new O,v:new O,a:Math.random()*7,w:Math.random()*9+3}));k.frustumCulled=!1,k.visible=!1,it.forEach((H,j)=>k.setColorAt(j,new Gt(["#f6ead9","#d8a24a","#8fb3a2","#e08a8a","#5b86ad"][j%5]))),r.add(k);let Y=90,ht=new Float32Array(Y*3).fill(-999),$=new xe().setAttribute("position",new Ce(ht,3)),mt=new Hs({size:.5,color:"#e9dcc0",transparent:!0,opacity:.5,depthWrite:!1,map:ce(64,64,H=>{let j=H.createRadialGradient(32,32,0,32,32,32);j.addColorStop(0,"#fff"),j.addColorStop(1,"#fff0"),H.fillStyle=j,H.fillRect(0,0,64,64)},{repeat:!1})}),_t=new na($,mt);_t.frustumCulled=!1,r.add(_t);let Ct=0,It=Array.from({length:Y},()=>new O),Jt=vu(),q={},ot={},wt=new Se,dt=new O,Ot=new O,qt={steer:0,turbo:!1},Nt=null,te="menu",lt=0,pt=0,P=0,Ft=64,ft=1,Tt=1,gt=1,Wt=0,Et=0,E=0,b=0,X=null,tt=!1,ct=H=>{H.type==="cuenta"?Jt.play(H.n?"cuenta":"ya"):Jt.play(H.type),H.type==="golpe"&&(P=.32),H.type==="meta"&&(pt=lt,k.visible=!0,it.forEach(j=>{Lt(pe+4+Math.random()*34,(Math.random()*2-1)*10,ot),j.p.set(ot.x,ot.y+7+Math.random()*9,ot.z),j.v.set(Math.random()-.5,-1-Math.random(),Math.random()-.5)})),t(H)};function rt(){Tt=i.clientWidth||1,gt=i.clientHeight||1;let H=Math.min(devicePixelRatio||1,2),j=Math.sqrt((o?15e5:26e5)/(Tt*gt));s.setPixelRatio(Math.min(H,j)*ft),s.setSize(Tt,gt,!1),a.aspect=Tt/gt,a.updateProjectionMatrix()}function Rt(H,j,et,Mt,Dt,Ut=0){Lt(j,et,q),H.position.set(q.x,q.y+.03+Ut,q.z),H.rotation.set(-q.pitch,q.angle+Mt,0,"YXZ"),H.userData.slide=Dt}function bt(H){let j=Nt?.me??{s:pi,l:0,v:0,psi:0,slide:0,steer:0},et=lt;Rt(_.car,j.s,j.l,j.psi*1.15-j.slide*.55,j.slide),_.shell.rotation.z=Ia(_.shell.rotation.z,rc(j.slide*.17+j.steer*.03,-.09,.09),8,H),_.shell.position.y=Math.sin(et*31)*.004*Math.min(1,j.v/12)+(j.off?Math.sin(et*47)*.035:0);for(let C of _.wheels)C.spin.rotation.x+=j.v/_.radius*H,C.front&&(C.pivot.rotation.y=Ia(C.pivot.rotation.y,j.steer*.32,10,H));M.forEach((C,st)=>{let Z=Nt?.rivals[st]??{s:pi+7+Math.floor(st/2)*7+st%2*3,l:st%2?2.6:-2.6,psi:0,slide:0};C.visible=Math.abs(Z.s-j.s)<420,C.visible&&Rt(C,Z.s,Z.l,Z.psi*1.1-Z.slide*.5,0)});let Mt=j.s>Rn.start-500&&j.s<Rn.end+200;if(v.group.visible=Mt,Mt){for(let st=0;st<Ms;st++){let Z=Nt.traffic[st];Lt(Z.s,Z.l,q),v.set(st,q.x,q.y+.03,q.z,q.angle,q.pitch)}let C=Rn.end-Rn.start-60;for(let st=0;st<12;st++){let Z=Rn.end-30-(st*C/12+et*(31+st%3))%C;Lt(Z,0,q);let x=q.half+1+[2.4,5.8,9][st%3];Lt(Z,x,q),v.set(Ms+st,q.x,q.y+.03,q.z,q.angle+Math.PI,-q.pitch)}v.flush()}let Dt=0;if(Nt)for(let C of Nt.rings){if(C.taken&&Nt.time-C.taken>.35||C.s<j.s-20||C.s>j.s+330)continue;let st=C.taken?(Nt.time-C.taken)/.35:0;Lt(C.s,C.l,q),wt.position.set(q.x,q.y+1+Math.sin(et*3+C.s)*.1+st*2,q.z),wt.rotation.set(0,et*2.4+C.s*.2,0),wt.scale.setScalar((1-st)*1.05),wt.updateMatrix(),L.setMatrixAt(Dt++,wt.matrix)}if(L.count=Dt,L.instanceMatrix.needsUpdate=!0,V.visible=!!j.boosting,j.boosting&&(V.position.copy(_.car.position),V.rotation.copy(_.car.rotation),V.translateZ(_.rear),V.scale.set(1,1,.7+Math.random()*.7)),j.boosting&&!tt&&Jt.play("turbo"),tt=!!j.boosting,j.v>8&&(j.off||Math.abs(j.slide)>.17)&&!e)for(let C=0;C<2;C++){let st=Ct++%Y;Lt(j.s-1.2,j.l+(C?.6:-.6),q),ht.set([q.x,q.y+.2,q.z],st*3),It[st].set((Math.random()-.5)*2,.8+Math.random(),(Math.random()-.5)*2)}for(let C=0;C<Y;C++)ht[C*3]+=It[C].x*H,ht[C*3+1]+=It[C].y*H,ht[C*3+2]+=It[C].z*H,ht[C*3+1]>Lt(j.s,0,q).y+2.2&&(ht[C*3+1]=-999);$.attributes.position.needsUpdate=!0;let Ut=gt>Tt;if(P=Math.max(0,P-H),te==="menu"){let C=Math.sin(et*.16)*.14+2.5,st=_.car.position,Z=Ut?8.6:7;Lt(pi,0,q),Ot.set(st.x+Math.sin(q.angle+C)*Z,st.y+2.1,st.z+Math.cos(q.angle+C)*Z),dt.set(st.x,st.y+(Ut?-.5:1.3),st.z),Ut||(dt.x+=Math.cos(q.angle+C)*2.2,dt.z-=Math.sin(q.angle+C)*2.2),a.position.copy(Ot),a.lookAt(dt),Ft=Ut?58:46,E=0}else if(Nt?.state==="llegada"){let C=rc((lt-pt-.7)/3.4,0,1),st=C*C*(3-2*C),Z=Math.sin((lt-pt)*.22)*2;Lt(Ca(j.s-7,pe+15.5,st),Ca(j.l,2.2+Z,st),ot),Ot.set(ot.x,ot.y+Ca(2.7,1.75,st),ot.z),Lt(pe+27,Ut?0:-2.6,ot),dt.set(ot.x,ot.y+Ca(1.3,Ut?1:1.55,st),ot.z),a.position.lerp(Ot,1-Math.exp(-5*H)),a.lookAt(dt),Ft=Ia(Ft,Ut?54:42,2,H)}else Lt(j.s-(Ut?7.6:6.6),j.l*.9,ot),Ot.set(ot.x,ot.y+(Ut?3.1:2.55),ot.z),Lt(j.s+10,j.l*.72,ot),dt.set(ot.x,ot.y+1.1,ot.z),E||(a.position.copy(Ot),E=1),a.position.lerp(Ot,1-Math.exp(-14*H)),P&&!e&&(a.position.y+=Math.sin(P*90)*P*.35),a.lookAt(dt),e||a.rotateZ(rc(-j.slide*.1,-.035,.035)),Ft=Ia(Ft,(Ut?68:58)+Math.min(13,j.v*.2)*(e?.4:1)+(j.boosting&&!e?7:0),4,H);a.fov=Ft,a.updateProjectionMatrix(),c.update(j.s,a,l);let xt=c.state;r.fog.color.copy(xt.mood.low).lerp(xt.mood.haze,.6),r.background=null,f.color.copy(xt.light),f.intensity=xt.power,d.intensity=xt.ambient,d.color.copy(xt.mood.low),Lt(j.s+20,0,ot);let $t=104/f.shadow.mapSize.x*4;f.target.position.set(Math.round(ot.x/$t)*$t,ot.y,Math.round(ot.z/$t)*$t),f.position.copy(f.target.position).addScaledVector(xt.mood.sun,130);let Yt=m.reduce((C,st)=>Math.abs(st[0]-j.s)<Math.abs(C[0]-j.s)?st:C)[1];Yt!==X&&(r.environment=X=Yt,r.environmentIntensity=.42);let Xt=j.s>pe-700;y.all.visible=D.visible=Xt,Xt&&y.tick(et),c.crowd.tick(e?0:et),k.visible&&(it.forEach((C,st)=>{C.p.addScaledVector(C.v,H),C.p.x+=Math.sin(et*2+C.a)*H*.6,C.p.y<A.y+.05&&(C.p.y+=12),wt.position.copy(C.p),wt.rotation.set(et*C.w,C.a,et*C.w*.6),wt.scale.setScalar(Math.min(1,C.p.distanceTo(a.position)/9)),wt.updateMatrix(),k.setMatrixAt(st,wt.matrix)}),k.instanceMatrix.needsUpdate=!0),Jt.set(j.v,j.boosting,te==="carrera"&&Nt?.state!=="llegada"),s.render(r,a)}return S("clasico","#8fb3a2"),rt(),{choose:S,resize:rt,sound:Jt,start(){Nt=xu(ct),te="carrera",E=0,k.visible=!1,qt.steer=0,qt.turbo=!1},menu(){Nt=null,te="menu",k.visible=!1},jump(){E=0},input:qt,get rules(){return Nt},renderer:s,camera:a,hud(){let H=Nt;return H&&{speed:H.me.v*3.6,time:H.time,place:H.place,turbo:H.me.turbo,boosting:H.me.boosting,progress:H.me.s,rivals:H.rivals.map(j=>j.s),collected:H.collected}},frame(H){let j=Math.min(H,.1);if(lt+=j,Nt)for(b+=j;b>=1/120;)Nt.step(1/120,qt),b-=1/120;bt(j),++Et>40&&H<.25&&(Wt=Wt*.96+H*.04,Wt>.0245&&ft>.55&&(ft*=.86,Et=0,Wt=.016,rt()))},dispose(){Jt.close(),r.traverse(H=>{H.geometry?.dispose();for(let j of[H.material].flat())j?.map?.dispose(),j?.dispose()}),m.forEach(H=>H[1].dispose()),s.dispose()}}}export{pe as FINISH,pi as START,_3 as createGame,g3 as outline,pn as zones};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
