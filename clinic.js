(()=>{var Wl="170";var Nu=0,vc=1,Fu=2;var Th=1,Xl=2,Xn=3,pi=0,Ge=1,Yn=2,fi=0,_s=1,io=2,yc=3,Mc=4,Ou=5,Ni=100,Bu=101,zu=102,ku=103,Vu=104,Hu=200,Gu=201,Wu=202,Xu=203,wa=204,Ta=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,ju=212,Qu=213,tf=214,Aa=0,Ea=1,Ca=2,Ss=3,Ra=4,Pa=5,Ia=6,La=7,Ah=0,ef=1,nf=2,di=0,sf=1,rf=2,of=3,af=4,lf=5,cf=6,hf=7;var Eh=300,bs=301,ws=302,Da=303,Ua=304,To=306,dr=1e3,Bi=1001,Na=1002,sn=1003,uf=1004;var Cr=1005;var fn=1006,Xo=1007;var zi=1008;var $n=1009,Ch=1010,Rh=1011,pr=1012,ql=1013,ki=1014,In=1015,Mr=1016,Yl=1017,Zl=1018,Ts=1020,Ph=35902,Ih=1021,Lh=1022,yn=1023,Dh=1024,Uh=1025,vs=1026,As=1027,Jl=1028,$l=1029,Nh=1030,Kl=1031;var jl=1033,jr=33776,Qr=33777,to=33778,eo=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,ja=37817,Qa=37818,tl=37819,el=37820,nl=37821,no=36492,il=36494,sl=36495,Fh=36283,rl=36284,ol=36285,al=36286;var so=2300,ll=2301,qo=2302,Sc=2400,bc=2401,wc=2402;var ff=3200,df=3201;var Oh=0,pf=1,ui="",Ie="srgb",Ns="srgb-linear",Ao="linear",ae="srgb";var es=7680;var Tc=519,mf=512,gf=513,xf=514,Eo=515,_f=516,vf=517,yf=518,Mf=519,Ac=35044;var Ec="300 es",Zn=2e3,ro=2001,mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=1234567,lr=Math.PI/180,mr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Ql(i,t){return(i%t+t)%t}function Sf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bf(i,t,e){return i!==t?(e-i)/(t-i):0}function cr(i,t,e){return(1-e)*i+e*t}function wf(i,t,e,n){return cr(i,t,1-Math.exp(-e*n))}function Tf(i,t=1){return t-Math.abs(Ql(i,t*2)-t)}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rf(i,t){return i+Math.random()*(t-i)}function Pf(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(Cc=i);let t=Cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lf(i){return i*lr}function Df(i){return i*mr}function Uf(i){return(i&i-1)===0&&i!==0}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Of(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*f,l*u,a*h);break;case"YZY":i.set(l*u,a*c,l*f,a*h);break;case"ZXZ":i.set(l*f,l*u,a*c,a*h);break;case"XZX":i.set(a*c,l*m,l*d,a*h);break;case"YXY":i.set(l*d,a*c,l*m,a*h);break;case"ZYZ":i.set(l*m,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ce={DEG2RAD:lr,RAD2DEG:mr,generateUUID:Fs,clamp:Fe,euclideanModulo:Ql,mapLinear:Sf,inverseLerp:bf,lerp:cr,damp:wf,pingpong:Tf,smoothstep:Af,smootherstep:Ef,randInt:Cf,randFloat:Rf,randFloatSpread:Pf,seededRandom:If,degToRad:Lf,radToDeg:Df,isPowerOfTwo:Uf,ceilPowerOfTwo:Nf,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:Of,normalize:Ye,denormalize:gs},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],P=s[2],E=s[5],R=s[8];return r[0]=o*x+a*y+l*P,r[3]=o*g+a*v+l*E,r[6]=o*p+a*_+l*R,r[1]=h*x+c*y+f*P,r[4]=h*g+c*v+f*E,r[7]=h*p+c*_+f*R,r[2]=u*x+d*y+m*P,r[5]=u*g+d*v+m*E,r[8]=u*p+d*_+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new qt;function Bh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=oo("canvas");return i.style.display="block",i}var Rc={};function or(i){i in Rc||(Rc[i]=!0,console.warn(i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?Ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pc=[.64,.33,.3,.6,.15,.06],Ic=[.2126,.7152,.0722],Lc=[.3127,.329],Dc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Ns]:{primaries:Pc,whitePoint:Lc,transfer:Ao,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Ic,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Pc,whitePoint:Lc,transfer:ae,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Ic,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var ns,cl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=oo("canvas")),ns.width=t.width,ns.height=t.height;let n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zo(s[o].image)):r.push(Zo(s[o]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gf=0,je=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=fn,o=zi,a=yn,l=$n,h=i.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Fs(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Eh;je.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,_=(d+1)/2,P=(p+1)/2,E=(c+u)/4,R=(f+x)/4,D=(m+g)/4;return v>_&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=R/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||h!==d||c!==m){let g=1-a,p=l*u+h*d+c*m+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),E=Math.atan2(P,p*y);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let _=a*y;if(l=l*g+u*_,h=h*g+d*_,c=c*g+m*_,f=f*g+x*_,g===1-a){let P=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=P,h*=P,c*=P,f*=P}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-a*d,t[e+2]=h*m+c*d+a*u-l*f,t[e+3]=c*m-a*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*h+o*f-a*c,this.y=n+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new U,Nc=new We,Kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),Pr.subVectors(this.max,Qs),is.subVectors(t.a,Qs),ss.subVectors(t.b,Qs),rs.subVectors(t.c,Qs),ri.subVectors(ss,is),oi.subVectors(rs,ss),Ci.subVectors(is,rs);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ci.z,Ci.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ci.z,0,-Ci.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ci.y,Ci.x,0];return!$o(e,is,ss,rs,Pr)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,is,ss,rs,Pr))?!1:(Ir.crossVectors(ri,oi),e=[Ir.x,Ir.y,Ir.z],$o(e,is,ss,rs,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new U,new U,new U,new U,new U,new U,new U,new U],xn=new U,Rr=new Kn,is=new U,ss=new U,rs=new U,ri=new U,oi=new U,Ci=new U,Qs=new U,Pr=new U,Ir=new U,Ri=new U;function $o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),h=e.dot(Ri),c=n.dot(Ri);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Wf=new Kn,tr=new U,Ko=new U,Vi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Ko)),this.expandByPoint(tr.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new U,jo=new U,Lr=new U,ai=new U,Qo=new U,Dr=new U,ta=new U,fl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(jo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=ai.dot(this.direction),l=-ai.dot(Lr),h=ai.lengthSq(),c=Math.abs(1-o*o),f,u,d,m;if(c>0)if(f=o*l-a,u=o*a-l,m=r*c,f>=0)if(u>=-m)if(u<=m){let x=1/c;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jo).addScaledVector(Lr,u),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Qo.subVectors(e,t),Dr.subVectors(n,t),ta.crossVectors(Qo,Dr);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let l=a*this.direction.dot(Dr.crossVectors(ai,Dr));if(l<0)return null;let h=a*this.direction.dot(Qo.cross(ai));if(h<0||l+h>o)return null;let c=-a*ai.dot(ta);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,l,h,c,f,u,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,f,u,d,m,x,g)}set(t,e,n,s,r,o,a,l,h,c,f,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*f,m=a*c,x=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-x*h,e[9]=-a*l,e[2]=x-u*h,e[6]=m+d*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*f,m=h*c,x=h*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*f,m=h*c,x=h*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*c,e[9]=x-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*f,m=a*c,x=a*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+x,e[1]=l*f,e[5]=x*h+u,e[9]=d*h-m,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+x,e[5]=o*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*c,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),li.crossVectors(n,en),li.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),li.crossVectors(n,en)),li.normalize(),Ur.crossVectors(en,li),s[0]=li.x,s[4]=Ur.x,s[8]=en.x,s[1]=li.y,s[5]=Ur.y,s[9]=en.y,s[2]=li.z,s[6]=Ur.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],P=n[15],E=s[0],R=s[4],D=s[8],w=s[12],M=s[1],I=s[5],q=s[9],X=s[13],Q=s[2],ot=s[6],J=s[10],ut=s[14],tt=s[3],mt=s[7],xt=s[11],At=s[15];return r[0]=o*E+a*M+l*Q+h*tt,r[4]=o*R+a*I+l*ot+h*mt,r[8]=o*D+a*q+l*J+h*xt,r[12]=o*w+a*X+l*ut+h*At,r[1]=c*E+f*M+u*Q+d*tt,r[5]=c*R+f*I+u*ot+d*mt,r[9]=c*D+f*q+u*J+d*xt,r[13]=c*w+f*X+u*ut+d*At,r[2]=m*E+x*M+g*Q+p*tt,r[6]=m*R+x*I+g*ot+p*mt,r[10]=m*D+x*q+g*J+p*xt,r[14]=m*w+x*X+g*ut+p*At,r[3]=y*E+v*M+_*Q+P*tt,r[7]=y*R+v*I+_*ot+P*mt,r[11]=y*D+v*q+_*J+P*xt,r[15]=y*w+v*X+_*ut+P*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*h*f-r*a*u+n*h*u+s*a*d-n*l*d)+x*(+e*l*d-e*h*u+r*o*u-s*o*d+s*h*c-r*l*c)+g*(+e*h*f-e*a*d-r*o*f+n*o*d+r*a*c-n*h*c)+p*(-s*a*c-e*l*f+e*a*u+s*o*f-n*o*u+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=f*g*h-x*u*h+x*l*d-a*g*d-f*l*p+a*u*p,v=m*u*h-c*g*h-m*l*d+o*g*d+c*l*p-o*u*p,_=c*x*h-m*f*h+m*a*d-o*x*d-c*a*p+o*f*p,P=m*f*l-c*x*l-m*a*u+o*x*u+c*a*g-o*f*g,E=e*y+n*v+s*_+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=y*R,t[1]=(x*u*r-f*g*r-x*s*d+n*g*d+f*s*p-n*u*p)*R,t[2]=(a*g*r-x*l*r+x*s*h-n*g*h-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*h+n*u*h+a*s*d-n*l*d)*R,t[4]=v*R,t[5]=(c*g*r-m*u*r+m*s*d-e*g*d-c*s*p+e*u*p)*R,t[6]=(m*l*r-o*g*r-m*s*h+e*g*h+o*s*p-e*l*p)*R,t[7]=(o*u*r-c*l*r+c*s*h-e*u*h-o*s*d+e*l*d)*R,t[8]=_*R,t[9]=(m*f*r-c*x*r-m*n*d+e*x*d+c*n*p-e*f*p)*R,t[10]=(o*x*r-m*a*r+m*n*h-e*x*h-o*n*p+e*a*p)*R,t[11]=(c*a*r-o*f*r-c*n*h+e*f*h+o*n*d-e*a*d)*R,t[12]=P*R,t[13]=(c*x*s-m*f*s+m*n*u-e*x*u-c*n*g+e*f*g)*R,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*R,t[15]=(o*f*s-c*a*s+c*n*l-e*f*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,m=r*f,x=o*c,g=o*f,p=a*f,y=l*h,v=l*c,_=l*f,P=n.x,E=n.y,R=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+_)*P,s[2]=(m-v)*P,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*R,s[9]=(g-y)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let h=1/r,c=1/o,f=1/a;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(a===Zn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ro)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn){let l=this.elements,h=1/(e-t),c=1/(n-s),f=1/(o-r),u=(e+t)*h,d=(n+s)*c,m,x;if(a===Zn)m=(o+r)*f,x=-2*f;else if(a===ro)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new U,_n=new ee,Xf=new U(0,0,0),qf=new U(1,1,1),li=new U,Ur=new U,en=new U,Fc=new ee,Oc=new We,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,Bc=new U,as=new We,Hn=new ee,Nr=new U,er=new U,Zf=new U,Jf=new We,zc=new U(1,0,0),kc=new U(0,1,0),Vc=new U(0,0,1),Hc={type:"added"},$f={type:"removed"},ls={type:"childadded",child:null},ea={type:"childremoved",child:null},Je=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Xe,n=new We,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new qt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(er,Nr,this.up):Hn.lookAt(Nr,er,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Hn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new U(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new U,Gn=new U,na=new U,Wn=new U,cs=new U,hs=new U,Gc=new U,ia=new U,sa=new U,ra=new U,oa=new le,aa=new le,la=new le,Fi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Gn.subVectors(n,e),na.subVectors(t,e);let o=vn.dot(vn),a=vn.dot(Gn),l=vn.dot(na),h=Gn.dot(Gn),c=Gn.dot(na),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,m=(o*c-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oa.setScalar(0),aa.setScalar(0),la.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),ia.subVectors(t,n);let l=cs.dot(ia),h=hs.dot(ia);if(l<=0&&h<=0)return e.copy(n);sa.subVectors(t,s);let c=cs.dot(sa),f=hs.dot(sa);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(cs,o);ra.subVectors(t,r);let d=cs.dot(ra),m=hs.dot(ra);if(m>=0&&d<=m)return e.copy(r);let x=d*h-l*m;if(x<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(n).addScaledVector(hs,a);let g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return Gc.subVectors(r,s),a=(f-c)/(f-c+(d-m)),e.copy(s).addScaledVector(Gc,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Ql(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Qt.fromWorkingColorSpace(He.copy(this),t),Math.round(Fe(He.r*255,0,255))*65536+Math.round(Fe(He.g*255,0,255))*256+Math.round(Fe(He.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ie){Qt.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Fr);let n=cr(ci.h,Fr.h,e),s=cr(ci.s,Fr.s,e),r=cr(ci.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Bt;Bt.NAMES=zh;var Kf=0,Hi=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Fs(),this.name="",this.blending=_s,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ta,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},me=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new U,Or=new Dt,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}};var ho=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var uo=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},jf=0,un=new ee,ha=new Je,us=new U,nn=new Kn,nr=new Kn,Pe=new U,qe=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bh(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(nn.min,nr.min),nn.expandByPoint(Pe),Pe.addVectors(nn.max,nr.max),nn.expandByPoint(Pe)):(nn.expandByPoint(nr.min),nn.expandByPoint(nr.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Pe.fromBufferAttribute(a,h),l&&(us.fromBufferAttribute(t,h),Pe.add(us)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;let h=new U,c=new U,f=new U,u=new Dt,d=new Dt,m=new Dt,x=new U,g=new U;function p(D,w,M){h.fromBufferAttribute(n,D),c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),c.sub(h),f.sub(h),d.sub(u),m.sub(u);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(I),a[D].add(x),a[w].add(x),a[M].add(x),l[D].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,w=y.length;D<w;++D){let M=y[D],I=M.start,q=M.count;for(let X=I,Q=I+q;X<Q;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let v=new U,_=new U,P=new U,E=new U;function R(D){P.fromBufferAttribute(s,D),E.copy(P);let w=a[D];v.copy(w),v.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(E,w);let I=_.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,I)}for(let D=0,w=y.length;D<w;++D){let M=y[D],I=M.start,q=M.count;for(let X=I,Q=I+q;X<Q;X+=3)R(t.getX(X+0)),R(t.getX(X+1)),R(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,h=new U,c=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let p=0;p<c;p++)u[m++]=h[d++]}return new Oe(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new ee,Pi=new fl,Br=new Vi,Xc=new U,zr=new U,kr=new U,Vr=new U,ua=new U,Hr=new U,qc=new U,Gr=new U,_e=class extends Je{constructor(t=new qe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(ua.fromBufferAttribute(f,t),o?Hr.addScaledVector(ua,c):Hr.addScaledVector(ua.sub(e),c))}e.add(Hr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Br.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Br,Xc)===null||Pi.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,P=v;_<P;_+=3){let E=a.getX(_),R=a.getX(_+1),D=a.getX(_+2);s=Wr(this,p,t,n,h,c,f,E,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Wr(this,o,t,n,h,c,f,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,P=v;_<P;_+=3){let E=_,R=_+1,D=_+2;s=Wr(this,p,t,n,h,c,f,E,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Wr(this,o,t,n,h,c,f,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qf(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===pi,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Gr);return h<e.near||h>e.far?null:{distance:h,point:Gr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,zr),i.getVertexPosition(l,kr),i.getVertexPosition(h,Vr);let c=Qf(i,t,e,n,zr,kr,Vr,qc);if(c){let f=new U;Fi.getBarycoord(qc,zr,kr,Vr,f),s&&(c.uv=Fi.getInterpolatedAttribute(s,a,l,h,f,new Dt)),r&&(c.uv1=Fi.getInterpolatedAttribute(r,a,l,h,f,new Dt)),o&&(c.normal=Fi.getInterpolatedAttribute(o,a,l,h,f,new U),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new U,materialIndex:0};Fi.getNormal(zr,kr,Vr,u.normal),c.face=u,c.barycoord=f}return c}var on=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(f,2));function m(x,g,p,y,v,_,P,E,R,D,w){let M=_/R,I=P/D,q=_/2,X=P/2,Q=E/2,ot=R+1,J=D+1,ut=0,tt=0,mt=new U;for(let xt=0;xt<J;xt++){let At=xt*I-X;for(let Et=0;Et<ot;Et++){let zt=Et*M-q;mt[x]=zt*y,mt[g]=At*v,mt[p]=Q,h.push(mt.x,mt.y,mt.z),mt[x]=0,mt[g]=0,mt[p]=E>0?1:-1,c.push(mt.x,mt.y,mt.z),f.push(Et/R),f.push(1-xt/D),ut+=1}}for(let xt=0;xt<D;xt++)for(let At=0;At<R;At++){let Et=u+At+ot*xt,zt=u+At+ot*(xt+1),O=u+(At+1)+ot*(xt+1),ht=u+(At+1)+ot*xt;l.push(Et,zt,ht),l.push(zt,O,ht),tt+=6}a.addGroup(d,tt,w),d+=tt,u+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var ed={clone:Es,merge:Ze},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new U,Yc=new Dt,Zc=new Dt,xe=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,Zc),e.subVectors(Zc,Yc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ds=1,dl=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xe(fs,ds,t,e);s.layers=this.layers,this.add(s);let r=new xe(fs,ds,t,e);r.layers=this.layers,this.add(r);let o=new xe(fs,ds,t,e);o.layers=this.layers,this.add(o);let a=new xe(fs,ds,t,e);a.layers=this.layers,this.add(a);let l=new xe(fs,ds,t,e);l.layers=this.layers,this.add(l);let h=new xe(fs,ds,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},po=class extends je{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:fi});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=fn),new dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fa=new U,sd=new U,rd=new qt,qn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fa.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),s=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new Vi,Xr=new U,gr=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,u-h,g-d,_-p).normalize(),n[1].setComponents(l+r,u+h,g+d,_+p).normalize(),n[2].setComponents(l+o,u+c,g+m,_+y).normalize(),n[3].setComponents(l-o,u-c,g-m,_-y).normalize(),n[4].setComponents(l-a,u-f,g-x,_-v).normalize(),e===Zn)n[5].setComponents(l+a,u+f,g+x,_+v).normalize();else if(e===ro)n[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function od(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,h){let c=l.array,f=l.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,c);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Me=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,f=t/a,u=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<c;p++){let y=p*u-o;for(let v=0;v<h;v++){let _=v*f-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+h*p,_=y+h*(p+1),P=y+1+h*(p+1),E=y+1+h*p;d.push(v,_,E),d.push(_,P,E)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ad,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:fd,aomap_fragment:dd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:_d,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Td,color_fragment:Ad,color_pars_fragment:Ed,color_pars_vertex:Cd,color_vertex:Rd,common:Pd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Nd,emissivemap_pars_fragment:Fd,colorspace_fragment:Od,colorspace_pars_fragment:Bd,envmap_fragment:zd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Qd,envmap_vertex:Gd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:Jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Kd,lights_pars_begin:jd,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:dp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:_p,morphinstance_vertex:vp,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:wp,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Ep,normal_vertex:Cp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Up,packing:Np,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:Jp,specularmap_fragment:$p,specularmap_pars_fragment:Kp,tonemapping_fragment:jp,tonemapping_pars_fragment:Qp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:om,background_frag:am,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:fm,depth_frag:dm,distanceRGBA_vert:pm,distanceRGBA_frag:mm,equirect_vert:gm,equirect_frag:xm,linedashed_vert:_m,linedashed_frag:vm,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:wm,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Em,meshphong_vert:Cm,meshphong_frag:Rm,meshphysical_vert:Pm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Um,points_frag:Nm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},gt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Pn.physical={uniforms:Ze([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var qr={r:0,b:0,g:0},Li=new Xe,km=new ee;function Vm(i,t,e,n,s,r,o){let a=new Bt(0),l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===To)?(c===void 0&&(c=new _e(new on(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Es(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(Li)),c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ae,(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new _e(new Me(2,2),new Le({name:"BackgroundMaterial",uniforms:Es(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,v){y.getRGB(qr,kh(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g}}function Hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,I,q,X,Q){let ot=!1,J=f(X,q,I);r!==J&&(r=J,h(r.object)),ot=d(M,X,q,Q),ot&&m(M,X,q,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,_(M,I,q,X),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function f(M,I,q){let X=q.wireframe===!0,Q=n[M.id];Q===void 0&&(Q={},n[M.id]=Q);let ot=Q[I.id];ot===void 0&&(ot={},Q[I.id]=ot);let J=ot[X];return J===void 0&&(J=u(l()),ot[X]=J),J}function u(M){let I=[],q=[],X=[];for(let Q=0;Q<e;Q++)I[Q]=0,q[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:X,object:M,attributes:{},index:null}}function d(M,I,q,X){let Q=r.attributes,ot=I.attributes,J=0,ut=q.getAttributes();for(let tt in ut)if(ut[tt].location>=0){let xt=Q[tt],At=ot[tt];if(At===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),xt===void 0||xt.attribute!==At||At&&xt.data!==At.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function m(M,I,q,X){let Q={},ot=I.attributes,J=0,ut=q.getAttributes();for(let tt in ut)if(ut[tt].location>=0){let xt=ot[tt];xt===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));let At={};At.attribute=xt,xt&&xt.data&&(At.data=xt.data),Q[tt]=At,J++}r.attributes=Q,r.attributesNum=J,r.index=X}function x(){let M=r.newAttributes;for(let I=0,q=M.length;I<q;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let q=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;q[M]=1,X[M]===0&&(i.enableVertexAttribArray(M),X[M]=1),Q[M]!==I&&(i.vertexAttribDivisor(M,I),Q[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let q=0,X=I.length;q<X;q++)I[q]!==M[q]&&(i.disableVertexAttribArray(q),I[q]=0)}function v(M,I,q,X,Q,ot,J){J===!0?i.vertexAttribIPointer(M,I,q,Q,ot):i.vertexAttribPointer(M,I,q,X,Q,ot)}function _(M,I,q,X){x();let Q=X.attributes,ot=q.getAttributes(),J=I.defaultAttributeValues;for(let ut in ot){let tt=ot[ut];if(tt.location>=0){let mt=Q[ut];if(mt===void 0&&(ut==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),ut==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){let xt=mt.normalized,At=mt.itemSize,Et=t.get(mt);if(Et===void 0)continue;let zt=Et.buffer,O=Et.type,ht=Et.bytesPerElement,_t=O===i.INT||O===i.UNSIGNED_INT||mt.gpuType===ql;if(mt.isInterleavedBufferAttribute){let dt=mt.data,Ct=dt.stride,St=mt.offset;if(dt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<tt.locationSize;Xt++)p(tt.location+Xt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Xt=0;Xt<tt.locationSize;Xt++)g(tt.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Xt=0;Xt<tt.locationSize;Xt++)v(tt.location+Xt,At/tt.locationSize,O,xt,Ct*ht,(St+At/tt.locationSize*Xt)*ht,_t)}else{if(mt.isInstancedBufferAttribute){for(let dt=0;dt<tt.locationSize;dt++)p(tt.location+dt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let dt=0;dt<tt.locationSize;dt++)g(tt.location+dt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let dt=0;dt<tt.locationSize;dt++)v(tt.location+dt,At/tt.locationSize,O,xt,At*ht,At/tt.locationSize*dt*ht,_t)}}else if(J!==void 0){let xt=J[ut];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(tt.location,xt);break;case 3:i.vertexAttrib3fv(tt.location,xt);break;case 4:i.vertexAttrib4fv(tt.location,xt);break;default:i.vertexAttrib1fv(tt.location,xt)}}}}y()}function P(){D();for(let M in n){let I=n[M];for(let q in I){let X=I[q];for(let Q in X)c(X[Q].object),delete X[Q];delete I[q]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let q in I){let X=I[q];for(let Q in X)c(X[Q].object),delete X[Q];delete I[q]}delete n[M.id]}function R(M){for(let I in n){let q=n[I];if(q[M.id]===void 0)continue;let X=q[M.id];for(let Q in X)c(X[Q].object),delete X[Q];delete q[M.id]}}function D(){w(),o=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Gm(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function a(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];e.update(d,n,1)}function l(h,c,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)o(h[m],c[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=c[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function Xm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=c(m,u,v,d);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function qm(i){let t=new WeakMap;function e(o,a){return a===Da?o.mapping=bs:a===Ua&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Da||a===Ua)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new pl(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cs=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,Jc=[.125,.215,.35,.446,.526,.582],Oi=20,da=new Cs,$c=new Bt,pa=null,ma=0,ga=0,xa=!1,Ui=(1+Math.sqrt(5))/2,ps=1/Ui,Kc=[new U(-Ui,ps,0),new U(Ui,ps,0),new U(-ps,0,Ui),new U(ps,0,Ui),new U(0,Ui,-ps),new U(0,Ui,ps),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=xa,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Mr,format:yn,colorSpace:Ns,depthBuffer:!1},s=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(r)),this._blurMaterial=Zm(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,s){let a=new xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor($c),c.toneMapping=di,c.autoClear=!1;let d=new me({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new _e(new on,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy($c),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;Yr(s,y*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kc[(s-r-1)%Kc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new _e(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),x=r/m,g=isFinite(r)?1+Math.floor(c*x):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);let p=[],y=0;for(let R=0;R<Oi;++R){let D=R/x,w=Math.exp(-D*D/2);p.push(w),R===0?y+=w:R<g&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let _=this._sizeLods[s],P=3*_*(s>v-xs?s-v+xs:0),E=4*(this._cubeSize-_);Yr(e,P,E,3*_,2*_),l.setRenderTarget(e),l.render(f,da)}};function Ym(i){let t=[],e=[],n=[],s=i,r=i-xs+1+Jc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-xs?l=Jc[o-i+xs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,D=E>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];y.set(w,x*m*E),v.set(u,g*m*E);let M=[E,E,E,E,E,E];_.set(M,p*m*E)}let P=new qe;P.setAttribute("position",new Oe(y,x)),P.setAttribute("uv",new Oe(v,g)),P.setAttribute("faceIndex",new Oe(_,p)),t.push(P),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(i,t,e){let n=new rn(i,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zm(i,t,e){let n=new Float32Array(Oi),s=new U(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Qc(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function th(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function Jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Da||l===Ua,c=l===bs||l===ws;if(h||c){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new mo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new mo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let P=y[v+0],E=y[v+1],R=y[v+2];u.push(P,E,E,R,R,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let P=v+0,E=v+1,R=v+2;u.push(P,E,E,R,R,P)}}else return;let g=new(Bh(u)?uo:ho)(u,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function c(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function jm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),e.update(d,n,m))}function c(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function Qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*P*4*f),R=new lo(E,_,P,f);R.type=In,R.needsUpdate=!0;let D=v*4;for(let M=0;M<f;M++){let I=g[M],q=p[M],X=y[M],Q=_*P*4*M;for(let ot=0;ot<I.count;ot++){let J=ot*D;d===!0&&(s.fromBufferAttribute(I,ot),E[Q+J+0]=s.x,E[Q+J+1]=s.y,E[Q+J+2]=s.z,E[Q+J+3]=0),m===!0&&(s.fromBufferAttribute(q,ot),E[Q+J+4]=s.x,E[Q+J+5]=s.y,E[Q+J+6]=s.z,E[Q+J+7]=0),x===!0&&(s.fromBufferAttribute(X,ot),E[Q+J+8]=s.x,E[Q+J+9]=s.y,E[Q+J+10]=s.z,E[Q+J+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Dt(_,P)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e0(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Rs=class extends je{constructor(t,e,n,s,r,o,a,l,h,c=vs){if(c!==vs&&c!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===vs&&(n=ki),n===void 0&&c===As&&(n=Ts),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hh=new je,eh=new Rs(1,1),Gh=new lo,Wh=new ul,Xh=new po,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Co(i,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function o0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ee(e,n)}}function a0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Ee(e,n)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Ee(e,n)}}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function d0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function x0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Eo,r=eh):r=Hh,e.setTexture2D(t||r,s)}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xh,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gh,s)}function M0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return o0;case 35675:return a0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}function S0(i,t){i.uniform1fv(this.addr,t)}function b0(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function T0(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function A0(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E0(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C0(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R0(i,t){i.uniform1iv(this.addr,t)}function P0(i,t){i.uniform2iv(this.addr,t)}function I0(i,t){i.uniform3iv(this.addr,t)}function L0(i,t){i.uniform4iv(this.addr,t)}function D0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function N0(i,t){i.uniform3uiv(this.addr,t)}function F0(i,t){i.uniform4uiv(this.addr,t)}function O0(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hh,r[o])}function B0(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wh,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xh,r[o])}function k0(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gh,r[o])}function V0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return T0;case 35674:return A0;case 35675:return E0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return P0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}var ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M0(e.type)}},gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V0(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_a=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function H0(i,t,e){let n=i.name,s=n.length;for(_a.lastIndex=0;;){let r=_a.exec(n),o=_a.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){ah(e,h===void 0?new ml(a,i,t):new gl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new xl(a),ah(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G0=37297,W0=0;function X0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ch=new qt;function q0(i){Qt._getMatrix(ch,Qt.workingColorSpace,i);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Ao:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+X0(i.getShaderSource(t),o)}else return s}function Y0(i,t){let e=q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z0(i,t){let e;switch(t){case sf:e="Linear";break;case rf:e="Reinhard";break;case of:e="Cineon";break;case af:e="ACESFilmic";break;case cf:e="AgX";break;case hf:e="Neutral";break;case lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zr=new U;function J0(){Qt.getLuminanceCoefficients(Zr);let i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function K0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(Q0,eg)}var tg=new Map;function eg(i,t){let e=Jt[t];if(e===void 0){let n=tg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(ng,ig)}function ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case ef:t="ENVMAP_BLENDING_MIX";break;case nf:t="ENVMAP_BLENDING_ADD";break}return t}function lg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sg(e),h=rg(e),c=og(e),f=ag(e),u=lg(e),d=$0(e),m=K0(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==di?Z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=_l(o),o=uh(o,e),o=fh(o,e),a=_l(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,P=lh(s,s.VERTEX_SHADER,v),E=lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x).trim(),X=s.getShaderInfoLog(P).trim(),Q=s.getShaderInfoLog(E).trim(),ot=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let ut=hh(s,P,"vertex"),tt=hh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+ut+`
`+tt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||Q==="")&&(J=!1);J&&(I.diagnostics={runnable:ot,programLog:q,vertexShader:{log:X,prefix:g},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(P),s.deleteShader(E),D=new Ms(s,x),w=j0(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,G0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var hg=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yl(t),e.set(t,n)),n}},yl=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(i,t,e,n,s,r,o){let a=new co,l=new vl,h=new Set,c=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,M,I,q,X){let Q=q.fog,ot=X.geometry,J=w.isMeshStandardMaterial?q.environment:null,ut=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),tt=ut&&ut.mapping===To?ut.image.height:null,mt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let xt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,At=xt!==void 0?xt.length:0,Et=0;ot.morphAttributes.position!==void 0&&(Et=1),ot.morphAttributes.normal!==void 0&&(Et=2),ot.morphAttributes.color!==void 0&&(Et=3);let zt,O,ht,_t;if(mt){let It=Pn[mt];zt=It.vertexShader,O=It.fragmentShader}else zt=w.vertexShader,O=w.fragmentShader,l.update(w),ht=l.getVertexShaderID(w),_t=l.getFragmentShaderID(w);let dt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),St=X.isInstancedMesh===!0,Xt=X.isBatchedMesh===!0,Yt=!!w.map,Vt=!!w.matcap,ne=!!ut,V=!!w.aoMap,Ne=!!w.lightMap,Gt=!!w.bumpMap,Zt=!!w.normalMap,Rt=!!w.displacementMap,te=!!w.emissiveMap,Pt=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,Y=w.clearcoat>0,at=w.dispersion>0,lt=w.iridescence>0,st=w.sheen>0,bt=w.transmission>0,pt=b&&!!w.anisotropyMap,vt=Y&&!!w.clearcoatMap,kt=Y&&!!w.clearcoatNormalMap,L=Y&&!!w.clearcoatRoughnessMap,H=lt&&!!w.iridescenceMap,$=lt&&!!w.iridescenceThicknessMap,rt=st&&!!w.sheenColorMap,S=st&&!!w.sheenRoughnessMap,F=!!w.specularMap,G=!!w.specularColorMap,it=!!w.specularIntensityMap,C=bt&&!!w.transmissionMap,K=bt&&!!w.thicknessMap,N=!!w.gradientMap,Z=!!w.alphaMap,j=w.alphaTest>0,nt=!!w.alphaHash,yt=!!w.extensions,Nt=di;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Wt={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:O,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Xt,batchingColor:Xt&&X._colorsTexture!==null,instancing:St,instancingColor:St&&X.instanceColor!==null,instancingMorph:St&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ns,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:Vt,envMap:ne,envMapMode:ne&&ut.mapping,envMapCubeUVHeight:tt,aoMap:V,lightMap:Ne,bumpMap:Gt,normalMap:Zt,displacementMap:u&&Rt,emissiveMap:te,normalMapObjectSpace:Zt&&w.normalMapType===pf,normalMapTangentSpace:Zt&&w.normalMapType===Oh,metalnessMap:Pt,roughnessMap:A,anisotropy:b,anisotropyMap:pt,clearcoat:Y,clearcoatMap:vt,clearcoatNormalMap:kt,clearcoatRoughnessMap:L,dispersion:at,iridescence:lt,iridescenceMap:H,iridescenceThicknessMap:$,sheen:st,sheenColorMap:rt,sheenRoughnessMap:S,specularMap:F,specularColorMap:G,specularIntensityMap:it,transmission:bt,transmissionMap:C,thicknessMap:K,gradientMap:N,opaque:w.transparent===!1&&w.blending===_s&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:j,alphaHash:nt,combine:w.combine,mapUv:Yt&&x(w.map.channel),aoMapUv:V&&x(w.aoMap.channel),lightMapUv:Ne&&x(w.lightMap.channel),bumpMapUv:Gt&&x(w.bumpMap.channel),normalMapUv:Zt&&x(w.normalMap.channel),displacementMapUv:Rt&&x(w.displacementMap.channel),emissiveMapUv:te&&x(w.emissiveMap.channel),metalnessMapUv:Pt&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:pt&&x(w.anisotropyMap.channel),clearcoatMapUv:vt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:kt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:S&&x(w.sheenRoughnessMap.channel),specularMapUv:F&&x(w.specularMap.channel),specularColorMapUv:G&&x(w.specularColorMap.channel),specularIntensityMapUv:it&&x(w.specularIntensityMap.channel),transmissionMapUv:C&&x(w.transmissionMap.channel),thicknessMapUv:K&&x(w.thicknessMap.channel),alphaMapUv:Z&&x(w.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Zt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ot.attributes.uv&&(Yt||Z),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ct,skinning:X.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:te&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Yn,flipSided:w.side===Ge,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:yt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&w.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Wt.vertexUv1s=h.has(1),Wt.vertexUv2s=h.has(2),Wt.vertexUv3s=h.has(3),h.clear(),Wt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=m[w.type],I;if(M){let q=Pn[M];I=ed.clone(q.uniforms)}else I=w.uniforms;return I}function P(w,M){let I;for(let q=0,X=c.length;q<X;q++){let Q=c[q];if(Q.cacheKey===M){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new cg(i,M,w,r),c.push(I)),I}function E(w){if(--w.usedTimes===0){let M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:D}}function fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,m,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,u){e.length>1&&e.sort(f||dg),n.length>1&&n.sort(u||mh),s.length>1&&s.sort(u||mh)}function c(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vg(i){let t=new mg,e=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);let s=new U,r=new ee,o=new ee;function a(h){let c=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,P=0,E=0,R=0;h.sort(_g);for(let w=0,M=h.length;w<M;w++){let I=h[w],q=I.color,X=I.intensity,Q=I.distance,ot=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=q.r*X,f+=q.g*X,u+=q.b*X;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],X);R++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ut=I.shadow,tt=e.get(I);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,n.directionalShadow[d]=tt,n.directionalShadowMap[d]=ot,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=J,d++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(q).multiplyScalar(X),J.distance=Q,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[x]=J;let ut=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,ut.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=ut.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=ot,_++}x++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(q).multiplyScalar(X),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=J,g++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let ut=I.shadow,tt=e.get(I);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,tt.shadowCameraNear=ut.camera.near,tt.shadowCameraFar=ut.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=ot,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=J,m++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(X),J.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==v||D.numSpotShadows!==_||D.numSpotMaps!==P||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=v,D.numSpotShadows=_,D.numSpotMaps=P,D.numLightProbes=R,n.version=xg++)}function l(h,c){let f=0,u=0,d=0,m=0,x=0,g=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let v=h[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function xh(i){let t=new vg(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xr=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`;function bg(i,t,e){let n=new gr,s=new Dt,r=new Dt,o=new le,a=new xr({depthPacking:df}),l=new Ml,h={},c=e.maxTextureSize,f={[pi]:Ge,[Ge]:pi,[Yn]:Yn},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(E,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),q=i.state;q.setBlending(fi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let X=p!==Xn&&this.type===Xn,Q=p===Xn&&this.type!==Xn;for(let ot=0,J=E.length;ot<J;ot++){let ut=E[ot],tt=ut.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let mt=tt.getFrameExtents();if(s.multiply(mt),r.copy(tt.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/mt.x),s.x=r.x*mt.x,tt.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/mt.y),s.y=r.y*mt.y,tt.mapSize.y=r.y)),tt.map===null||X===!0||Q===!0){let At=this.type!==Xn?{minFilter:sn,magFilter:sn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new rn(s.x,s.y,At),tt.map.texture.name=ut.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let xt=tt.getViewportCount();for(let At=0;At<xt;At++){let Et=tt.getViewport(At);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),q.viewport(o),tt.updateMatrices(ut,At),n=tt.getFrustum(),_(R,D,tt.camera,ut,this.type)}tt.isPointLightShadow!==!0&&this.type===Xn&&y(tt,D),tt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,I)};function y(E,R){let D=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new rn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,D,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,D,d,x,null)}function v(E,R,D,w){let M=null,I=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let q=M.uuid,X=R.uuid,Q=h[q];Q===void 0&&(Q={},h[q]=Q);let ot=Q[X];ot===void 0&&(ot=M.clone(),Q[X]=ot,R.addEventListener("dispose",P)),M=ot}if(M.visible=R.visible,M.wireframe=R.wireframe,w===Xn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=i.properties.get(M);q.light=D}return M}function _(E,R,D,w,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let X=t.update(E),Q=E.material;if(Array.isArray(Q)){let ot=X.groups;for(let J=0,ut=ot.length;J<ut;J++){let tt=ot[J],mt=Q[tt.materialIndex];if(mt&&mt.visible){let xt=v(E,mt,w,M);E.onBeforeShadow(i,E,R,D,X,xt,tt),i.renderBufferDirect(D,null,X,xt,E,tt),E.onAfterShadow(i,E,R,D,X,xt,tt)}}}else if(Q.visible){let ot=v(E,Q,w,M);E.onBeforeShadow(i,E,R,D,X,ot,null),i.renderBufferDirect(D,null,X,ot,E,null),E.onAfterShadow(i,E,R,D,X,ot,null)}}let q=E.children;for(let X=0,Q=q.length;X<Q;X++)_(q[X],R,D,w,M)}function P(E){E.target.removeEventListener("dispose",P);for(let D in h){let w=h[D],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var wg={[Aa]:Ea,[Ca]:Ia,[Ra]:La,[Ss]:Pa,[Ea]:Aa,[Ia]:Ca,[La]:Ra,[Pa]:Ss};function Tg(i,t){function e(){let C=!1,K=new le,N=null,Z=new le(0,0,0,0);return{setMask:function(j){N!==j&&!C&&(i.colorMask(j,j,j,j),N=j)},setLocked:function(j){C=j},setClear:function(j,nt,yt,Nt,Wt){Wt===!0&&(j*=Nt,nt*=Nt,yt*=Nt),K.set(j,nt,yt,Nt),Z.equals(K)===!1&&(i.clearColor(j,nt,yt,Nt),Z.copy(K))},reset:function(){C=!1,N=null,Z.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,N=null,Z=null,j=null;return{setReversed:function(nt){if(K!==nt){let yt=t.get("EXT_clip_control");K?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT);let Nt=j;j=null,this.setClear(Nt)}K=nt},getReversed:function(){return K},setTest:function(nt){nt?dt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(nt){N!==nt&&!C&&(i.depthMask(nt),N=nt)},setFunc:function(nt){if(K&&(nt=wg[nt]),Z!==nt){switch(nt){case Aa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=nt}},setLocked:function(nt){C=nt},setClear:function(nt){j!==nt&&(K&&(nt=1-nt),i.clearDepth(nt),j=nt)},reset:function(){C=!1,N=null,Z=null,j=null,K=!1}}}function s(){let C=!1,K=null,N=null,Z=null,j=null,nt=null,yt=null,Nt=null,Wt=null;return{setTest:function(It){C||(It?dt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(It){K!==It&&!C&&(i.stencilMask(It),K=It)},setFunc:function(It,we,Te){(N!==It||Z!==we||j!==Te)&&(i.stencilFunc(It,we,Te),N=It,Z=we,j=Te)},setOp:function(It,we,Te){(nt!==It||yt!==we||Nt!==Te)&&(i.stencilOp(It,we,Te),nt=It,yt=we,Nt=Te)},setLocked:function(It){C=It},setClear:function(It){Wt!==It&&(i.clearStencil(It),Wt=It)},reset:function(){C=!1,K=null,N=null,Z=null,j=null,nt=null,yt=null,Nt=null,Wt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,P=null,E=null,R=new Bt(0,0,0),D=0,w=!1,M=null,I=null,q=null,X=null,Q=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ut=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),J=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),J=ut>=2);let mt=null,xt={},At=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),zt=new le().fromArray(At),O=new le().fromArray(Et);function ht(C,K,N,Z){let j=new Uint8Array(4),nt=i.createTexture();i.bindTexture(C,nt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<N;yt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(K+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return nt}let _t={};_t[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ss),Gt(!1),Zt(vc),dt(i.CULL_FACE),V(fi);function dt(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function Ct(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function St(C,K){return f[C]!==K?(i.bindFramebuffer(C,K),f[C]=K,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Xt(C,K){let N=d,Z=!1;if(C){N=u.get(K),N===void 0&&(N=[],u.set(K,N));let j=C.textures;if(N.length!==j.length||N[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,yt=j.length;nt<yt;nt++)N[nt]=i.COLOR_ATTACHMENT0+nt;N.length=j.length,Z=!0}}else N[0]!==i.BACK&&(N[0]=i.BACK,Z=!0);Z&&i.drawBuffers(N)}function Yt(C){return m!==C?(i.useProgram(C),m=C,!0):!1}let Vt={[Ni]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Vt[ku]=i.MIN,Vt[Vu]=i.MAX;let ne={[Hu]:i.ZERO,[Gu]:i.ONE,[Wu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function V(C,K,N,Z,j,nt,yt,Nt,Wt,It){if(C===fi){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),C!==Ou){if(C!==g||It!==w){if((p!==Ni||_!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,_=Ni),It)switch(C){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}y=null,v=null,P=null,E=null,R.set(0,0,0),D=0,g=C,w=It}return}j=j||K,nt=nt||N,yt=yt||Z,(K!==p||j!==_)&&(i.blendEquationSeparate(Vt[K],Vt[j]),p=K,_=j),(N!==y||Z!==v||nt!==P||yt!==E)&&(i.blendFuncSeparate(ne[N],ne[Z],ne[nt],ne[yt]),y=N,v=Z,P=nt,E=yt),(Nt.equals(R)===!1||Wt!==D)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Wt),R.copy(Nt),D=Wt),g=C,w=!1}function Ne(C,K){C.side===Yn?Ct(i.CULL_FACE):dt(i.CULL_FACE);let N=C.side===Ge;K&&(N=!N),Gt(N),C.blending===_s&&C.transparent===!1?V(fi):V(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Z=C.stencilWrite;a.setTest(Z),Z&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),te(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(C){M!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),M=C)}function Zt(C){C!==Nu?(dt(i.CULL_FACE),C!==I&&(C===vc?i.cullFace(i.BACK):C===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),I=C}function Rt(C){C!==q&&(J&&i.lineWidth(C),q=C)}function te(C,K,N){C?(dt(i.POLYGON_OFFSET_FILL),(X!==K||Q!==N)&&(i.polygonOffset(K,N),X=K,Q=N)):Ct(i.POLYGON_OFFSET_FILL)}function Pt(C){C?dt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function A(C){C===void 0&&(C=i.TEXTURE0+ot-1),mt!==C&&(i.activeTexture(C),mt=C)}function b(C,K,N){N===void 0&&(mt===null?N=i.TEXTURE0+ot-1:N=mt);let Z=xt[N];Z===void 0&&(Z={type:void 0,texture:void 0},xt[N]=Z),(Z.type!==C||Z.texture!==K)&&(mt!==N&&(i.activeTexture(N),mt=N),i.bindTexture(C,K||_t[C]),Z.type=C,Z.texture=K)}function Y(){let C=xt[mt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function L(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function H(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(C){zt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),zt.copy(C))}function S(C){O.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),O.copy(C))}function F(C,K){let N=h.get(K);N===void 0&&(N=new WeakMap,h.set(K,N));let Z=N.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(K,C.name),N.set(C,Z))}function G(C,K){let Z=h.get(K).get(C);l.get(K)!==Z&&(i.uniformBlockBinding(K,Z,C.__bindingPointIndex),l.set(K,Z))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},mt=null,xt={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,P=null,E=null,R=new Bt(0,0,0),D=0,w=!1,M=null,I=null,q=null,X=null,Q=null,zt.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ct,bindFramebuffer:St,drawBuffers:Xt,useProgram:Yt,setBlending:V,setMaterial:Ne,setFlipSided:Gt,setCullFace:Zt,setLineWidth:Rt,setPolygonOffset:te,setScissorTest:Pt,activeTexture:A,bindTexture:b,unbindTexture:Y,compressedTexImage2D:at,compressedTexImage3D:lt,texImage2D:H,texImage3D:$,updateUBOMapping:F,uniformBlockBinding:G,texStorage2D:kt,texStorage3D:L,texSubImage2D:st,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:vt,scissor:rt,viewport:S,reset:it}}function _h(i,t,e,n){let s=Ag(n);switch(e){case Ih:return i*t;case Dh:return i*t;case Uh:return i*t*2;case Jl:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case Lh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(i){switch(i){case $n:case Ch:return{byteLength:1,components:1};case pr:case Rh:case Mr:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case ki:case ql:case In:return{byteLength:4,components:1};case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Eg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Dt,c=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return d?new OffscreenCanvas(A,b):oo("canvas")}function x(A,b,Y){let at=1,lt=Pt(A);if((lt.width>Y||lt.height>Y)&&(at=Y/Math.max(lt.width,lt.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let st=Math.floor(at*lt.width),bt=Math.floor(at*lt.height);f===void 0&&(f=m(st,bt));let pt=b?m(st,bt):f;return pt.width=st,pt.height=bt,pt.getContext("2d").drawImage(A,0,0,st,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+bt+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,b,Y,at,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let st=b;if(b===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),b===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),b===i.RGBA){let bt=lt?Ao:Qt.getTransfer(at);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=bt===ae?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(A,b){let Y;return A?b===null||b===ki||b===Ts?Y=i.DEPTH24_STENCIL8:b===In?Y=i.DEPTH32F_STENCIL8:b===pr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===Ts?Y=i.DEPTH_COMPONENT24:b===In?Y=i.DEPTH_COMPONENT32F:b===pr&&(Y=i.DEPTH_COMPONENT16),Y}function P(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),D(b),b.isVideoTexture&&c.delete(b)}function R(A){let b=A.target;b.removeEventListener("dispose",R),M(b)}function D(A){let b=n.get(A);if(b.__webglInit===void 0)return;let Y=A.source,at=u.get(Y);if(at){let lt=at[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(A),Object.keys(at).length===0&&u.delete(Y)}n.remove(A)}function w(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let Y=A.source,at=u.get(Y);delete at[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let lt=0;lt<b.__webglFramebuffer[at].length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[at][lt]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=A.textures;for(let at=0,lt=Y.length;at<lt;at++){let st=n.get(Y[at]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(Y[at])}n.remove(A)}let I=0;function q(){I=0}function X(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function Q(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ot(A,b){let Y=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(Y,A,b);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function J(A,b){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){O(Y,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function ut(A,b){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){O(Y,A,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function tt(A,b){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){ht(Y,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let mt={[dr]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},xt={[sn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},At={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[Eo]:i.LEQUAL,[xf]:i.EQUAL,[yf]:i.GEQUAL,[_f]:i.GREATER,[vf]:i.NOTEQUAL};function Et(A,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===Xo||b.magFilter===Cr||b.magFilter===zi||b.minFilter===fn||b.minFilter===Xo||b.minFilter===Cr||b.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,mt[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,mt[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,mt[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==Cr&&b.minFilter!==zi||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function zt(A,b){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let at=b.source,lt=u.get(at);lt===void 0&&(lt={},u.set(at,lt));let st=Q(b);if(st!==A.__cacheKey){lt[st]===void 0&&(lt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[st].usedTimes++;let bt=lt[A.__cacheKey];bt!==void 0&&(lt[A.__cacheKey].usedTimes--,bt.usedTimes===0&&w(b)),A.__cacheKey=st,A.__webglTexture=lt[st].texture}return Y}function O(A,b,Y){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let lt=zt(A,b),st=b.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+Y);let bt=n.get(st);if(st.version!==bt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);let pt=Qt.getPrimaries(Qt.workingColorSpace),vt=b.colorSpace===ui?null:Qt.getPrimaries(b.colorSpace),kt=b.colorSpace===ui||pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let L=x(b.image,!1,s.maxTextureSize);L=te(b,L);let H=r.convert(b.format,b.colorSpace),$=r.convert(b.type),rt=v(b.internalFormat,H,$,b.colorSpace,b.isVideoTexture);Et(at,b);let S,F=b.mipmaps,G=b.isVideoTexture!==!0,it=bt.__version===void 0||lt===!0,C=st.dataReady,K=P(b,L);if(b.isDepthTexture)rt=_(b.format===As,b.type),it&&(G?e.texStorage2D(i.TEXTURE_2D,1,rt,L.width,L.height):e.texImage2D(i.TEXTURE_2D,0,rt,L.width,L.height,0,H,$,null));else if(b.isDataTexture)if(F.length>0){G&&it&&e.texStorage2D(i.TEXTURE_2D,K,rt,F[0].width,F[0].height);for(let N=0,Z=F.length;N<Z;N++)S=F[N],G?C&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,S.width,S.height,H,$,S.data):e.texImage2D(i.TEXTURE_2D,N,rt,S.width,S.height,0,H,$,S.data);b.generateMipmaps=!1}else G?(it&&e.texStorage2D(i.TEXTURE_2D,K,rt,L.width,L.height),C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,H,$,L.data)):e.texImage2D(i.TEXTURE_2D,0,rt,L.width,L.height,0,H,$,L.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,rt,F[0].width,F[0].height,L.depth);for(let N=0,Z=F.length;N<Z;N++)if(S=F[N],b.format!==yn)if(H!==null)if(G){if(C)if(b.layerUpdates.size>0){let j=_h(S.width,S.height,b.format,b.type);for(let nt of b.layerUpdates){let yt=S.data.subarray(nt*j/S.data.BYTES_PER_ELEMENT,(nt+1)*j/S.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,nt,S.width,S.height,1,H,yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,S.width,S.height,L.depth,H,S.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,rt,S.width,S.height,L.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,S.width,S.height,L.depth,H,$,S.data):e.texImage3D(i.TEXTURE_2D_ARRAY,N,rt,S.width,S.height,L.depth,0,H,$,S.data)}else{G&&it&&e.texStorage2D(i.TEXTURE_2D,K,rt,F[0].width,F[0].height);for(let N=0,Z=F.length;N<Z;N++)S=F[N],b.format!==yn?H!==null?G?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,S.width,S.height,H,S.data):e.compressedTexImage2D(i.TEXTURE_2D,N,rt,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?C&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,S.width,S.height,H,$,S.data):e.texImage2D(i.TEXTURE_2D,N,rt,S.width,S.height,0,H,$,S.data)}else if(b.isDataArrayTexture)if(G){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,rt,L.width,L.height,L.depth),C)if(b.layerUpdates.size>0){let N=_h(L.width,L.height,b.format,b.type);for(let Z of b.layerUpdates){let j=L.data.subarray(Z*N/L.data.BYTES_PER_ELEMENT,(Z+1)*N/L.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,L.width,L.height,1,H,$,j)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,H,$,L.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,L.width,L.height,L.depth,0,H,$,L.data);else if(b.isData3DTexture)G?(it&&e.texStorage3D(i.TEXTURE_3D,K,rt,L.width,L.height,L.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,H,$,L.data)):e.texImage3D(i.TEXTURE_3D,0,rt,L.width,L.height,L.depth,0,H,$,L.data);else if(b.isFramebufferTexture){if(it)if(G)e.texStorage2D(i.TEXTURE_2D,K,rt,L.width,L.height);else{let N=L.width,Z=L.height;for(let j=0;j<K;j++)e.texImage2D(i.TEXTURE_2D,j,rt,N,Z,0,H,$,null),N>>=1,Z>>=1}}else if(F.length>0){if(G&&it){let N=Pt(F[0]);e.texStorage2D(i.TEXTURE_2D,K,rt,N.width,N.height)}for(let N=0,Z=F.length;N<Z;N++)S=F[N],G?C&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,H,$,S):e.texImage2D(i.TEXTURE_2D,N,rt,H,$,S);b.generateMipmaps=!1}else if(G){if(it){let N=Pt(L);e.texStorage2D(i.TEXTURE_2D,K,rt,N.width,N.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,H,$,L)}else e.texImage2D(i.TEXTURE_2D,0,rt,H,$,L);g(b)&&p(at),bt.__version=st.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ht(A,b,Y){if(b.image.length!==6)return;let at=zt(A,b),lt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let st=n.get(lt);if(lt.version!==st.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let bt=Qt.getPrimaries(Qt.workingColorSpace),pt=b.colorSpace===ui?null:Qt.getPrimaries(b.colorSpace),vt=b.colorSpace===ui||bt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let kt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,H=[];for(let Z=0;Z<6;Z++)!kt&&!L?H[Z]=x(b.image[Z],!0,s.maxCubemapSize):H[Z]=L?b.image[Z].image:b.image[Z],H[Z]=te(b,H[Z]);let $=H[0],rt=r.convert(b.format,b.colorSpace),S=r.convert(b.type),F=v(b.internalFormat,rt,S,b.colorSpace),G=b.isVideoTexture!==!0,it=st.__version===void 0||at===!0,C=lt.dataReady,K=P(b,$);Et(i.TEXTURE_CUBE_MAP,b);let N;if(kt){G&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,K,F,$.width,$.height);for(let Z=0;Z<6;Z++){N=H[Z].mipmaps;for(let j=0;j<N.length;j++){let nt=N[j];b.format!==yn?rt!==null?G?C&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,0,0,nt.width,nt.height,rt,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,F,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,0,0,nt.width,nt.height,rt,S,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,F,nt.width,nt.height,0,rt,S,nt.data)}}}else{if(N=b.mipmaps,G&&it){N.length>0&&K++;let Z=Pt(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,K,F,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(L){G?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,H[Z].width,H[Z].height,rt,S,H[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,F,H[Z].width,H[Z].height,0,rt,S,H[Z].data);for(let j=0;j<N.length;j++){let yt=N[j].image[Z].image;G?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,0,0,yt.width,yt.height,rt,S,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,F,yt.width,yt.height,0,rt,S,yt.data)}}else{G?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,rt,S,H[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,F,rt,S,H[Z]);for(let j=0;j<N.length;j++){let nt=N[j];G?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,0,0,rt,S,nt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,F,rt,S,nt.image[Z])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),st.__version=lt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function _t(A,b,Y,at,lt,st){let bt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),vt=v(Y.internalFormat,bt,pt,Y.colorSpace),kt=n.get(b),L=n.get(Y);if(L.__renderTarget=b,!kt.__hasExternalTextures){let H=Math.max(1,b.width>>st),$=Math.max(1,b.height>>st);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,vt,H,$,b.depth,0,bt,pt,null):e.texImage2D(lt,st,vt,H,$,0,bt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,lt,L.__webglTexture,0,Gt(b)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,lt,L.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(A,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let at=b.depthTexture,lt=at&&at.isDepthTexture?at.type:null,st=_(b.stencilBuffer,lt),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Gt(b);Zt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,st,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,A)}else{let at=b.textures;for(let lt=0;lt<at.length;lt++){let st=at[lt],bt=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),vt=v(st.internalFormat,bt,pt,st.colorSpace),kt=Gt(b);Y&&Zt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,vt,b.width,b.height):Zt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ot(b.depthTexture,0);let lt=at.__webglTexture,st=Gt(b);if(b.depthTexture.format===vs)Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(b.depthTexture.format===As)Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function St(A){let b=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",lt)};at.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=at}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ct(b.__webglFramebuffer,A)}else if(Y){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),dt(b.__webglDepthbuffer[at],A,!1);else{let lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),dt(b.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(A,b,Y){let at=n.get(A);b!==void 0&&_t(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&St(A)}function Yt(A){let b=A.texture,Y=n.get(A),at=n.get(b);A.addEventListener("dispose",R);let lt=A.textures,st=A.isWebGLCubeRenderTarget===!0,bt=lt.length>1;if(bt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,o.memory.textures++),st){Y.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[pt]=[];for(let vt=0;vt<b.mipmaps.length;vt++)Y.__webglFramebuffer[pt][vt]=i.createFramebuffer()}else Y.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)Y.__webglFramebuffer[pt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(bt)for(let pt=0,vt=lt.length;pt<vt;pt++){let kt=n.get(lt[pt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Zt(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let vt=lt[pt];Y.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);let kt=r.convert(vt.format,vt.colorSpace),L=r.convert(vt.type),H=v(vt.internalFormat,kt,L,vt.colorSpace,A.isXRRenderTarget===!0),$=Gt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,H,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Et(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)_t(Y.__webglFramebuffer[pt][vt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else _t(Y.__webglFramebuffer[pt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,vt=lt.length;pt<vt;pt++){let kt=lt[pt],L=n.get(kt);e.bindTexture(i.TEXTURE_2D,L.__webglTexture),Et(i.TEXTURE_2D,kt),_t(Y.__webglFramebuffer,A,kt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,at.__webglTexture),Et(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)_t(Y.__webglFramebuffer[vt],A,b,i.COLOR_ATTACHMENT0,pt,vt);else _t(Y.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,pt,0);g(b)&&p(pt),e.unbindTexture()}A.depthBuffer&&St(A)}function Vt(A){let b=A.textures;for(let Y=0,at=b.length;Y<at;Y++){let lt=b[Y];if(g(lt)){let st=y(A),bt=n.get(lt).__webglTexture;e.bindTexture(st,bt),p(st),e.unbindTexture()}}}let ne=[],V=[];function Ne(A){if(A.samples>0){if(Zt(A)===!1){let b=A.textures,Y=A.width,at=A.height,lt=i.COLOR_BUFFER_BIT,st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(A),pt=b.length>1;if(pt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let kt=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,lt,i.NEAREST),l===!0&&(ne.length=0,V.length=0,ne.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ne.push(st),V.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let kt=n.get(b[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Gt(A){return Math.min(s.maxSamples,A.samples)}function Zt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(A){let b=o.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function te(A,b){let Y=A.colorSpace,at=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Ns&&Y!==ui&&(Qt.getTransfer(Y)===ae?(at!==yn||lt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.setTexture2D=ot,this.setTexture2DArray=J,this.setTexture3D=ut,this.setTextureCube=tt,this.rebindTextures=Xt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Zt}function Cg(i,t){function e(n,s=ui){let r,o=Qt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Lh)return i.RGB;if(n===yn)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===to||n===eo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Va)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sl=class extends xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ln=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null,x=new bl,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],P=new Dt,E=null,R=new xe;R.viewport=new le;let D=new xe;D.viewport=new le;let w=[R,D],M=new Sl,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ht=v[O];return ht===void 0&&(ht=new hr,v[O]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(O){let ht=v[O];return ht===void 0&&(ht=new hr,v[O]=ht),ht.getGripSpace()},this.getHand=function(O){let ht=v[O];return ht===void 0&&(ht=new hr,v[O]=ht),ht.getHandSpace()};function X(O){let ht=_.indexOf(O.inputSource);if(ht===-1)return;let _t=v[ht];_t!==void 0&&(_t.update(O.inputSource,O.frame,h||o),_t.dispatchEvent({type:O.type,data:O.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let O=0;O<v.length;O++){let ht=_[O];ht!==null&&(_[O]=null,v[O].disconnect(ht))}I=null,q=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(O){h=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,_t=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?As:vs,_t=g.stencil?Ts:ki);let Ct={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new rn(u.textureWidth,u.textureHeight,{format:yn,type:$n,depthTexture:new Rs(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ot(O){for(let ht=0;ht<O.removed.length;ht++){let _t=O.removed[ht],dt=_.indexOf(_t);dt>=0&&(_[dt]=null,v[dt].disconnect(_t))}for(let ht=0;ht<O.added.length;ht++){let _t=O.added[ht],dt=_.indexOf(_t);if(dt===-1){for(let St=0;St<v.length;St++)if(St>=_.length){_.push(_t),dt=St;break}else if(_[St]===null){_[St]=_t,dt=St;break}if(dt===-1)break}let Ct=v[dt];Ct&&Ct.connect(_t)}}let J=new U,ut=new U;function tt(O,ht,_t){J.setFromMatrixPosition(ht.matrixWorld),ut.setFromMatrixPosition(_t.matrixWorld);let dt=J.distanceTo(ut),Ct=ht.projectionMatrix.elements,St=_t.projectionMatrix.elements,Xt=Ct[14]/(Ct[10]-1),Yt=Ct[14]/(Ct[10]+1),Vt=(Ct[9]+1)/Ct[5],ne=(Ct[9]-1)/Ct[5],V=(Ct[8]-1)/Ct[0],Ne=(St[8]+1)/St[0],Gt=Xt*V,Zt=Xt*Ne,Rt=dt/(-V+Ne),te=Rt*-V;if(ht.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(te),O.translateZ(Rt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Ct[10]===-1)O.projectionMatrix.copy(ht.projectionMatrix),O.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Pt=Xt+Rt,A=Yt+Rt,b=Gt-te,Y=Zt+(dt-te),at=Vt*Yt/A*Pt,lt=ne*Yt/A*Pt;O.projectionMatrix.makePerspective(b,Y,at,lt,Pt,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function mt(O,ht){ht===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ht.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let ht=O.near,_t=O.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),M.near=D.near=R.near=ht,M.far=D.far=R.far=_t,(I!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,q=M.far),R.layers.mask=O.layers.mask|2,D.layers.mask=O.layers.mask|4,M.layers.mask=R.layers.mask|D.layers.mask;let dt=O.parent,Ct=M.cameras;mt(M,dt);for(let St=0;St<Ct.length;St++)mt(Ct[St],dt);Ct.length===2?tt(M,R,D):M.projectionMatrix.copy(R.projectionMatrix),xt(O,M,dt)};function xt(O,ht,_t){_t===null?O.matrix.copy(ht.matrixWorld):(O.matrix.copy(_t.matrixWorld),O.matrix.invert(),O.matrix.multiply(ht.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ht.projectionMatrix),O.projectionMatrixInverse.copy(ht.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=mr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let At=null;function Et(O,ht){if(c=ht.getViewerPose(h||o),m=ht,c!==null){let _t=c.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let dt=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let St=0;St<_t.length;St++){let Xt=_t[St],Yt=null;if(d!==null)Yt=d.getViewport(Xt);else{let ne=f.getViewSubImage(u,Xt);Yt=ne.viewport,St===0&&(t.setRenderTargetTextures(y,ne.colorTexture,u.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(y))}let Vt=w[St];Vt===void 0&&(Vt=new xe,Vt.layers.enable(St),Vt.viewport=new le,w[St]=Vt),Vt.matrix.fromArray(Xt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Xt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),St===0&&(M.matrix.copy(Vt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(Vt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let St=f.getDepthInformation(_t[0]);St&&St.isValid&&St.texture&&x.init(t,St,s.renderState)}}for(let _t=0;_t<v.length;_t++){let dt=_[_t],Ct=v[_t];dt!==null&&Ct!==void 0&&Ct.update(dt,ht,h||o)}At&&At(O,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let zt=new Vh;zt.setAnimationLoop(Et),this.setAnimationLoop=function(O){At=O},this.dispose=function(){}}},Di=new Xe,Lg=new ee;function Dg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,kh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ge&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ge&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(Di)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function h(y,v){let _=s[y.id];_===void 0&&(m(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",g));let P=v.program;n.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(u(y),r[y.id]=E)}function c(y){let v=f();y.__bindingPointIndex=v;let _=i.createBuffer(),P=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=s[y.id],_=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){let D=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,M=D.length;w<M;w++){let I=D[w];if(d(I,E,w,P)===!0){let q=I.__offset,X=Array.isArray(I.value)?I.value:[I.value],Q=0;for(let ot=0;ot<X.length;ot++){let J=X[ot],ut=x(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,q+Q,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,Q),Q+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,P){let E=y.value,R=v+"_"+_;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{let D=P[R];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[R]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,P=16;for(let R=0,D=v.length;R<D;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,I=w.length;M<I;M++){let q=w[M],X=Array.isArray(q.value)?q.value:[q.value];for(let Q=0,ot=X.length;Q<ot;Q++){let J=X[Q],ut=x(J),tt=_%P,mt=tt%ut.boundary,xt=tt+mt;_+=mt,xt!==0&&P-xt<ut.storage&&(_+=P-xt),q.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=ut.storage}}}let E=_%P;return E>0&&(_+=P-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var go=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=di,this.toneMappingExposure=1;let _=this,P=!1,E=0,R=0,D=null,w=-1,M=null,I=new le,q=new le,X=null,Q=new Bt(0),ot=0,J=e.width,ut=e.height,tt=1,mt=null,xt=null,At=new le(0,0,J,ut),Et=new le(0,0,J,ut),zt=!1,O=new gr,ht=!1,_t=!1,dt=new ee,Ct=new ee,St=new U,Xt=new le,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function ne(){return D===null?tt:1}let V=n;function Ne(T,z){return e.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",nt,!1),V===null){let z="webgl2";if(V=Ne(z,T),V===null)throw Ne(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,Zt,Rt,te,Pt,A,b,Y,at,lt,st,bt,pt,vt,kt,L,H,$,rt,S,F,G,it,C;function K(){Gt=new $m(V),Gt.init(),G=new Cg(V,Gt),Zt=new Wm(V,Gt,t,G),Rt=new Tg(V,Gt),Zt.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),te=new Qm(V),Pt=new fg,A=new Eg(V,Gt,Rt,Pt,Zt,G,te),b=new qm(_),Y=new Jm(_),at=new od(V),it=new Hm(V,at),lt=new Km(V,at,te,it),st=new e0(V,lt,at,te),rt=new t0(V,Zt,A),L=new Xm(Pt),bt=new ug(_,b,Y,Gt,Zt,it,L),pt=new Dg(_,Pt),vt=new pg,kt=new yg(Gt),$=new Vm(_,b,Y,Rt,st,d,l),H=new bg(_,st,Zt),C=new Ug(V,te,Zt,Rt),S=new Gm(V,Gt,te),F=new jm(V,Gt,te),te.programs=bt.programs,_.capabilities=Zt,_.extensions=Gt,_.properties=Pt,_.renderLists=vt,_.shadowMap=H,_.state=Rt,_.info=te}K();let N=new wl(_,V);this.xr=N,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(J,ut,!1))},this.getSize=function(T){return T.set(J,ut)},this.setSize=function(T,z,k=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,ut=z,e.width=Math.floor(T*tt),e.height=Math.floor(z*tt),k===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(J*tt,ut*tt).floor()},this.setDrawingBufferSize=function(T,z,k){J=T,ut=z,tt=k,e.width=Math.floor(T*k),e.height=Math.floor(z*k),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(At)},this.setViewport=function(T,z,k,W){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,z,k,W),Rt.viewport(I.copy(At).multiplyScalar(tt).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,z,k,W){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,z,k,W),Rt.scissor(q.copy(Et).multiplyScalar(tt).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){Rt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){mt=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(T=!0,z=!0,k=!0){let W=0;if(T){let B=!1;if(D!==null){let ct=D.texture.format;B=ct===jl||ct===Kl||ct===$l}if(B){let ct=D.texture.type,ft=ct===$n||ct===ki||ct===pr||ct===Ts||ct===Yl||ct===Zl,Mt=$.getClearColor(),wt=$.getClearAlpha(),Ot=Mt.r,Ft=Mt.g,Tt=Mt.b;ft?(m[0]=Ot,m[1]=Ft,m[2]=Tt,m[3]=wt,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=Ot,x[1]=Ft,x[2]=Tt,x[3]=wt,V.clearBufferiv(V.COLOR,0,x))}else W|=V.COLOR_BUFFER_BIT}z&&(W|=V.DEPTH_BUFFER_BIT),k&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),vt.dispose(),kt.dispose(),Pt.dispose(),b.dispose(),Y.dispose(),st.dispose(),it.dispose(),C.dispose(),bt.dispose(),N.dispose(),N.removeEventListener("sessionstart",Qi),N.removeEventListener("sessionend",ni),En.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=te.autoReset,z=H.enabled,k=H.autoUpdate,W=H.needsUpdate,B=H.type;K(),te.autoReset=T,H.enabled=z,H.autoUpdate=k,H.needsUpdate=W,H.type=B}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function yt(T){let z=T.target;z.removeEventListener("dispose",yt),Nt(z)}function Nt(T){Wt(T),Pt.remove(T)}function Wt(T){let z=Pt.get(T).programs;z!==void 0&&(z.forEach(function(k){bt.releaseProgram(k)}),T.isShaderMaterial&&bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,k,W,B,ct){z===null&&(z=Yt);let ft=B.isMesh&&B.matrixWorld.determinant()<0,Mt=cn(T,z,k,W,B);Rt.setMaterial(W,ft);let wt=k.index,Ot=1;if(W.wireframe===!0){if(wt=lt.getWireframeAttribute(k),wt===void 0)return;Ot=2}let Ft=k.drawRange,Tt=k.attributes.position,$t=Ft.start*Ot,ie=(Ft.start+Ft.count)*Ot;ct!==null&&($t=Math.max($t,ct.start*Ot),ie=Math.min(ie,(ct.start+ct.count)*Ot)),wt!==null?($t=Math.max($t,0),ie=Math.min(ie,wt.count)):Tt!=null&&($t=Math.max($t,0),ie=Math.min(ie,Tt.count));let oe=ie-$t;if(oe<0||oe===1/0)return;it.setup(B,W,Mt,k,wt);let Re,jt=S;if(wt!==null&&(Re=at.get(wt),jt=F,jt.setIndex(Re)),B.isMesh)W.wireframe===!0?(Rt.setLineWidth(W.wireframeLinewidth*ne()),jt.setMode(V.LINES)):jt.setMode(V.TRIANGLES);else if(B.isLine){let Lt=W.linewidth;Lt===void 0&&(Lt=1),Rt.setLineWidth(Lt*ne()),B.isLineSegments?jt.setMode(V.LINES):B.isLineLoop?jt.setMode(V.LINE_LOOP):jt.setMode(V.LINE_STRIP)}else B.isPoints?jt.setMode(V.POINTS):B.isSprite&&jt.setMode(V.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Lt=B._multiDrawStarts,Ke=B._multiDrawCounts,Kt=B._multiDrawCount,ze=wt?at.get(wt).bytesPerElement:1,zn=Pt.get(W).currentProgram.getUniforms();for(let ke=0;ke<Kt;ke++)zn.setValue(V,"_gl_DrawID",ke),jt.render(Lt[ke]/ze,Ke[ke])}else if(B.isInstancedMesh)jt.renderInstances($t,oe,B.count);else if(k.isInstancedBufferGeometry){let Lt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ke=Math.min(k.instanceCount,Lt);jt.renderInstances($t,oe,Ke)}else jt.render($t,oe)};function It(T,z,k){T.transparent===!0&&T.side===Yn&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,ue(T,z,k),T.side=pi,T.needsUpdate=!0,ue(T,z,k),T.side=Yn):ue(T,z,k)}this.compile=function(T,z,k=null){k===null&&(k=T),p=kt.get(k),p.init(z),v.push(p),k.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==k&&T.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let ft=0;ft<ct.length;ft++){let Mt=ct[ft];It(Mt,k,B),W.add(Mt)}else It(ct,k,B),W.add(ct)}),v.pop(),p=null,W},this.compileAsync=function(T,z,k=null){let W=this.compile(T,z,k);return new Promise(B=>{function ct(){if(W.forEach(function(ft){Pt.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){B(T);return}setTimeout(ct,10)}Gt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let we=null;function Te(T){we&&we(T)}function Qi(){En.stop()}function ni(){En.start()}let En=new Vh;En.setAnimationLoop(Te),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(T){we=T,N.setAnimationLoop(T),T===null?En.stop():En.start()},N.addEventListener("sessionstart",Qi),N.addEventListener("sessionend",ni),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(z),z=N.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,D),p=kt.get(T,v.length),p.init(z),v.push(p),Ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,ht=L.init(this.clippingPlanes,_t),g=vt.get(T,y.length),g.init(),y.push(g),N.enabled===!0&&N.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&ts(ct,z,-1/0,_.sortObjects)}ts(T,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(mt,xt),Vt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Vt&&$.addToRenderList(g,T),this.info.render.frame++,ht===!0&&L.beginShadows();let k=p.state.shadowsArray;H.render(k,T,z),ht===!0&&L.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(p.setupLights(),z.isArrayCamera){let ct=z.cameras;if(B.length>0)for(let ft=0,Mt=ct.length;ft<Mt;ft++){let wt=ct[ft];Ks(W,B,T,wt)}Vt&&$.render(T);for(let ft=0,Mt=ct.length;ft<Mt;ft++){let wt=ct[ft];Ai(g,T,wt,wt.viewport)}}else B.length>0&&Ks(W,B,T,z),Vt&&$.render(T),Ai(g,T,z);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,z),it.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ht===!0&&L.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ts(T,z,k,W){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||O.intersectsSprite(T)){W&&Xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let ft=st.update(T),Mt=T.material;Mt.visible&&g.push(T,ft,Mt,k,Xt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||O.intersectsObject(T))){let ft=st.update(T),Mt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Xt.copy(ft.boundingSphere.center)),Xt.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(Mt)){let wt=ft.groups;for(let Ot=0,Ft=wt.length;Ot<Ft;Ot++){let Tt=wt[Ot],$t=Mt[Tt.materialIndex];$t&&$t.visible&&g.push(T,ft,$t,k,Xt.z,Tt)}}else Mt.visible&&g.push(T,ft,Mt,k,Xt.z,null)}}let ct=T.children;for(let ft=0,Mt=ct.length;ft<Mt;ft++)ts(ct[ft],z,k,W)}function Ai(T,z,k,W){let B=T.opaque,ct=T.transmissive,ft=T.transparent;p.setupLightsView(k),ht===!0&&L.setGlobalState(_.clippingPlanes,k),W&&Rt.viewport(I.copy(W)),B.length>0&&Ei(B,z,k),ct.length>0&&Ei(ct,z,k),ft.length>0&&Ei(ft,z,k),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ks(T,z,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Mr:$n,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let ct=p.state.transmissionRenderTarget[W.id],ft=W.viewport||I;ct.setSize(ft.z,ft.w);let Mt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(Q),ot=_.getClearAlpha(),ot<1&&_.setClearColor(16777215,.5),_.clear(),Vt&&$.render(k);let wt=_.toneMapping;_.toneMapping=di;let Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ht===!0&&L.setGlobalState(_.clippingPlanes,W),Ei(T,k,W),A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Tt=0,$t=z.length;Tt<$t;Tt++){let ie=z[Tt],oe=ie.object,Re=ie.geometry,jt=ie.material,Lt=ie.group;if(jt.side===Yn&&oe.layers.test(W.layers)){let Ke=jt.side;jt.side=Ge,jt.needsUpdate=!0,Be(oe,k,W,Re,jt,Lt),jt.side=Ke,jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct))}_.setRenderTarget(Mt),_.setClearColor(Q,ot),Ot!==void 0&&(W.viewport=Ot),_.toneMapping=wt}function Ei(T,z,k){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ct=T.length;B<ct;B++){let ft=T[B],Mt=ft.object,wt=ft.geometry,Ot=W===null?ft.material:W,Ft=ft.group;Mt.layers.test(k.layers)&&Be(Mt,z,k,wt,Ot,Ft)}}function Be(T,z,k,W,B,ct){T.onBeforeRender(_,z,k,W,B,ct),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,z,k,W,T,ct),B.transparent===!0&&B.side===Yn&&B.forceSinglePass===!1?(B.side=Ge,B.needsUpdate=!0,_.renderBufferDirect(k,z,W,B,T,ct),B.side=pi,B.needsUpdate=!0,_.renderBufferDirect(k,z,W,B,T,ct),B.side=Yn):_.renderBufferDirect(k,z,W,B,T,ct),T.onAfterRender(_,z,k,W,B,ct)}function ue(T,z,k){z.isScene!==!0&&(z=Yt);let W=Pt.get(T),B=p.state.lights,ct=p.state.shadowsArray,ft=B.state.version,Mt=bt.getParameters(T,B.state,ct,z,k),wt=bt.getProgramCacheKey(Mt),Ot=W.programs;W.environment=T.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(T.isMeshStandardMaterial?Y:b).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",yt),Ot=new Map,W.programs=Ot);let Ft=Ot.get(wt);if(Ft!==void 0){if(W.currentProgram===Ft&&W.lightsStateVersion===ft)return gn(T,Mt),Ft}else Mt.uniforms=bt.getUniforms(T),T.onBeforeCompile(Mt,_),Ft=bt.acquireProgram(Mt,wt),Ot.set(wt,Ft),W.uniforms=Mt.uniforms;let Tt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=L.uniform),gn(T,Mt),W.needsLights=Wo(T),W.lightsStateVersion=ft,W.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ft,W.uniformsList=null,Ft}function Bn(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ms.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function gn(T,z){let k=Pt.get(T);k.outputColorSpace=z.outputColorSpace,k.batching=z.batching,k.batchingColor=z.batchingColor,k.instancing=z.instancing,k.instancingColor=z.instancingColor,k.instancingMorph=z.instancingMorph,k.skinning=z.skinning,k.morphTargets=z.morphTargets,k.morphNormals=z.morphNormals,k.morphColors=z.morphColors,k.morphTargetsCount=z.morphTargetsCount,k.numClippingPlanes=z.numClippingPlanes,k.numIntersection=z.numClipIntersection,k.vertexAlphas=z.vertexAlphas,k.vertexTangents=z.vertexTangents,k.toneMapping=z.toneMapping}function cn(T,z,k,W,B){z.isScene!==!0&&(z=Yt),A.resetTextureUnits();let ct=z.fog,ft=W.isMeshStandardMaterial?z.environment:null,Mt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ns,wt=(W.isMeshStandardMaterial?Y:b).get(W.envMap||ft),Ot=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ft=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,ie=!!k.morphAttributes.color,oe=di;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(oe=_.toneMapping);let Re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,jt=Re!==void 0?Re.length:0,Lt=Pt.get(W),Ke=p.state.lights;if(ht===!0&&(_t===!0||T!==M)){let hn=T===M&&W.id===w;L.setState(W,T,hn)}let Kt=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ke.state.version||Lt.outputColorSpace!==Mt||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==wt||W.fog===!0&&Lt.fog!==ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==L.numPlanes||Lt.numIntersection!==L.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==Ft||Lt.morphTargets!==Tt||Lt.morphNormals!==$t||Lt.morphColors!==ie||Lt.toneMapping!==oe||Lt.morphTargetsCount!==jt)&&(Kt=!0):(Kt=!0,Lt.__version=W.version);let ze=Lt.currentProgram;Kt===!0&&(ze=ue(W,z,B));let zn=!1,ke=!1,Cn=!1,de=ze.getUniforms(),Rn=Lt.uniforms;if(Rt.useProgram(ze.program)&&(zn=!0,ke=!0,Cn=!0),W.id!==w&&(w=W.id,ke=!0),zn||M!==T){Rt.buffers.depth.getReversed()?(dt.copy(T.projectionMatrix),kf(dt),Vf(dt),de.setValue(V,"projectionMatrix",dt)):de.setValue(V,"projectionMatrix",T.projectionMatrix),de.setValue(V,"viewMatrix",T.matrixWorldInverse);let ii=de.map.cameraPosition;ii!==void 0&&ii.setValue(V,St.setFromMatrixPosition(T.matrixWorld)),Zt.logarithmicDepthBuffer&&de.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,ke=!0,Cn=!0)}if(B.isSkinnedMesh){de.setOptional(V,B,"bindMatrix"),de.setOptional(V,B,"bindMatrixInverse");let hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),de.setValue(V,"boneTexture",hn.boneTexture,A))}B.isBatchedMesh&&(de.setOptional(V,B,"batchingTexture"),de.setValue(V,"batchingTexture",B._matricesTexture,A),de.setOptional(V,B,"batchingIdTexture"),de.setValue(V,"batchingIdTexture",B._indirectTexture,A),de.setOptional(V,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(V,"batchingColorTexture",B._colorsTexture,A));let js=k.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&rt.update(B,k,ze),(ke||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,de.setValue(V,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Rn.envMap.value=wt,Rn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),ke&&(de.setValue(V,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&ye(Rn,Cn),ct&&W.fog===!0&&pt.refreshFogUniforms(Rn,ct),pt.refreshMaterialUniforms(Rn,W,tt,ut,p.state.transmissionRenderTarget[T.id]),Ms.upload(V,Bn(Lt),Rn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ms.upload(V,Bn(Lt),Rn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(V,"center",B.center),de.setValue(V,"modelViewMatrix",B.modelViewMatrix),de.setValue(V,"normalMatrix",B.normalMatrix),de.setValue(V,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let hn=W.uniformsGroups;for(let ii=0,si=hn.length;ii<si;ii++){let _c=hn[ii];C.update(_c,ze),C.bind(_c,ze)}}return ze}function ye(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Wo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,z,k){Pt.get(T.texture).__webglTexture=z,Pt.get(T.depthTexture).__webglTexture=k;let W=Pt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let k=Pt.get(T);k.__webglFramebuffer=z,k.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,k=0){D=T,E=z,R=k;let W=!0,B=null,ct=!1,ft=!1;if(T){let wt=Pt.get(T);if(wt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(V.FRAMEBUFFER,null),W=!1;else if(wt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(wt.__hasExternalTextures)A.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Tt=T.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&Pt.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);let Ft=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?B=Ft[z][k]:B=Ft[z],ct=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?B=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[k]:B=Ft,I.copy(T.viewport),q.copy(T.scissor),X=T.scissorTest}else I.copy(At).multiplyScalar(tt).floor(),q.copy(Et).multiplyScalar(tt).floor(),X=zt;if(Rt.bindFramebuffer(V.FRAMEBUFFER,B)&&W&&Rt.drawBuffers(T,B),Rt.viewport(I),Rt.scissor(q),Rt.setScissorTest(X),ct){let wt=Pt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,k)}else if(ft){let wt=Pt.get(T.texture),Ot=z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,wt.__webglTexture,k||0,Ot)}w=-1},this.readRenderTargetPixels=function(T,z,k,W,B,ct,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){Rt.bindFramebuffer(V.FRAMEBUFFER,Mt);try{let wt=T.texture,Ot=wt.format,Ft=wt.type;if(!Zt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-W&&k>=0&&k<=T.height-B&&V.readPixels(z,k,W,B,G.convert(Ot),G.convert(Ft),ct)}finally{let wt=D!==null?Pt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,z,k,W,B,ct,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let wt=T.texture,Ot=wt.format,Ft=wt.type;if(!Zt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-W&&k>=0&&k<=T.height-B){Rt.bindFramebuffer(V.FRAMEBUFFER,Mt);let Tt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.bufferData(V.PIXEL_PACK_BUFFER,ct.byteLength,V.STREAM_READ),V.readPixels(z,k,W,B,G.convert(Ot),G.convert(Ft),0);let $t=D!==null?Pt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,$t);let ie=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await zf(V,ie,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ct),V.deleteBuffer(Tt),V.deleteSync(ie),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,k=0){T.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-k),B=Math.floor(T.image.width*W),ct=Math.floor(T.image.height*W),ft=z!==null?z.x:0,Mt=z!==null?z.y:0;A.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,k,0,0,ft,Mt,B,ct),Rt.unbindTexture()},this.copyTextureToTexture=function(T,z,k=null,W=null,B=0){T.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],z=arguments[2],B=arguments[3]||0,k=null);let ct,ft,Mt,wt,Ot,Ft,Tt,$t,ie,oe=T.isCompressedTexture?T.mipmaps[B]:T.image;k!==null?(ct=k.max.x-k.min.x,ft=k.max.y-k.min.y,Mt=k.isBox3?k.max.z-k.min.z:1,wt=k.min.x,Ot=k.min.y,Ft=k.isBox3?k.min.z:0):(ct=oe.width,ft=oe.height,Mt=oe.depth||1,wt=0,Ot=0,Ft=0),W!==null?(Tt=W.x,$t=W.y,ie=W.z):(Tt=0,$t=0,ie=0);let Re=G.convert(z.format),jt=G.convert(z.type),Lt;z.isData3DTexture?(A.setTexture3D(z,0),Lt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Lt=V.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Lt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let Ke=V.getParameter(V.UNPACK_ROW_LENGTH),Kt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ze=V.getParameter(V.UNPACK_SKIP_PIXELS),zn=V.getParameter(V.UNPACK_SKIP_ROWS),ke=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,oe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,oe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,wt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ot),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ft);let Cn=T.isDataArrayTexture||T.isData3DTexture,de=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Rn=Pt.get(T),js=Pt.get(z),hn=Pt.get(Rn.__renderTarget),ii=Pt.get(js.__renderTarget);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,hn.__webglFramebuffer),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Mt;si++)Cn&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,B,Ft+si),T.isDepthTexture?(de&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,B,ie+si),V.blitFramebuffer(wt,Ot,ct,ft,Tt,$t,ct,ft,V.DEPTH_BUFFER_BIT,V.NEAREST)):de?V.copyTexSubImage3D(Lt,B,Tt,$t,ie+si,wt,Ot,ct,ft):V.copyTexSubImage2D(Lt,B,Tt,$t,ie+si,wt,Ot,ct,ft);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else de?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Lt,B,Tt,$t,ie,ct,ft,Mt,Re,jt,oe.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Lt,B,Tt,$t,ie,ct,ft,Mt,Re,oe.data):V.texSubImage3D(Lt,B,Tt,$t,ie,ct,ft,Mt,Re,jt,oe):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,B,Tt,$t,ct,ft,Re,jt,oe.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,B,Tt,$t,oe.width,oe.height,Re,oe.data):V.texSubImage2D(V.TEXTURE_2D,B,Tt,$t,ct,ft,Re,jt,oe);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ke),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Kt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,zn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ke),B===0&&z.generateMipmaps&&V.generateMipmap(Lt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,k=null,W=null,B=0){return T.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,W=arguments[1]||null,T=arguments[2],z=arguments[3],B=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,k,W,B)},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){E=0,R=0,D=null,Rt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}},xo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dn=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tl=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,h=sn,c=sn,f,u){super(null,o,a,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new ee,vh=new ee,Jr=[],yh=new Kn,Ng=new ee,ir=new _e,sr=new Vi,Ps=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),yh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),sr.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),vh.multiplyMatrices(n,ms),ir.matrixWorld=vh,ir.raycast(t,Jr);for(let o=0,a=Jr.length;o<a;o++){let l=Jr[o];l.instanceId=r,l.object=this,e.push(l)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(s*this.count),s,this.count,Jl,In));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gi=class extends je{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],u=n[s+1]-c,d=(o-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,l=new ee;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_o=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends _o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;u*=c,d*=c,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $r=new U,va=new ec,ya=new ec,Ma=new ec,an=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),h=$r);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),va.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,x,g),ya.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,x,g),Ma.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,x,g)}else this.curveType==="catmullrom"&&(va.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),ya.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Ma.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(va.calc(l),ya.calc(l),Ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fg(i,t){let e=1-i;return e*e*t}function Og(i,t){return 2*(1-i)*i*t}function Bg(i,t){return i*i*t}function ur(i,t,e,n){return Fg(i,t)+Og(i,e)+Bg(i,n)}function zg(i,t){let e=1-i;return e*e*e*t}function kg(i,t){let e=1-i;return 3*e*e*i*t}function Vg(i,t){return 3*(1-i)*i*i*t}function Hg(i,t){return i*i*i*t}function fr(i,t,e,n,s){return zg(i,t)+kg(i,e)+Vg(i,n)+Hg(i,s)}var El=class extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Mn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends Mn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Mn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Mn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y),ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Mh(a,l.x,h.x,c.x,f.x),Mh(a,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Gg=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:an,CubicBezierCurve:El,CubicBezierCurve3:vr,EllipseCurve:_o,LineCurve:Cl,LineCurve3:Rl,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:vo,SplineCurve:Il});var Un=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function y(){let _=new U,P=new U,E=0,R=(e-t)/n;for(let D=0;D<=r;D++){let w=[],M=D/r,I=M*(e-t)+t;for(let q=0;q<=s;q++){let X=q/s,Q=X*l+a,ot=Math.sin(Q),J=Math.cos(Q);P.x=I*ot,P.y=-M*n+g,P.z=I*J,f.push(P.x,P.y,P.z),_.set(ot,R,J).normalize(),u.push(_.x,_.y,_.z),d.push(X,1-M),w.push(m++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let M=x[w][D],I=x[w+1][D],q=x[w+1][D+1],X=x[w][D+1];(t>0||w!==0)&&(c.push(M,I,X),E+=3),(e>0||w!==r-1)&&(c.push(I,q,X),E+=3)}h.addGroup(p,E,0),p+=E}function v(_){let P=m,E=new Dt,R=new U,D=0,w=_===!0?t:e,M=_===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let q=0;q<=s;q++){let Q=q/s*l+a,ot=Math.cos(Q),J=Math.sin(Q);R.x=w*J,R.y=g*M,R.z=w*ot,f.push(R.x,R.y,R.z),u.push(0,M,0),E.x=ot*.5+.5,E.y=J*.5*M+.5,d.push(E.x,E.y),m++}for(let q=0;q<s;q++){let X=P+q,Q=I+q;_===!0?c.push(Q,Q+1,X):c.push(Q+1,Q,X),D+=3}h.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yo=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,_=new U,P=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],_),d(e[E+2],P),l(v,_,P,y)}function l(y,v,_,P){let E=P+1,R=[];for(let D=0;D<=E;D++){R[D]=[];let w=y.clone().lerp(_,D/E),M=v.clone().lerp(_,D/E),I=E-D;for(let q=0;q<=I;q++)q===0&&D===E?R[D][q]=w:R[D][q]=w.clone().lerp(M,q/I)}for(let D=0;D<E;D++)for(let w=0;w<2*(E-D)-1;w++){let M=Math.floor(w/2);w%2===0?(u(R[D][M+1]),u(R[D+1][M]),u(R[D][M])):(u(R[D][M+1]),u(R[D+1][M+1]),u(R[D+1][M]))}}function h(y){let v=new U;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){let y=new U;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(_,1-P)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],P=o[y+4],E=Math.max(v,_,P),R=Math.min(v,_,P);E>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new U,v=new U,_=new U,P=new U,E=new Dt,R=new Dt,D=new Dt;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),P.copy(y).add(v).add(_).divideScalar(3);let I=g(P);x(E,M+0,y,I),x(R,M+2,v,I),x(D,M+4,_,I)}}function x(y,v,_,P){P<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Is=class i extends yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mo=class i extends yo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xi=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new U,u=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let E=P/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(E+_,1-v),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=c[p][y+1],_=c[p][y],P=c[p+1][y],E=c[p+1][y+1];(p!==0||o>0)&&d.push(v,_,E),(p!==n-1||l<Math.PI)&&d.push(_,P,E)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),u.subVectors(f,c).normalize(),l.push(u.x,u.y,u.z),h.push(m/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var So=class i extends qe{constructor(t=new vo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,h=new Dt,c=new U,f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){c=t.getPointAt(v/e,c);let _=o.normals[v],P=o.binormals[v];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);l.x=w*_.x+D*P.x,l.y=w*_.y+D*P.y,l.z=w*_.z+D*P.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let P=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),R=(s+1)*v+_,D=(s+1)*(v-1)+_;m.push(P,E,D),m.push(E,R,D)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)h.x=v/e,h.y=_/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ln=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*n-e;break;case wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let P=0;P!==a;++P)r[P]=p*o[c+P]+y*o[h+P]+v*o[l+P]+_*o[f+P];return r}},Dl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},Ul=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ll;var Gi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=so;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Sn{};Nl.prototype.ValueTypeName="color";var Fl=class extends Sn{};Fl.prototype.ValueTypeName="number";var Ol=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)We.slerpFlat(r,0,o,h-a,o,h,l);return r}},bo=class extends Sn{InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=so;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Sn{};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}},Xg=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ds=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sa=new ee,Sh=new U,bh=new U,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),Sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wh=new ee,rr=new U,ba=new U,Vl=class extends wo{constructor(){super(new xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(rr),ba.copy(n.position),ba.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ba),n.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh)}},Us=class extends yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hl=class extends wo{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc="\\[\\]\\.:\\/",qg=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",Yg="[^"+nc.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",ic),Jg=/(WCOD+)?/.source.replace("WCOD",Yg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),jg=new RegExp("^"+Zg+Jg+$g+Kg+"$"),Qg=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Gl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);var Sr=new U;function pn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sr.copy(t),Sr[n]=0,Sr.normalize();let h=.5*o/(o+a),c=1-Sr.angleTo(i)/l;return Math.sign(Sr[e])===1?c*h:a/(o+a)+h+h*(1-c)}var Bs=class extends on{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,m=new U,x=.5/s;for(let g=0,p=0;g<c.length;g+=3,p+=2)switch(a.fromArray(c,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[g+0]=h.x*Math.sign(a.x)+l.x*r,c[g+1]=h.y*Math.sign(a.y)+l.y*r,c[g+2]=h.z*Math.sign(a.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=pn(m,l,"z","y",r,n),u[p+1]=1-pn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-pn(m,l,"z","y",r,n),u[p+1]=1-pn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-pn(m,l,"x","z",r,t),u[p+1]=pn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-pn(m,l,"x","z",r,t),u[p+1]=1-pn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-pn(m,l,"x","y",r,t),u[p+1]=1-pn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=pn(m,l,"x","y",r,t),u[p+1]=1-pn(m,l,"y","x",r,e);break}}};function qh({grade:i="",decorate:t,lobby:e=!1}={}){let n=new Dn,s=new xe(31,1,.15,145);n.background=new Bt(16773851);let r=Math.PI,{sin:o,cos:a,sqrt:l}=Math,h=21601,c=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,f=S=>S[Math.floor(c()*S.length)],u=(...S)=>new U(...S),d=u(-.79,1,.51).normalize(),m=1536,x=new rn(m,m,{depthTexture:new Rs(m,m)});x.depthTexture.compareFunction=Eo,x.depthTexture.minFilter=x.depthTexture.magFilter=fn;let g=new Cs(-17,17,16,-16,1,85);g.position.copy(d).multiplyScalar(41).add(u(0,2,3)),g.lookAt(0,2,3),g.updateMatrixWorld();let p=new xr;p.colorWrite=!1;let y=new Le({uniforms:{mapDepth:{value:x.depthTexture},projection:{value:new ee().multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)},sun:{value:d}},vertexShader:`
      varying vec3 P, N, paint, uvShadow;
      uniform mat4 projection;
      void main(){
        vec4 pt=instanceMatrix*vec4(position,1.);
        P=pt.xyz;
        mat3 rot=mat3(instanceMatrix);
        vec3 scale=vec3(dot(rot[0],rot[0]),dot(rot[1],rot[1]),dot(rot[2],rot[2]));
        N=normalize(rot*(normal/scale));
        paint=instanceColor;
        uvShadow=(projection*vec4(P+N*.016,1.)).xyz*.5+.5;
        gl_Position=projectionMatrix*viewMatrix*pt;
      }`,fragmentShader:`
      varying vec3 P, N, paint, uvShadow;
      uniform highp sampler2DShadow mapDepth;
      uniform vec3 sun;
      float noise(vec2 xy){
        return fract(52.982*fract(dot(xy,vec2(.06711056,.00583715))));
      }
      float shade(){
        if(max(abs(uvShadow.x-.5),abs(uvShadow.y-.5))>.498) return 1.;
        const float r=.62/${m}.;
        vec3 p=uvShadow-vec3(0.,0.,.00036);
        return .25*(texture(mapDepth,p+vec3(r,r,0.))+
                    texture(mapDepth,p+vec3(r,-r,0.))+
                    texture(mapDepth,p+vec3(-r,r,0.))+
                    texture(mapDepth,p+vec3(-r,-r,0.)));
      }
      void main(){
        vec3 n=normalize(N);
        float diff=max(0.,dot(n,sun));
        float d=length(cameraPosition-P);
        vec3 hemi=mix(vec3(.29,.175,.121),vec3(.49,.52,.59),n.y*.5+.5);
        float porch=(1.-smoothstep(2.,3.5,P.z))*step(-10.,P.x)*step(P.x,8.);
        float ceiling=mod(max(P.y-.24,0.),3.36);
        hemi*=1.-porch*(.18+smoothstep(1.95,3.48,ceiling)*.35);
        hemi*=mix(.69,1.,smoothstep(0.,.42,P.y)+step(.99,n.y)*(1.-smoothstep(0.,.42,P.y)));
        vec3 col=paint*(hemi+diff*shade()*vec3(1.25,.998,.698));
        // Pale reflected sky, treetops and houses in the front glazing.
        if (abs(P.z-.065)<.001 && n.z>.95){
          vec3 refl=reflect(normalize(P-cameraPosition),n);
          float u=P.x+refl.x*14.;
          float h=P.y+refl.y*14.;
          float canopy=sin(u*2.)*.7+sin(u*4.2)*.36+sin(u*10.)*.1;
          float horizon=step(-1.9+canopy,h);
          vec3 landscape=mix(vec3(.16,.094,.06),vec3(.08,.116,.058),horizon);
          landscape=mix(landscape,vec3(.29,.34,.36),smoothstep(1.0,1.2,h-canopy));
          col+=landscape*(.1+.39*smoothstep(.2,5.7,P.y));
          col+=vec3(.025,.02,.01)*max(0.,sin(P.x*5.3-P.y*.84));
        }
        if (P.y>3.7 && P.y<7.13 && P.z>2.4 && P.z<2.94)
          col*=.59+.41*smoothstep(0.,.86,7.13-P.y);
        if(P.y<.02 && P.z>10.5)
          col*=.89+.19*noise(floor(P.xz*34.))+.09*sin(P.z*3.1);

        if(P.z<0. && P.x>1.51 && P.x<3.61 && P.y<3.2)
          col*=.28+.72*exp(P.z*.74);
        // Soft specular highlights on bodywork and side glazing.
        if((P.x<-7.72 && P.z>3. || P.x>10.8 && P.z<5.) && P.y<1.79 && P.y>.42) {
          vec3 view=normalize(cameraPosition-P);
          float glint=pow(max(0.,dot(n,normalize(sun+view))),48.);
          col+=glint*.46+pow(1.-max(dot(view,n),0.),4.)*.17;
        }
        if (paint.g>paint.r && paint.g>paint.b && P.y>.7)
          col+=paint*.16*abs(n.y);
        float grit=noise(floor((P.xz+P.y)*180.))-.5;
        col*=1.+grit*.095;
        col=mix(col,vec3(1.,.86,.70),smoothstep(29.,104.,d)*.95);
        ${i}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(noise(gl_FragCoord.xy)-.5)*.022;
      }`});n.onBeforeRender=(S,F,G)=>{if(G===g)return;let it=S.getRenderTarget();E.mesh.visible=!1,n.overrideMaterial=p,S.setRenderTarget(x);try{S.render(n,g)}finally{S.setRenderTarget(it),n.overrideMaterial=null,E.mesh.visible=!0}},y.addEventListener("dispose",()=>{x.dispose(),p.dispose()});let v=new Le({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 local;
      void main(){
        local=position.xy*2.;
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 local;
      void main(){
        float a=max(0.,1.-dot(local,local));
        gl_FragColor=vec4(.094,.046,.022,.62*a*a*a);
      }`}),_=[];function P(S){let F={geo:S,data:[],count:0};return _.push(F),F}let E=P(new Me),R=(S,F,G,it,C)=>Et(E,0,S,F+.007,G,it*2,C*2,1,-r/2),D=P(new Bs(1,1,1,1,.143)),w=P(new on),M=P(new xi(1,10,7)),I=P(new Un(1,1,1,8)),q=P(new Un(.67,1,1,8)),X=P(new Is(1)),Q=P(new Mo(1)),ot=new ee,J=new We,ut=u(0,1,0),tt=new Xe,mt=u(),xt=u(),At=new Bt;function Et(S,F,G,it,C,K,N,Z,j=0,nt=0,yt=0){j!==null&&J.setFromEuler(tt.set(j,nt,yt,"YXZ")),ot.compose(xt.set(G,it,C),J,mt.set(K,N,Z)),S.mesh?(S.mesh.setMatrixAt(S.count,ot),S.mesh.setColorAt(S.count++,At.set(F))):S.data.push([ot.clone(),F])}function zt(S,F,G,it,C=!1){let K=u().subVectors(G,F),N=K.length();J.setFromUnitVectors(ut,K.normalize()),Et(C?q:I,S,(F.x+G.x)/2,(F.y+G.y)/2,(F.z+G.z)/2,it,N,it,null)}let O=(...S)=>Et(w,...S),ht=(...S)=>Et(D,...S),_t=16773081,dt=13530446,Ct=16774365,St=2767159,Xt=30574,Yt=9656115,Vt=[13793871,13334862,14715486,14978656,12345402],ne=[5733169,6390571,3559196,9086265,4742432],V=[3756114,4675921,3691348,3163203];function Ne(S,F,G,it){for(let K of[.1,.88,1])O(St,S,F+K,G,it,.043,.05);let C=Math.ceil(it/.15);for(let K=0;K<=C;K++)O(St,S-it/2+K*it/C,F+.5,G,.024,1,.024)}function Gt(S,F,G,it,C=1.02){for(let K=0;K<it;K++){let N=S+K*C;O(f(V),N,F+1.23,G,C,2.46,.09),O(6781038,N,F+2.22,G+.03,C,.47,.05),O(St,N-C/2,F+1.23,G+.06,.068,2.5,.11)}O(St,S+(it-.5)*C,F+1.23,G+.06,.068,2.5,.11);for(let K of[.035,1.95,2.46])O(St,S+(it-1)*C/2,F+K,G+.06,it*C,.07,.09)}function Zt(S){for(let F=-3;F<=3;F++)if(O(f(Vt),S+F*.346,5.43,2.58,.05,3.36,.18),F!==3)for(let G=0;G<10;G++){let it=S+(F+.5)*.346,C=3.91+G*.336;O(f(Vt),it,C-.168,2.58,.346,.05,.18),O(f(Vt),it,C,2.58,.041,.42,.14,0,0,(G+F)%2===0?.8:-.8)}}O(_t,-1,5.27,-4.5,18,3.67,9),e?(O(_t,-4.24,1.8,-.49,11.52,3.6,.98),O(_t,-4.24,1.8,-5.73,11.52,3.6,6.54),O(_t,-4.24,3.16,-1.72,11.52,.88,1.48)):O(_t,-4.24,1.8,-4.5,11.52,3.6,9),O(_t,5.8,1.8,-4.5,4.4,3.6,9),O(2377027,2.56,1.79,-6.4,2.08,3.58,5.2);for(let S of[-1,1])e&&S<0?O(Yt,1.576,.42,-.47,.12,.27,1.03):O(Yt,2.56+S*.984,.42,-1.89,.12,.27,3.87),O(8362644,2.56+S*.988,1.91,-2.94,.121,1.26,1.12),O(Yt,2.56+S*.7,1.83,-3.74,.056,3.18,.045);O(Ct,2.56,2.51,-3.68,1.38,.076,.06),O(St,2.55,3.01,0,2.13,.86,.18);for(let S of[-1,1]){let F=2.56+S;O(St,F,1.56,0,.11,2.55,.22),O(4941411,F+S*.23,1.56,.49,.09,2.52,1.06,0,S*.46),O(St,F+S*.47,1.56,.96,.075,2.54,.095);for(let G of[.35,2.75])O(St,F+S*.23,G,.49,.124,.1,1.13,0,S*.46);O(Ct,F+S*.35,1.48,.76,.09,.67,.05)}for(let S of[.13,3.47,7.16])O(Ct,-1,S,-3.24,18.4,.29,12.15),S>3&&O(Ct,-1,S+.11,-3.24,18.8,.17,12.56);for(let S of[-9.8,-6.45,-3.1,.25,4.85,7.78])O(_t,S,1.8,2.53,.34,3.2,.39),O(_t,S,5.35,2.53,.34,3.6,.39),O(14730911,S,.39,2.53,.39,.28,.44),O(15651501,S,3.12,2.53,.412,.12,.46),R(S,.28,2.48,.57,.44),R(S,.28,0,4,1.59),R(S,3.62,0,4,1.59),R(S,.021,2.86,4,.57);for(let S of[.29,3.62]){Gt(-9.33,S,.02,9),S>3?Gt(.94,S,.02,4,1.08):(Gt(.94,S,.02,1,1.08),Gt(4.21,S,.02,1,1.08)),Gt(5.4,S,.02,3,.9);for(let F=0;F<6;F++)O(St,-10,S+1.25,-.9-F*1.42,.15,2.42,1.15),O(f(V),-10.03,S+1.25,-.9-F*1.42,.15,2.28,1)}for(let S of[-8.2,-5.8,6.3])Zt(S);for(let S of[-9.39,-7,-4.61,5.12,7.47])O(_t,S,5.4,2.55,.31,3.5,.37);for(let S=0;S<2;S++){let F=-1.93-S*3.16;for(let G of[3.74,4.57,4.67])O(St,-10,G,F,.048,.052,3.22);for(let G=0;G<=19;G++)O(St,-10,4.14,F+G*.161-1.56,.022,1,.022)}Ne(-2.12,3.62,2.57,4.59),O(_t,2.54,5.29,1.33,4.78,3.65,2.91),O(33911,2.53,5.04,2.88,1.32,.46,.18),O(33911,2.53,5.04,2.88,.46,1.32,.18);for(let S=0;S<72;S++){let F=-10.15+S*.257;F>-.23&&F<5.35||(O(S%2?13991252:13793108,F,3.26,3.15,.257,.074,.69,.38),O(dt,F,3.095,3.46,.257,.074,.064))}O(dt,-1,3.34,2.89,18.68,.32,.25),O(dt,-10.2,3.34,-3.17,.29,.32,12.26);for(let S=0;S<35;S++)O(S%2?555121:Xt,2.55+(S-17)*.16,3.44,3.55,.16,.095,1.97,.21);O(21326,2.55,3.16,4.5,5.6,.19,.09);for(let S of[.28,4.82])zt(St,u(S,3.99,2.76),u(S,3.24,4.46),.026),O(St,S,2.38,2.76,.18,.35,.13),O(16771751,S,2.38,2.84,.14,.29,.05);O(15386784,2.55,.14,3.14,5.5,.1,.72),O(16044966,2.55,.079,3.77,5.8,.072,.55);function Rt(S,F,G,it){R(S,F,G,it*.94,.86);for(let C of[-.19,-.06,.07,.2])O(Yt,S,F+.45,G+C,it,.065,.11);for(let C of[.65,.8])O(Yt,S,F+C,G-.23,it,.13,.06);for(let C of[-.4*it,.4*it])O(St,S+C,F+.44,G-.22,.07,.88,.07),O(St,S+C,F+.22,G+.2,.07,.44,.07)}Rt(-5,.28,1.2,3.05),Rt(-1.77,3.62,1.4,2.6),Rt(6.28,.28,1.39,2.54),O(6840929,0,-.15,0,165,.2,165),O(12353632,-3,-.12,0,27,.24,20);for(let S=0;S<36;S++)for(let F=0;F<45;F++)O(f([15052423,14328960,14789768,14392437,14129009]),-12.5+.49*F+.245*(S%2),-.015,2.92+S*.199,.483,.069,.193);for(let S=-24;S<16;S++)O(f([14073771,14337968,13153694]),S*.67,.002,10.23,.66,.115,.64);O(16763737,-2,-.043,10.8,25,.012,.08);for(let S=-6;S<=6;S++)O(Ct,4*S,-.04,14,2.2,.012,.11);function te(S,F,G,it,C=!1){for(let K=0;K<26;K++){let N=K*2.4,Z=.17+K*.043,j=it*(1+c()*.55),nt=f(C?[10959653,7021343,13323042]:ne),yt=u(S+o(N)*o(Z)*j*.5,F+a(Z)*j*.5,G+a(N)*o(Z)*j*.5);if(Et(Q,nt,yt.x,yt.y,yt.z,j*.091,j*.56,j*.027,Z,N),it<.59)continue;let Nt=u(S+o(N)*o(Z)*j*.85,F+a(Z)*j*.85,G+a(N)*o(Z)*j*.85),Wt=Z+.55;Et(Q,nt,Nt.x+.145*j*o(N)*o(Wt),Nt.y+.145*j*a(Wt),Nt.z+.145*j*a(N)*o(Wt),j*.064,j*.246,j*.023,Wt,N)}}function Pt(S,F,G,it){R(S,F,G,it*2,it*1.94),Et(q,dt,S,F+it*.68,G,it,it*1.36,it,r),Et(I,11818550,S,F+it*1.28,G,it*1.04,it*.2,it*1.04),Et(I,5452576,S,F+it*1.393,G,it*.9,.03,it*.9),te(S,F+it*1.36,G,it*2.13)}for(let S of[-8.2,-.47,5.71,7.19])Pt(S,.28,2.32,.35);Pt(-3.93,3.62,2,.37);for(let S of[-6.6,4.67,8.7]){R(S,.02,8.69,2.52,1.68),ht(13465940,S,.28,8.69,2.47,.52,1.53),ht(14981743,S,.54,8.69,2.53,.11,1.6),ht(4732698,S,.6,8.69,2.19,.035,1.36);for(let F=0;F<12;F++)te(S+c()*2-1,.61,8.69+c()-.5,.29+c()*.32);te(S,.61,8.63,1.14,!0)}function A(S,F,G,it=!1){let C=u(S,0,F),K=u(S+.08*G,.46*G,F);zt(6439981,C,K,G*.039,!0);for(let N=0;N<10;N++){let Z=N*2.4,j=G*(.2+c()*.25),nt=u(S+a(Z)*j,G*(.65+c()*.33),F+o(Z)*j),yt=K.clone().lerp(nt,.52).add(u(.045*G,0,.026*G));it?(zt(6833708,K,yt,G*.019,!0),zt(6308140,yt,nt,G*.013,!0)):N%2===0&&zt(6308140,K,nt,G*.018,!0);let Nt=G*.19;Et(X,f(ne),nt.x,nt.y,nt.z,Nt,Nt*.62,Nt,0,Z);for(let Wt=0;Wt<(it?92:8);Wt++){let It=c()*6.28,we=2*c()-1,Te=Nt*l(1-we*we);Et(Q,f(ne),nt.x+Te*a(It),nt.y+we*Nt*.66,nt.z+Te*o(It),Nt*(it?.146:.45),Nt*(it?.052:.38),Nt*(it?.26:.54),c(),It)}}}A(-10.82,7.5,10.83,!0),A(9.42,4.7,5.18,!0);for(let S=0;S<23;S++)A(c()*66-22,-17-c()*30,4.7+c()*6.7);for(let S=0;S<7;S++)A(15+c()*9,8-c()*20,3+c()*5);function b(S,F,G){zt(7492412,u(S,.13,F),u(S+.63,G,F),.25,!0);for(let it=0;it<16;it++){let C=it*2.4,K=it%5*.221+.15,N=j=>u(S+.63+o(C)*j*3.15,G+K*j*3.75-3*j*j,F+a(C)*j*3.15),Z=f(ne);for(let j=0;j<11;j++){let nt=N(j/11),yt=N((j+1)/11),Nt=.27*o((j+.5)/11*r),Wt=-Math.atan2(yt.y-nt.y,.29);Et(Q,Z,(nt.x+yt.x)*.5,(nt.y+yt.y)*.5,(nt.z+yt.z)*.5,Nt+.06,.096,.36,Wt,C);for(let It of[-1,1])Et(Q,Z,nt.x+It*a(C)*Nt,nt.y-.18,nt.z-It*o(C)*Nt,.074,.065,.424,.68,C+It*.96)}}}function Y(S,F,G,it){O(f([12166291,14397324,15783093,16769975]),S,G/2,F,it,G,6);for(let K=0;K<2;K++){let N=G-1.65-3*K;if(!(N<0))for(let Z=-1;Z<=1;Z++)O(St,S+Z*it*.31,N,F+3,1.24,1.57,.1),O(9079675,S+Z*it*.31,N,F+3.06,.085,1.57,.1),O(St,S-it*.5,N,F+Z*2,.08,1.57,1.05)}let C=f([11296832,9916209,9982272,8549997]);for(let K of[-1,1])if(O(C,S,G+.56,F+K*1.68,it+.57,.16,3.69,K*.348),F>-21)for(let N=-it*.5;N<it*.5;N+=.33)O(12223076,S+N,G+.64,F+K*1.68,.025,.04,3.69,K*.348)}for(let S=-3;S<6;S++)for(let F=0;F<3;F++)Y(S*8,-14-F*9,3.2+3*Math.floor(c()*3),6+c()*1.5);for(let S=0;S<4;S++)Y(21,11-7*S,4+c()*3,8);for(let S=0;S<3&&(O(Yt,13,4.65,5-11*S,.18,9.3,.18),O(St,13,8.94,5-11*S,1.85,.13,.12),S!==2);S++)for(let F of[-.75,.75])for(let G=0;G<8;G++){let it=C=>u(13+F,9.05-.47*o(C*r/8),5-11*S-C*11/8);zt(St,it(G),it(G+1),.013)}b(11.2,-8,8.45),b(18.4,-18,9.44),b(-4.21,-19,9.21);function at(S,F,G){R(S,.02,F,1.98,3.7),R(S,.02,F,1.59,3.25),ht(G,S,.67,F,1.87,.66,4.19),ht(G,S,.951,F,1.873,.27,4.08),ht(2109497,S,1.31,F+.25,1.73,.55,2.6),O(2109497,S,1.28,F-1.23,1.69,.81,.17,-.91),O(2109497,S,1.28,F+1.66,1.61,.68,.14,.53),ht(G,S,1.6,F+.22,1.76,.115,2.61),ht(2105121,S,.37,F+1.85,1.82,.195,.52),O(Ct,S,.69,F+2.11,.57,.17,.035),O(12567224,S,.86,F+2.112,1.62,.044,.03);for(let N of[-1,1]){ht(11671827,S+N*.676,.886,F+1.95,.46,.169,.31),ht(16767157,S+N*.71,.884,F+2.106,.286,.051,.018),ht(12567224,S+N*.68,1.667,F+.16,.063,.059,2.21),ht(2105121,S+N*.68,1.658,F+.16,.069,.036,1.76),O(G,S+N*.824,1.29,F+1.65,.119,.72,.24,.54),O(G,S+N*.824,1.28,F-1.22,.104,.81,.19,-.91),O(St,S+N*.867,1.32,F+.16,.064,.57,.11),O(G,S+N*.987,1.09,F-1.04,.26,.125,.177);for(let Z of[-1.28,1.28])Et(I,2105121,S+N*.863,.359,F+Z,.34,.22,.34,0,0,r/2),Et(I,12567224,S+N*.977,.359,F+Z,.2,.02,.2,0,0,r/2),Et(I,St,S+N*.99,.359,F+Z,.108,.02,.108,0,0,r/2)}}at(-9.02,7.19,10394774),at(-11.68,4.98,15592673),at(11.85,2.72,2442583);function lt(S){return S>10.52?-.05:S>9.94?.06:S>4.05?.02:S>3.5?.115:S>2.85?.19:.28}let st=10903614,bt=7355176,pt=5318686,vt=2168854;function kt(S,F,G,it,C,K,N,Z={}){let{sit:j=!1,speed:nt=0,dress:yt=!1,bun:Nt=!1,wrap:Wt=!1,height:It=1,bag:we=!1,trousers:Te=3158848,gesture:Qi=!1,motif:ni}=Z,En=yt?.45:.55,ts=S*r*nt/En,Ai=nt?.034*Math.pow(o(ts),2):0,Ks=o(C),Ei=a(C),Be=(k,W,B)=>u(F+(k*Ei+B*Ks)*It,G+W*It,it+(B*Ei-k*Ks)*It);function ue(k,W,B,ct,ft,Mt,wt,Ot,Ft=0,Tt=0){let $t=Be(B,ct,ft);Et(k,W,$t.x,$t.y,$t.z,Mt*It,wt*It,Ot*It,Ft,C+Tt)}let Bn=(k,W,B,ct,ft)=>ue(M,ft,k,W,B,ct,ct,ct),gn=(j?.546:.92)+Ai;R(F,G,it,.52,.38);let cn=gn+.491+.008*a(2*S),ye=j?.058+.026*a(S):.019,Wo=gn+.185;for(let k of[-1,1]){let W=(ts/(2*r)+(k===1?.5:0))%1,B=nt?En*(W<.5?.5-W*2:-.5*a((W-.5)*2*r)):0,ct=W>.5&&nt?.118*o((W-.5)*2*r):0,ft=k*.099,Mt=j?.437:B,wt=Be(ft,0,Mt+.04),Ot=nt?lt(wt.z):G,Ft=.098+ct+(Ot-G)/It,Tt=Math.hypot(gn-Ft,Mt),$t=nt?l(Math.max(0,.435**2-(Tt/2)**2)):0,ie=j?.444:Mt/2+$t*(gn-Ft)/Tt,oe=j?.514:(gn+Ft)/2+$t*Mt/Tt;if(R(wt.x,Ot,wt.z,.21,.25),yt)zt(N,Be(ft,.361+Ai,Mt*.68),Be(ft,Ft,Mt),It*.059,!0);else{let Cn=Be(ft,oe,ie);zt(Te,Be(ft,gn,0),Cn,It*.099,!0),Bn(ft,oe,ie,.069,Te),zt(Te,Cn,Be(ft,Ft,Mt),It*.069,!0)}ue(M,2892062,ft,Ft-.044,Mt+.06,.076,.053,.138,ct*1.45);let Re=nt?-B*.92:.03*o(1.6*S),jt=Qi&&k===1,Lt=ye+(j?.16:.02)+Re*.49,Ke=cn-.27+Math.abs(Re)*.16,Kt=j?.35:jt?.3+.04*o(3*S):.115+Re,ze=j?.624+(jt?.128*(1+o(2*S)):0):Ke+(jt?.09+.09*o(2.5*S):-.236),zn=Be(k*.258,Ke,Lt),ke=Be(k*(j?.13:.235),ze,Kt);if(zt(N,Be(k*.171,cn,ye),zn,.061*It,!0),zt(K,Be(k*.168,cn-.014,ye),Be(k*.24,Ke+.085,Lt*.7),.093*It,!0),Bn(k*.17,cn-.015,ye,.091,K),Bn(k*.258,Ke,Lt,.047,N),zt(N,zn,ke,.05*It,!0),ue(M,N,k*(j?.13:.235),ze-.032,Kt,.043,.077,.041),we&&k===-1){for(let Cn of[-1,1])zt(Yt,ke,Be(-.308,ze-.16,Kt+.125*Cn),.014);ue(D,Yt,-.32,ze-.262,Kt,.128,.238,.311)}}if(ue(M,Te,0,gn,0,.192,.144,.126),ue(q,K,0,Wo-.022,.01,.222,.397,.169),ue(M,K,0,cn-.135,ye,.218,.212,.155),yt){ue(q,K,0,gn-.272,.009,.31,.76,.278);for(let k of[.3,.35,.97,1.015])ue(I,Wt||Ct,0,k+Ai,.009,k<.5?.31:.217,.02,k<.5?.285:.196);for(let k=0;k<4;k++)for(let W=0;W<10;W++){let B=(W+k%2*.5)*r/5,ct=.291-k*.021;ue(Q,ni||16761192,ct*o(B),.428+k*.143+Ai,.009+ct*.89*a(B),.042,.061,.017,0,B)}if(ni){for(let k=-1;k<=1;k++)for(let W=0;W<12;W++){let B=(W+.5*k)*r/6,ct=Math.sqrt(1-(k*.106/.212)**2);ue(Q,ni,.216*ct*o(B),cn-.135+k*.106,ye+.152*ct*a(B),.026,.037,.017,0,B)}ue(I,16758851,0,cn+.046,ye,.119,.021,.111)}}ue(I,K,0,cn+.013,ye,.118,.048,.109),ue(I,N,0,cn+.085,ye,.079,.21,.079);let T=cn+.217+.008*o(S*2.7),z=(j?.43:.17)*o(S*.82);ue(M,N,0,T,ye,.119,.155,.132,0,z),ue(M,N,.126*o(z),T-.028,ye+.126*a(z),.027,.034,.033);for(let k of[-1,1])Bn(k*.113,T-.009,ye,.028,N),Bn(.124*o(z+.43*k),T+.006,ye+.124*a(z+.43*k),.011,vt);if(ue(M,5907485,.115*o(z),T-.071,ye+.115*a(z),.042,.009,.009,0,z),ue(M,Wt||vt,0,T+.077,ye-.019,.129,.105,.141),Nt||Wt){Bn(.018,T+.159,ye-.079,.105,Wt||vt),Wt&&(ue(M,Wt,0,T+.1,ye,.143,.082,.16,.23),ue(I,3782076,0,T+.086,ye,.138,.018,.157,.33));for(let k of[-1,1])ue(M,15180871,k*.121,T-.045,ye,.014,.028,.015)}}let L=[[6.6,-7.2,13847346,bt,{dress:!0,wrap:1478052,bag:!0,height:.97}],[5.55,-5.04,7711941,pt,{height:1.038}],[10.1,-.1,e?8543396:14585374,st,{dress:!0,bun:!0,bag:!0,height:.961,motif:e?12293069:void 0}],[13.22,2.6,Ct,bt,{height:1.067,trousers:3553602}],[-3.36,-3.4,4420441,bt,{height:1.007,trousers:12095594}],[17.4,-1.6,11228261,pt,{height:.94,bag:!0,bun:!0}]],H=t?.({box:O,soft:ht,shape:Et,tube:I,ao:R,adult:kt});function $(S,F=!1){H?.(S),kt(S,-5.67,.28,1.2,.47,Ct,pt,{sit:!0,gesture:!0}),kt(S+2,-4.89,.28,1.2,-.3,13857330,st,{sit:!0,bun:!0}),kt(S+4,-4.08,.28,1.2,-.35,3571072,bt,{sit:!0}),kt(S,-2.26,3.62,1.4,.4,14456162,pt,{sit:!0,bun:!0,gesture:!0}),kt(S+1,-1.31,3.62,1.4,-.61,Ct,st,{sit:!0}),kt(S+2,6.13,.28,1.38,.1,10534868,bt,{sit:!0}),kt(S,6.54,.02,5.35,-1.71,2051932,pt,{gesture:!0}),kt(S+3,5.49,.02,5.42,1.7,16766615,st,{height:.93,bun:!0});for(let[G,it,C,K,N]of L){let Z=(S+G+6)%24.25,j=(2.54-it)/14,nt=14-.967*(Z-6);if(!F&&(nt<-3.58||nt>17.5))continue;let yt=(lt(nt-.23)+lt(nt)+lt(nt+.23))/3,Nt=2.54-j*Math.max(0,nt),Wt=Math.atan2(j*Math.min(1,Math.max(0,nt)),-1);if(e&&nt<-.78){let It=Math.min(r/2,(-nt-.78)/.91);Nt-=.91*(1-a(It))+Math.max(0,-nt-.78-.91*It),nt=-.78-.91*o(It),Wt=r+It}kt(Z,Nt,yt,nt,Wt,C,K,{speed:.967*Math.hypot(j,1)/N.height,...N})}}for(let S of _)S.fixed=S.data.length;$(0,!0);for(let S of _)S.mesh=new Ps(S.geo,S===E?v:y,S.data.length),S.mesh.frustumCulled=!1,S.data.forEach(([F,G],it)=>{S.mesh.setMatrixAt(it,F),S.mesh.setColorAt(it,At.set(G))}),S.data=null,n.add(S.mesh);function rt(S,F,G=0,it=1,C=0){for(let j of _)j.count=j.fixed;$(S);for(let j of _)if(j.mesh.count=j.count,j.count!==j.fixed)for(let nt of[j.mesh.instanceMatrix,j.mesh.instanceColor])nt.clearUpdateRanges(),nt.addUpdateRange(j.fixed*nt.itemSize,(j.count-j.fixed)*nt.itemSize),nt.needsUpdate=!0;let K=-.462+G+.12*C,N=26.32-10.26*C,Z=u(-.04+2.1*C,2.84-.54*C,3.2+.35*C);s.position.copy(Z).add(u(N*o(K),4.49-2.77*C,N*a(K))),s.aspect=F,s.zoom=it*Math.min(1,Math.max(.72,F/1.36)),s.lookAt(Z),s.updateProjectionMatrix()}return rt(0,1.4),{scene:n,camera:s,update:rt}}var tx=`
  col*=vec3(.154,.231,.404);
  float nearBlock=(1.-smoothstep(10.,12.,abs(P.x+1.)))*(1.-smoothstep(6.,8.,P.z))*smoothstep(-8.,-1.,P.z);
  if(nearBlock>.001){
    float warm=1.-smoothstep(1.,6.4,P.z);
    float yBal=mod(max(P.y-.28,0.),3.34);
    float pool=.39+.56*smoothstep(-1.,1.,cos((P.x-.2)*1.88));
    float portico=pool*warm*(.74+.24*n.y)*(1.-smoothstep(6.9,7.27,P.y));
    float lit=exp(-.35*abs(P.x-2.55)-.48*abs(P.z-1.7))*(1.-smoothstep(2.98,3.6,P.y));
    col+=nearBlock*paint*(vec3(1.15,.61,.24)*portico+vec3(1.03,.71,.42)*lit);
    // Frosted window glass, blinds and silhouettes behind the blinds.
    if(abs(P.z-.065)<.001 && n.z>.95){
      float u=floor(P.x+.67)+9.*floor(P.y/3.4);
      float v=fract(sin(u*81.24)*112.44);
      float lightness=mix(.11,.84,step(.18,v))*(.56+.35*v);
      float blinds=1.-.23*smoothstep(.45,.49,abs(fract(P.y*13.)-.5));
      float curtain=.64+.36*smoothstep(.05,.21,abs(fract(P.x+.36)-.5));
      float canopy=.17*sin(P.x*2.6)+.07*sin(P.x*9.+v);
      float shadow=.37+.63*smoothstep(.05,1.78,yBal-canopy);
      col+=vec3(1.45,.77,.28)*lightness*shadow*curtain*blinds;
      col+=vec3(.025,.06,.12)*(1.-lightness);
    }
    // Gentle wash from the lit sign and from the open lobby.
    float signGlow=exp(-1.92*length(vec2(P.x-2.53,P.y-5.04)))*smoothstep(2.3,2.7,P.z);
    col+=vec3(.02,.51,.37)*signGlow;
    if(abs(P.x-2.53)<.67 && abs(P.y-5.04)<.67 && P.z>2.805 && P.z<2.99 && paint.r<.0001 && paint.g>.2)
      col=vec3(.05,.93,.68)*(.41+.72*max(n.z,0.));
    if(abs(P.x-2.56)<1.05 && P.z<.01 && P.y<2.7){
      float depthFade=smoothstep(-3.9,-1.,P.z);
      col+=paint*vec3(.63,.53,.44)*(.57+depthFade)*(.86+.14*n.y);
      col+=vec3(.031,.047,.054)*(1.-depthFade);
    }
    float sconce=length(vec2(abs(P.x-2.55)-2.27,P.y-2.38));
    if(P.z>2.18 && P.z<3.45){
      col+=vec3(1.0,.52,.23)*exp(-4.5*sconce);
      if(sconce<.17 && paint.r>.98 && paint.b<.55)col=vec3(1.,.91,.65);
    }
    // Additional gentle bounce on clothing and faces on the approach.
    if(P.z>.3 && P.z<7. && P.y>.29 && P.y<2.3)
      col+=paint*vec3(.43,.29,.21)*(.4+.6*max(dot(n,normalize(vec3(.51,.76,.45))),0.));
  }
  if(P.y<.29 && P.z>1.){
    float r=sin(P.x*71.+P.z*17.)*.018+noise(floor(P.xz*98.))*.045;
    float path=exp(-.04*pow(abs(P.z-3.),2.));
    col+=vec3(.32,.16,.046)*path*(.23+r)*(1.+sin((P.x-.1)*1.91));
    float streaks=exp(-1.3*abs(abs(P.x-2.55)-2.27));
    col+=vec3(.75,.37,.103)*streaks*path*(.23+r);
    float street=exp(-abs(P.z-11.)*.38);
    col+=vec3(.052,.082,.11)*street*(.6+5.*r);
  }
  // Warm window panes in the district behind the clinic.
  if(P.z<-9. && P.y>1. && abs(paint.r-.02315)<.0005 && paint.g<.042){
    col+=vec3(.83,.40,.119)*step(.4,fract(sin(floor(P.x*1.5)+floor(P.y/2.8))*318.));
  }
  // Saturated blue, green and magenta are reserved for emissive instances.
  if(paint.r<.001 && paint.g<.001 && paint.b>.999)col=vec3(1.,.79,.42);
  if(paint.r<.001 && paint.g>.999 && paint.b<.001)col=vec3(.80,.98,1.);
  if(paint.r>.999 && paint.g<.001 && paint.b>.999)col=vec3(1.,.069,.026);
  col=mix(col,vec3(.066,.133,.236),.91*smoothstep(28.,99.,d));
`,wn=255,sc=65280,ex=16711935,_i=2440777,Zh=8.05;function nx({box:i,soft:t,shape:e,tube:n,ao:s,adult:r}){for(let h=0;h<2;h++)for(let c=0;c<6;c++){let f=-8.45+c*1.45,u=-5.6+2.6*h;i(_i,f,7.58,u,1.445,.12,2.24,.21),i(1786471,f,7.65,u+.01,1.38,.022,2.17,.21);for(let d=-2;d<=2;d++)i(7439514,f,7.672-.092*d,u+.012+.43*d,1.38,.017,.012,.21)}for(let h of[2.3,4.12]){t(10267312,h,7.73,-6.23,1.49,.92,1.95);for(let c=0;c<6;c++)i(_i,h,7.59+c*.074,-5.245,1.07,.03,.08)}for(let h of[3.294,7])for(let c of[-8.1,-4.78,-1.43,2.55,6.4])e(n,_i,c,h,1.42,.19,.061,.19),e(n,wn,c,h-.033,1.42,.141,.019,.141);i(wn,2.55,3.065,4.525,5.48,.025,.038);for(let h of[-7.22,6.55])i(wn,h,3.024,3.449,h<0?5.6:2.51,.031,.039);for(let h of[-7,-3.05,.23,4.84,7.75])i(wn,h,.63,2.735,.16,.046,.018);for(let[h,c]of[[.08,4.05],[.162,3.495],[.236,2.839]])for(let f of[-1,1])i(wn,2.55+f*2.23,h,c,.784,.027,.022);i(wn,2.56,2.8,.115,1.91,.043,.016);for(let h of[1.648,3.472])i(sc,h,1.548,-3.623,.025,2.129,.028);i(12115931,2.56,1.413,-3.71,1.66,1.96,.081);for(let h=0;h<4;h++)i(8042420,2.56,.68+.33*h,-3.66,1.64,.05,.029);i(wn,2.56,2.438,-3.64,1.82,.042,.024),i(1529952,2.56,.81,-2.886,1.89,1.03,.36),i(15254689,2.56,1.352,-2.886,1.945,.078,.459),i(wn,2.56,1.268,-2.691,1.89,.026,.023);for(let h=0;h<8;h++)i(6924194,2.95+.069*h,.801,-2.696,.034,.811,.023);i(13955039,2.068,.868,-2.68,.247,.09,.024),i(13955039,2.068,.868,-2.68,.09,.247,.024),i(_i,2.12,1.47,-2.91,.061,.19,.078),t(_i,2.12,1.625,-2.907,.624,.352,.059,-.12),i(7373197,2.12,1.63,-2.871,.083,.041,.023);for(let[h,c]of[[-4.5,8.9],[6.59,8.9],[8.4,5.42],[-7.94,5.7],[-.18,4.57],[5.25,4.57]])e(n,_i,h,.4,c,.075,.78,.075),e(n,wn,h,.808,c,.074,.12,.074),e(n,_i,h,.894,c,.083,.056,.083),s(h,.021,c,.32,.3);let o=2377,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;for(let h=-5;h<11;h++){let c=h*7.2,f=-44-a()*15,u=8+a()*18;i(3950942,c,u/2,f,6.82,u,6);for(let d=0;d<u/3-1;d++){for(let m=-2;m<=2;m++)a()<.59&&i(a()<.73?wn:sc,c+1.21*m,u-1.51-d*3,f+3.01,.87,1.28,.07);for(let m=-1;m<=1;m++)a()<.59&&i(wn,c-3.421,u-1.51-d*3,f+1.3*m,.08,1.1,.84)}}function l(h,c,f,u){s(h,-.05,c,3.16,1.48),t(u,h,.562,c,4.14,.7,1.79),t(2111821,h-.12*f,1.047,c,2.64,.708,1.65),t(u,h-.13*f,1.403,c,2.08,.112,1.67);for(let d of[-1,1]){for(let m of[-1.29,1.32])e(n,1185060,h+m,.288,c+.817*d,.333,.241,.333,Math.PI/2),e(n,6713733,h+m,.288,c+.941*d,.195,.02,.195,Math.PI/2);t(sc,h+f*2.018,.67,c+d*.584,.128,.126,.39),t(ex,h-f*2.032,.68,c+d*.604,.101,.128,.34),i(_i,h-.18*f,1.103,c+d*.824,.061,.534,.046)}}return h=>{let c=h-Zh;l(-25.35+8.97*c,12.05,1,15124640),l(-2.9-5.3*c,15.8,-1,2457988),r(h,2.954,.28,-3.298,-.3,35472,10903614,{bun:!0,gesture:!0})}}function Yh(i,t,e,n,s,r,o,a){let l=document.createElement("canvas");l.width=1024,l.height=Math.round(1024*n/e);let h=l.getContext("2d");a&&(h.fillStyle="#142c30",h.fillRect(0,0,l.width,l.height)),h.font="bold "+Math.floor(l.height*.66)+"px sans-serif",h.fillStyle=a?"#f3e3bd":"#11322e",h.textAlign="center",h.textBaseline="middle",h.fillText(t,512,l.height*.56,945);let c=new gi(l);c.colorSpace=Ie,c.anisotropy=4;let f=new _e(new Me(e,n),new me({map:c,transparent:!a,depthWrite:a}));f.position.set(s,r,o),i.add(f)}function Ro({preroll:i=!1}={}){let t=qh({grade:tx,decorate:nx,lobby:!0}),{scene:e,camera:n}=t;e.background.set(4415109),Yh(e,"COMMUNITY CLINIC",4.08,.436,2.54,4.019,2.825,!1),Yh(e,"RECEPTION",1.92,.287,2.56,3.008,.106,!0);let s=(...h)=>new an(h.map(c=>new U(...c)),!1,"catmullrom",.48),r=s([-16,13,29],[-11.3,9.1,24.75],[-6.2,6.4,20.43],[-1.99,4.9,16.17],[1.17,3.29,12.25],[2.86,2.24,9.18],[3.29,1.91,7.11]),o=s([0,2.4,2.8],[-.3,2.7,2.66],[-.24,2.93,2.6],[.98,2.82,2.9],[2,2.62,2.48],[2.44,2.07,1.53],[2.49,1.48,.35]),a=new U;function l(h,c=16/9,f=0){let u=Ce.clamp(h,0,18),d=u/18;t.update((i?Math.min(h,18):u)+Zh+f,c),r.getPoint(d,n.position),n.lookAt(o.getPoint(d,a)),n.fov=33+4.5*Math.sin(d*Math.PI*.81),n.zoom=1,n.updateProjectionMatrix()}return l(0),{scene:e,camera:n,update:l}}function Jh(){let i=new Dn,t=new xe(43,16/9,.15,2100),{sin:e,cos:n,PI:s}=Math,r=(L,H,$)=>new U(L,H,$),o=new Ln,a=2.095,l=74,h=16.55;o.rotation.y=s/2,o.position.set(0,-a,l),i.add(o);let c=131433,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=L=>L[Math.floor(f()*L.length)],d={value:0},m={value:0},x=new _e(new xi(1590,32,16),new Le({side:Ge,depthWrite:!1,vertexShader:`varying vec3 d;
    void main(){
      d=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
    }`,fragmentShader:`varying vec3 d;
    float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float noise(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-a*2.);
      return mix(mix(hash(i),hash(i+vec2(1,0)),a.x),mix(hash(i+vec2(0,1)),hash(i+1.),a.x),a.y);}
    void main(){
      vec3 ray=normalize(d);
      float h=max(0.,ray.y),sun=max(0.,dot(ray,normalize(vec3(-1.,.02,.43))));
      vec2 p=ray.xz/(h+.1)*vec2(1.3,2.);
      float f=noise(p)*.49+noise(p*2.05)*.27+noise(p*4.1)*.16+noise(p*8.1)*.08;
      vec3 c=mix(vec3(.27,.35,.48),vec3(.012,.052,.18),smoothstep(-.025,.24,h));
      c+=vec3(.64,.22,.055)*pow(sun,12.)*exp(-h*16.);
      c*=1.-smoothstep(.47,.7,f)*.54*smoothstep(.01,.12,h);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));x.frustumCulled=!1,x.renderOrder=10,i.add(x);let g=new Le({vertexShader:`
      varying vec3 P,N,C,F;varying float tag;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);P=p.xyz;
        N=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
        C=instanceColor;tag=length(instanceMatrix[1].xyz);
        F=vec3(length(instanceMatrix[0].xyz),tag,length(instanceMatrix[2].xyz))*(position+.5);
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
    varying vec3 P,N,C,F;varying float tag;
    float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    void main(){
      vec3 n=normalize(N);
      vec3 color=C*(vec3(.24,.31,.44)+vec3(.3,.36,.52)*max(n.y,0.)+vec3(.94,.44,.14)*max(0.,dot(n,normalize(vec3(-.55,.12,.62)))));
      #ifdef WINDOW
        float dark=step(.15,C.r);
        float phase=floor(C.g*654.);
        if(n.y<.1) {
          vec2 st=vec2(abs(n.z)>.5 ? F.z:F.x,F.y)/vec2(mix(2.75,3.2,dark),3.18);
          vec2 block=floor(st); vec2 f=abs(fract(st)-.5);
          float lit=hash(block+phase+floor(n.z)*17.);
          vec2 margin=mix(vec2(.439,.39),vec2(.31,.29),dark);
          vec2 edge=clamp((margin-f)/max(fwidth(st),vec2(.002))+.5,0.,1.);
          float window=edge.x*edge.y;
          float gleam=step(.665,lit);
          float strip=step(.5,hash(vec2(floor(st.y),phase)));
          vec3 bright=mix(vec3(1.2,.54,.18),vec3(.43,.69,.96),step(.75,hash(block-phase)));
          vec3 glass=mix(vec3(.009,.023,.039),vec3(.081,.17,.33),F.y/tag);
          glass+=smoothstep(.2,.9,F.y/tag)*vec3(.098,.06,.02)*max(n.z,0.);
          vec3 pane=mix(glass*(.68+.3*lit),bright*(.1+2.1*pow(lit,8.))*(.76+strip*.24),gleam);
          color=mix(color,pane,window);
          color*=.64+.36*min(1.,F.y*.16);
        }
      #endif
      #ifdef LAMP
        color=C*1.7;
      #endif
      float distanceToEye=distance(cameraPosition,P);
      float mist=1.-exp(-pow(distanceToEye*.00165,2.));
      color=mix(color,vec3(.19,.252,.36),mist);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`}),p=g.clone(),y=g.clone();p.defines={LAMP:1},y.defines={WINDOW:1};let v=new Le({transparent:!0,depthWrite:!1,blending:io,vertexShader:`varying vec2 uv0;varying vec3 tint;
      void main(){uv0=position.xy; vec4 p=viewMatrix*modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      p.xy+=position.xy*length(instanceMatrix[0].xyz);p.z+=.3;
      tint=instanceColor*max(.0,1.+p.z/800.);
      gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 uv0; varying vec3 tint;
      void main(){
        float q=dot(uv0,uv0);
        gl_FragColor=vec4(tint*.88,exp(-q*380.)*.98+exp(-q*37.)*.32+exp(-q*11.)*.073);
        #include <colorspace_fragment>
      }`}),_=[];function P(L,H=g){let $={geometry:L,mat:H,items:[],index:0};return _.push($),$}let E=P(new on),R=P(E.geometry,y),D=P(new Is(1)),w=P(E.geometry,p),M=P(new Me,v),I=new ee,q=new We,X=new Xe,Q=new Bt;function ot(L,H,$,rt,S,F,G,it,C=0,K=0,N=0){q.setFromEuler(X.set(K,C,N,"YXZ")),I.compose(r($,rt,S),q,r(F,G,it)),L.mesh?L.mesh.setMatrixAt(L.index++,I):L.items.push([I.clone(),H])}let J=(...L)=>ot(E,...L),ut=(...L)=>ot(w,...L),tt=(L,H,$,rt,S=16749384)=>ot(M,S,L,H,$,rt,rt,1);function mt(L,H,$,rt=5.8){J(4871012,L,$+rt/2,H,.113,rt,.113),ut(16768671,L,$+rt,H,.47,.36,.47),tt(L,$+rt,H,8.2)}let xt=L=>23*e(L*.009)-9*e(L*.016),At=(L,H)=>L*(53+Math.max(0,-H-345)*.71)+(L<0?xt(H):xt(H)*Ce.smoothstep(Math.abs(H),179,256)),Et=(L,H)=>Math.atan((At(L,H+1)-At(L,H-1))/2),zt=[-300,-104,92,288],O=[10640199,9984579,13081193,9595222,13677209,7830654],ht=[2701384,3556174,2308171,5134441,3819862],_t=[3105086,4351026,2378551,2902824,2910277];function dt(L,H,$){J(4666921,L,2.1+.31*$,H,$*.058,$*.69,$*.06);for(let rt=0;rt<4;rt++){let S=$*(.23+f()*.16);ot(D,u(_t),L+.21*$*e(rt*2),2+$*(.67+.16*f()),H+.22*$*n(rt*2),S,.78*S,S,f()*s,f())}}function Ct(L,H,$,rt,S,F,G){let it=u(F?ht:O),C=2.01;if(ot(R,it,L,C+S/2,H,$,S,rt,G),J(F?4739683:u([7945520,8404018,7819063,6313811,6369578]),L,C+S,H,$+.43,.57,rt+.43,G),F){let K=S+C;J(5003617,L,K+1.1,H,$*.5,2.1,rt*.5,G),f()<.46&&(J(3754329,L,K+3.9,H,.3,6,.3),ut(16725299,L,K+7,H,.54,.47,.54),tt(L,K+7,H,6,16393489)),f()<.39&&ut(u([14712894,3702937,5273769]),L,K-.49,H,$+.18,.29,rt+.17,G)}else f()<.52&&J(5593443,L+1.8,C+S+.56,H,2,.91,2.1,G)}let St=-620,Xt=440;for(let L of[-1,1]){for(let H=St;H<=Xt;H+=6){let $=At(L,H),rt=Et(L,H),S=6.4/n(rt);J(4608851,$+L*354,.96,H,708,2,6.1),J(8939858,$+L*1.42,1.35,H,3,1.57,S,rt),J(3553094,$+L*7.2,1.98,H,9,.14,S+.21,rt),(L<0||Math.abs(H)>26)&&J(14997162,$+L*7.2,2.065,H,.109,.03,2.8,rt),H%18===0&&!zt.some(F=>Math.abs(H-F)<8)&&(mt($+L*2.2,H,2.1),ut(16755528,$,1.74,H,.36,.24,.94,rt),tt($,1.75,H,4.5),L===1&&Math.abs(H)<31||dt($+L*12.4,H,4+f()*4))}for(let H=0;H<18;H++)for(let $=-590;$<375;$+=24.5){if(zt.some(Z=>Math.abs($-Z)<14)||L===1&&H<2&&$>-37&&$<53)continue;let rt=At(L,$)+L*(27+H*27.5),S=$+f()*3,F=H<2?Et(L,$):0,G=Math.exp(-((S+155)**2/19e3+(H-5)**2/32)),it=f()<G*.88*(L<0?.42:1)+.09&&S<0&&H>0,C=11+f()*9,K=11+f()*9,N=it?26+Math.floor(f()*23)*3.18+G*33:Math.floor(1+f()*3.8)*3.18;Ct(rt,S,C,K,N,it,F),H<7&&f()<.67&&dt(rt-L*(C*.5+2.1),S+8,5+f()*4),H<7&&f()<.68&&mt(rt+L*11,S+9,2.01,4.4)}}function Yt(L){return 2.14+6.1*Math.max(0,1-(L/60)**2)}for(let L of zt){let H=xt(L);for(let $=-58;$<=58;$+=4){let rt=Yt($),S=H+$,F=Math.atan(-$*12.2/3600);J(3292237,S,rt-.43,L,4.15,.84,10.6,0,0,F),J(13285791,S,rt+.03,L,1.9,.05,.17,0,0,F);for(let G of[-1,1])J(9793621,S,rt-.34,L+G*5.4,4.2,1.2,.28,0,0,F),J(14134910,S,rt+.97,L+G*5.4,4.14,.11,.13,0,0,F),J(10517094,S,rt+.64,L+G*5.4,.1,1,.1),ut(16752716,S,rt-.17,L+G*5.56,4.1,.12,.12,0,0,F),($+58)%16===0&&mt(S,L+G*5.36,rt+.3,4.3)}for(let $ of[-45,-15,15,45]){for(let rt of[-1,1])J(9463640,H+$,Yt($)*.45,L+3.6*rt,2.3,Yt($),2.4),ut(14193475,H+$,Yt($)-1,L+4.88*rt,.38,1,.1),tt(H+$,Yt($)-1.5,L+5*rt,11);J(6444634,H+$,Yt($)-1,L,5.2,1.1,10)}}let Vt=Ro({preroll:!0}),ne=new Set;for(let L of Vt.scene.children)if(L.isInstancedMesh){ne.add(L.material);for(let H=0;H<L.count;H++){L.getMatrixAt(H,I);let $=I.elements;$[0]>150?(I.makeScale(51,.2,22.75).setPosition(0,-.15,7.82),L.setMatrixAt(H,I)):$[12]>16&&$[12]<26&&$[14]>7.5&&$[14]<14.8&&(I.makeTranslation(0,-2500,0),L.setMatrixAt(H,I))}}for(let L of ne)L.fragmentShader.includes("smoothstep(28.,99.,d)")&&(L.uniforms.flightTime=d,L.fragmentShader=`uniform float flightTime;
`+L.fragmentShader.replace("smoothstep(29.,104.,d)*.95","smoothstep(29.,104.,d)*.95*smoothstep(12.,16.55,flightTime)").replace(".91*smoothstep(28.,99.,d)","mix(1.-exp(-pow(d*.00165,2.)),.91*smoothstep(28.,99.,d),smoothstep(11.,16.55,flightTime))"));i.add(Vt.scene);for(let L of[-34,-22,31,44])Ct(75,L,11.9,9.5,L>0?3.18:L===-22?6.36:9.54,!1,0),dt(66.1,L+1.73,5.47),mt(65.3,L-1.32,2.08,4.6),J(7894641,69,2.01,L,11,.065,12);let V=[],Ne=[15576137,7566726,14933714,8795185,15526107,3224119];for(let L of[-1,1]){for(let H of[-1,1])for(let $=0;$<27;$++){let rt=H<0?8.9:L>0?8.97:5.3;if(H>0&&Math.abs($-13)<=2)continue;let S=375+(L>0?-25.35:-2.9)-h*L*rt,F=H<0?$*27+f()*15:S+($-13)*27+(f()-.5)*10;V.push({direction:L,s:H,phase:F,paint:u(Ne),speed:rt})}for(let H of zt)for(let $=0;$<5;$++)V.push({direction:L,z:H,phase:$*24+f()*14,paint:u(Ne)})}function Gt(L){for(let{direction:H,s:$,phase:rt,z:S,paint:F,speed:G}of V){let it=!!$,C=it?729:120,K=((rt+H*L*(it?G:7.8))%C+C)%C,N=it?K-375:S-H*2.1,Z=it?At($,N)+$*7.2+H*1.94:xt(N)+K-60,j=it?2.08:Yt(K-60),nt=(it?Et($,N):s/2)+(H<0?s:0),yt=it?0:Math.atan((K-60)*12.2/3600)*H,Nt=e(nt),Wt=n(nt);J(1120036,Z,j+.24,N,1.61,.39,3.49,nt,yt),J(F,Z,j+.62,N,1.71,.81,4.18,nt,yt),J(2569801,Z,j+1.22,N,1.59,.56,2.55,nt,yt),J(F,Z,j+1.51,N,1.56,.07,2.17,nt,yt);for(let It of[-.63,.63]){let we=Z+2.1*Nt+It*Wt,Te=N+2.1*Wt-It*Nt,Qi=Z-2.1*Nt+It*Wt,ni=N-2.1*Wt-It*Nt;ut(16772538,we,j+.7-2.1*yt,Te,.48,.24,.16,nt),ut(15676448,Qi,j+.7+2.1*yt,ni,.51,.24,.16,nt)}tt(Z+2.4*Nt,j+.72-2.1*yt,N+2.4*Wt,4.7,16768933),tt(Z-2.4*Nt,j+.72+2.1*yt,N-2.4*Wt,3.8,16725283)}for(let H=0;H<7;H++){let $=H%2?1:-1,rt=201-H*84+3.9*$*L,S=xt(rt)+$*1.8,F=.65+.09*e(L*2.7+H),G=Et(1,rt)+($<0?s:0);J(2174267,S,F,rt,3,1.02,9,G),J(15785405,S,F+.49,rt,3.04,.41,9,G),J(3615264,S,F+1.21,rt,2.46,.97,4.6,G),ut(11891780,S,F+1.27,rt,2.48,.52,4.03,G),J(11842218,S,F+1.86,rt,2.68,.31,4.72,G),tt(S,F+1.99,rt,5);for(let it of[-1,1])for(let C=0;C<19;C++){let K=2+(C+L*4.8)%19,N=it*(.96+.25*K);J(8365743,S+n(G)*N-e(G)*K,.018,rt-e(G)*N-n(G)*K,.12,.018,.3+(.72-.03*K),G-it*.25)}}}for(let L of _)L.fixed=L.items.length;Gt(0);for(let L of _){let H=L.mesh=new Ps(L.geometry,L.mat,L.items.length);H.frustumCulled=!1,L.items.forEach(([$,rt],S)=>{H.setMatrixAt(S,$),H.setColorAt(S,Q.set(rt))}),L.items=null,o.add(H)}let Zt=new rn(512,288),Rt=t.clone(),te=new ee,Pt=r(0,0,0),A=new _e(new Me(2400,2100),new Le({uniforms:{surface:{value:Zt.texture},project:{value:te},clock:m},vertexShader:`varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D surface; uniform mat4 project; uniform float clock; varying vec3 p;
      void main(){
        vec4 q=project*vec4(p,1.);
        vec2 uv=q.xy/q.w*.5+.5;
        float a=sin(p.x*1.3+p.z*3.6+clock*1.7)+sin(.65*p.x-2.2*p.z+clock);
        float b=sin(.69*p.x+p.z*5.7+clock*1.5+a)+sin(.98*p.x+3.2*p.z-clock*1.1);
        vec3 c=texture2D(surface,uv+vec2(.0017*a,.006*b)).rgb;
        c=c*vec3(.55,.69,.83)+vec3(.007,.027,.067)*(1.+.064*(a+b));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));A.rotation.x=-s/2,o.add(A),A.material.addEventListener("dispose",()=>Zt.dispose()),i.onBeforeRender=(L,H,$)=>{if($!==t||(Vt.scene.onBeforeRender(L,Vt.scene,t),d.value>14.8))return;Rt.copy(t),Rt.position.y=-t.position.y-2*a,Rt.lookAt(Pt.x,-Pt.y-2*a,Pt.z),Rt.updateMatrixWorld(),te.multiplyMatrices(Rt.projectionMatrix,Rt.matrixWorldInverse);let rt=L.getRenderTarget();A.visible=!1,Vt.scene.visible=!1;try{L.setRenderTarget(Zt),L.render(i,Rt)}finally{L.setRenderTarget(rt),A.visible=!0,Vt.scene.visible=!0}};let b=L=>new an(L.map(H=>r(...H)),!1,"catmullrom",.5),Y=b([[-55,100,348],[-12,79,245],[9,58,152],[20,36,68],[33,24,19],[45,15.095,-16]]),at=b([[35,18,44],[35,13,-35],[38,9,-40],[56,7,-21],[68,5,0],[71.2,4.495,0]]),lt=11,st=h-lt;function bt(L,H,$){let rt=L.getPoint(lt/17),S=L.getPoint((lt+.001)/17).sub(rt).multiplyScalar(1e3);return new vr(rt,rt.clone().addScaledVector(S,st/3),H.clone().addScaledVector($,-st/3),H)}let pt=bt(Y,r(45,15.095,-16),r(1.36,-1.248,1.504)),vt=bt(at,r(71.2,4.495,0),r(.0448,.096,-.096));function kt(L,H=16/9,$=0){d.value=L,m.value=L+$;for(let S of _)S.index=S.fixed;Gt(L+$);for(let S of _){let F=S.mesh.instanceMatrix;S.index>S.fixed&&(F.clearUpdateRanges(),F.addUpdateRange(S.fixed*16,(S.index-S.fixed)*16),F.needsUpdate=!0)}if(Vt.update(L-h,H,$),L>=h){t.copy(Vt.camera),t.far=2100,t.updateProjectionMatrix();return}let rt=Math.max(0,L/17);if(t.aspect=H,t.fov=46-13*rt*rt,L<lt)Y.getPoint(rt,t.position),at.getPoint(rt,Pt);else{let S=(L-lt)/st;pt.getPoint(S,t.position),vt.getPoint(S,Pt);let F=46-13*(lt/17)**2;t.fov=F+(33-F)*S*S*(3-2*S)-st*S*(1-S)*((1-S)*26*lt/289+S*.636)}t.updateProjectionMatrix(),t.position.applyMatrix4(o.matrix),Pt.applyMatrix4(o.matrix),t.lookAt(Pt)}return o.updateMatrix(),kt(0),{scene:i,camera:t,update:kt}}function Kh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qe,h=0;for(let c=0;c<i.length;++c){let f=i[c],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=i[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=$h(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][u]);let m=$h(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function $h(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=c.count;u<d;u++)for(let m=0;m<e;m++){let x=c.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var{sin:Se,cos:Qe,pow:br,exp:qi,abs:Yi,sqrt:Qh,PI:Tn}=Math,rc=2*Tn,ce=i=>new U(...i),Po=(i,t,e)=>i+(t-i)*e;function Ut(i,t=0,e=0,n=0){let s=new Ln;return i.add(s),s.position.set(t,e,n),s}function fe(i,t,e,n=0,s=0,r=0){let o=new _e(t,e.isMaterial?e:new ln({color:e}));return i.add(o),o.position.set(n,s,r),o}function et(i,t,e,n,s=0){return fe(i,s?new Bs(...n,2,s):new on(...n),t,...e)}function re(i,t,e,n,s=18){let r=fe(i,new xi(1,s,Math.ceil(s*.65)),t,...e);return r.scale.set(...n),r}function ve(i,t,e,n,s=16){let r=new an(e.map(ce));return fe(i,new So(r,s,n,8,!1),t)}function ks(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function An(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new gi(n);return s.colorSpace=Ie,s.wrapS=s.wrapT=dr,s.anisotropy=4,s}function Ht(i){let t=[],e=n=>n.isMesh&&!n.material.map&&!n.material.transparent&&n.material.isMeshStandardMaterial&&n.material.metalness===0;for(let n of[...i.children]){if(!e(n))continue;n.updateMatrix();let s=n.geometry,r=s.attributes.position;if(!s.attributes.color){let o=new Float32Array(3*r.count);for(let a=0;a<r.count;a++)n.material.color.toArray(o,a*3);s.setAttribute("color",new Oe(o,3))}s.applyMatrix4(n.matrix),s.deleteAttribute("uv"),s.index||s.setIndex(Array.from({length:r.count},(o,a)=>a)),t.push(s),i.remove(n)}t.length&&fe(i,Kh(t),new ln({vertexColors:!0,roughness:.74}))}function zs(i,t,e,n,s){let r=new qe,o=[],a=[],l=[],h=[];for(let f=0;f<=n;f++)for(let u=0;u<=e;u++){let d=u/e,m=f/n,[x,g,p,y,v=d,_=m]=s(d,m);if(o.push(x,g,p),a.push(v,_),y&&l.push(...y.toArray()),u<e&&f<n){let P=f*(e+1)+u,E=P+e+1;h.push(P,P+1,E,P+1,E+1,E)}}r.setAttribute("position",new se(o,3)),r.setAttribute("uv",new se(a,2)),l.length&&r.setAttribute("color",new se(l,3)),r.setIndex(h),r.computeVertexNormals();let c=t.isMaterial?t:new ln({color:t,vertexColors:!!l.length});return fe(i,r,c)}function tu(i,t){let e=t>=i.at(-1)[0]?i.length-1:Math.max(1,i.findIndex(l=>l[0]>=t)),n=i[e-1],s=i[e],r=(t-n[0])/(s[0]-n[0]),o=i[Math.max(0,e-2)],a=i[Math.min(i.length-1,e+1)];return n.map((l,h)=>{let c=(s[h]-o[h])/(s[0]-o[0]),f=(a[h]-n[h])/(a[0]-n[0]);return Po(l,s[h],r*r*(3-2*r))+(s[0]-n[0])*r*(1-r)*((1-r)*c-r*f)})}function De(i,t,e,n=24,s){return zs(i,t,n,n,(r,o)=>{let a=Po(e[0][0],e.at(-1)[0],o),[l,h,c=h,f=0]=tu(e,a),u=rc*(r-.5);return s?s(u,a,h,c,f,r,o):[h*Se(u),a,c*Qe(u)+f]})}function ix(i,t,e){let n=Ut(i,...t),s=ce(e).sub(ce(t)),r=s.length();return n.quaternion.setFromUnitVectors(ce([0,1,0]),s.normalize()),[n,r]}function sx(i,t,e,n,s){let r=Ut(i,0,e?52:51,1);i.userData.head=r,r.rotation.order="YXZ";let o=new Bt(t),a=new ln({color:16763492,metalness:.36,roughness:.29}),l=[[-12,.05,.1,5],[-11.4,3.4,4,4.2],[-10,5,6,2.8],[-7,7.3,8.55,1],[-4,8.75,9.7,.1],[-1,9.5,10.45,-.45],[2,9.55,10.9,-.65],[6,9.2,10.7,-.85],[9,7.6,9,-1],[11,5,6.4,-1],[12,.1,.1,-1]];function h(p,y){let v=(_,P,E,R)=>qi(-(((Yi(p)-_)/E)**2+((y-P)/R)**2));return 1.22*v(5,-2.3,2.8,2.65)-.74*v(3.7,.5,2.4,1.35)+.52*v(4,2.4,3.2,1.1)+1.5*v(0,-1,1.25,3.1)+1.8*v(0,-2.75,1.66,1.34)+1.23*v(1.65,-3.1,1.03,.78)+.93*v(0,-6,4,2)+.64*v(0,-9.6,2.8,1.3)}let c=(p,y)=>{let[,v,_,P]=tu(l,y);return _*Qh(Math.max(0,1-(p/v)**2))+P+h(p,y)};De(r,16777215,l,88,(p,y,v,_,P)=>{let E=v*Se(p),R=Qe(p),D=(M,I,q,X)=>qi(-(((Yi(E)-M)/q)**2+((y-I)/X)**2)),w=o.clone().multiplyScalar(1-.55*D(4,.65,2.5,1.65)-.38*D(0,-3.8,2.3,.5)-.28*D(0,-7.75,2.7,.7)-.35*D(6,8,6,2)-.24*D(9,3,2,4));return w.r+=.056*D(5.5,-3,2,1.8),[E,y,P+_*R+h(E,y)*Math.min(1,Math.max(0,R*3)),w]});let f=[],u=2560792;for(let p of[-1,1]){let y=p*3.72,v=.21,_=Ut(r,p*9.45,-1,0);if(_.rotation.y=p*.85,re(_,t,[0,0,0],[1.7,2.62,1.06]),re(_,6566438,[0,.28,.68],[1.16,1.83,.46]),ve(_,t,[[-p*.3,-.6,1],[p*.4,-.05,1.18],[0,.95,1.18]],.31),re(_,a,[0,-2.18,.82],[.46,.46,.46]),!e){let w=fe(_,new dn(1.05,.17,8,28),a,0,-3.49,.7);w.scale.y=1.31,w.rotation.y=-p*.44}Ht(_);let P=Ut(r,y,v,c(y,v)+.14);f.push(P),P.rotation.order="YXZ",P.rotation.y=p*.4,P.rotation.z=p*.053;let E=w=>1-w*w,R=s?-.09*p:n?.055-.105*p:e?-.29:.52;zs(P,16777215,44,14,(w,M)=>{let I=w*2-1,q=2.06*I,X=(1.32*M-.57)*E(I),Q=Math.hypot(q-R,X+(n||e?.22:-.08)),ot=new Bt(Q<.58?1248788:Q<.87?4794910:Q<.98?2233880:16574679);return ot.multiplyScalar(1-.38*M**3-.24*I*I),Math.hypot(q-R+.29,X-.18)<.18&&ot.set(16775935),[q,X,.73*E(I)-.21*X*X,ot]});for(let w of[!0,!1])zs(P,w?u:6632490,30,4,(M,I)=>{let q=2*M-1,X=E(q),Q=(w?.75:-.57)*X+(I-.5)*(w?.36:.15);return[q*2.12,Q,.77*X-.21*Q*Q+.06]});Ht(P);for(let w of[!0,!1])zs(r,w?3349274:7420199,30,4,(M,I)=>{let q=p*(1.63+M*5.53),X=(w?2.57:1.04)+Se(Tn*M)*(w?.83:.58)-.39*M+(I-.5)*p*(w?.77:.12)*br(1-M,.47);return[q,X,c(q,X)+.085]});let D=p*1.33;re(r,4792605,[D,-3.51,c(D,-3.51)+.05],[.52,.16,.09]).rotation.y=p*.37}for(let p=0;p<3;p++)zs(r,16777215,44,10,(y,v)=>{let _=y*2-1,P=3.66*_,E=1-_*_,R=-6.29+1.07*_*_,D=p===0?-.98:p===1?-.11:0,w=p===0?-.1:p===1?.14:.71+.25*qi(-(((Yi(_)-.28)/.19)**2)),M=R+Po(D,w,v)*E,I=new Bt([11161926,4529699,8205104][p]);return[P,M,c(P,M)+((p===0?.35*v:p===1?.35:.35*(1-v))+.34*Se(Tn*v))*E+.045,I]});let d=jh(r,e),m=!n&&!e,x=m?jh(r,!0):null,g=Ut(r);if(m){for(let y of[-1,1]){let v=Ut(g,y*4.04,.15,11.47);v.rotation.y=y*.21;let _=fe(v,new dn(3.34,.207,9,50),2827316);_.scale.y=.8,ve(g,2827316,[[y*7.3,.82,10.7],[y*9.16,.95,8.25],[y*9.6,.96,1],[y*9.58,.14,-.2]],.17),re(g,14462565,[y*7.33,.8,10.78],[.3,.23,.24]),Ht(v)}ve(g,2827316,[[-.86,.65,12.12],[0,.91,12.43],[.86,.65,12.12]],.175),Ht(g)}return Ht(r),(p,y=0)=>{m&&(g.visible=!!(y&1),x.visible=!!(y&2),d.visible=!x.visible,r.scale.x=1+((y>>5)%3-1)*.04);let v=Se(p*1.62),_=Se(.78*p),P=s?.075:n?.4:e?-.98:1.09;r.position.y=(e?52:51)+.16*v,r.rotation.set((s?-.015+.025*_:n?.31:e?.38+.13*_:.073+.036*_)+.018*v,P+.052*_,(e?.13:-.037)+.033*_);let E=Math.max(.04,1-1.2*qi(-br(((p+(e?.71:2.03))%4.61-2.76)/.089,2)));for(let R of f)R.scale.y=E}}function jh(i,t){let e=Ut(i,0,0,-1),n=ks(t?21:364),s=2432288;if(re(e,s,[0,4,-1.6],[10.13,10.14,10.43],32),re(e,s,[0,-.4,-5.3],[8.61,8.72,7.51]),t){for(let o=-9;o<=9;o++){let a=o*.16,l=[];for(let h=0;h<=20;h++){let c=h/20,f=Po(.43-.79*(Yi(o)/9)**2,2.47,c),u=a*(1-.31*c);l.push([10.15*Se(u),4+10.3*Se(f)*Qe(u),-1.46+10.49*Qe(f)*Qe(u)])}ve(e,o%2?3483690:3088933,l,.77,25),ve(e,4666680,l.map(([h,c,f],u)=>[h+.38*Qe(u*3),c+.39,f+.51*Se(u*3)]),.39,30)}let r=Ut(e,0,11.2,-9);r.rotation.x=-.45,re(r,s,[0,0,0],[6.89,6.8,6.9]);for(let o=-3;o<=3;o++){let a=fe(r,new dn(6.6-.46*o*o,1.13,10,40),o%2?3680299:3154469,0,0,o*1.9);a.rotation.y=.2}Ht(r)}else for(let r=0;r<480;r++){let o=r*2.39996,a=2*(r+.5)/480-1,l=Qh(1-a*a),h=l*Qe(o),c=l*Se(o);if(a<.2+.78*h-.14*Yi(c))continue;let f=[10.3*c,3.2+10.7*a,-1.62+11.26*h],d=n()<(h>.3?.28:.1)?8549228:n()<.5?3155754:4273207,m=1.48+n()*.82;re(e,d,f,[m,m,m],8);for(let x=0;x<4;x++){let g=f.map((y,v)=>y+[c,a,h][v]*(m-.37)+(n()-.5)*1.53),p=re(e,x===0?5588805:d,g,[.61,.83,.59],6);p.rotation.x=n()*Tn,p.rotation.z=n()*Tn}}return Ht(e),e}function vi(i,t,e){let n=An(128,128,s=>{s.fillStyle=i,s.fillRect(0,0,128,128);let r=ks(99);for(let o of[0,64,128])for(let a of[0,64,128])if(!((o+a)%128)){s.save(),s.translate(o,a),s.rotate(Tn/4),s.strokeStyle=t;for(let l of[7,26,39,45])s.lineWidth=l===26?6:3,s.strokeRect(-l,-l,l*2,l*2);s.strokeStyle=e,s.lineWidth=4,s.beginPath(),s.arc(0,0,18,0,rc),s.stroke(),s.restore()}for(let o=0;o<1800;o++)s.fillStyle=r()<.5?"#ffffff23":"#00000023",s.fillRect(r()*128,r()*128,2,2)});return new ln({map:n,roughness:.91})}function Zi(i,t,e,n=!1,s=!1){let r=s?.skin??(t?10967353:9455918),o=s?new ln({color:s.shirt??(t?1468531:4742801)}):t?new ln({color:1075824}):vi("#df8a21","#b76412","#ffbf4c"),a=s||e||t?null:[o.map,vi("#9373a3","#72547d","#d3a8cc").map,vi("#4c8696","#275269","#88bfc9").map,vi("#ce674a","#983f38","#ffaf76").map,vi("#6c8a66","#4a6d55","#a7be80").map],c=Ut(i,s?0:e?-9:t?32:-34,0,t&&!s?-5:0),f=Ut(c);f.rotation.y=s?0:t?-.75:e?.18:.35;let u=sx(c,r,t,e,n);De(f,16777215,[[27,8,8,0],[34,6.9,6.9,0],[38,6,6.14,0],[45,5.5,6.1,-.4],[49,6,6,-.3]],30,(g,p,y,v,_)=>[y*Se(g),p,_+v*Qe(g),new Bt(r).multiplyScalar(1-.5*qi(-br((p-42)/4,2)))]);let d=[[-19,21,16,0],[-5,19,15,1],[4,18,14,1],[12,19,14,2],[20,20,15,2],[28,19,13,1],[34,17,10,0],[36,12,8,0],[37,7,7,0]];function m(g,p,y,v,_,P,E){let R=Math.max(0,1-Yi(g)/(t?.58:.27)),D=(1.3+Qe(g)*1.35+(t?8:4)*R)*br(E,8),w=.31*Se(g*9+p*.68)*qi(-((p/11)**2))+.25*Se(g*25+Se(p*.25))*E,M=.47*br(E,14);return[(y+w+M)*Se(g),p-D,(v+w+M)*Qe(g)+_,null,18*P,E*9]}De(f,o,d,64,m);let x=[];for(let g=-36;g<=36;g++)x.push(m(g*Tn/36,37,7.43,7.46,0,.5,1).slice(0,3));if(ve(f,s?2569805:t?478550:16758083,x,t?.73:.44,82),t){et(f,1205612,[9,18,16],[9,9,1],.5).rotation.y=.36;for(let g=0;g<2;g++)et(f,g?3356483:15123877,[8+g*1.55,24,15.9],[.88,4+g,1],.43)}return Ht(f),re(c,2372928,[0,-17,0],[22,10,20]),{head:c.userData.head,skin:r,cloth:o,update(g,p=0){a&&(o.map=a[(p>>>2)%a.length]),u(g,p),f.scale.y=1+.005*Se(1.62*g),f.scale.z=1+.009*Se(1.62*g)}}}function rx(i,t,e,n,s){let r=ce(n),o=ce(e),a=ce(s),l=r.clone().sub(o).normalize(),h=a.clone().sub(r).normalize(),c=l.clone().cross(h).normalize(),f=l.angleTo(h),u=Math.min(12,Math.max(4,5.13*Math.tan(f*.5)));return{skin:zs(i,t,30,40,(m,x)=>{let g=rc*m,p=Ce.clamp((x-.4)*5,0,1),y=l.clone().applyAxisAngle(c,p*f),v=c.clone().cross(y),_=r.clone(),P=5;if(x<=.4){let R=x/.4;_.lerp(o,1-R).addScaledVector(l,-R*u),P=6.6-1.6*R*R}else if(x>=.6){let R=(x-.6)/.4;_.lerp(a,R).addScaledVector(h,(1-R)*u),P=5-.25*R-1.95*R*R}else{let R=r.clone().addScaledVector(l,-u),D=.98*Math.max(0,Qe(g))**1.5;_.lerp(R,Math.pow(1-p,2-.94*D)),_.addScaledVector(h,u*Math.pow(p,2-.94*D)),P-=Math.max(0,Qe(g))*Se(Tn*p)*.76}return _.addScaledVector(c,P*Se(g)).addScaledVector(v,P*Qe(g)).toArray()}),joint:r,end:a,wristBall:re(i,t,s,[2.85,2.61,2.78])}}function mn(i,t,e,n,s,r=!1){let{skin:o,cloth:a}=t,[l,h]=ix(i,e,n),c=r?.29:.47,f=rx(i,o,e,n,s);return De(l,a,[[-6,.01],[-5,4.7],[-2,7.16],[3,7.85],[h*c,7.3],[h*c+.4,5.5]],42,(u,d,m,x,g,p,y)=>{let v=m*(1+.035*Se(12*u+2*y))+.32*qi(-(((y-.87)/.06)**2));return[v*Se(u),d,v*Qe(u),null,p*8,y*3.4]}),{upper:l,len:h,bend:f}}function tn(i,t,e,n,s=!0,r=1,o=.35,a=!1){let l=Ut(i,...e);l.rotation.order="YXZ",l.rotation.y=n,s||(l.rotation.z=Tn),De(l,t,[[-1.6,1.8,1.6],[.4,3.02,2.47],[3.5,3.94,2.15],[6.7,3.86,1.58],[7.52,3.51,1.29],[8.48,1.5,.3]],24).rotation.x=Tn/2,re(l,t,[r*1.9,.68,3.92],[2.43,1.87,3.38]);let h=t===1671105?t:13599590,c=[];for(let f=0;f<(a?4:5);f++){let u=f===4,d=(u?3.38:f*1.93-2.87)*r,m=Ut(l,d,u?.68:0,u?4.3:7.84-Yi(f-1.7)*.52),x=[.83,.96,1.04,1,.95][f],g=u?1.27:1.01*x,p=u?.45:o*(1.28-.1*f);m.rotation.order="YXZ",m.rotation.y=u?.76*r:d*(a?.012:.029),m.rotation.x=-p*.37;let y=m;for(let v=0;v<(u?2:3);v++){let _=x*(u?3.35:[3.3,2.45,1.9][v]),P=g*(1-.083*v);De(y,t,[[-.5,.68*P],[0,P],[.72*_,.96*P],[_,.88*P],[_+.49,.76*P],[_+.73,.11]],10).rotation.x=Tn/2,re(y,t,[0,0,0],[P,P,P],10),v===(u?1:2)?re(y,h,[0,-P*.91,_*.67],[P*.64,.145,P*.88],10):(y=Ut(y,0,0,_),y.rotation.x=-p,u&&(y.rotation.y=-r*.65),c.push([y,p]))}for(let v=y;v!==l;v=v.parent)Ht(v)}return Ht(l),{g:l,move:f=>c.forEach(([u,d])=>u.rotation.x=-d-f)}}var oc=14280427,Ji=5466493,ac=1387844,Vs=15857399,eu=new me({color:16121855}),Io=new me({color:5954815});function jn(i,t,e,n,s,r,o){let a=An(1024,Math.round(1024*e/t),()=>{}),l=fe(i,new Me(t,e),new me({map:a}),n,s,r);l.userData.hit=o;let h=a.image.getContext("2d");return h.scale(1024/640,1024/640),c=>{h.save(),c(h),h.restore(),a.needsUpdate=!0}}function ox(i){let t=Ut(i,61,36,-58);t.rotation.y=-.26,et(t,ac,[0,0,0],[69,48,3],1.45),et(t,Ji,[0,0,.5],[68.2,47.2,2.25],1.05);let e=jn(t,66.6,45.6,0,0,1.67);return et(t,Io,[0,-23.7,1.45],[7,.32,.2]),Ht(t),({bars:n,month:s})=>e(r=>{let o=(c,f,u,d,m="#143b53")=>{r.fillStyle=m,r.font="600 "+d+"px Arial",r.fillText(c,f,u)};r.fillStyle="#f7fbff",r.fillRect(0,0,640,460),r.fillStyle="#163c50",r.fillRect(0,0,640,80),o("Follow-up",34,55,43,"#fff"),r.textAlign="right",o(s?"Month "+s:"Six months",605,52,32,"#abf6fd"),r.textAlign="left";let a=["#007774","#bd5c26"];for(let[c,f]of[[0,33],[1,365]])r.fillStyle=a[c],r.fillRect(f,109,25,25),o(c?"Missing":"Measured",f+37,134,32);let l=Math.max(1,...n.map(([c,f])=>c+f)),h=Math.ceil(l/50)*50;if(s<7)r.fillStyle="#ddf1f6",r.fillRect(34,174,572,180),r.textAlign="center",o(s?"First visits due":"Office visit",320,248,39),o(s?"Month 7":"Systolic BP",320,312,45,"#02716d");else{for(let c=0;c<=2;c++)r.textAlign="right",o(String(h*c/2),76,345-c*84,26),r.fillStyle="#c2d5df",r.fillRect(90,335-c*84,513,2);n.forEach(([c,f],u)=>{let d=94+u*43;r.fillStyle=a[0],r.fillRect(d,335,32,-c*168/h),r.fillStyle=a[1],r.fillRect(d,335-c*168/h,32,-f*168/h),r.textAlign="center",(u===0||u===5||u===11)&&o(String(7+u),d+16,370,27)}),r.textAlign="center",o("Visits by month due",320,414,32)}})}function ax(i){let t=Ut(i,-24,20,41);t.rotation.order="YXZ",t.rotation.y=.23,t.rotation.x=-.36,et(t,Ji,[0,0,-.4],[26,19,1.5],.72),et(t,ac,[0,0,.12],[25.7,18.7,.7],.34),et(t,Io,[-12.4,0,.49],[.16,5,.08]);let e=jn(t,23.7,16.45,0,0,.5);Ht(t),et(i,Ji,[-24,8,39],[5,16,3],1),et(i,Ji,[-24,.6,39],[18,1.2,12],.58);let n=Ut(i,-28,13,65);n.rotation.order="YXZ",n.rotation.y=2.71,n.rotation.x=-.29;let s=1671105,r=tn(n,s,[0,0,0],0,!1,1,.25),o=Ut(n);return o.rotation.x=Math.PI/2,De(o,s,[[-8,4.6,3.55],[-6,4.45,3.4],[-5,4.65,3.55],[-4,4.28,3.3],[-1,3.25,2.55],[1,3.14,2.53]]),De(o,Vs,[[-34,8.2],[-10,5],[-8,5.8],[-7.6,5.7],[-7,3.95]]),Ht(o),(a,l,h)=>{r.move(.065*Math.sin(a*1.35)),n.rotation.x=-.29-.025*Math.sin(a*1.35),h&&e(c=>{c.fillStyle="#f4fafc",c.fillRect(0,0,640,460),c.fillStyle="#123c50",c.fillRect(0,0,640,93),c.fillStyle="#fff",c.font="bold 42px Arial",c.fillText("Six-month visit",34,62),c.fillStyle="#0f706d",c.font="bold 40px Arial",c.fillText(l.id||"Assessment room",34,169),c.fillStyle="#233f59",c.font="36px Arial",c.fillText("Systolic BP",34,242),c.font="bold 90px Arial",c.fillText(l.id?l.y.toFixed(1):"\u2014",31,352),c.font="36px Arial",c.fillText("mmHg",332,349),c.fillStyle="#77dada",c.fillRect(34,392,565,6)})}}function nu(i,t){let e=Ut(i);et(e,12242391,[0,29,-89],[520,350,6]);for(let l=-4;l<=4;l++){let h=52*l;et(e,oc,[h,24,-83],[51.3,194,6],2.2),et(e,Vs,[h,26,-79.8],[49.5,97,2.6],1.25),et(e,eu,[h,77,-78],[51,.96,1.2]),et(e,Io,[h,3,-77.8],[52,1,2])}let n=Ut(e,-64,30,-64);n.rotation.y=.24,et(n,Ji,[0,0,0],[64,130,3],1.48);for(let l of[-1,1]){et(n,13951209,[l*15.5,0,2],[30.6,124,3],1.3),et(n,Vs,[l*15.5,0,4],[26,118,1.4],.67);let h=[[29,57],[29,39],[28,30],[13,17],[11,13],[11,-19],[14,-25],[27,-36],[29,-41]];for(let c=1;c<h.length;c++){let[f,u]=h[c-1],[d,m]=h[c];et(n,eu,[l*(d+f)/2,(m+u)/2,4.8],[1.42,Math.hypot(m-u,d-f)+.23,.67],.28).rotation.z=-Math.atan2(l*(d-f),m-u)}}Ht(n),et(e,Ji,[46,-5,-56],[170,29,26],2),et(e,Vs,[46,10,-56],[172,3,28],1.3);for(let l=-1;l<=2;l++)et(e,oc,[43+l*40,-5,-42],[39.5,27,2],.82),et(e,Ji,[43+l*40,4,-40.5],[13,.9,1],.42);et(e,oc,[-53,-4,-48],[33,29,28],1.25),et(e,Vs,[-53,11,-48],[34,2,29],.85),t(e,-53,12,-48,.63),et(e,ac,[0,1,-17],[49,56,6],2.87),et(e,3372428,[0,1,-14],[48,54,6],2.85),et(e,Vs,[0,-2.05,65],[164,4,96],1.86),et(e,Io,[0,-4.4,65],[163,1,95],.4);let s=et(e,11126479,[34,.24,33],[20,.57,33],.28);s.rotation.y=.55;let r=ox(e),o=ax(e);Ht(e);let a;return(l,h)=>{a!==h&&r(h),o(l,h,a!==h),a=h}}var yi=1651523,Lo=6849170,Do=1342848,Hs=16054001,ou=new me({color:13434879}),lx=new me({color:16186620});function au(i,t,e,n,s,r,o=0){let a=Ut(i,t,e,n);return a.rotation.y=o,et(a,yi,[0,0,0],[s+3,r+3,3],1.42),et(a,Lo,[0,0,-1],[s+4,r+4,1.4],.68),et(a,ou,[0,-r/2-.8,1.51],[s*.14,.28,.12]),Ht(a),jn(a,s,r,0,0,1.55,r>50?"detail":o>0?"cases:Completed":"cases:Missing")}function he(i,t,e,n,s,r="#103e46",o="left"){i.fillStyle=r,i.textAlign=o,i.font="600 "+s+"px Arial",i.fillText(t,e,n)}function cx(i,t){if(i.fillStyle="#f2fafb",i.fillRect(0,0,640,355),i.fillStyle="#123749",i.fillRect(0,0,640,68),he(i,t.title,29,46,31,"#fff"),he(i,t.tag,610,45,24,"#99f3d6","right"),t.groups){he(i,"Participants assessed",30,112,26);let e=Math.max(1,...t.groups.map(n=>Number(n[1].replaceAll(",",""))));t.groups.forEach(([n,s],r)=>{let o=157+r*52;he(i,n,30,o,25),he(i,s,597,o,26,"#123749","right"),i.fillStyle="#16786e",i.fillRect(160,o-20,345*Number(s.replaceAll(",",""))/e,20)});return}if(he(i,t.sub,32,121,28),he(i,t.value,30,192,t.value.length>17?38:60,"#05675e"),t.bars){let e=Math.max(...t.bars,1);t.bars.forEach((n,s)=>{i.fillStyle="#057671",i.fillRect(35+s*48,293,35,-81*n/e),he(i,s+1,52+s*48,322,21,"#355766","center")})}else if(t.range){let[e,n,s]=t.range,r=Math.max(1,Math.abs(e),Math.abs(s)),o=a=>320+262*a/r;i.fillStyle="#b7c9ca",i.fillRect(34,249,572,3),i.fillRect(319,216,3,65),i.fillStyle="#16786e",i.fillRect(o(e),246,o(s)-o(e),9),i.beginPath(),i.arc(o(n),250,12,0,7),i.fill(),he(i,t.credible?"95% credible interval":"95% interval",32,315,23),he(i,e.toFixed(2)+" to "+s.toFixed(2),605,315,25,"#123749","right")}else if(t.parts){let e=32,n=t.parts.reduce((s,r)=>s+r,0);t.parts.forEach((s,r)=>{let o=576*s/n;i.fillStyle=["#07766a","#d37c40","#7daccd","#d4e2e7"][r],i.fillRect(e,222,o,32),e+=o,i.fillRect(32+144*r,287,16,16),he(i,["Measured","Missing","Pending","To enrol"][r],54+144*r,303,19)})}else he(i,t.note||"Virtual clinical trial",32,279,27)}function iu(i,t,e){let n=Ut(i,t,0,36);n.rotation.y=e;let s=au(n,0,20,0,46,27);et(n,Lo,[0,5,-1],[5,10,3],1),et(n,yi,[0,.55,0],[20,1,12],.48),et(n,yi,[0,.65,19],[36,1.3,12],.61);for(let r=-7;r<=7;r++)for(let o=0;o<4;o++)et(n,5797250,[r*2.25,1.45,15+o*2.55],[2,.42,2],.2);return Ht(n),([r,o],a)=>s(l=>{l.fillStyle="#102f41",l.fillRect(0,0,640,400),he(l,r,320,109,60,"#eaffff","center"),he(l,o,320,257,String(o).length>8?64:109,a,"center"),l.fillStyle=a,l.fillRect(220,309,200,7)})}function su(i,t,e){let n=Ut(i,t*73,0,90);n.rotation.y=-t*2.54;let s=Zi(n,t===1&&!e,!1,!0,e||!0),r=[];for(let o of[-1,1]){let a=o<0?[-9,3.3,37]:[12,3.3,36];mn(n,s,[o*16,30,0],[o*22,5,16],a),r.push(tn(n,s.skin,a,-o*.21,!1,o,.22))}et(n,yi,[0,-3,-16],[47,49,7],3.4),et(n,4809843,[0,-3,-14],[45,47,6],2.8);for(let o=-3;o<=3;o++)et(n,yi,[0,o*4,-19.5],[32,1.45,1.1],.53);return Ht(n),o=>{s.update(o+t*2,e?.face??1),s.head.rotation.y=t*.12+.07*Math.sin(.7*o),s.head.rotation.x=.12+.12*Math.sin(.44*o+t),r.forEach((a,l)=>a.move(.08+.07*Math.sin(o*6+l*2)))}}function ru(i,t,e){let n=Ut(i,t,0,e);De(n,Do,[[0,3.4],[.7,4.1],[9,4.3],[9.3,3.98],[8.4,3.92]]),ve(n,Do,[[3.6,7,0],[7,7,0],[7,3,0],[4,2,0]],.75),fe(n,new Un(3.9,3.9,.2,26),5452840,0,8.3,0),Ht(n)}function lu(i=cx,t){let e=new Dn,n=Ut(e),s=new xe(36,1.4,.5,900);e.background=new Bt(14806253),e.add(new Ds(16775404,13030367,1.65));let r=new Xi(16774623,2.25);r.position.set(-113,162,104),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-200,right:200,top:165,bottom:-135,near:2,far:530}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.4,e.add(r);let o=new Xi(12904703,1.3);o.position.set(100,120,-84),e.add(o),et(n,10335677,[0,12,-88],[680,390,6]),et(n,1525079,[0,58,-82],[224,174,7],3);for(let u of[-1,1]){for(let d=0;d<9;d++)et(n,11894353,[u*(117+d*4.3),47,-81],[3.3,200,7],.6);et(n,lx,[u*205,59,-80],[92,171,3]);for(let d=-2;d<=2;d++)et(n,Lo,[u*205,50+35*d,-77],[92,2,4]);et(n,ou,[u*105,57,-77],[1.6,172,2]),et(n,Hs,[u*177,18,-49],[95,7,76],2);for(let d=0;d<9;d++){let m=17+Math.sin(d*62)*5;et(n,[yi,Do,13533518,Hs][d%4],[u*(143+d*5),21+m/2,-37],[4.7,m,19],.5),et(n,Hs,[u*(143+d*5),27,-27.3],[3.9,2,.2])}}et(n,Lo,[0,-5,-58],[244,41,40],3),et(n,Hs,[0,16,-57],[246,4,42],1.6);for(let u=-2;u<=2;u++)et(n,14281191,[u*47,-5,-37],[46,36,3],1);let a=au(n,0,72,-71,175,95);et(n,11498569,[0,-5,48],[305,5,88],2),et(n,Hs,[0,-1.4,48],[308,3,90],1.44),et(n,yi,[0,-40,52],[203,64,55],2);let l=iu(n,-53,.36),h=iu(n,53,-.36);ru(n,-21,38),ru(n,78,20);for(let u=0;u<3;u++){let d=Ut(n,7,u*2.3+1.16,53);d.rotation.y=.16*u,et(d,[Do,yi,14988138][u],[0,0,0],[23,2.3,28],.5),et(d,Hs,[0,0,.4],[22,1.6,27.7],.35),Ht(d)}let c=[su(e,-1),su(e,1,t)];Ht(n),e.traverse(u=>{u.isMesh&&u.material.isMeshStandardMaterial&&(u.castShadow=!0,u.receiveShadow=!0)});let f;return{scene:e,camera:s,update(u,d,m,x,g,p){f!==p&&(a(_=>i(_,p)),(!f||f.left!==p.left)&&l(p.left,"#7fe6ce"),(!f||f.right!==p.right)&&h(p.right,"#ffd09a"),f=p),c.forEach(_=>_(u));let y=ce([0,40,0]).lerp(ce([0,72,-71]),g),v=(296-71*g)*Math.max(1,(1.34+.12*g)/d)/x;s.position.copy(y).add(ce([Math.sin(m)*v,(.14-.14*g)*v,Math.cos(m)*v])),s.aspect=d,s.lookAt(y),s.updateProjectionMatrix()}}}var Nn=1587014,Mi=6454922,lc=15003118,cu=new me({color:16056319});function hu(i){let t=Ut(i);et(t,13030874,[0,50,482],[1560,790,7]),et(t,11320774,[0,50,-98],[600,360,5]);for(let e=-6;e<=6;e++)et(t,13886950,[e*37,39,-91],[36.4,171,9],2),et(t,cu,[e*37,79,-86],[37,1.3,1]);for(let e of[-1,1]){et(t,12834267,[e*155,25,0],[7,350,390]);for(let n=-3;n<=3;n++)et(t,n%2?lc:11520209,[e*149,30,n*42],[6,180,41],2);et(t,cu,[e*145,72,0],[2,2,300]),et(t,Mi,[e*70,12,-66],[78,6,39],2),et(t,4683138,[e*70,-11,-68],[76,41,32],1.4);for(let n=0;n<3;n++)et(t,lc,[e*70,-25+n*14,-51],[75,13,2],.95),et(t,Mi,[e*70,-24+n*14,-49],[18,1.2,2],.58)}et(t,lc,[0,-2,49],[171,4,66],1.94),et(t,Mi,[0,-4.5,49],[170,1,65],.48),Ht(t)}function uu(i,t,e){hu(i);let n=Ut(i);for(let h of[-34,32]){let c=Ut(n,h,-4,h<0?-17:-24);c.rotation.y=h<0?.22:-.55,et(c,3102317,[0,5,0],[47,54,7],3.45),et(c,4354952,[0,5,2],[46,52,7],3.45),Ht(c)}t(n,-84,15,-69,.93);let s=Ut(n,0,44,-69);et(s,Nn,[0,0,0],[56,31,3],1.45);let r=jn(s,53.8,28.8,0,0,1.54,"camera:4");Ht(s);let o=Ut(n,-14,11,48);o.rotation.x=-.57,o.rotation.y=.09,et(o,Nn,[0,0,0],[26,19,1.5],.72);let a=jn(o,24.4,17.3,0,0,.76,"camera:4");e&&Object.assign(e,{wall:r,tablet:a}),Ht(o),et(n,Mi,[-14,4,46],[5,8,3],.95),et(n,Mi,[-14,.5,46],[15,1,12],.49),Ht(n);let l;return(h,c)=>{if(h===l)return;l=h;let f=h.record,u=f?.status==="Completed",d=f?(u?f.y:f.baseline).toFixed(1):"\u2014";r(m=>{m.fillStyle="#113c4b",m.fillRect(0,0,640,360),he(m,"Visit timeline",320,76,52,"white","center"),m.fillStyle=u?"#81dfc7":"#9caebf",m.fillRect(116,150,410,8);for(let[x,g]of[[0,116],[1,526]])m.fillStyle=x&&!u?"#f9c786":"#80e1c2",m.beginPath(),m.arc(g,154,20,0,7),m.fill(),he(m,x?"Follow-up":"Baseline",g,232,39,"#fff","center"),he(m,f?"Month "+(x?f.due:f.month):"\u2014",g,292,35,"#aae0ea","center")}),a(m=>{m.fillStyle="#eef8fa",m.fillRect(0,0,640,465),m.fillStyle="#0c4352",m.fillRect(0,0,640,87),he(m,"Visit record",30,59,42,"#fff"),he(m,f?.id||"",610,57,36,"#a7eedc","right"),he(m,"Systolic BP",32,147,38);for(let[x,g]of["Baseline","Six months"].entries()){let p=222+x*80;he(m,g,32,p,42),he(m,f?x&&!u?"Pending":(x?f.y:f.baseline).toFixed(1)+" mmHg":"\u2014",607,p,39,"#006d66","right")}m.fillStyle="#c9e4e4",m.fillRect(32,350,576,3),he(m,f?"Visit due in month "+f.due:"Assessment room",32,411,35)}),c(m=>{m.fillStyle="#c5ded9",m.fillRect(0,0,640,495),he(m,u?"SIX MONTHS":"BASELINE",320,107,60,"#193747","center"),he(m,d,320,306,181,"#143642","center"),he(m,"SBP   mmHg",320,415,66,"#153743","center")})}}function fu(i,t,e,n,s,r){let o=[[[0,54,219],[0,27,10],29],[[26,52,1],[-31,35,3],75],[[-27,51,2],[28,36,0],81],[[16,64,55],[12,13,24],57],[[-17,35,85],[-14,11,48],34]],[a,l,h]=o[s],c=ce(l).lerp(ce([-6,17,13]),r),f=ce(a).sub(ce(l)).lerp(ce([0,25,76]),r);f.applyAxisAngle(ce([0,1,0]),e*(s===4?.35:1)),(!s||s>=3)&&f.multiplyScalar(Math.max(1,1.29/t)),i.position.copy(c).add(f),i.fov=(h+(28-h)*r)/n,i.aspect=t,i.lookAt(c),i.updateProjectionMatrix()}function du(i){hu(i);let t=Ut(i,-32,0,6);t.rotation.y=.73;let e=Zi(t,!0,!1);mn(t,e,[19,30,-17],[5,3,2],[-9,3,21]),tn(t,e.skin,[-9,3,21],-.65,!1,1,.31),mn(t,e,[44,31,7],[47,7,18],[32,3,35]);let n=Ut(e.head);for(let o of[-1,1])fe(n,new Un(2.9,2.9,2.45,24),Nn,o*10.7,.2,0).rotation.z=Math.PI/2,fe(n,new Un(2.3,2.3,.5,24),Mi,o*12,.2,0).rotation.z=Math.PI/2;ve(n,Nn,[[-11,.5,0],[-10.3,7,0],[-6,13,0],[0,14.9,0],[6,13,0],[10.3,7,0],[11,.5,0]],.61,32),ve(n,Nn,[[11,0,1],[10,-2,6],[7,-5,10],[4,-6,11]],.29),et(n,Nn,[4,-6,11],[3,1.17,1.4],.55),Ht(n);let s=tn(t,e.skin,[32,3,35],-1,!1,-1,.34),r=Ut(i);et(r,Mi,[-38,20,28],[34,26,3],1.4),et(r,Nn,[-38,10,28],[6,20,3],1),et(r,Nn,[-38,1,28],[17,2,11],.9),et(r,Nn,[-9,1,47],[22,2,12],.95);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)et(r,Mi,[-9+3*o,2,47+2.5*a],[2.6,1,2.1],.35);return ve(r,Nn,[[-15,3,47],[-17,4,40],[-15,5,36],[-5,5,36],[0,2,42]],1.7),Ht(r),o=>{e.update(o),s.move(Math.sin(o)*.08)}}var{sin:ge,cos:Gs,PI:$e}=Math,pu=2240333,Uo=16774375,No=12024146;function hx(i,t,e=!1,n){let s=e||n;mn(i,t,[-50,30,6],[-52,1,s?9:13],[-38,-12,s?13:31]),tn(i,t.skin,[-38,-12,s?13:31],1.2,!1);let{upper:r,len:o}=mn(i,t,[-17,31,-6],[-6,4.7,15],[6,2.69,36],!0),a=tn(i,t.skin,[6,2.69,36],.55,!0,1,.46),l=Ut(r,0,o*.57,0);De(l,pu,[[-6.75,5.6],[-6.6,7],[-5.99,7.2],[5.99,6.95],[6.63,6.83],[6.7,4.87]]);for(let x of[-6,6])fe(l,new dn(x<0?7.15:6.91,.21,8,40),1384507,0,x,0).rotation.x=$e/2;let h=(x,g,p)=>[p*ge(x),g,p*Gs(x)];for(let x=0;x<=16;x++){let g=x*.51-4;ve(l,3424863,Array.from({length:11},(p,y)=>h(3.12+y*.11,g,7.18-g*.013)),.32,15)}ve(l,1384507,[h(4.22,-4,7.34),h(4.22,0,7.27),h(4.22,4,7.22)],.24);for(let x=0;x<11;x++)ve(l,9279145,[h(4.15,x*.66-3.67,7.59),h(4.15,x*.66-3.32,7.59)],.058,3);if(re(l,1646388,h(4,6.4,6.45),[1.1,1.91,1.08]),Ht(l),ve(i,3290182,[[-9,16,14.6],[e?-8.4:-7.85,14.61,16.37],...e?[[-8,7,23],[-7,1.32,34],[3,.88,50],[15,.81,51],[20.3,2.18,35.2]]:[[2,8,19],[13,1,24],[17,.6,34],[22,.7,41],[27,2.18,40.52],[27.2,2.18,39.6]]],.62,56),e)return x=>{l.scale.x=l.scale.z=1.01+.012*ge(1.7*x),a.move(.035*ge(x))};let c=Zi(i,!0,!1);t.clinician=c;let f=mn(i,c,[19,30,-17],[16,9,-4],[-1,14,2]),u=tn(i,c.skin,[-1,14,2],-1.18,!0,-1,.57),d=mn(i,c,[44,31,7],[31,10,21],[3.5,24.83,13.81]),m=tn(i,c.skin,[3.5,24.83,13.81],-1.58,!1,1,.28);return n&&Object.assign(n,{patient:t,nurse:c,palm:a,cuff:l,near:d,far:f,fingers:m,back:u}),x=>{c.update(x);let g=.5+.5*ge(1.7*x);l.scale.x=l.scale.z=1+.03*g,m.g.rotation.x=.092+.044*g,m.g.rotation.y=-1.58+.028*ge(1.7*x),m.g.rotation.z=$e-.69+.055*ge(1.7*x),m.move(.066*g),u.move(.05*g),a.move(.034*ge(x))}}function ux(i,t){mn(i,t,[8,31,-3],[19,5,16],[25,3,38]);let e=tn(i,t.skin,[25,3,38],.62,!1,-1,.2);mn(i,t,[-26,31,3],[-29,2.8,23],[-5,21,34]);let n=Ut(i,-5,21,34),s=Ut(n,7,11,-2.65);s.rotation.z=-.19,et(s,1326662,[0,0,0],[9.3,18,1.48],.72),et(s,860716,[0,0,-.61],[9,17.69,.58],.28);for(let u=0;u<2;u++)re(s,529946,[-3.13,7.06-u*1.85,.77],[.91,.91,.29]),re(s,3691361,[-3.13,7.06-u*1.85,.98],[.56,.56,.18]),re(s,10206647,[-3.31,7.24-u*1.85,1.14],[.13,.13,.055]);re(s,9873568,[-1.49,7.05,.76],[.34,.34,.14]),et(s,1059124,[4.61,2.8,0],[.24,2.29,.48],.11),Ht(s);let r=An(256,512,(u,d,m)=>{u.fillStyle="#eef5ee",u.fillRect(0,0,d,m),u.fillStyle="#126969",u.fillRect(0,0,d,86),u.fillStyle="#f8ffff",u.beginPath(),u.arc(38,51,16,0,2*$e),u.fill(),u.font="bold 23px sans-serif",u.fillText("Messages",73,59);for(let x=0;x<4;x++)u.fillStyle=x%2?"#cee1d6":"#fff",u.roundRect(x%2?65:11,109+81*x,180,64,13),u.fill(),u.beginPath(),u.fillStyle="#87a49d",u.fillRect(x%2?81:27,128+x*81,133,7),u.fillRect(x%2?81:27,144+x*81,98,7)}),o=An(256,512,(u,d,m)=>{let x=u.createLinearGradient(0,0,d,m);x.addColorStop(0,"#336771"),x.addColorStop(1,"#123434"),u.fillStyle=x,u.fillRect(0,0,d,m);for(let g=0;g<4;g++)u.fillStyle=["#e3ac60","#ce8948","#235859","#50877c"][g],u.beginPath(),u.arc(98+g*16,286+g*64,106+g*19,0,$e*2),u.fill();u.fillStyle=u.strokeStyle="#f4f1ed",u.lineWidth=5,u.beginPath(),u.arc(128,73,12,$e,0),u.stroke(),u.fillRect(110,73,36,24)}),a=An(256,512,(u,d,m)=>{u.fillStyle="#f6f1e9",u.fillRect(0,0,d,m),u.fillStyle="#095058",u.fillRect(0,0,d,108),u.fillStyle="#fff",u.font="bold 24px sans-serif",u.fillText("BP log",20,66),u.strokeStyle="#aac7c3",u.lineWidth=2;for(let x=0;x<5;x++)u.strokeRect(22,134+x*58,212,45),u.fillStyle="#688281",u.fillRect(35,154+x*58,76,5),u.fillRect(129,154+x*58,27,5),u.fillRect(184,154+x*58,27,5);u.fillStyle="#106969",u.beginPath(),u.arc(128,463,26,0,2*$e),u.fill(),u.fillStyle="#fff",u.fillRect(114,460,28,6),u.fillRect(125,449,6,28)}),l=[o,a,r,r],h=fe(s,new Me(8.53,16.85),new me({map:r}),0,0,-.92);h.rotation.y=$e;let c=tn(n,t.skin,[0,0,0],1.54,!0,-1,.2,!0);c.g.rotation.x=-.54,c.g.rotation.z=-1.59,ve(n,t.skin,[[1.8,3,0],[1.26,4.62,-1.2],[.89,6,-3.66],[2.29,7.64,-4.85]],1.31,14);let f=Ut(n,2.29,7.64,-4.85);return re(f,t.skin,[0,0,0],[1.27,1.27,1.27]),ve(f,t.skin,[[0,0,0],[1.14,.66,0],[2.3,1.5,.12]],1.13,10),re(f,t.skin,[2.3,1.5,.12],[1.12,1.12,1.12]),re(f,13730665,[2.1,1.33,-1.01],[.97,.78,.19]).rotation.z=.59,Ht(f),(u,d)=>{f.rotation.z=.13*ge(u*1.94),f.rotation.y=.105*ge(u*3.88),h.material.map=l[d]||l[0],n.rotation.x=.075+.059*ge(1.2*u),n.rotation.z=.048*ge(1.35*u),c.move(.05*ge(2.3*u)),e.move(.024*ge(u))}}function fx(i,t,e){let n=Ut(i,t?-21:32,0,t?41:34);if(n.rotation.y=t?.33:-.36,et(n,Uo,[0,3.6,0],[16,7.24,16],2.2),et(n,13088161,[0,.21,0],[13.66,.44,13.68],.19),t||re(n,2568259,[-2.32,2.18,7.8],[.96,.91,.8]),et(n,3622487,[0,7.18,-.5],[13,1,13],.47),et(n,9611425,[0,7.73,-1.77],[10.95,.18,8.32],.09),re(n,Uo,[0,7.7,4],[1.19,.26,1.19]),Ht(n),e){let s=Ut(n,0,7.89,-1.77);return s.rotation.x=-$e/2,jn(s,10.9,8.3,0,0,0,"camera:3")}if(t){let s=Ut(i,-1,6,43);s.rotation.order="YXZ",s.rotation.z=$e/2,s.rotation.y=-.48,De(s,pu,[[-8,6],[8,6]]),De(s,1318452,[[-8,5.88],[-7.89,5.93],[7.89,5.93],[8,5.88]],18,(r,o,a)=>[-a*ge(r),o,a*Gs(r)]);for(let r of[-8,8])for(let o=0;o<4;o++){let a=fe(s,new dn(5.66-o*.82,.46,8,40),o%2?1845573:1451069,0,r,0);a.rotation.x=$e/2}Ht(s)}}function dx(i,t){let e=t?-4:32,n=t?167:132,s=An(1024,512,(r,o,a)=>{let l=ks(288),h=r.createLinearGradient(0,0,o*.94,a);h.addColorStop(0,t?"#aa6634":"#c08c65"),h.addColorStop(.45,t?"#8b4d29":"#ab7454"),h.addColorStop(.97,t?"#c4804a":"#d19c6b"),r.fillStyle=h,r.fillRect(0,0,o,a);for(let d=0;d<3600;d++){let m=l()*o,x=l()*a;r.strokeStyle=l()<.5?"#fff8ed16":"#391b1417",r.lineWidth=l()*1.52,r.beginPath(),r.moveTo(m-240,x),r.bezierCurveTo(m,x+l()*6,m+60,x-5,m+420*l(),x),r.stroke()}r.translate(o/2,a/2),r.scale(o/n,a/62),r.translate(-e,-42);let c=(d,m,x,g,p=0,y=.75)=>{r.save(),r.translate(d,m),r.rotate(p),r.scale(x,g);let v=r.createRadialGradient(0,0,.05,0,0,1);v.addColorStop(0,"rgba(44,17,21,"+y+")"),v.addColorStop(.49,"rgba(49,25,25,"+y*.6+")"),v.addColorStop(1,"rgba(51,22,18,0)"),r.fillStyle=v,r.fillRect(-1,-1,2,2),r.restore()};t?(c(20,24,24,10,1.12),c(31,45,15,7,.88),c(-28,23,12,13),c(-1,43,19,9,.48,.96),c(-1,43,15,4,.48,.96),c(-54,26,20,18)):(c(0,27,27,9,1.02,.9),c(9,42,13,7,.82),c(20,36,15,3,.64,.43),c(29,20,28,13,-.13,.35));let f=t?-21:32,u=t?41:34;c(f,u,18,15,.16,.95),c(f,u,14,12,.16,.99)});et(i,No,[e,-2.11,42],[n,4.2,62],.88),fe(i,new Me(n,62),new ln({map:s,roughness:.69}),e,0,42).rotation.x=-$e/2}function Ws(i,t,e,n,s){let r=Ut(i,t,e,n),o=ks(3942);r.scale.setScalar(s),r.userData.foliage=!0,De(r,12877139,[[0,6],[1,6.7],[10,8],[11,8.5],[13,8.2],[13.2,6.9]]);for(let a of[2,3,9,10])fe(r,new dn(6.5+a*.14,.37,6,28),16768410,0,a,0).rotation.x=$e/2;re(r,5190951,[0,12.5,0],[7.3,1,7.3]);for(let a=0;a<26;a++){let l=a*2.4,h=20+o()*14,c=a%4*4+2,f=ge(l),u=Gs(l),d=14+o()*9;ve(r,4153651,[[f*2,12,u*2],[f*c*.5,h*.78,u*c*.5],[f*(c+4),h+4,u*(c+4)]],.28,5);let m=re(r,[4750146,7113266,4221488,9349701][a%4],[f*(c+4),h+4,u*(c+4)],[3.82,.68,d*.56],10);m.rotation.order="YXZ",m.rotation.set(-1.15+.32*(a%4),l,.22*ge(a))}Ht(r)}function px(i,t){let e=Ut(i,t?-88:-50,25,-109),n=2639940,s=t?116:178,r=An(960,540,(o,a,l)=>{let h=ks(513),c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#d3f1f4"),c.addColorStop(.55,"#fff5cc"),c.addColorStop(1,"#8a995a"),o.fillStyle=c,o.fillRect(0,0,a,l),o.filter="blur(5px)";for(let f=0;f<460;f++){let u=h()*a,d=h()*l,m=5+h()*25;o.fillStyle=["#94b85a","#548453","#ced36b","#fffbeb","#bdd576","#739946"][f%6],!(d<230&&ge(u/260)>h())&&(o.globalAlpha=.24+h()*.56,o.beginPath(),o.arc(u,d,m,0,2*$e),o.fill())}});fe(e,new Me(s,108),new me({map:r}),0,54,-3),et(e,16773333,[0,-.62,1],[s+8,3.2,11]);for(let o=0;o<=4;o++)et(e,n,[(o/4-.5)*s,54,0],[3,108,5]);if(t){for(let a=0;a<=3;a++)et(e,n,[0,a*34,.25],[s,3,4]);let o=vi("#ea9140","#115955","#fae4bb");o.map.repeat.set(1.6,6),et(e,o,[s*.49,49,5],[25,121,4],1.6)}else for(let o=0;o<9;o++)et(e,n,[0,o*13,0],[s,1.46,3]),et(e,9352616,[0,o*13+1.47,-.2],[s,.85,4]).rotation.x=-.42;Ht(e)}function mx(i){et(i,4157034,[-32,-24,-90],[212,78,40]),et(i,16771529,[-32,16,-90],[215,4,42]);for(let t=0;t<6;t++){let e=t*35-119;et(i,7906968,[e,-15,-69],[34,56,2],.89),et(i,13882823,[e,7,-67],[11,1.26,2],.63)}for(let t=0;t<4;t++){let e=Ut(i,-12+t*6,18,-87+ge(t*6)*5),n=[10,19,12,15][t];De(e,t%2?Uo:7902352,[[0,2.2],[1,2.5],[n-4,2.5],[n-2,1.4],[n,1.39]],14),et(e,t%2?3114106:12766400,[0,n,0],[3.6,2,3.6],.64),et(e,t%2?6135699:Uo,[0,n*.42,2.47],[3.49,3.1,.31]),Ht(e)}for(let t=0;t<2;t++)et(i,5538173,[27,23+10.4*t,-94],[24,10,21],.94),et(i,15195851,[27,23+10.4*t,-83.44],[8,3.1,.6]);ve(i,12500916,[[65,-20,-65],[65,64,-65],[66,76,-65],[73,79,-65],[144,79,-65]],1.18,64);for(let t=0;t<19;t++){let e=71+t*5;fe(i,new dn(3,.36,6,16),15654344,e,77,-65).rotation.y=$e/2,et(i,t%2?3439481:4296332,[e,19,-65+ge(t)*2],[8,113,9],3.9)}Ws(i,-97,18,-82,.98)}function gx(i){et(i,9199685,[27,-11,-71],[153,65,24],8);for(let n=0;n<3;n++)et(i,12753529,[-26+n*52,1,-64],[52,50,22],7);et(i,13264184,[38,6,-46],[32,32,14],6).rotation.z=.22,et(i,vi("#eac595","#28605c","#f6c17e"),[63,8,-46],[32,32,14],6).rotation.z=-.18;let t=new Us(16761457,3600,100);t.position.set(26,58,-87),i.add(t),ve(i,5452581,[[26,61,-85],[26,75,-85],[26,132,-85]],.7,4);let e=new ln({color:15176256,emissive:11359253});De(i,e,[[47,12],[49,13],[59,10],[70,4],[72,2]]).position.set(26,0,-85),re(i,new me({color:16772017}),[26,47,-85],[11.83,1.2,11.83]);for(let n=0;n<8;n++){let s=49+n*2.8;fe(i,new dn(13-n*.94,.41,6,32),12089150,26,s,-85).rotation.x=$e/2}for(let n=0;n<4;n++)et(i,No,[96,13+n*24,-95],[70,2.1,24]);for(let n of[60,131])et(i,No,[n,30,-95],[3,110,24]);for(let n=0;n<10;n++){let s=14+5*ge(n*4.6);et(i,[1065027,15445839,8732712,16772052][n%4],[65+4*n,38+s/2,-89],[3.8,s,13]).rotation.z=n===9?-.21:0}Ws(i,72,62,-89,.77),Ws(i,-58,0,26,1.16)}function xx(i,t){let e=Ut(i);if(dx(i,t),et(e,t?15319451:15850941,[0,40,-116],[570,300,6]),px(e,t),t){gx(e),et(e,13744023,[0,40,417],[1470,1e3,6]),et(e,13744023,[-228,40,143],[6,1e3,580]),et(e,7752500,[0,5,383],[480,14,49],3);for(let n of[-215,-124,-33,58,149])et(e,7096369,[n,75,385],[8,143,7],1);for(let n of[38,68,98,128])et(e,No,[0,n,384],[469,16,9],1.2);Ws(e,-156,13,353,3.55)}else mx(e);for(let n of t?[-9]:[-34,32]){let s=Ut(e,n,-10,n===32?-24:-17);s.rotation.y=n===32?-.55:.22,et(s,t?6370853:3490377,[0,10,0],[52,53,5],2.43),et(s,t?9984053:4544614,[0,10,2],[50,51,5],2.4),Ht(s)}Ht(e)}function mu(i,t){let e=i==="visit"||i==="call",n=i==="home",s=i==="follow",r=new Dn,o=new xe(27,1.4,.5,720);r.fog=new xo(s?15070975:16773079,.00117),r.background=new Bt(16774358),r.add(new Ds(16775408,e||s?12769003:14859185,s?1.48:1.13));for(let[d,m,x,g,p]of[[-90,116,87,e||s?16644863:16773077,2.23],[32,48,-49,e||s?12970239:16773070,e||s?2.3:4.93],[42,16,11,14806527,.72]]){let y=new Xi(g,p);y.position.set(d,m,x),d===-90&&(y.castShadow=!0,y.shadow.mapSize.set(1024,1024),Object.assign(y.shadow.camera,{left:-90,right:90,top:96,bottom:-82,near:12,far:325}),y.shadow.normalBias=.14,y.shadow.bias=-4e-4,y.shadow.camera.updateProjectionMatrix()),r.add(y)}if(i==="call"){let d=du(r);return{scene:r,camera:o,update(m,x,g,p,y){d(m);let v=(165-45*y)/p;o.position.set(-14+ge(g)*v,56,Gs(g)*v),o.fov=36,o.aspect=x,o.lookAt(-14,29+y*10,7),o.updateProjectionMatrix()}}}let a=s?Ut(r,34,0,0):r,l=Zi(a,!1,n,s),h=n?ux(r,l):hx(a,l,s,t),c=s?nu(r,Ws):n?xx(r,!0):uu(r,Ws,t),f=fx(s?Ut(r,26,0,-4.5):r,n,i==="visit");t&&(t.lcd=f),r.traverse(d=>{d.isMesh&&!d.material.isMeshBasicMaterial&&(d.receiveShadow=!0,d.castShadow=!d.parent.userData.foliage)});function u(d,m,x=0,g=1,p=0,y=0){let v=s?y.id:n?null:y.record?.id,_=0;if(v)for(let M of v)_=Math.imul(_,31)+M.charCodeAt(0)>>>0;if(l.update(d,_),h(d,y),i==="visit"){l.head.visible=y.mode!==2||p>.25,l.clinician.head.visible=y.mode!==1||p>.25,c(y,f),fu(o,m,x,g,y.mode,p);return}if(s){c(d,y);let M=ce([10,25,12]).lerp(ce([1,45,3]),p),I=Ce.lerp(151,81,p)*Math.max(1,1.27/m)/g;o.position.copy(M).add(ce([ge(x)*I,(.2-.105*p)*I,Gs(x)*I])),o.fov=38,o.aspect=m,o.lookAt(M),o.updateProjectionMatrix();return}let P=ce(n?[-4,29,9]:[0,29,10]).lerp(ce(n?[2,32,31]:[-5,16,11]),p),E=x+(n?2.77*p:0),R=Ce.lerp(n?205:204,n?27:78,p),D=Math.max(1,1.32/m),w=R/g*(n?Ce.lerp(D,1,p):D);o.position.copy(P).add(ce([ge(E)*w,(.116+.21*p)*w,Gs(E)*w])),o.fov=27+(n?(26+Math.min(15,(D-1)*22))*p:0),o.aspect=m,o.lookAt(P),o.updateProjectionMatrix()}return{scene:r,camera:o,update:u}}var{sin:Qn,PI:Fo}=Math,Fn=(i,t,e)=>Ce.smootherstep(i,t,e),wr=(i,t,e)=>Qn(Fo*Fn(i,t,e)),xu=i=>new an(i.map(ce),!1,"catmullrom",.45),_x=xu([[-9,49,192],[1,48,161],[15,54,121],[29,53,94],[23,44,82],[10,39,67],[-1,38,57],[6,36,52],[14,39,55],[20,53,74],[23,37,54],[26,29,47],[27,34,52],[3,44,87],[-10,40,91],[-9,48,142],[7,51,178]]),vx=xu([[0,31,6],[0,34,4],[-6,39,4],[-24,45,4],[-19,34,5],[-10,19,9],[-10,16,9],[-10,15,9],[-7,13,12],[12,5,32],[30,8,32],[32.6,7.9,32.4],[32.6,7.9,32.4],[2,8,42],[-14,11,48],[-7,33,17],[-2,32,7]]);function gu({upper:i,bend:t},e){let{skin:n,joint:s,end:r,wristBall:o}=t,a=n.geometry.attributes,l=a.position.clone(),h=i.position.clone(),c=i.quaternion.clone(),f=new U,u=new U,d=new We,m=new We,x=new We,g=new Xe,p=new Float32Array(l.count);for(let v=0;v<l.count;v++)p[v]=Fn(a.uv.getY(v),.39,.61);n.frustumCulled=!1;let y="";return(v,_)=>{let P=v.join(",")+";"+_.join(",");if(y!==P){y=P,m.setFromEuler(g.set(...v,"YXZ")),x.setFromEuler(g.set(..._,"YXZ")),f.copy(s).sub(h).applyQuaternion(m).add(h),i.quaternion.copy(m).multiply(c),e.g.position.copy(r).sub(s).applyQuaternion(x).add(f),o.position.copy(e.g.position);for(let E=0;E<l.count;E++)d.slerpQuaternions(m,x,p[E]),u.fromBufferAttribute(l,E).sub(s).applyQuaternion(d).add(f),a.position.setXYZ(E,u.x,u.y,u.z);a.position.needsUpdate=!0,n.geometry.computeVertexNormals()}}}function yx(i){let{patient:t,nurse:e,near:n,far:s,back:r,fingers:o,palm:a,cuff:l}=i,h=gu(s,r),c=gu(n,o);return f=>{let u=Fn(f,2.9,4.7)-Fn(f,26,29),d=Fn(f,7,9)-Fn(f,22,24),m=Fn(f,8.1,10.8),x=Fn(f,8.6,11.3),g=wr(f,7.9,10.7),p=wr(f,28,31.8),y=Fn(f,11,14.7)-Fn(f,15.4,20.8);t.head.rotation.x=.055+.16*u+.11*wr(f,2,3.4)+.09*wr(f,29,30.5)+.025*Qn(1.65*f)*(1-d),t.head.rotation.y=1.12-.39*u+.025*Qn(.9*f)*(1-d),e.head.rotation.x=.05+.46*u+.08*wr(f,.6,1.6)+.07*p+.026*Qn(f*1.2),e.head.rotation.y=-1.12+.23*u+.09*Qn(f*.55),l.scale.x=l.scale.z=1+.055*y+.004*Qn(7*f)*y,a.move(.025*Qn(f)*(1-d)),c([-.09*m,0,.91*m],[0,.07*m+.13*g,.31*m-.18*g-.25*p]),h([.31*x,-.31*x,-.18*x],[0,-.14*x,1.48*x]),o.g.rotation.set(.107+.043*Qn(f*2.8)*(1-m)+.12*m-.26*p,-1.58-.28*m+.28*p,Fo-.69+.53*m-.97*p,"YXZ"),o.move(.07*(1-m)*Qn(f*2.8)+.18*m-.22*p),r.g.rotation.set(1.26*x,-1.18-.45*x,.13*x,"YXZ"),r.move(.16*x)}}function Mx({tablet:i,wall:t,lcd:e}){let n="#102f39",s="#92edd1",r="#f8c36d",o=(h,c,f,u,d,m=n,x="left")=>{h.fillStyle=m,h.font="600 "+d+"px Arial, sans-serif",h.textAlign=x,h.fillText(c,f,u)},a,l;return h=>{let c=h>=21;c!==a&&(a=c,t(u=>{u.fillStyle=n,u.fillRect(0,0,640,360),o(u,"Six-month visit",320,108,65,"white","center"),u.fillStyle="#50757a",u.fillRect(119,190,395,5);for(let[d,m]of[[119,"Baseline"],[514,"Follow-up"]])u.fillStyle=d===119||c?s:r,u.beginPath(),u.arc(d,192,18,0,2*Fo),u.fill(),o(u,m,d,276,38,"white","center")}),i(u=>{u.fillStyle="#f6faf8",u.fillRect(0,0,640,465),u.fillStyle=n,u.fillRect(0,0,640,89),o(u,"Visit record",30,59,41,"white"),o(u,"VP-0010",609,58,37,s,"right"),o(u,"Systolic blood pressure",29,159,40),u.fillStyle="#ccdfdc",u.fillRect(30,188,580,3);for(let[d,m]of["Baseline","Six months"].entries())o(u,m,29,251+81*d,40),o(u,d?c?"130.1 mmHg":"Pending":"142.0 mmHg",610,251+81*d,41,"#00695f","right");o(u,"Simulated participant",30,414,32,"#41636b")}));let f=c?101:Math.round(100*Ce.clamp((h-10.8)/10.2,0,1));l!==f&&(l=f,e(u=>{u.fillStyle=n,u.fillRect(0,0,640,496),o(u,"SYSTOLIC",320,101,61,s,"center"),c?(o(u,"130.1",320,311,196,"white","center"),o(u,"mmHg",320,424,64,s,"center")):(o(u,l?"Measuring":"Ready",320,270,92,"white","center"),u.fillStyle="#31515b",u.fillRect(74,354,492,19),u.fillStyle=r,u.fillRect(74,354,4.92*l,19))}))}}function Sx(i){let t=i.children.filter(a=>a.isDirectionalLight),e=i.children.find(a=>a.isHemisphereLight);e.color.set(16774364),e.groundColor.set(12048868),e.intensity=.96,t[0].color.set(16769722),t[0].intensity=2.08,t[1].color.set(10217709),t[1].intensity=2.56,t[2].color.set(16770518);let n=Ut(i),s=new me({color:16768929});for(let a of[-1,1]){et(n,2314592,[a*68,53,-84],[79,101,2]);for(let l=0;l<18;l++)et(n,l%3===0?11236182:9790022,[a*(38+l*3.9),52,-81],[2.46,102,4],.28);et(n,s,[a*33,52,-81],[.84,101,1]),et(n,15130313,[a*70,70,-74],[79,2.2,15],.75),et(n,s,[a*70,68.7,-72],[76,.57,7])}Ht(n);let r=An(128,128,a=>{let l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(9,31,36,.72)"),l.addColorStop(.53,"rgba(9,31,36,.39)"),l.addColorStop(1,"rgba(9,31,36,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)}),o=new me({map:r,transparent:!0,depthWrite:!1});for(let[a,l,h,c,f]of[[32,34,27,26,-.36],[-14,46,25,20,.09],[4,32,12,31,.54],[11,43,13,17,.54]])fe(i,new Me(h,c),o,a,.045,l).rotation.set(-Fo/2,f,0,"YXZ")}function _u(){let i={},t=mu("visit",i),{scene:e,camera:n}=t;Sx(e);let s=yx(i),r=Mx(i),o={mode:0,record:{id:"VP-0010",status:"Pending",month:0,due:6,baseline:142,y:130.1}},a=new U;function l(h,c=16/9){let f=Ce.clamp(h,0,32);t.update(f,c,0,1,0,o),s(f),r(f),_x.getPoint(f/32,n.position),vx.getPoint(f/32,a),n.position.sub(a).multiplyScalar(Math.max(1,1.58/c)).add(a),n.lookAt(a),n.fov=29,n.updateProjectionMatrix()}return l(0),{scene:e,camera:n,update:l}}var vu=`N,sd,advantage,replicates,patient_power,original_power,mc_se,difference,retention,mean_adjusted_difference
2476,15,0,20000,0.02545,0.0251,0.0011136044517691189,0.0003499999999999996,0.8499480210016155,-0.006106836657045932
2476,15,1,20000,0.1879,0.1874,0.0027621874483821697,0.0005000000000000004,0.8499480210016155,-1.006106836657046
2476,15,2,20000,0.5832,0.5845,0.003486242676578898,-0.0012999999999999678,0.8499480210016155,-2.006106836657046
2476,15,3,20000,0.9037,0.8985,0.002085980704608746,0.005199999999999982,0.8499480210016155,-3.006106836657046
3180,17,0,20000,0.0259,0.0267,0.0011231471408502092,-0.0008000000000000021,0.8499746855345912,-0.004027255852827375
3180,17,1,20000,0.19205,0.19075,0.002785379664426378,0.0012999999999999956,0.8499746855345912,-1.0040272558528274
3180,17,2,20000,0.5837,0.582,0.0034856442015788127,0.0017000000000000348,0.8499746855345912,-2.0040272558528276
3180,17,3,20000,0.89765,0.899,0.0021432974303628514,-0.0013500000000000734,0.8499746855345912,-3.0040272558528276
`;var wx=["Usual care","Digital tracking","Rule-based","AI coaching"],Tx=i=>[0,-1,-3,-3-i],Xs=1.959963984540054;function yu(i,t,e){if(i%4||i<4||!(t>0))throw Error("Invalid allocation");let n=e>>>0;function s(){n=n+1831565813|0;let l=n;return l=Math.imul(l^l>>>15,l|1),l^=l+Math.imul(l^l>>>7,l|61),((l^l>>>14)>>>0)+.5}function r(){return s()/4294967296}let o=[],a=[0,1,2,3];for(let l=0;l<i;l++){if(l%4===0)for(let x=3;x>0;x--){let g=Math.floor(r()*(x+1));[a[x],a[g]]=[a[g],a[x]]}let h=a[l%4],c=Math.sqrt(-2*Math.log(r())),f=2*Math.PI*r(),u=145+15*c*Math.cos(f),d=1+Math.floor(l*12/i),m=r();o.push({i:l+1,a:h,month:d,due:d+6,baseline:u,draw:m,keep:m<.85,reference:140+.5*(u-145)+t*c*Math.sin(f)})}return o}function cc(i,t){return i.reference+Tx(t)[i.a]}function Mu(i,t,e,n){let s=wx.map((f,u)=>({name:f,a:u,n:0,lost:0,seen:0,sum:0,baseline:0,raw:0})),r=0,o=0,a=0;for(let f of i){if(f.month>t)break;let u=s[f.a];if(r++,u.n++,u.baseline+=f.baseline,f.due>t)continue;if(!f.keep){a++,u.lost++;continue}let d=cc(f,e);o++,u.seen++,u.raw+=d,u.sum+=d-.5*(f.baseline-145)}let l=null,h=null,c=null;if(t>=18&&s[2].seen&&s[3].seen){let[f,u]=s.slice(2);l=u.sum/u.seen-f.sum/f.seen,h=n*Math.sqrt(1/f.seen+1/u.seen),c=-l/h>Xs}return{enrolled:r,seen:o,lost:a,arms:s,diff:l,se:h,win:c}}var bu=90,qs=[{start:0,label:"City",title:"Who has access?",description:"At dusk, a boat passes under a bridge. The camera follows the river towards a neighbourhood clinic. The fictional community and the trial are separate simulations."},{start:17,label:"Clinic",title:"One entrance for everyone",description:"A car passes and people walk through the same entrance. The reception area gives no indication of who received which service."},{start:34,label:"Six-month visit",title:"One participant\u2019s follow-up",description:"Participant VP-0010 sits beside the assessor. The assessor adjusts the cuff, withdraws her hands and waits. The monitor and visit record show the six-month systolic pressure."},{start:64,label:"Research centre",title:"From one reading to a trial",description:"Two researchers work at separate screens. The wall display moves from pooled records to coded groups, a trial estimate and finally the chance of detecting differences of two sizes."}],hc=yu(2476,15,43821),Ue=Mu(hc,18,3,15),Su={id:"VP-0010",baseline:hc[9].baseline.toFixed(1),reading:cc(hc[9],3).toFixed(1)},wu=[1,3,0,2].map(i=>Ue.arms[i].seen),$i=[Ue.diff-Ue.se*Xs,Ue.diff,Ue.diff+Ue.se*Xs].map(i=>i.toFixed(2).replace("-","\u2212"));function Tu(i){let t=i.trim().split(/\r?\n/).slice(1).map(e=>e.split(",").map(Number));return[3,2].map(e=>{let n=t.find(([s,r,o,a])=>s===Ue.enrolled&&r===15&&o===e&&a===2e4);if(!n)throw Error("Missing power scenario for "+e+" mmHg");return{delta:e,power:n[4],replicates:n[3]}})}var Oo=[[0,4.7,"Could an AI chatbot help people manage high blood pressure?"],[4.7,10.6,"Imagine 10,000 virtual residents. Who could use a chatbot?"],[10.6,17,"Some share a phone. Others cannot afford data or need help getting online."],[17,22.6,"A separate virtual trial compares four ways to support patients."],[22.6,28.3,"One group receives usual care. Another uses digital tracking."],[28.3,34,"The other two use a chatbot. One follows a script. The other uses AI."],[34,40.2,"Six months later, one participant returns for a blood pressure check."],[40.2,46,"The assessor cannot see which service the participant received."],[46,51.7,"The cuff inflates as the participant rests her arm on the table."],[51.7,55.6,"The monitor records her systolic blood pressure."],[55.6,60.1,"Her reading fell from "+Su.baseline+" to "+Su.reading+" mmHg."],[60.1,64,"What caused the change? One case cannot tell us."],[64,69.4,"Of 2,476 participants, 360 have no six-month reading."],[69.4,74.2,"After locking the data, researchers check the four coded groups."],[74.2,81.1,"In this simulation, systolic pressure averaged 3.22 mmHg lower with AI."],[81.1,86,"How often would a trial this size detect a real advantage?"],[86,90,"A smaller benefit is harder to detect."]],y1=["Every person and result in the film is simulated. The community illustrates possible barriers to access. It does not estimate their prevalence or supply participants for the trial.","The virtual trial assigns 619 people to each of four groups. Its main question is whether AI coaching lowers six-month systolic blood pressure more than rule-based coaching. The assessor is masked to group assignment.","Of 2,476 simulated participants, 2,116 have a six-month measurement and 360 do not. The example uses available measurements. The model assumes 85% retention, independent of the outcome and group.","After the treatment key is released, the baseline-adjusted mean difference for AI minus scripted coaching in this example is "+$i[1]+" mmHg (95% confidence interval "+$i[0]+" to "+$i[2]+"). This single simulated result cannot establish clinical effectiveness.","In 20,000 virtual trials per scenario, the superiority test detected a true 3 mmHg advantage in 90.37% of trials and a 2 mmHg advantage in 58.32%. The assumed residual standard deviation was 15 mmHg and the one-sided significance level was 2.5%. Power describes the performance of the trial design under these assumptions."];var Au=Tu(vu),ti="#80efd4",Bo="#f2fafb",Si="#a8cbd1",Tr="#ffcd86",Ys="#264351",Ar=Ce.smootherstep,bi=i=>i.toLocaleString("en-US"),Ax=["Measured",bi(Ue.seen)],Ex=["Missing",bi(Ue.lost)];function Cx(i,{t}){let e=i.createLinearGradient(0,40,520,320);e.addColorStop(0,"#103142"),e.addColorStop(1,"#081b2b");function n(a,l,h,c,f){i.fillStyle=f,i.fillRect(a,l,h,c)}function s(a,l,h,c,f=Bo,u="left",d=600){i.fillStyle=f,i.font=d+" "+c+'px "DM Sans",Arial',i.textAlign=u,i.fillText(a,l,h)}function r(a,l,h,c){i.beginPath(),i.fillStyle=c,i.arc(a,l,h,0,Math.PI*2),i.fill()}function o(a,l){s(a,30,46,28),s(l,609,44,17,ti,"right",700),n(30,65,580,1,Ys)}if(n(0,0,642,350,e),t<5.85){o("Six-month follow-up","POOLED DATA");let a=Ar(t,.2,3.9),l=152,h=205;for(let c=0;c<82;c++){let f=c*Math.PI/41-Math.PI/2,u=c+1>a*82?Ys:c<82*Ue.seen/Ue.enrolled?ti:Tr;i.save(),i.translate(l,h),i.rotate(f),n(91,-2.5,18,5,u),i.restore()}s(bi(Ue.enrolled),l,h+5,44,Bo,"center"),s("enrolled",l,h+33,19,Si,"center"),s(bi(Ue.seen),310,159,49,ti),s("measured",310,188,23),s(bi(Ue.lost),310,261,49,Tr),s("missing",310,290,23)}else if(t<10.65)o("Readings by group","DATA LOCKED"),wu.forEach((a,l)=>{let h=120+l*59;s("Group "+"ABCD"[l],30,h,24),n(159,h-19,362,18,Ys),n(159,h-19,362*(a/619)*Ar(t,5.85+l*.14,7.2+l*.14),18,ti),s(bi(a),609,h,25,Bo,"right")});else if(t<17.55){o("AI vs scripted coaching","ONE VIRTUAL TRIAL"),s("Adjusted systolic difference at six months",30,106,22,Si),s($i[1]+" mmHg",27,176,57,ti);let a=f=>30+(Number(f)+6)*80,l=a(Ue.diff),h=Ar(t,10.65,12.1);n(30,235,560,2,Ys);for(let f=-6;f<=1;f++)n(a(f)-1,229,2,14,Si),s(String(f).replace("-","\u2212"),a(f),270,17,Si,"center");n(a(0)-1,189,2,55,Tr),s("No difference",a(0),178,16,Tr,"center");let c=80*Ue.se*Xs*h;n(l-c,216,c*2,5,ti),r(l,218.5,10,ti);for(let f of[-c,c])n(l+f-1.5,210,3,17,ti);s("95% confidence interval",30,319,20,Si),s($i[0]+" to "+$i[2]+" mmHg",610,319,22,Bo,"right")}else o("Power to detect superiority","TRIAL DESIGN"),s("Assumed AI advantage over scripted coaching",30,105,22,Si),Au.forEach(({delta:a,power:l},h)=>{let c=161+75*h,f=Ar(t,17.55+h*.55,19.38+h*.55),u=h?Tr:ti;s(a+" mmHg",30,c+8,23),n(150,c-15,313,24,Ys),n(150,c-15,313*l*f,24,u),s((l*100).toFixed(2)+"%",610,c+9,32,u,"right")}),n(30,277,580,1,Ys),s(bi(Au[0].replicates)+" simulations per scenario",30,317,19,Si),s("N = "+bi(Ue.enrolled),609,317,19,Si,"right")}function Rx(i){let t=i.children.filter(n=>n.isDirectionalLight),e=i.children.find(n=>n.isHemisphereLight);e.color.set(13361899),e.intensity=.8,e.groundColor.set(7574955),t[0].color.set(16764590),t[0].intensity=1.2,t[1].color.set(11597311),t[1].intensity=2;for(let n of[-1,1]){let s=document.createElement("canvas");s.width=256,s.height=480;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,480);o.addColorStop(0,"#244763"),o.addColorStop(.42,"#f2ab75"),o.addColorStop(1,"#163247"),r.fillStyle=o,r.fillRect(0,0,256,480);for(let c=0;c<2;c++)for(let f=0;f<7;f++){let u=145+c*100+Math.sin(f*2.5+n+c*6)*104;r.fillStyle=c?"#122b43":"#415679",r.fillRect(f*41-13*c,u,40,480);for(let d=u+12;d<475;d+=15)for(let m=4;m<32;m+=10){let x=Math.sin(m*234+d*548);r.fillStyle=x>.42?"#ffdda1":x>0?"#82bbd0":"#203b54",r.fillRect(f*41+m-13*c,d,6,8)}}let a=new gi(s);a.colorSpace=Ie;let l=new _e(new Me(92,171),new me({map:a}));l.position.set(n*205,59,-78.27),i.add(l);let h=new Us(16757603,2900,134);h.position.set(n*143,77,-32),i.add(h)}}function Eu(){let i=lu(Cx,{skin:11232330,shirt:11554359,face:67}),{scene:t,camera:e}=i;Rx(t);let n=(...h)=>new an(h.map(c=>new U(...c)),!1,"catmullrom",.44),s=n([-102,79,313],[-44,86,234],[-6,80,180],[17,71,158],[11,68,144],[-3,69,151],[-16,72,145],[-12,74,148],[0,76,162]),r=n([0,44,1],[0,53,-40],[0,61,-64],[0,69,-70],[0,69,-70],[0,69,-70],[0,69,-70],[0,69,-70],[0,69,-70]),o,a=new U;function l(h,c=16/9){let f=Math.min(1,Math.max(0,h/26.45)),u=Math.floor(h*24)/24;o?.t!==u&&(o={t:u,left:Ax,right:Ex}),i.update(h,c,0,1,0,o),s.getPoint(f,e.position),e.lookAt(r.getPoint(f,a)),e.fov=36+Ar(h,1,10),e.updateProjectionMatrix()}return{scene:t,camera:e,update:l}}var wi=Ce.smootherstep,Px=Ce.clamp,zo="#9ff4db",fc="#fffdf6",Cu=i=>qs.reduce((t,e,n)=>i>=e.start?n:t,0),Ix=i=>Oo.find(([,t])=>i<t)||Oo[Oo.length-1];async function Ru(){await Promise.all(['500 44px "DM Sans"','700 24px "DM Sans"',"500 112px Newsreader"].map(i=>document.fonts.load(i))),await document.fonts.ready}function uc(i,t,e,n,s,r,o){let a=i.createLinearGradient(t,e,n,s);a.addColorStop(0,"rgba(3,15,25,"+r+")"),a.addColorStop(1,"rgba(3,15,25,"+o+")"),i.fillStyle=a,i.fillRect(0,0,1920,1080)}function Zs(i,t,e,n,s,r=fc,o="left",a=0,l=1780){i.font=s,i.textAlign=o,i.fillStyle=r,"letterSpacing"in i&&(i.letterSpacing=a+"px"),i.fillText(n,t,e,l)}function Lx(i,t,e){let n=Cu(t),s=t-qs[n].start;i.save(),i.scale(i.canvas.width/1920,i.canvas.height/1080),t<4.9&&(i.save(),i.globalAlpha=1-wi(t,3.6,4.9),uc(i,0,0,1630,0,.8,0),i.translate(120,642-32*wi(t,-1,5)),i.fillStyle=zo,i.fillRect(1,-242,68,4),Zs(i,98,-233,"BP TRIAL LAB",'700 27px "DM Sans"',zo,"left",5),Zs(i,-5,-85,"Inside a","500 136px Newsreader"),Zs(i,-5,42,"virtual trial","500 136px Newsreader"),i.restore());let r=n===0?4.55:.26;if(s>=r&&s<r+4.4&&(i.save(),i.globalAlpha=wi(s,r,r+.52)*(1-wi(s,r+3.38,r+4.4)),uc(i,0,0,0,265,.69,0),i.translate(82,89),Zs(i,0,0,"0"+(n+1),'700 30px "DM Sans"',zo),i.fillStyle=zo,i.fillRect(60,-13,56,3),Zs(i,144,0,qs[n].label.toUpperCase(),'700 30px "DM Sans"',fc,"left",4),i.restore()),e){let[o,a,l]=Ix(t);uc(i,0,1080,0,832,.95,0),i.save(),i.globalAlpha=(o===0?1:wi(t,o,o+.19))*(a===90?1:1-wi(t,a-.15,a)),i.shadowColor="rgba(0,8,12,.8)",i.shadowBlur=6,i.shadowOffsetY=2,Zs(i,960,1011,l,'500 46px "DM Sans"',fc,"center",.56,1750),i.restore()}t>89.36&&(i.fillStyle="rgba(3,15,25,"+wi(t,89.36,90)+")",i.fillRect(0,0,1920,1080)),i.restore()}function Pu(i,t){let e=new go({antialias:!0,preserveDrawingBuffer:!1,alpha:!1});e.shadowMap.type=Xl,e.debug.onShaderError=(f,u,d,m)=>{throw Error([f.getProgramInfoLog(u),f.getShaderInfoLog(d),f.getShaderInfoLog(m)].join(" "))};let n=i.getContext("2d",{alpha:!1}),s=[Jh,Ro,_u,Eu],r=[];function o(f){i.width=f,i.height=Math.round(f*9/16),e.setSize(i.width,i.height,!1)}o(t);function a(f,u,d=1){l(f,u-qs[f].start+(f===0?0:.45),0,null,d)}function l(f,u,d=0,m,x=1,g=n){let p=typeof f!="number",y=p?f:r[f]??(r[f]=s[f]());y.update(u,16/9,d),m?.(y.camera),e.shadowMap.enabled=p||f>=2,e.render(y.scene,y.camera),g.globalAlpha=x,g.drawImage(e.domElement,0,0,g.canvas.width,g.canvas.height),g.globalAlpha=1}function h(f,u=!0,d=!1){let m=Px(f,0,bu),x=Cu(Math.max(0,m-.45));a(x,m);let g=qs[x+1]?.start;g!==void 0&&m>g-.45&&a(x+1,m,wi(m,g-.45,g+.45)),d||Lx(n,m,u)}function c(f){if(r[f]||f>=s.length)return;let u=r[f]=s[f]();u.update(0,16/9),e.shadowMap.enabled=f>=2,e.render(u.scene,u.camera)}return{draw:h,drawScene:l,resize:o,prepare:c,context:e.domElement}}var Er=i=>document.getElementById(i),ei=Er("view"),dc=Er("still"),Go=Er("pause"),Lu=Er("choices"),Iu=Array.from(Lu.querySelectorAll("button")),Dx=[["clinic.jpg","Residents approach the shared reception at the community clinic.","All four groups use the same entrance."],["visit.jpg","A seated participant and an assessor during a blood pressure measurement.","At six months, the assessor measures blood pressure without seeing the assignment."],["office.jpg","The research team checks totals and missing readings.","The team checks missing readings before locking the data and revealing the groups."]],On,Ki=0,Js=0,Vo=0,Ho,ko=0,gc=!1,ji=!1,Du=matchMedia("(prefers-reduced-motion: reduce)"),Ti=Du.matches||navigator.connection?.saveData===!0,pc=()=>Math.max(640,Math.min(1440,Math.round(ei.parentElement.clientWidth*devicePixelRatio/16)*16));function mc(){cancelAnimationFrame(Ho),ji=!0,Go.hidden=!0,ei.hidden=!0,dc.hidden=!1}function xc(){if(!(!On||ji))try{let i=Math.min(1,Vo/2.6),t=4.75+.37*Math.sin(Ki*.29);Js===0&&On.drawScene(1,t,Ki),Js===1&&(i<1&&On.drawScene(1,t+(17.95-t)*i*i*(3-2*i),Ki),i>.76&&On.drawScene(2,6+Math.min(14,Math.max(0,Vo-2)),Ki,null,Math.min(1,(i-.76)/.24))),Js===2&&On.drawScene(3,2.9+1.7*Math.sin(Ki*.41),Ki),ei.hidden=!1}catch{mc()}}function Uu(i){if(!(Ti||ji||document.hidden||!gc)){if(i-ko>=40){let t=Math.min(.1,(i-ko)/1e3);ko=i,Ki+=t,Vo+=t,xc()}ji||(Ho=requestAnimationFrame(Uu))}}function $s(){if(cancelAnimationFrame(Ho),Go.textContent=Ti?"Play motion":"Pause motion",!(Ti||ji||!gc||document.hidden)){if(!On)try{On=Pu(ei,pc()),On.context.addEventListener("webglcontextlost",mc,{once:!0})}catch{mc();return}ko=0,Ho=requestAnimationFrame(Uu)}}Iu.forEach((i,t)=>i.onclick=()=>{if(Js===t)return;Vo=Js===0&&t===1&&!Ti?0:3,Js=t,Iu.forEach((r,o)=>r.setAttribute("aria-pressed",String(o===t)));let[e,n,s]=Dx[t];dc.src=e,dc.alt=n,Er("caption").textContent=s,Ti||ji?ei.hidden=!0:xc()});Go.onclick=()=>{Ti=!Ti,$s()};Lu.hidden=!1;Go.hidden=!1;document.addEventListener("visibilitychange",$s);Du.addEventListener("change",i=>{i.matches&&(Ti=!0,$s())});new ResizeObserver(()=>{On&&!ji&&ei.width!==pc()&&(On.resize(pc()),ei.hidden||xc())}).observe(ei.parentElement);new IntersectionObserver(([i])=>{gc=i.isIntersecting,$s()}).observe(ei.parentElement);Ru().then($s,$s);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
